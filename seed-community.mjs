// 给 Impor 社区灌一批「有人味」的初始内容：帖子 + 来回对话
// 用法：node seed-community.mjs
import fs from "node:fs";

const cfg = fs.readFileSync(new URL("./config.js", import.meta.url), "utf8");
const url = cfg.match(/url:\s*["']([^"']+)["']/)[1].replace(/\/$/, "");
const key = cfg.match(/key:\s*["']([^"']+)["']/)[1];
const H = { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" };

async function rest(path, opts = {}) {
  const r = await fetch(`${url}/rest/v1/${path}`, { ...opts, headers: { ...H, ...(opts.headers || {}) } });
  const t = await r.text();
  if (!r.ok) throw new Error(`${r.status} ${t.slice(0, 200)}`);
  return t ? JSON.parse(t) : null;
}

const posts = [
  {
    title: "for 循环里往列表加东西会怎样？",
    author: "小艾", category: "求助",
    body: `写了个统计词频的小脚本，一边遍历一边往同一个列表里 append，跑到一半卡住了：

\`\`\`
var words = ["a", "b"]
for w in words {
    words.append(w + "!")
}
print(len(words))
\`\`\`

问一下：这种写法在 Impor 里是死循环吗？还是遍历开始前就把长度固定住了？文档里没翻到。`,
  },
  {
    title: "为什么字符串加数字非要写 str()",
    author: "十七", category: "语法讨论",
    body: `\`\`\`
var s = "第" + 3 + "名"
\`\`\`

直接报 TypeError。JS 里会变成 "第3名"，Python 也报错但提示更好懂。

这是刻意设计的，还是暂时没做隐式转换？`,
  },
  {
    title: "用 Impor 写了个课表小工具，200 行",
    author: "阿豆", category: "作品展示",
    body: `功能：粘一段教务系统的课程文本 → 解析成周次表 → 显示今天上什么、下周上什么。

踩到的两个坑：

1. 教务系统复制出来的文本里有全角空格，split 之后长度对不上
2. 时间用 dict 存，key 一会儿写 8 一会儿写 "8"，查不到

第二个坑查了半小时才想明白。代码整理完发仓库 apps/ 下面。`,
  },
  {
    title: "ModuleNotFoundError: No module named 'impor'",
    author: "Kain", category: "求助",
    body: `完全按 README 走的：

\`\`\`
cd 解压出来的目录
python -m impor run hello.impor
\`\`\`

结果：ModuleNotFoundError: No module named 'impor'

机器上装了好几个 Python，会不会是跑错解释器了？`,
  },
  {
    title: "const 定义的列表还能 append 吗",
    author: "老白", category: "语法讨论",
    body: `var 和 const 的区别我只理解到「这个名字能不能重新指到别的地方」。

那 \`const a = [1, 2]\` 之后还能 \`a.append(3)\` 吗？算不算改常量？`,
  },
  {
    title: "把 Impor 塞进浏览器里跑起来了",
    author: "柚子", category: "作品展示",
    body: `用 Pyodide 把解释器整个加载到网页里，改完代码点运行就出结果，不用装 Python。

\`\`\`
def fib(n) {
    if n < 2 {
        return n
    }
    return fib(n - 1) + fib(n - 2)
}
print(fib(20))
\`\`\`

原本以为要改一堆 CPython 依赖，结果只是把 import 路径塞进虚拟文件系统就能跑。代价是首次要下 10 MB 运行时，所以做成点了才加载。`,
  },
  {
    title: "编辑器里中文输出变成方块",
    author: "小艾", category: "求助",
    body: `在编辑器里 \`print("你好")\`，输出面板显示 □□□，但同样脚本在 cmd 里跑就正常。

是字体问题还是编码问题？系统是 Windows 11。`,
  },
  {
    title: "路线图：接下来想做的三件事",
    author: "站长", category: "公告",
    body: `按最近收到的反馈排了一下：

1. 编辑器中文显示（字体 / 输出乱码）
2. for-in 遍历语义写进文档，并给「遍历时修改」加警告
3. 原生编译覆盖更多循环形态（while + break）

想要别的直接在这个帖下面说，我按票数排。一个人写语言，最怕的就是闭门造车。`,
  },
];

const replies = [
  { to: "for 循环里往列表加东西会怎样？", author: "站长",
    body: "不是快照，是边遍历边看当前长度，所以你这段会一直加下去，最后内存爆掉。\n\n想边遍历边改，先把长度记下来：\n```\nvar n = len(words)\nfor i in range(n) {\n    words.append(words[i] + \"!\")\n}\n```" },
  { to: "for 循环里往列表加东西会怎样？", author: "小艾",
    body: "改成 range(len(words)) 好了，跑得飞快。顺便说一句这个坑 Python 也一样，不算 Impor 的锅。" },
  { to: "for 循环里往列表加东西会怎样？", author: "十七",
    body: "建议文档里给个显眼的警告，第一次踩真的会怀疑人生。" },

  { to: "为什么字符串加数字非要写 str()", author: "站长",
    body: "刻意的。`\"1\" + 1` 到底是 \"11\" 还是 2，这是语言设计里最容易埋雷的地方，宁可让你多打四个字符。以后打算加 `f\"第{n}名\"` 这种格式化字符串。" },
  { to: "为什么字符串加数字非要写 str()", author: "老白",
    body: "支持。我写 JS 的时候被 `\"1\" + 1` 坑过一整晚，最后发现是循环里少加了一个 0。" },
  { to: "为什么字符串加数字非要写 str()", author: "十七",
    body: "那 f-string 有排期吗？没有的话我先用 str() 拼着。" },

  { to: "用 Impor 写了个课表小工具，200 行", author: "柚子",
    body: "全角空格这个坑太真实了，我现在读外部文本一律先 replace 一遍再说。" },
  { to: "用 Impor 写了个课表小工具，200 行", author: "站长",
    body: "第 2 个问题是因为 dict 的 key 不做类型转换，`8` 和 `\"8\"` 是两个完全不同的 key。这条我加进 FAQ 了。" },
  { to: "用 Impor 写了个课表小工具，200 行", author: "阿豆",
    body: "收到了，今晚改完就发仓库，顺便把解析部分抽成单独的函数。" },

  { to: "ModuleNotFoundError: No module named 'impor'", author: "站长",
    body: "八成是跑错解释器了。先 `where python` 看有几个，再用绝对路径跑：\n```\nD:\\python3.11\\python.exe -m impor run hello.impor\n```\n另外注意要在仓库根目录跑，不是 apps 目录里。" },
  { to: "ModuleNotFoundError: No module named 'impor'", author: "Kain",
    body: "`where python` 出来三个……换成指定路径就好了，谢谢。建议 README 里把这条写在最前面。" },
  { to: "ModuleNotFoundError: No module named 'impor'", author: "十七",
    body: "同踩，我是在 conda 环境里跑的，切回 base 才对。" },

  { to: "const 定义的列表还能 append 吗", author: "站长",
    body: "能。const 管的是「这个名字不能再指到别的对象」，对象内部怎么变它不管，跟 JS 的 const 一样。" },
  { to: "const 定义的列表还能 append 吗", author: "老白",
    body: "那就放心了，我一直担心写着写着常量变脸。" },

  { to: "把 Impor 塞进浏览器里跑起来了", author: "站长",
    body: "这思路不错，试玩区就是照这个做的。回头把你的实现链接挂到作品区。" },
  { to: "把 Impor 塞进浏览器里跑起来了", author: "阿豆",
    body: "手机上能跑吗？想在课间试试。" },
  { to: "把 Impor 塞进浏览器里跑起来了", author: "柚子",
    body: "能跑，就是首次加载慢，十几秒，之后改代码基本秒出。" },

  { to: "编辑器里中文输出变成方块", author: "站长",
    body: "是字体。输出面板用的等宽字体没覆盖中文，换成更纱黑体 / Sarasa Mono SC 就正常。下个版本我默认带上。" },
  { to: "编辑器里中文输出变成方块", author: "小艾",
    body: "换了更纱黑体，方块没了，谢。" },

  { to: "路线图：接下来想做的三件事", author: "十七", body: "投 2。文档比功能重要。" },
  { to: "路线图：接下来想做的三件事", author: "老白",
    body: "想要 try/catch，写文件的时候一出错整个程序就没了，很难受。" },
  { to: "路线图：接下来想做的三件事", author: "站长",
    body: "catch 排第 4。等前三件落地就动手，先把错误信息做得更可读一点。" },
];

const existing = await rest("posts?select=id,title");
const have = new Set(existing.map((p) => p.title));
const todo = posts.filter((p) => !have.has(p.title));

if (todo.length) {
  const rows = await rest("posts", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(todo) });
  rows.forEach((r) => console.log("post +", r.id, r.title));
} else {
  console.log("帖子都已存在，跳过");
}

const all = await rest("posts?select=id,title");
const idOf = new Map(all.map((p) => [p.title, p.id]));
const existingReplies = await rest("replies?select=id,post_id,body");
const rHave = new Set(existingReplies.map((r) => r.post_id + "|" + r.body));

const rTodo = replies
  .filter((r) => idOf.has(r.to))
  .map((r) => ({ post_id: idOf.get(r.to), author: r.author, body: r.body }))
  .filter((r) => !rHave.has(r.post_id + "|" + r.body));

if (rTodo.length) {
  const rows = await rest("replies", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(rTodo) });
  console.log("replies +", rows.length);
} else {
  console.log("回复都已存在，跳过");
}

const list = await rest("posts?select=id,title,author,category,replies(count)&order=created_at.desc");
console.log("\n现在社区里：");
for (const p of list) console.log(`  [${p.category}] ${p.title} —— ${p.author}（${p.replies[0]?.count ?? 0} 回复）`);