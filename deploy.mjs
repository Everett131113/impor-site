// 用 Contents API 把文件推到 GitHub（这台机器 git push 会超时，只能用 API）
// 用法：node deploy.mjs [文件1 文件2 ...]
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const REPO = "Everett131113/impor-site";
const BRANCH = "main";

function token() {
  const out = execFileSync("git", ["credential", "fill"], {
    input: "protocol=https\nhost=github.com\n\n",
    encoding: "utf8"
  });
  const m = out.match(/password=(.+)/);
  if (!m) throw new Error("凭据里没拿到 token");
  return m[1].trim();
}

const TK = token();
const H = {
  Authorization: "Bearer " + TK,
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  "User-Agent": "impor-deploy"
};

async function shaOf(p) {
  const r = await fetch(`https://api.github.com/repos/${REPO}/contents/${encodeURI(p)}?ref=${BRANCH}`, { headers: H });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error("读 " + p + " 失败 " + r.status);
  const j = await r.json();
  return j.sha;
}

const args = process.argv.slice(2);
const files = args.length ? args : fs.readdirSync(".").filter(f => /\.(html|js|mjs|md|sql|png|ico|json)$/.test(f));

for (const f of files) {
  const local = path.resolve(f);
  if (!fs.existsSync(local)) { console.log("跳过（不存在）", f); continue; }
  const buf = fs.readFileSync(local);
  const sha = await shaOf(f);
  const r = await fetch(`https://api.github.com/repos/${REPO}/contents/${encodeURI(f)}`, {
    method: "PUT",
    headers: H,
    body: JSON.stringify({
      message: "update " + f,
      content: buf.toString("base64"),
      branch: BRANCH,
      ...(sha ? { sha } : {})
    })
  });
  const j = await r.json();
  console.log(r.ok ? `✓ ${f} (${(buf.length / 1024).toFixed(1)} KB) ${j.commit ? j.commit.sha.slice(0, 7) : ""}`
    : `✗ ${f} ${r.status} ${JSON.stringify(j).slice(0, 160)}`);
}