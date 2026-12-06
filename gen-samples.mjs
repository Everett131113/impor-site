import { SAMPLES } from "./samples.mjs";
import fs from "node:fs";
const out = "// 自动生成，别手改；源头是 samples.mjs\nwindow.IMPOR_SAMPLES = " + JSON.stringify(SAMPLES, null, 1) + ";\n";
fs.writeFileSync("samples.js", out, "utf8");
console.log("samples.js", Buffer.byteLength(out), "bytes,", SAMPLES.length, "个");
