/* Builds assets/gq.js — the 5-question quick test shown inside every guide page.
   Texts come from the home quiz (assets/homequiz.js) so every site language is covered with the same wording.
   Run: node tools/seo2/gq_build.js */
const fs = require("fs"), path = require("path");
const ROOT = path.join(__dirname, "..", "..");
const src = fs.readFileSync(path.join(ROOT, "assets/homequiz.js"), "utf8");
const grab = n => { const m = src.match(new RegExp("var " + n + " = (\\{[\\s\\S]*?\\n  \\});")); if (!m) throw new Error("no " + n); return Function("return " + m[1])(); };
const L = grab("L"), L2 = grab("L2"), L3 = grab("L3");
const T = {};
for (const l of Object.keys(L)) {
  const a = L[l], b = L2[l] || L2.en, c = L3[l] || L3.en;
  const sub = (b[0] || L2.en[0]).replace("{n}", "5");
  const m = sub.match(/^(.*?[.。։۔।!！](?=\s|$)|.*?[.。։۔।!！])/);
  let head = (m ? m[1] : sub).trim().replace(/[.。։۔।]$/, "");
  if (l === "th") head = head.split(" เลือก")[0];
  if (l === "ro") head = head.replace("5 de ", "5 ");
  T[l] = [head, a[2], a[3], a[4], a[5], (c[2] || L3.en[2]), (c[9] || L3.en[9]), (b[3] || L2.en[3]).replace("{n}", "5"), b[4] || L2.en[4], b[5] || L2.en[5], b[6] || L2.en[6], c[7] || L3.en[7]];
  if (l === "ro") T[l][7] = T[l][7].replace("5 de ", "5 ");
  if (l === "hu") T[l][7] = T[l][7].replace("Mind a 5", "Mind az 5");
}
if (process.argv.includes("--print")) { for (const l of Object.keys(T)) console.log(l.padEnd(8), T[l][0], "|", T[l][7]); }
const body = fs.readFileSync(path.join(__dirname, "gq_src.js"), "utf8").replace("/*__T__*/{}", JSON.stringify(T));
fs.writeFileSync(path.join(ROOT, "assets/gq.js"), body);
console.log("assets/gq.js", body.length, "bytes,", Object.keys(T).length, "languages");
