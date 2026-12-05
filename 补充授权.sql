-- 最后一步：把表权限授给匿名访问角色
-- 项目：impor-language-center（jhokvecijauczbojumdn）
-- 症状：网页顶部显示「云端暂时连不上」，或 API 返回
--       {"code":"42501","message":"permission denied for table posts"}
--
-- 用法：Supabase 后台 → 左侧 SQL Editor → New query → 整段粘进去 → Run（Ctrl+Enter）
-- 只需跑一次。跑完刷新网页，顶部应变成绿点「已连接 · 真社区」。

grant usage on schema public to anon, authenticated;

grant select, insert on public.posts   to anon, authenticated;
grant select, insert on public.replies to anon, authenticated;

-- bigserial 的序列也要授权，否则发帖会报 permission denied for sequence
grant usage, select on all sequences in schema public to anon, authenticated;

-- 校验：下面两条查询应各返回一行，且 can_select / can_insert 都是 true
-- select has_table_privilege('anon','public.posts','SELECT') as can_select,
--        has_table_privilege('anon','public.posts','INSERT') as can_insert;