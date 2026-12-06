// 用真解释器并发跑 samples.mjs 里的程序
// 用法：node test-samples.mjs [id]
import { SAMPLES } from "./samples.mjs";
import { execFile } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";

const PROJ = "C:\\Users\\41482\\Desktop\\总Impor文件\\关于Impor\\Impor 5.17.0";
const PY = "D:\\编程软件\\python3.11\\python.exe";
const TMP = path.join(os.tmpdir(), "impor-samples");
const CONC = 6;
fs.mkdirSync(TMP, { recursive: true });

const only = process.argv[2] ? Number(process.argv[2]) : null;
const list = only ? SAMPLES.filter((s) => s.id === only) : SAMPLES;

function runOne(s) {
  return new Promise((resolve) => {
    const f = path.join(TMP, `s${String(s.id).padStart(2, "0")}.impor`);
    fs.writeFileSync(f, s.code, "utf8");
    execFile(PY, ["-m", "impor", "run", f], { cwd: PROJ, encoding: "utf8", timeout: 180000 },
      (err, stdout, stderr) => {
        const out = (stdout || "").trim();
        const bad = /运行错误|语法错误/.test(out + (stderr || ""));
        resolve({ s, ok: !err && !bad, out, err: (stderr || "").trim(), raw: (err && err.message) || "" });
      });
  });
}

const results = [];
let cursor = 0;
async function worker() {
  while (cursor < list.length) {
    const s = list[cursor++];
    const r = await runOne(s);
    results.push(r);
    const tag = r.ok ? "OK " : "ERR";
    console.log(`[${tag}] ${s.id} ${s.title}`);
    if (!r.ok) console.log("      " + (r.err || r.raw || r.out).split("\n").slice(0, 6).join("\n      "));
  }
}
await Promise.all(Array.from({ length: CONC }, worker));

const outputs = {};
results.sort((a, b) => a.s.id - b.s.id).forEach((r) => { if (r.ok) outputs[r.s.id] = r.out; });
const bad = results.filter((r) => !r.ok).map((r) => r.s.id);
console.log(`\n通过 ${results.length - bad.length}/${results.length}`);
if (bad.length) console.log("失败 id:", bad.join(","));
fs.writeFileSync(path.join(process.cwd(), "sample-outputs.json"), JSON.stringify(outputs, null, 2), "utf8");