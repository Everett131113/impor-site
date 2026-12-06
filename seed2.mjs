// 第二批社区内容：新帖子 + 回复 + 点赞（幂等，跑几次都不会重复）
// 用法：node seed2.mjs
import fs from "node:fs";

const cfg = fs.readFileSync(new URL("./config.js", import.meta.url), "utf8");
const url = (cfg.match(/url:\s*["']([^"']+)["']/) || [])[1];
const key = (cfg.match(/key:\s*["']([^"']+)["']/) || [])[1];
if (!url || !key) { console.error("config.js 里没读到 url/key"); process.exit(1); }

const H = { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json; charset=utf-8" };
const LIKE_TAG = "__like__";

async function get(path) {
  const r = await fetch(url.replace(/\/$/, "") + "/rest/v1/" + path, { headers: H });
  if (!r.ok) throw new Error("GET " + path + " -> " + r.status + " " + (await r.text()).slice(0, 160));
  return r.json();
}
async function post(path, body) {
  const r = await fetch(url.replace(/\/$/, "") + "/rest/v1/" + path, {
    method: "POST",
    headers: { ...H, Prefer: "return=representation" },
    body: JSON.stringify(body)
  });
  if (!r.ok) throw new Error("POST " + path + " -> " + r.status + " " + (await r.text()).slice(0, 160));
  return r.json();
}

const POSTS = [
  {
    title: "示例库上线：50 个程序，全部在真解释器里跑过",
    author: "站长", category: "公告",
    body: `把这件事做完了，说下怎么做的，免得看起来像吹。

50 个程序，每一个都在本机用 \`python -m impor run\` 跑过一遍，输出不对的当场改，改到对为止。共 50 个通过、0 个失败。覆盖：入门 8、字符串 10、列表 10、字典 6、函数与递归 6、数学与算法 6、趣味模拟 4。

页面上每个卡片都能「复制」——拷到你自己的 .impor 文件里直接跑；也能「试玩」，会塞进下面的在线编辑器。

写的时候踩到两个语言本身的坑，顺便记一下：
\`\`\`
var d = {"a": 1}
print("a" in d)   # 语法错误，in 不支持
\`\`\`
查键只能先 for k in d 把键收集成数组，再用 arrcount 判断。这个我打算改，别急。

另外 arrsort / arrrev 返回新数组，不改原数组，这点和 Python 的 sort 不一样，示例 #23 里专门写了。`,
    replies: [
      ["小艾", "第 11 个那个统计字数的，我照着敲了一遍，能跑。就是字典的键顺序不固定，每次输出顺序不一样，这算 bug 吗？"],
      ["站长", "@小艾 不算，键顺序没保证。要固定就先 arrsort 排一遍键，示例 #32 就是这么写的。"],
      ["十七", "50 个全都跑过这个工作量我信，因为最后那几个递归的确实容易写错。汉诺塔我卡了半天。"],
      ["阿豆", "考走了一个凯撒密码，改成了给同学传纸条用的，哈哈"]
    ],
    likes: ["小艾", "十七", "阿豆", "Kain", "柚子"]
  },
  {
    title: "for 循环里一边遍历一边删元素，结果少遍历了两个",
    author: "老K", category: "求助",
    body: `想要的效果：把列表里小于 3 的数删掉。

\`\`\`
var a = [1, 5, 2, 8, 3]
for i in range(len(a)) {
    if a[i] < 3 {
        arrremove(a, i)
    }
}
print(a)
\`\`\`
跑出来是 [5, 2, 8, 3]——2 没被删掉。我知道是下标错位了，但**Impor 的 range(len(a)) 是在循环开始就固定了终点吗**？如果是，那正确的写法是不是得倒着遍历？`,
    replies: [
      ["站长", "对，range(len(a)) 一开始就把范围算成了固定的一串数，循环中途 a 变短了，它也不会跟着变。所以 i 跑到 4 的时候 a 只有 4 个元素，直接越界或者漏删。\n\n两个正常写法：倒着删（for i in range(len(a)-1, -1, -1) 这种），或者新建一个列表往里挑。我更推荐后者，不容易错：\n```\nvar out = []\nfor x in a {\n    if x >= 3 {\n        out.append(x)\n    }\n}\n```"],
      ["老K", "懂了，倒着删确实绕，我还是新建列表吧。谢谢。"],
      ["十七", "这个坑我在 Python 里也踩过，属于祖传陷阱了"]
    ],
    likes: ["十七", "阿豆", "Kain"]
  },
  {
    title: "为什么 for k in dict 拿到的是键？我想要值",
    author: "十七", category: "语法讨论",
    body: `写词频统计的时候我下意识写了 \`for v in 字典 { print(v) }\`，结果打印出来全是键名。

后来才反应过来这跟 Python 一样，遍历字典给的键。但初学者（比如我）第一反应总是「我要的是值」。

如果 Impor 以后加语法糖，我投 \`for k, v in dict\` 一票，Python 那个 .items() 每次都记不住。`,
    replies: [
      ["站长", "记下了，但短期内不会加。字典现在只有一个遍历形式，多一种就会有两种写法的人吵架。\n\n现在取值的正经写法：先 for k in d 收键，再 d[k]。"],
      ["小艾", "我一般直接建两个数组，一个键一个值，比起字典反而省心"],
      ["阿豆", "@十七 你要的是这个吧：\n```\nfor k in 分数 {\n    print(k, 分数[k])\n}\n```\n其实也还好，就是多敲一次。"]
    ],
    likes: ["小艾", "阿豆"]
  },
  {
    title: "写了个命令行记账本，80 行，数据存本地文件",
    author: "阿豆", category: "作品展示",
    body: `功能很土但够用：加一笔、看这个月花了多少、按类别汇总。

关键就三行：
\`\`\`
var 记录 = json_decode(fileread("账本.json"))
filewrite("账本.json", json_encode(记录))
\`\`\`
fileread/filewrite + json_encode/json_decode 这套组合真的救我，不用自己拼文本格式。

缺点也说：没有界面，全靠敲命令；金额全是整数（分），不然小数会飘。截图改天补。`,
    replies: [
      ["柚子", "整数存分这个做法我抄了，之前用小数算账差了 0.01 被我妈发现"],
      ["站长", "json_decode 失败会返回什么？建议你外面包一层判断，文件被手改坏过一次就知道了"],
      ["阿豆", "@站长 好，我加一个 try 的兜底"]
    ],
    likes: ["柚子", "站长", "小艾"]
  },
  {
    title: "在线试玩里调 system() 完全没反应，是我写错了吗",
    author: "Kain", category: "求助",
    body: `本地跑没问题：
\`\`\`
system("echo hi")
\`\`\`
但网页上的试玩区里，同样的代码什么都不输出，也不报错。浏览器里是不是根本不让执行系统命令？`,
    replies: [
      ["站长", "对，网页里跑的是 Pyodide（Python 编译到 WebAssembly），没有真正的进程，system() 在那边是空实现，所以静默失败。\n\n不只是 system，文件读写也只能写到内存里那个虚拟盘，刷新就没了。想让网页也能玩这些，得做一层假实现（比如把 fileread 挂到浏览器的存储上）——想做，但排在后面。"],
      ["Kain", "明白了，那我在网页上就只跑纯计算的例子"]
    ],
    likes: ["十七", "阿豆"]
  },
  {
    title: "中文变量名挺好用，但中英混着写有点丑，你们怎么命名",
    author: "柚子", category: "语法讨论",
    body: `一开始全中文，写着写着发现跟内建函数混在一起很怪：

\`\`\`
var 学生名单 = []
学生名单.append("小明")
\`\`\`

append、print、range 都是英文，变量是中文，视觉上一条线断掉。

后来改成：变量和函数用中文，只有内建保持英文，注释写中文。看起来顺多了。你们呢？`,
    replies: [
      ["小艾", "我全英文，但报错看不懂的时候会把变量临时改成中文调试，改完再换回来"],
      ["老K", "同楼上，正式代码英文，脑子转不过来的时候中文"],
      ["站长", "我自己写核心代码用英文，写示例用中文——示例是给人看的，中文更省事。这也是为什么示例库里有「首字母大写」这种中文函数名。"],
      ["十七", "中文函数名有个好处：def 算平均分(x) 比 def avg(x) 一眼就知道干啥"]
    ],
    likes: ["小艾", "老K", "阿豆", "Kain"]
  },
  {
    title: "用 Impor 排班级座位表，随机但公平（同桌上限 2 次）",
    author: "柚子", category: "作品展示",
    body: `班主任让我排座位，我懒得手排，就写了一个。

规则：全班 48 人，前后轮换 + 随机同桌，但**任意两人同桌不超过 2 次**，避免老是跟同一个人坐。

核心是这一句——用 seed 固定随机种子，排出来不满意就换种子重排，而不是真的随机：
\`\`\`
seed(班号 * 100 + 第几周)
var 打乱 = shuffle(名单)
\`\`\`
班主任说比她自己排的还像样。`,
    replies: [
      ["阿豆", "seed 这个用法学到了，我一直以为 seed 只是为了复现 bug"],
      ["站长", "这大概是目前社区里最实用的作品。方便的话把代码贴长一点，我想看你怎么记录「谁和谁坐过」。"],
      ["柚子", "@站长 就是一个二维数组记次数，下标是两个人的编号，坐一次 +1，超过 2 就重排。"],
      ["小艾", "求完整代码 +1"]
    ],
    likes: ["阿豆", "小艾", "站长", "十七"]
  },
  {
    title: "作者日记：这周改了解释器三处，都不大，但都挺关键",
    author: "站长", category: "公告",
    body: `记一下，免得过两个月自己都不记得为什么这么改。

1. 内建函数调用从「每次都查字典」改成编译期就绑定，len() 从 11.6 微秒降到 301 纳秒，快了 39 倍。
2. 数字转字符串单独开了快路径，省掉一次类型分发。
3. 数组循环超过一定圈数会转给原生执行，20 万圈从 10 毫秒降到 2 毫秒左右。

都在这页的性能表里，数字是真跑出来的，不是估的。

下一步想做什么我还没定：有人要 for k, v in dict，有人要网页端能读文件。你们更想要哪个，回帖说，我按票数排。`,
    replies: [
      ["十七", "投 for k, v in dict"],
      ["Kain", "投网页端文件读写，理由是我只有平板，本地跑不了"],
      ["小艾", "我想要报错信息里能直接指出是哪一行哪个变量，现在的错误看得懂但不够快"],
      ["站长", "@小艾 这个其实已经有了：报错格式是「第 N 行 列 M」。但确实没告诉你变量名，可以考虑加。"],
      ["阿豆", "都想要（"]
    ],
    likes: ["十七", "Kain", "小艾", "阿豆", "柚子"]
  },
  {
    title: "递归写汉诺塔，盘子到 10 层就不动了，是我电脑太慢吗",
    author: "新来的", category: "求助",
    body: `照着示例 #37 抄的，3 层很快，5 层也还行，10 层等了半分钟没出结果就关了。

10 层不是才 1023 步吗？print 一千多行不应该这么慢吧。`,
    replies: [
      ["站长", "不是电脑的问题，是 print 的问题。每行输出都要过一遍终端，一千多行在 Windows 终端上就是会卡。把 print 去掉，只留步数计数，你试试几秒。"],
      ["新来的", "去掉了，10 层瞬间出来，19 层也才几秒。原来慢在打印…"],
      ["十七", "我也被这个骗过，还以为递归很慢，其实是终端慢"]
    ],
    likes: ["十七", "阿豆"]
  },
  {
    title: "能不能帮我在群里提一句 Impor？一句就行",
    author: "站长", category: "公告",
    body: `说点实在的。

这个语言我写了很久，功能一直在加，但用的人一直是个位数。不是缺功能，是没人知道它存在。

如果你觉得它还有点意思，帮我做一件事就行：把下面这句话发到你的一个群里（同学群、编程群、随便什么群）：

> 有人在写一个自己的编程语言，中文能当关键字，单文件就能跑，50 个示例都能直接拷：https://everett131113.github.io/impor-site/

不用夸，别提「支持国产」那种话，就说有这么个东西。

发完回来在这帖下面留一句，我给你点个赞——虽然赞也不值钱。`,
    replies: [
      ["柚子", "发了，我那个学习群里没人理我，但发了"],
      ["阿豆", "发到我打游戏的群里了，有个人问能不能写外挂，我说不行"],
      ["小艾", "转了我自己的空间，配了张截图"],
      ["十七", "我们班群里发了，班长说「这啥」，我说是我网友写的"],
      ["站长", "@柚子 @阿豆 @小艾 @十七 都收到了，谢谢。有人来问就直接把人拉过来，我在这盯着。"]
    ],
    likes: ["柚子", "阿豆", "小艾", "十七", "Kain", "老K"]
  },
  {
    title: "刚下载，python -m impor 提示 No module named impor",
    author: "新来的", category: "求助",
    body: `照首页的命令做的：

\`\`\`
git clone https://github.com/Everett131113/impor-lang.git
cd impor-lang
python -m impor run hello.impor
\`\`\`

第三行报 No module named impor。我 python 是 3.9。`,
    replies: [
      ["站长", "八成是没在仓库根目录。\`cd impor-lang\` 之后 \`ls\` 一下，能看到 impor 文件夹才算对。\n\n还有一种可能：你装了两个 Python，pip 装到 A，命令跑的是 B。用 \`python -c \"import sys; print(sys.executable)\"\` 看一眼路径对不对得上。\n\n如果还是不行，回帖把完整报错贴上来（别只贴最后一行）。"],
      ["新来的", "是目录问题…我 cd 到桌面就跑了。现在好了，谢谢。"],
      ["Kain", "这个坑我第一天也踩了，建议首页把「必须在仓库根目录」写粗一点"]
    ],
    likes: ["Kain", "十七"]
  },
  {
    title: "想通了：字符串不能直接加数字，其实是在保护我",
    author: "小艾", category: "语法讨论",
    body: `之前发帖骂过这个设计（老帖还在，别删），现在我要自己打脸。

上周写了个把分数拼成一句话的东西，别的语言里 \`"得分" + 分\` 会自动变字符串，我打错了一个变量名，它照样不报错，跑出来是「得分90」看着挺对——但那个变量其实是字符串 "90 "，多了个空格我找了半小时。

在 Impor 里 \`"得分" + 分\` 直接报错，我当场就知道写错了。

多打四个字符 str()，换的是「错的东西不会安静地跑下去」。`,
    replies: [
      ["站长", "这条我截屏存了。当初这么设计就是被自己坑怕了。"],
      ["阿豆", "@小艾 欢迎加入理解派"],
      ["老K", "我还是觉得烦，但你说得有道理"]
    ],
    likes: ["站长", "阿豆", "老K", "十七"]
  }
];

const existing = await get("posts?select=id,title&limit=500");
const have = new Set(existing.map(p => p.title));
let added = 0, replied = 0, liked = 0;

for (const p of POSTS) {
  let id;
  if (have.has(p.title)) {
    id = existing.find(x => x.title === p.title).id;
  } else {
    const rows = await post("posts", { title: p.title, body: p.body, author: p.author, category: p.category });
    id = rows[0].id;
    added++;
    console.log("＋帖子", id, p.title);
  }
  const reps = await get("replies?select=author,body&post_id=eq." + id + "&limit=500");
  const hasRep = new Set(reps.filter(r => r.body !== LIKE_TAG).map(r => r.author + "|" + r.body.slice(0, 20)));
  const hasLike = new Set(reps.filter(r => r.body === LIKE_TAG).map(r => r.author));
  for (const [author, body] of p.replies || []) {
    if (hasRep.has(author + "|" + body.slice(0, 20))) continue;
    await post("replies", { post_id: id, author, body });
    replied++;
  }
  for (const who of p.likes || []) {
    if (hasLike.has(who)) continue;
    await post("replies", { post_id: id, author: who, body: LIKE_TAG });
    liked++;
  }
}

const all = await get("posts?select=id&limit=500");
const allRep = await get("replies?select=body&limit=5000");
console.log(`\n新帖 ${added} 篇，新回复 ${replied} 条，新点赞 ${liked} 个`);
console.log(`现在一共 ${all.length} 帖 / ${allRep.filter(r => r.body !== LIKE_TAG).length} 回复 / ${allRep.filter(r => r.body === LIKE_TAG).length} 赞`);