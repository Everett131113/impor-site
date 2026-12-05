-- Impor 社区 · Supabase 建表脚本
-- 用法：Supabase 项目 → 左侧 SQL Editor → New query → 整段粘贴 → Run
-- 跑完会建两张表（帖子、回复）和四条权限策略：人人可读、人人可发，不能改别人的。

create table if not exists public.posts (
  id          bigint generated always as identity primary key,
  title       text not null check (char_length(title) between 3 and 60),
  body        text not null check (char_length(body) between 5 and 5000),
  author      text not null check (char_length(author) between 1 and 16),
  category    text not null default '求助'
              check (category in ('公告', '求助', '语法讨论', '作品展示')),
  created_at  timestamptz not null default now()
);

create table if not exists public.replies (
  id          bigint generated always as identity primary key,
  post_id     bigint not null references public.posts(id) on delete cascade,
  body        text not null check (char_length(body) between 1 and 2000),
  author      text not null check (char_length(author) between 1 and 16),
  created_at  timestamptz not null default now()
);

create index if not exists posts_created_idx on public.posts (created_at desc);
create index if not exists posts_cat_idx     on public.posts (category, created_at desc);
create index if not exists replies_post_idx  on public.replies (post_id, created_at);

-- 行级权限：默认谁都进不来，下面四条是唯一放行
alter table public.posts   enable row level security;
alter table public.replies enable row level security;

drop policy if exists "read posts"   on public.posts;
drop policy if exists "insert posts" on public.posts;
drop policy if exists "read replies"   on public.replies;
drop policy if exists "insert replies" on public.replies;

create policy "read posts"    on public.posts   for select using (true);
create policy "insert posts"  on public.posts   for insert with check (true);
create policy "read replies"  on public.replies for select using (true);
create policy "insert replies" on public.replies for insert with check (true);

-- 没有 update / delete 策略 = 谁都不能改、不能删。要删帖只能用 Supabase 后台的 service_role。
-- 想做在线人数、置顶、点赞，再加表加策略即可，前端只用到上面两张表。

-- 发一条欢迎帖（可选，跑完就能在列表里看到）
insert into public.posts (title, body, author, category)
select '欢迎来到 Impor 讨论区',
       E'这里是 Impor（I++）的讨论区。\n\n只有四条规矩：\n1. 报错请贴错误原文和行号\n2. 提问写清“我想要什么、现在发生了什么”\n3. 贴作品欢迎，别怕写得丑\n4. 对代码可以狠，对人客气点',
       '站长', '公告'
where not exists (select 1 from public.posts);