// 自动生成，别手改；源头是 samples.mjs
window.IMPOR_SAMPLES = [
 {
  "id": 1,
  "cat": "入门",
  "title": "你好，Impor",
  "tip": "最少的代码，先让屏幕上出现中文。",
  "code": "print(\"你好，Impor\")\nprint(\"这是我用 Impor 写的第一行代码\")"
 },
 {
  "id": 2,
  "cat": "入门",
  "title": "变量与类型",
  "tip": "var 可改、const 不可改；type_of 看类型。",
  "code": "var 名字 = \"阿豆\"\nvar 年龄 = 14\nconst 语言 = \"Impor\"\n\nprint(名字, 年龄, 语言)\nprint(type_of(年龄), type_of(名字))"
 },
 {
  "id": 3,
  "cat": "入门",
  "title": "四则运算",
  "tip": "除法得到小数，取余用 %。",
  "code": "var a = 17\nvar b = 5\n\nprint(\"和\", a + b)\nprint(\"差\", a - b)\nprint(\"积\", a * b)\nprint(\"商\", a / b)\nprint(\"整数商\", int(a / b))\nprint(\"余数\", a % b)"
 },
 {
  "id": 4,
  "cat": "入门",
  "title": "温度换算表",
  "tip": "函数 + 数组遍历，一行一个温度。",
  "code": "def 摄氏转华氏(c) {\n    return c * 9 / 5 + 32\n}\n\nfor c in [-10, 0, 25, 37, 100] {\n    print(str(c) + \" 摄氏度 = \" + str(摄氏转华氏(c)) + \" 华氏度\")\n}"
 },
 {
  "id": 5,
  "cat": "入门",
  "title": "奇偶判断",
  "tip": "if / else 的基本形状，注意代码块用 { }。",
  "code": "for n in [1, 2, 7, 8, 13] {\n    if n % 2 == 0 {\n        print(str(n) + \" 是偶数\")\n    } else {\n        print(str(n) + \" 是奇数\")\n    }\n}"
 },
 {
  "id": 6,
  "cat": "入门",
  "title": "九九乘法表",
  "tip": "两层循环拼字符串，注意数字要先 str()。",
  "code": "for i in range(1, 10) {\n    var line = \"\"\n    for j in range(1, i + 1) {\n        line = line + str(j) + \"x\" + str(i) + \"=\" + str(i * j) + \"  \"\n    }\n    print(line)\n}"
 },
 {
  "id": 7,
  "cat": "入门",
  "title": "求最大和最小",
  "tip": "先把第一个当擂主，再逐个挑战。",
  "code": "var nums = [12, 5, 33, 7, 19]\n\nvar big = nums[0]\nvar small = nums[0]\n\nfor n in nums {\n    if n > big {\n        big = n\n    }\n    if n < small {\n        small = n\n    }\n}\n\nprint(\"最大\", big, \"最小\", small)"
 },
 {
  "id": 8,
  "cat": "入门",
  "title": "总分与平均分",
  "tip": "累加器模式：一个变量从 0 开始往上加。",
  "code": "var scores = [88, 92, 77, 95, 61]\nvar total = 0\n\nfor s in scores {\n    total = total + s\n}\n\nprint(\"总分\", total)\nprint(\"平均\", total / len(scores))\nprint(\"最高\", max_arr(scores), \"最低\", min_arr(scores))"
 },
 {
  "id": 9,
  "cat": "字符串",
  "title": "反转字符串",
  "tip": "把字符一个个往前面贴，就读反了。",
  "code": "var s = \"Impor 很好玩\"\nvar out = \"\"\n\nfor i in range(len(s)) {\n    out = s[i] + out\n}\n\nprint(out)"
 },
 {
  "id": 10,
  "cat": "字符串",
  "title": "回文判断",
  "tip": "反转之后和原文比较，一样就是回文。",
  "code": "def 是回文(s) {\n    var t = \"\"\n    for i in range(len(s)) {\n        t = s[i] + t\n    }\n    return t == s\n}\n\nprint(是回文(\"上海自来水来自海上\"))\nprint(是回文(\"Impor\"))\nprint(是回文(\"abba\"))"
 },
 {
  "id": 11,
  "cat": "字符串",
  "title": "每个字出现几次",
  "tip": "用字典记次数，字符串用 strcount 数。",
  "code": "var s = \"语言是自己写的语言\"\nvar seen = {}\n\nfor i in range(len(s)) {\n    var ch = s[i]\n    seen[ch] = strcount(s, ch)\n}\n\nfor k in seen {\n    print(k, seen[k])\n}"
 },
 {
  "id": 12,
  "cat": "字符串",
  "title": "大小写转换",
  "tip": "upper / lower 一行搞定。",
  "code": "var s = \"Hello Impor\"\nprint(upper(s))\nprint(lower(s))\nprint(upper(s) == \"HELLO IMPOR\")"
 },
 {
  "id": 13,
  "cat": "字符串",
  "title": "数一句话里有几个词",
  "tip": "strsplit 按空格切开，数组长度就是词数。",
  "code": "var s = \"一句话 里有 好几个 词\"\nvar parts = strsplit(s, \" \")\n\nprint(\"词数\", len(parts))\nfor w in parts {\n    print(\"·\", w)\n}"
 },
 {
  "id": 14,
  "cat": "字符串",
  "title": "每个词首字母大写",
  "tip": "strcut 切出来的第一个字母转大写再接回去。",
  "code": "def 首字母大写(s) {\n    var words = strsplit(s, \" \")\n    var out = []\n    for w in words {\n        if len(w) == 0 {\n            out.append(w)\n        } else {\n            out.append(upper(strcut(w, 0, 1)) + strcut(w, 1, len(w)))\n        }\n    }\n    return strjoin(out, \" \")\n}\n\nprint(首字母大写(\"impor is a small language\"))"
 },
 {
  "id": 15,
  "cat": "字符串",
  "title": "替换敏感词",
  "tip": "strreplace 一次换掉所有匹配。",
  "code": "var 原文 = \"这道题真笨蛋，笨蛋才会这么写\"\nvar 干净 = strreplace(原文, \"笨蛋\", \"***\")\nprint(干净)"
 },
 {
  "id": 16,
  "cat": "字符串",
  "title": "凯撒密码",
  "tip": "ord 取码点、chr 还原，加几就是往后挪几位。",
  "code": "def 加密(s, k) {\n    var out = \"\"\n    for i in range(len(s)) {\n        out = out + chr(ord(s[i]) + k)\n    }\n    return out\n}\n\nvar 密文 = 加密(\"Impor\", 3)\nprint(\"密文\", 密文)\nprint(\"还原\", 加密(密文, -3))"
 },
 {
  "id": 17,
  "cat": "字符串",
  "title": "数英文字母里的元音",
  "tip": "strfind 找得到返回位置，找不到返回 -1。",
  "code": "var s = \"programming is fun\"\nvar vowels = \"aeiou\"\nvar n = 0\n\nfor i in range(len(s)) {\n    if strfind(vowels, s[i]) >= 0 {\n        n = n + 1\n    }\n}\n\nprint(\"元音个数\", n)"
 },
 {
  "id": 18,
  "cat": "字符串",
  "title": "编号补零",
  "tip": "strpad 往左补零，文件序列号常用。",
  "code": "for i in [7, 42, 365, 1024] {\n    print(strpad(str(i), 5, \"0\"))\n}"
 },
 {
  "id": 19,
  "cat": "列表",
  "title": "冒泡排序",
  "tip": "相邻两个比大小，大的往后挪，跑完 n 轮就整齐了。",
  "code": "var a = [5, 2, 9, 1, 7, 3]\nvar n = len(a)\n\nfor i in range(n) {\n    for j in range(n - 1 - i) {\n        if a[j] > a[j + 1] {\n            var t = a[j]\n            a[j] = a[j + 1]\n            a[j + 1] = t\n        }\n    }\n}\n\nprint(a)"
 },
 {
  "id": 20,
  "cat": "列表",
  "title": "选择排序",
  "tip": "每轮找出剩下部分里最小的，换到前面。",
  "code": "var a = [64, 25, 12, 22, 11]\nvar n = len(a)\n\nfor i in range(n) {\n    var k = i\n    for j in range(i + 1, n) {\n        if a[j] < a[k] {\n            k = j\n        }\n    }\n    var t = a[i]\n    a[i] = a[k]\n    a[k] = t\n}\n\nprint(a)"
 },
 {
  "id": 21,
  "cat": "列表",
  "title": "查找某个数在第几个",
  "tip": "找到就立刻 return，找不到最后返回 -1。",
  "code": "def 找(a, x) {\n    for i in range(len(a)) {\n        if a[i] == x {\n            return i\n        }\n    }\n    return -1\n}\n\nvar nums = [4, 8, 15, 16, 23, 42]\nprint(\"15 在第\", 找(nums, 15), \"个（从 0 数）\")\nprint(\"99 在第\", 找(nums, 99), \"个\")"
 },
 {
  "id": 22,
  "cat": "列表",
  "title": "数组去重",
  "tip": "arrcount 判断有没有出现过，出现过就跳过。",
  "code": "var a = [1, 2, 2, 3, 1, 4, 4, 4, 5]\nvar out = []\n\nfor x in a {\n    if arrcount(out, x) == 0 {\n        out.append(x)\n    }\n}\n\nprint(\"原数组\", a)\nprint(\"去重后\", out)"
 },
 {
  "id": 23,
  "cat": "列表",
  "title": "数组反转（不自己写循环）",
  "tip": "arrrev 返回新数组，原数组不动。",
  "code": "var a = [1, 2, 3, 4, 5]\nvar b = arrrev(a)\n\nprint(\"原数组\", a)\nprint(\"反转后\", b)\nprint(\"arrrev 不改原数组，这点和 sort 一样\")"
 },
 {
  "id": 24,
  "cat": "列表",
  "title": "最大差值",
  "tip": "找出数组里最大和最小，差值就是答案。",
  "code": "var prices = [12, 7, 25, 3, 18]\n\nvar lo = prices[0]\nvar hi = prices[0]\n\nfor p in prices {\n    if p < lo {\n        lo = p\n    }\n    if p > hi {\n        hi = p\n    }\n}\n\nprint(\"最低\", lo, \"最高\", hi, \"差\", hi - lo)"
 },
 {
  "id": 25,
  "cat": "列表",
  "title": "矩阵转置",
  "tip": "二维数组就是一层的每个元素还是数组。",
  "code": "var m = [[1, 2, 3], [4, 5, 6]]\nvar t = []\n\nfor j in range(3) {\n    var row = []\n    for i in range(2) {\n        row.append(m[i][j])\n    }\n    t.append(row)\n}\n\nprint(\"原矩阵\", m)\nprint(\"转置后\", t)"
 },
 {
  "id": 26,
  "cat": "列表",
  "title": "合并两个有序数组",
  "tip": "经典的归并一步：谁小先放谁。",
  "code": "var a = [1, 4, 9]\nvar b = [2, 3, 10, 12]\nvar out = []\n\nvar i = 0\nvar j = 0\n\nwhile i < len(a) and j < len(b) {\n    if a[i] <= b[j] {\n        out.append(a[i])\n        i = i + 1\n    } else {\n        out.append(b[j])\n        j = j + 1\n    }\n}\n\nwhile i < len(a) {\n    out.append(a[i])\n    i = i + 1\n}\n\nwhile j < len(b) {\n    out.append(b[j])\n    j = j + 1\n}\n\nprint(out)"
 },
 {
  "id": 27,
  "cat": "列表",
  "title": "把 0 全部挪到末尾",
  "tip": "先收非零，再把 0 补回去。",
  "code": "var a = [0, 3, 0, 8, 0, 1]\nvar out = []\nvar zeros = 0\n\nfor x in a {\n    if x == 0 {\n        zeros = zeros + 1\n    } else {\n        out.append(x)\n    }\n}\n\nfor i in range(zeros) {\n    out.append(0)\n}\n\nprint(out)"
 },
 {
  "id": 28,
  "cat": "列表",
  "title": "用内建函数求和",
  "tip": "sum_arr / arrsort 都在内建里，别重复造轮子。",
  "code": "var a = [7, 3, 11, 2]\n\nprint(\"原数组\", a)\nprint(\"和\", sum_arr(a))\nprint(\"排序后\", arrsort(a))\nprint(\"最大\", max_arr(a), \"最小\", min_arr(a))\nprint(\"有几个 2\", arrcount(a, 2))"
 },
 {
  "id": 29,
  "cat": "字典",
  "title": "词频统计",
  "tip": "切词之后按词计数，再排个序看谁最多。",
  "code": "var text = \"代码 写 代码 跑 代码 错 代码\"\nvar words = strsplit(text, \" \")\nvar cnt = {}\n\nfor w in words {\n    if arrcount(strsplit(strjoin(seen_keys(cnt), \" \"), \" \"), w) == 0 {\n        cnt[w] = 1\n    } else {\n        cnt[w] = cnt[w] + 1\n    }\n}\n\nfor k in cnt {\n    print(k, cnt[k])\n}\n\ndef seen_keys(d) {\n    var ks = []\n    for k in d {\n        ks.append(k)\n    }\n    return ks\n}"
 },
 {
  "id": 30,
  "cat": "字典",
  "title": "学生成绩单",
  "tip": "字典存名字查分，数组存顺序。",
  "code": "var 分数 = {\"阿豆\": 92, \"小艾\": 88, \"十七\": 75}\nvar 名单 = [\"阿豆\", \"小艾\", \"十七\"]\n\nvar total = 0\nfor name in 名单 {\n    print(name, 分数[name])\n    total = total + 分数[name]\n}\n\nprint(\"平均\", total / len(名单))"
 },
 {
  "id": 31,
  "cat": "字典",
  "title": "电话簿",
  "tip": "查人给号，查不到给一句人话。",
  "code": "var 电话 = {\"小明\": \"138-0000-1111\", \"小红\": \"139-2222-3333\"}\n\ndef 查(名字) {\n    if arrcount(keys_of(电话), 名字) > 0 {\n        return 电话[名字]\n    }\n    return \"查无此人\"\n}\n\ndef keys_of(d) {\n    var ks = []\n    for k in d {\n        ks.append(k)\n    }\n    return ks\n}\n\nprint(\"小明 ->\", 查(\"小明\"))\nprint(\"小刚 ->\", 查(\"小刚\"))"
 },
 {
  "id": 32,
  "cat": "字典",
  "title": "按字母顺序输出字典",
  "tip": "先把键取成数组，arrsort 之后再挨个取值。",
  "code": "var 库存 = {\"苹果\": 12, \"香蕉\": 5, \"橙子\": 8}\nvar ks = []\n\nfor k in 库存 {\n    ks.append(k)\n}\n\nvar 排好的 = arrsort(ks)\nfor k in 排好的 {\n    print(k, 库存[k])\n}"
 },
 {
  "id": 33,
  "cat": "字典",
  "title": "按类别计数",
  "tip": "统计「每种各几个」是字典最拿手的活。",
  "code": "var 记录 = [\"吃饭\", \"写码\", \"吃饭\", \"睡觉\", \"写码\", \"吃饭\"]\nvar cnt = {}\n\nfor x in 记录 {\n    if arrcount(keys_list(cnt), x) == 0 {\n        cnt[x] = 1\n    } else {\n        cnt[x] = cnt[x] + 1\n    }\n}\n\ndef keys_list(d) {\n    var ks = []\n    for k in d {\n        ks.append(k)\n    }\n    return ks\n}\n\nfor k in cnt {\n    print(k, cnt[k], \"次\")\n}"
 },
 {
  "id": 34,
  "cat": "字典",
  "title": "简易缓存",
  "tip": "算过就存起来，第二次直接用。",
  "code": "var 缓存 = {}\nvar 命中 = 0\nvar 未命中 = 0\n\ndef 平方(n) {\n    var key = str(n)\n    if arrcount(键(缓存), key) > 0 {\n        命中 = 命中 + 1\n        return 缓存[key]\n    }\n    未命中 = 未命中 + 1\n    var v = n * n\n    缓存[key] = v\n    return v\n}\n\ndef 键(d) {\n    var ks = []\n    for k in d {\n        ks.append(k)\n    }\n    return ks\n}\n\nfor n in [3, 4, 3, 5, 4, 3] {\n    print(\"平方\", n, \"=\", 平方(n))\n}\n\nprint(\"命中\", 命中, \"未命中\", 未命中)"
 },
 {
  "id": 35,
  "cat": "函数与递归",
  "title": "递归求阶乘",
  "tip": "递归要有出口：n 小于等于 1 时直接返回 1。",
  "code": "def 阶乘(n) {\n    if n <= 1 {\n        return 1\n    }\n    return n * 阶乘(n - 1)\n}\n\nfor n in [1, 3, 5, 10] {\n    print(str(n) + \"! = \" + str(阶乘(n)))\n}"
 },
 {
  "id": 36,
  "cat": "函数与递归",
  "title": "斐波那契（递归版）",
  "tip": "同一个写法，n 大了会很慢，可以对比 id 37。",
  "code": "def fib(n) {\n    if n < 2 {\n        return n\n    }\n    return fib(n - 1) + fib(n - 2)\n}\n\nfor i in range(12) {\n    print(\"fib(\" + str(i) + \") =\", fib(i))\n}"
 },
 {
  "id": 37,
  "cat": "函数与递归",
  "title": "汉诺塔",
  "tip": "三步走：搬走上面一摞、动最底下、把一摞搬回来。",
  "code": "var 步数 = 0\n\ndef 搬(n, 从, 到, 借) {\n    if n == 0 {\n        return\n    }\n    搬(n - 1, 从, 借, 到)\n    步数 = 步数 + 1\n    print(\"第 \" + str(步数) + \" 步：\" + 从 + \" -> \" + 到)\n    搬(n - 1, 借, 到, 从)\n}\n\n搬(3, \"A\", \"C\", \"B\")\nprint(\"一共\", 步数, \"步\")"
 },
 {
  "id": 38,
  "cat": "函数与递归",
  "title": "二分查找",
  "tip": "每次砍一半，20 个数最多找 5 次。",
  "code": "def 二分(a, x) {\n    var lo = 0\n    var hi = len(a) - 1\n    while lo <= hi {\n        var mid = int((lo + hi) / 2)\n        if a[mid] == x {\n            return mid\n        }\n        if a[mid] < x {\n            lo = mid + 1\n        } else {\n            hi = mid - 1\n        }\n    }\n    return -1\n}\n\nvar a = [1, 3, 5, 7, 9, 11, 13, 15]\nprint(\"7 在\", 二分(a, 7))\nprint(\"8 在\", 二分(a, 8))"
 },
 {
  "id": 39,
  "cat": "函数与递归",
  "title": "最大公约数",
  "tip": "辗转相除：把除数当被除数，余数当除数。",
  "code": "def 最大公约数(a, b) {\n    while b != 0 {\n        var t = b\n        b = a % b\n        a = t\n    }\n    return a\n}\n\nprint(最大公约数(48, 18))\nprint(最大公约数(1071, 462))\nprint(\"最小公倍数 12,18 =\", 12 * 18 / 最大公约数(12, 18))"
 },
 {
  "id": 40,
  "cat": "函数与递归",
  "title": "快速幂",
  "tip": "指数每次砍半，2 的 30 次方也不用算 30 次。",
  "code": "def 快速幂(base, e) {\n    var r = 1\n    while e > 0 {\n        if e % 2 == 1 {\n            r = r * base\n        }\n        base = base * base\n        e = int(e / 2)\n    }\n    return r\n}\n\nprint(快速幂(2, 10))\nprint(快速幂(2, 30))\nprint(快速幂(3, 5))"
 },
 {
  "id": 41,
  "cat": "数学与算法",
  "title": "100 以内的素数",
  "tip": "试除到平方根就够了，别除到 n。",
  "code": "def 是素数(n) {\n    if n < 2 {\n        return false\n    }\n    var i = 2\n    while i * i <= n {\n        if n % i == 0 {\n            return false\n        }\n        i = i + 1\n    }\n    return true\n}\n\nvar out = []\nfor n in range(2, 101) {\n    if 是素数(n) {\n        out.append(n)\n    }\n}\n\nprint(\"一共\", len(out), \"个\")\nprint(out)"
 },
 {
  "id": 42,
  "cat": "数学与算法",
  "title": "水仙花数",
  "tip": "三位数，各位立方和等于自己。",
  "code": "var out = []\n\nfor n in range(100, 1000) {\n    var a = int(n / 100)\n    var b = int(n / 10) % 10\n    var c = n % 10\n    if a * a * a + b * b * b + c * c * c == n {\n        out.append(n)\n    }\n}\n\nprint(\"三位水仙花数：\", out)"
 },
 {
  "id": 43,
  "cat": "数学与算法",
  "title": "斐波那契（循环版，快得多）",
  "tip": "只留前两项，一遍扫完，n 多大都不卡。",
  "code": "def fib(n) {\n    var a = 0\n    var b = 1\n    for i in range(n) {\n        var t = a + b\n        a = b\n        b = t\n    }\n    return a\n}\n\nfor i in [10, 20, 50, 80] {\n    print(\"fib(\" + str(i) + \") =\", fib(i))\n}"
 },
 {
  "id": 44,
  "cat": "数学与算法",
  "title": "十进制转二进制",
  "tip": "除 2 取余，倒着读。",
  "code": "def 转二进制(n) {\n    if n == 0 {\n        return \"0\"\n    }\n    var s = \"\"\n    while n > 0 {\n        s = str(n % 2) + s\n        n = int(n / 2)\n    }\n    return s\n}\n\nfor n in [0, 5, 10, 42, 255, 1024] {\n    print(str(n) + \" -> \" + 转二进制(n))\n}"
 },
 {
  "id": 45,
  "cat": "数学与算法",
  "title": "用莱布尼茨公式估圆周率",
  "tip": "项越多越准，可以看到误差怎么收敛。",
  "code": "var pi4 = 0.0\nvar sign = 1.0\n\nfor i in range(200000) {\n    pi4 = pi4 + sign / (2 * i + 1)\n    sign = -sign\n}\n\nprint(\"π ≈\", pi4 * 4)"
 },
 {
  "id": 46,
  "cat": "数学与算法",
  "title": "找完全数",
  "tip": "真因子之和等于自己，比如 6 = 1+2+3。",
  "code": "def 是完全数(n) {\n    var s = 0\n    for i in range(1, n) {\n        if n % i == 0 {\n            s = s + i\n        }\n    }\n    return s == n\n}\n\nvar out = []\nfor n in range(2, 10000) {\n    if 是完全数(n) {\n        out.append(n)\n    }\n}\n\nprint(\"10000 以内的完全数：\", out)"
 },
 {
  "id": 47,
  "cat": "趣味模拟",
  "title": "报数退圈（约瑟夫问题）",
  "tip": "一圈人报到 3 就出局，看谁最后留下。",
  "code": "var 人 = []\nfor i in range(1, 11) {\n    人.append(i)\n}\n\nvar idx = 0\nwhile len(人) > 1 {\n    idx = (idx + 2) % len(人)\n    var 出局 = 人[idx]\n    var 剩下 = []\n    for i in range(len(人)) {\n        if i != idx {\n            剩下.append(人[i])\n        }\n    }\n    人 = 剩下\n    if idx >= len(人) {\n        idx = 0\n    }\n    print(\"出局\", 出局, \"剩\", len(人), \"人\")\n}\n\nprint(\"最后留下的是\", 人[0], \"号\")"
 },
 {
  "id": 48,
  "cat": "趣味模拟",
  "title": "猜数字（电脑自己跟自己玩）",
  "tip": "seed 固定随机种子，每次跑结果一样，方便对答案。",
  "code": "seed(2026)\n\nvar 答案 = randi(1, 100)\nvar lo = 1\nvar hi = 100\nvar 次数 = 0\n\nwhile true {\n    次数 = 次数 + 1\n    var 猜 = int((lo + hi) / 2)\n    if 猜 == 答案 {\n        print(\"猜中了：\" + str(答案) + \"，用了 \" + str(次数) + \" 次\")\n        break\n    } else if 猜 < 答案 {\n        lo = 猜 + 1\n    } else {\n        hi = 猜 - 1\n    }\n}"
 },
 {
  "id": 49,
  "cat": "趣味模拟",
  "title": "生命游戏走一步",
  "tip": "康威生命游戏：邻居太少会死，太多也会死。",
  "code": "var 盘 = [\n    [0, 1, 0],\n    [0, 1, 0],\n    [0, 1, 0]\n]\n\nvar 新盘 = []\n\nfor i in range(3) {\n    var row = []\n    for j in range(3) {\n        var 邻居 = 0\n        for di in [-1, 0, 1] {\n            for dj in [-1, 0, 1] {\n                if di != 0 or dj != 0 {\n                    var x = i + di\n                    var y = j + dj\n                    if x >= 0 and x < 3 and y >= 0 and y < 3 {\n                        邻居 = 邻居 + 盘[x][y]\n                    }\n                }\n            }\n        }\n        if 盘[i][j] == 1 {\n            if 邻居 == 2 or 邻居 == 3 {\n                row.append(1)\n            } else {\n                row.append(0)\n            }\n        } else {\n            if 邻居 == 3 {\n                row.append(1)\n            } else {\n                row.append(0)\n            }\n        }\n    }\n    新盘.append(row)\n}\n\nprint(\"原来：\", 盘)\nprint(\"一步后：\", 新盘)"
 },
 {
  "id": 50,
  "cat": "趣味模拟",
  "title": "分数转等级",
  "tip": "else if 串起来就是分段判断。",
  "code": "def 等级(分) {\n    if 分 >= 90 {\n        return \"A\"\n    } else if 分 >= 80 {\n        return \"B\"\n    } else if 分 >= 70 {\n        return \"C\"\n    } else if 分 >= 60 {\n        return \"D\"\n    } else {\n        return \"E\"\n    }\n}\n\nfor s in [100, 92, 85, 78, 61, 40] {\n    print(str(s) + \" 分 -> \" + 等级(s))\n}"
 }
];
