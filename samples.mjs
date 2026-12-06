// 50 个可以直接拷出来跑的 Impor 程序
// 每个都用真解释器跑过：node test-samples.mjs
export const SAMPLES = [
  // ---------------- 入门 ----------------
  {
    id: 1, cat: "入门", title: "你好，Impor",
    tip: "最少的代码，先让屏幕上出现中文。",
    code: `print("你好，Impor")
print("这是我用 Impor 写的第一行代码")`,
  },
  {
    id: 2, cat: "入门", title: "变量与类型",
    tip: "var 可改、const 不可改；type_of 看类型。",
    code: `var 名字 = "阿豆"
var 年龄 = 14
const 语言 = "Impor"

print(名字, 年龄, 语言)
print(type_of(年龄), type_of(名字))`,
  },
  {
    id: 3, cat: "入门", title: "四则运算",
    tip: "除法得到小数，取余用 %。",
    code: `var a = 17
var b = 5

print("和", a + b)
print("差", a - b)
print("积", a * b)
print("商", a / b)
print("整数商", int(a / b))
print("余数", a % b)`,
  },
  {
    id: 4, cat: "入门", title: "温度换算表",
    tip: "函数 + 数组遍历，一行一个温度。",
    code: `def 摄氏转华氏(c) {
    return c * 9 / 5 + 32
}

for c in [-10, 0, 25, 37, 100] {
    print(str(c) + " 摄氏度 = " + str(摄氏转华氏(c)) + " 华氏度")
}`,
  },
  {
    id: 5, cat: "入门", title: "奇偶判断",
    tip: "if / else 的基本形状，注意代码块用 { }。",
    code: `for n in [1, 2, 7, 8, 13] {
    if n % 2 == 0 {
        print(str(n) + " 是偶数")
    } else {
        print(str(n) + " 是奇数")
    }
}`,
  },
  {
    id: 6, cat: "入门", title: "九九乘法表",
    tip: "两层循环拼字符串，注意数字要先 str()。",
    code: `for i in range(1, 10) {
    var line = ""
    for j in range(1, i + 1) {
        line = line + str(j) + "x" + str(i) + "=" + str(i * j) + "  "
    }
    print(line)
}`,
  },
  {
    id: 7, cat: "入门", title: "求最大和最小",
    tip: "先把第一个当擂主，再逐个挑战。",
    code: `var nums = [12, 5, 33, 7, 19]

var big = nums[0]
var small = nums[0]

for n in nums {
    if n > big {
        big = n
    }
    if n < small {
        small = n
    }
}

print("最大", big, "最小", small)`,
  },
  {
    id: 8, cat: "入门", title: "总分与平均分",
    tip: "累加器模式：一个变量从 0 开始往上加。",
    code: `var scores = [88, 92, 77, 95, 61]
var total = 0

for s in scores {
    total = total + s
}

print("总分", total)
print("平均", total / len(scores))
print("最高", max_arr(scores), "最低", min_arr(scores))`,
  },

  // ---------------- 字符串 ----------------
  {
    id: 9, cat: "字符串", title: "反转字符串",
    tip: "把字符一个个往前面贴，就读反了。",
    code: `var s = "Impor 很好玩"
var out = ""

for i in range(len(s)) {
    out = s[i] + out
}

print(out)`,
  },
  {
    id: 10, cat: "字符串", title: "回文判断",
    tip: "反转之后和原文比较，一样就是回文。",
    code: `def 是回文(s) {
    var t = ""
    for i in range(len(s)) {
        t = s[i] + t
    }
    return t == s
}

print(是回文("上海自来水来自海上"))
print(是回文("Impor"))
print(是回文("abba"))`,
  },
  {
    id: 11, cat: "字符串", title: "每个字出现几次",
    tip: "用字典记次数，字符串用 strcount 数。",
    code: `var s = "语言是自己写的语言"
var seen = {}

for i in range(len(s)) {
    var ch = s[i]
    seen[ch] = strcount(s, ch)
}

for k in seen {
    print(k, seen[k])
}`,
  },
  {
    id: 12, cat: "字符串", title: "大小写转换",
    tip: "upper / lower 一行搞定。",
    code: `var s = "Hello Impor"
print(upper(s))
print(lower(s))
print(upper(s) == "HELLO IMPOR")`,
  },
  {
    id: 13, cat: "字符串", title: "数一句话里有几个词",
    tip: "strsplit 按空格切开，数组长度就是词数。",
    code: `var s = "一句话 里有 好几个 词"
var parts = strsplit(s, " ")

print("词数", len(parts))
for w in parts {
    print("·", w)
}`,
  },
  {
    id: 14, cat: "字符串", title: "每个词首字母大写",
    tip: "strcut 切出来的第一个字母转大写再接回去。",
    code: `def 首字母大写(s) {
    var words = strsplit(s, " ")
    var out = []
    for w in words {
        if len(w) == 0 {
            out.append(w)
        } else {
            out.append(upper(strcut(w, 0, 1)) + strcut(w, 1, len(w)))
        }
    }
    return strjoin(out, " ")
}

print(首字母大写("impor is a small language"))`,
  },
  {
    id: 15, cat: "字符串", title: "替换敏感词",
    tip: "strreplace 一次换掉所有匹配。",
    code: `var 原文 = "这道题真笨蛋，笨蛋才会这么写"
var 干净 = strreplace(原文, "笨蛋", "***")
print(干净)`,
  },
  {
    id: 16, cat: "字符串", title: "凯撒密码",
    tip: "ord 取码点、chr 还原，加几就是往后挪几位。",
    code: `def 加密(s, k) {
    var out = ""
    for i in range(len(s)) {
        out = out + chr(ord(s[i]) + k)
    }
    return out
}

var 密文 = 加密("Impor", 3)
print("密文", 密文)
print("还原", 加密(密文, -3))`,
  },
  {
    id: 17, cat: "字符串", title: "数英文字母里的元音",
    tip: "strfind 找得到返回位置，找不到返回 -1。",
    code: `var s = "programming is fun"
var vowels = "aeiou"
var n = 0

for i in range(len(s)) {
    if strfind(vowels, s[i]) >= 0 {
        n = n + 1
    }
}

print("元音个数", n)`,
  },
  {
    id: 18, cat: "字符串", title: "编号补零",
    tip: "strpad 往左补零，文件序列号常用。",
    code: `for i in [7, 42, 365, 1024] {
    print(strpad(str(i), 5, "0"))
}`,
  },

  // ---------------- 列表 ----------------
  {
    id: 19, cat: "列表", title: "冒泡排序",
    tip: "相邻两个比大小，大的往后挪，跑完 n 轮就整齐了。",
    code: `var a = [5, 2, 9, 1, 7, 3]
var n = len(a)

for i in range(n) {
    for j in range(n - 1 - i) {
        if a[j] > a[j + 1] {
            var t = a[j]
            a[j] = a[j + 1]
            a[j + 1] = t
        }
    }
}

print(a)`,
  },
  {
    id: 20, cat: "列表", title: "选择排序",
    tip: "每轮找出剩下部分里最小的，换到前面。",
    code: `var a = [64, 25, 12, 22, 11]
var n = len(a)

for i in range(n) {
    var k = i
    for j in range(i + 1, n) {
        if a[j] < a[k] {
            k = j
        }
    }
    var t = a[i]
    a[i] = a[k]
    a[k] = t
}

print(a)`,
  },
  {
    id: 21, cat: "列表", title: "查找某个数在第几个",
    tip: "找到就立刻 return，找不到最后返回 -1。",
    code: `def 找(a, x) {
    for i in range(len(a)) {
        if a[i] == x {
            return i
        }
    }
    return -1
}

var nums = [4, 8, 15, 16, 23, 42]
print("15 在第", 找(nums, 15), "个（从 0 数）")
print("99 在第", 找(nums, 99), "个")`,
  },
  {
    id: 22, cat: "列表", title: "数组去重",
    tip: "arrcount 判断有没有出现过，出现过就跳过。",
    code: `var a = [1, 2, 2, 3, 1, 4, 4, 4, 5]
var out = []

for x in a {
    if arrcount(out, x) == 0 {
        out.append(x)
    }
}

print("原数组", a)
print("去重后", out)`,
  },
  {
    id: 23, cat: "列表", title: "数组反转（不自己写循环）",
    tip: "arrrev 返回新数组，原数组不动。",
    code: `var a = [1, 2, 3, 4, 5]
var b = arrrev(a)

print("原数组", a)
print("反转后", b)
print("arrrev 不改原数组，这点和 sort 一样")`,
  },
  {
    id: 24, cat: "列表", title: "最大差值",
    tip: "找出数组里最大和最小，差值就是答案。",
    code: `var prices = [12, 7, 25, 3, 18]

var lo = prices[0]
var hi = prices[0]

for p in prices {
    if p < lo {
        lo = p
    }
    if p > hi {
        hi = p
    }
}

print("最低", lo, "最高", hi, "差", hi - lo)`,
  },
  {
    id: 25, cat: "列表", title: "矩阵转置",
    tip: "二维数组就是一层的每个元素还是数组。",
    code: `var m = [[1, 2, 3], [4, 5, 6]]
var t = []

for j in range(3) {
    var row = []
    for i in range(2) {
        row.append(m[i][j])
    }
    t.append(row)
}

print("原矩阵", m)
print("转置后", t)`,
  },
  {
    id: 26, cat: "列表", title: "合并两个有序数组",
    tip: "经典的归并一步：谁小先放谁。",
    code: `var a = [1, 4, 9]
var b = [2, 3, 10, 12]
var out = []

var i = 0
var j = 0

while i < len(a) and j < len(b) {
    if a[i] <= b[j] {
        out.append(a[i])
        i = i + 1
    } else {
        out.append(b[j])
        j = j + 1
    }
}

while i < len(a) {
    out.append(a[i])
    i = i + 1
}

while j < len(b) {
    out.append(b[j])
    j = j + 1
}

print(out)`,
  },
  {
    id: 27, cat: "列表", title: "把 0 全部挪到末尾",
    tip: "先收非零，再把 0 补回去。",
    code: `var a = [0, 3, 0, 8, 0, 1]
var out = []
var zeros = 0

for x in a {
    if x == 0 {
        zeros = zeros + 1
    } else {
        out.append(x)
    }
}

for i in range(zeros) {
    out.append(0)
}

print(out)`,
  },
  {
    id: 28, cat: "列表", title: "用内建函数求和",
    tip: "sum_arr / arrsort 都在内建里，别重复造轮子。",
    code: `var a = [7, 3, 11, 2]

print("原数组", a)
print("和", sum_arr(a))
print("排序后", arrsort(a))
print("最大", max_arr(a), "最小", min_arr(a))
print("有几个 2", arrcount(a, 2))`,
  },

  // ---------------- 字典 ----------------
  {
    id: 29, cat: "字典", title: "词频统计",
    tip: "切词之后按词计数，再排个序看谁最多。",
    code: `var text = "代码 写 代码 跑 代码 错 代码"
var words = strsplit(text, " ")
var cnt = {}

for w in words {
    if arrcount(strsplit(strjoin(seen_keys(cnt), " "), " "), w) == 0 {
        cnt[w] = 1
    } else {
        cnt[w] = cnt[w] + 1
    }
}

for k in cnt {
    print(k, cnt[k])
}

def seen_keys(d) {
    var ks = []
    for k in d {
        ks.append(k)
    }
    return ks
}`,
  },
  {
    id: 30, cat: "字典", title: "学生成绩单",
    tip: "字典存名字查分，数组存顺序。",
    code: `var 分数 = {"阿豆": 92, "小艾": 88, "十七": 75}
var 名单 = ["阿豆", "小艾", "十七"]

var total = 0
for name in 名单 {
    print(name, 分数[name])
    total = total + 分数[name]
}

print("平均", total / len(名单))`,
  },
  {
    id: 31, cat: "字典", title: "电话簿",
    tip: "查人给号，查不到给一句人话。",
    code: `var 电话 = {"小明": "138-0000-1111", "小红": "139-2222-3333"}

def 查(名字) {
    if arrcount(keys_of(电话), 名字) > 0 {
        return 电话[名字]
    }
    return "查无此人"
}

def keys_of(d) {
    var ks = []
    for k in d {
        ks.append(k)
    }
    return ks
}

print("小明 ->", 查("小明"))
print("小刚 ->", 查("小刚"))`,
  },
  {
    id: 32, cat: "字典", title: "按字母顺序输出字典",
    tip: "先把键取成数组，arrsort 之后再挨个取值。",
    code: `var 库存 = {"苹果": 12, "香蕉": 5, "橙子": 8}
var ks = []

for k in 库存 {
    ks.append(k)
}

var 排好的 = arrsort(ks)
for k in 排好的 {
    print(k, 库存[k])
}`,
  },
  {
    id: 33, cat: "字典", title: "按类别计数",
    tip: "统计「每种各几个」是字典最拿手的活。",
    code: `var 记录 = ["吃饭", "写码", "吃饭", "睡觉", "写码", "吃饭"]
var cnt = {}

for x in 记录 {
    if arrcount(keys_list(cnt), x) == 0 {
        cnt[x] = 1
    } else {
        cnt[x] = cnt[x] + 1
    }
}

def keys_list(d) {
    var ks = []
    for k in d {
        ks.append(k)
    }
    return ks
}

for k in cnt {
    print(k, cnt[k], "次")
}`,
  },
  {
    id: 34, cat: "字典", title: "简易缓存",
    tip: "算过就存起来，第二次直接用。",
    code: `var 缓存 = {}
var 命中 = 0
var 未命中 = 0

def 平方(n) {
    var key = str(n)
    if arrcount(键(缓存), key) > 0 {
        命中 = 命中 + 1
        return 缓存[key]
    }
    未命中 = 未命中 + 1
    var v = n * n
    缓存[key] = v
    return v
}

def 键(d) {
    var ks = []
    for k in d {
        ks.append(k)
    }
    return ks
}

for n in [3, 4, 3, 5, 4, 3] {
    print("平方", n, "=", 平方(n))
}

print("命中", 命中, "未命中", 未命中)`,
  },

  // ---------------- 函数与递归 ----------------
  {
    id: 35, cat: "函数与递归", title: "递归求阶乘",
    tip: "递归要有出口：n 小于等于 1 时直接返回 1。",
    code: `def 阶乘(n) {
    if n <= 1 {
        return 1
    }
    return n * 阶乘(n - 1)
}

for n in [1, 3, 5, 10] {
    print(str(n) + "! = " + str(阶乘(n)))
}`,
  },
  {
    id: 36, cat: "函数与递归", title: "斐波那契（递归版）",
    tip: "同一个写法，n 大了会很慢，可以对比 id 37。",
    code: `def fib(n) {
    if n < 2 {
        return n
    }
    return fib(n - 1) + fib(n - 2)
}

for i in range(12) {
    print("fib(" + str(i) + ") =", fib(i))
}`,
  },
  {
    id: 37, cat: "函数与递归", title: "汉诺塔",
    tip: "三步走：搬走上面一摞、动最底下、把一摞搬回来。",
    code: `var 步数 = 0

def 搬(n, 从, 到, 借) {
    if n == 0 {
        return
    }
    搬(n - 1, 从, 借, 到)
    步数 = 步数 + 1
    print("第 " + str(步数) + " 步：" + 从 + " -> " + 到)
    搬(n - 1, 借, 到, 从)
}

搬(3, "A", "C", "B")
print("一共", 步数, "步")`,
  },
  {
    id: 38, cat: "函数与递归", title: "二分查找",
    tip: "每次砍一半，20 个数最多找 5 次。",
    code: `def 二分(a, x) {
    var lo = 0
    var hi = len(a) - 1
    while lo <= hi {
        var mid = int((lo + hi) / 2)
        if a[mid] == x {
            return mid
        }
        if a[mid] < x {
            lo = mid + 1
        } else {
            hi = mid - 1
        }
    }
    return -1
}

var a = [1, 3, 5, 7, 9, 11, 13, 15]
print("7 在", 二分(a, 7))
print("8 在", 二分(a, 8))`,
  },
  {
    id: 39, cat: "函数与递归", title: "最大公约数",
    tip: "辗转相除：把除数当被除数，余数当除数。",
    code: `def 最大公约数(a, b) {
    while b != 0 {
        var t = b
        b = a % b
        a = t
    }
    return a
}

print(最大公约数(48, 18))
print(最大公约数(1071, 462))
print("最小公倍数 12,18 =", 12 * 18 / 最大公约数(12, 18))`,
  },
  {
    id: 40, cat: "函数与递归", title: "快速幂",
    tip: "指数每次砍半，2 的 30 次方也不用算 30 次。",
    code: `def 快速幂(base, e) {
    var r = 1
    while e > 0 {
        if e % 2 == 1 {
            r = r * base
        }
        base = base * base
        e = int(e / 2)
    }
    return r
}

print(快速幂(2, 10))
print(快速幂(2, 30))
print(快速幂(3, 5))`,
  },

  // ---------------- 数学与算法 ----------------
  {
    id: 41, cat: "数学与算法", title: "100 以内的素数",
    tip: "试除到平方根就够了，别除到 n。",
    code: `def 是素数(n) {
    if n < 2 {
        return false
    }
    var i = 2
    while i * i <= n {
        if n % i == 0 {
            return false
        }
        i = i + 1
    }
    return true
}

var out = []
for n in range(2, 101) {
    if 是素数(n) {
        out.append(n)
    }
}

print("一共", len(out), "个")
print(out)`,
  },
  {
    id: 42, cat: "数学与算法", title: "水仙花数",
    tip: "三位数，各位立方和等于自己。",
    code: `var out = []

for n in range(100, 1000) {
    var a = int(n / 100)
    var b = int(n / 10) % 10
    var c = n % 10
    if a * a * a + b * b * b + c * c * c == n {
        out.append(n)
    }
}

print("三位水仙花数：", out)`,
  },
  {
    id: 43, cat: "数学与算法", title: "斐波那契（循环版，快得多）",
    tip: "只留前两项，一遍扫完，n 多大都不卡。",
    code: `def fib(n) {
    var a = 0
    var b = 1
    for i in range(n) {
        var t = a + b
        a = b
        b = t
    }
    return a
}

for i in [10, 20, 50, 80] {
    print("fib(" + str(i) + ") =", fib(i))
}`,
  },
  {
    id: 44, cat: "数学与算法", title: "十进制转二进制",
    tip: "除 2 取余，倒着读。",
    code: `def 转二进制(n) {
    if n == 0 {
        return "0"
    }
    var s = ""
    while n > 0 {
        s = str(n % 2) + s
        n = int(n / 2)
    }
    return s
}

for n in [0, 5, 10, 42, 255, 1024] {
    print(str(n) + " -> " + 转二进制(n))
}`,
  },
  {
    id: 45, cat: "数学与算法", title: "用莱布尼茨公式估圆周率",
    tip: "项越多越准，可以看到误差怎么收敛。",
    code: `var pi4 = 0.0
var sign = 1.0

for i in range(200000) {
    pi4 = pi4 + sign / (2 * i + 1)
    sign = -sign
}

print("π ≈", pi4 * 4)`,
  },
  {
    id: 46, cat: "数学与算法", title: "找完全数",
    tip: "真因子之和等于自己，比如 6 = 1+2+3。",
    code: `def 是完全数(n) {
    var s = 0
    for i in range(1, n) {
        if n % i == 0 {
            s = s + i
        }
    }
    return s == n
}

var out = []
for n in range(2, 10000) {
    if 是完全数(n) {
        out.append(n)
    }
}

print("10000 以内的完全数：", out)`,
  },

  // ---------------- 趣味模拟 ----------------
  {
    id: 47, cat: "趣味模拟", title: "报数退圈（约瑟夫问题）",
    tip: "一圈人报到 3 就出局，看谁最后留下。",
    code: `var 人 = []
for i in range(1, 11) {
    人.append(i)
}

var idx = 0
while len(人) > 1 {
    idx = (idx + 2) % len(人)
    var 出局 = 人[idx]
    var 剩下 = []
    for i in range(len(人)) {
        if i != idx {
            剩下.append(人[i])
        }
    }
    人 = 剩下
    if idx >= len(人) {
        idx = 0
    }
    print("出局", 出局, "剩", len(人), "人")
}

print("最后留下的是", 人[0], "号")`,
  },
  {
    id: 48, cat: "趣味模拟", title: "猜数字（电脑自己跟自己玩）",
    tip: "seed 固定随机种子，每次跑结果一样，方便对答案。",
    code: `seed(2026)

var 答案 = randi(1, 100)
var lo = 1
var hi = 100
var 次数 = 0

while true {
    次数 = 次数 + 1
    var 猜 = int((lo + hi) / 2)
    if 猜 == 答案 {
        print("猜中了：" + str(答案) + "，用了 " + str(次数) + " 次")
        break
    } else if 猜 < 答案 {
        lo = 猜 + 1
    } else {
        hi = 猜 - 1
    }
}`,
  },
  {
    id: 49, cat: "趣味模拟", title: "生命游戏走一步",
    tip: "康威生命游戏：邻居太少会死，太多也会死。",
    code: `var 盘 = [
    [0, 1, 0],
    [0, 1, 0],
    [0, 1, 0]
]

var 新盘 = []

for i in range(3) {
    var row = []
    for j in range(3) {
        var 邻居 = 0
        for di in [-1, 0, 1] {
            for dj in [-1, 0, 1] {
                if di != 0 or dj != 0 {
                    var x = i + di
                    var y = j + dj
                    if x >= 0 and x < 3 and y >= 0 and y < 3 {
                        邻居 = 邻居 + 盘[x][y]
                    }
                }
            }
        }
        if 盘[i][j] == 1 {
            if 邻居 == 2 or 邻居 == 3 {
                row.append(1)
            } else {
                row.append(0)
            }
        } else {
            if 邻居 == 3 {
                row.append(1)
            } else {
                row.append(0)
            }
        }
    }
    新盘.append(row)
}

print("原来：", 盘)
print("一步后：", 新盘)`,
  },
  {
    id: 50, cat: "趣味模拟", title: "分数转等级",
    tip: "else if 串起来就是分段判断。",
    code: `def 等级(分) {
    if 分 >= 90 {
        return "A"
    } else if 分 >= 80 {
        return "B"
    } else if 分 >= 70 {
        return "C"
    } else if 分 >= 60 {
        return "D"
    } else {
        return "E"
    }
}

for s in [100, 92, 85, 78, 61, 40] {
    print(str(s) + " 分 -> " + 等级(s))
}`,
  },
];