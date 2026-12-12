// Sync words.csv and the "Review now" table in mistakes.md from the app database.
// Usage: node scripts/sync.js <words.json> <progress.json>
// Each input is a JSON array (or JSON lines) of documents, either the document data
// itself or db_list rows shaped like {"id":..., "data":{...}}.
const fs = require("fs");
const [wordsF, progF] = process.argv.slice(2);
if (!wordsF || !progF) { console.error("usage: node scripts/sync.js words.json progress.json"); process.exit(1); }
const load = f => {
  const t = fs.readFileSync(f, "utf8").trim(); if (!t) return [];
  let a; try { a = JSON.parse(t); } catch { a = t.split("\n").filter(Boolean).map(l => JSON.parse(l)); }
  if (!Array.isArray(a)) a = Object.entries(a).map(([id, v]) => ({ id, ...v }));
  return a.map(d => d && d.data ? { id: d.id, ...d.data } : d).filter(d => d && (d.id));
};
const parseCSV = t => {
  t = t.replace(/^﻿/, ""); const rows = []; let r = [], f = "", q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ",") { r.push(f); f = ""; }
    else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; r.push(f); rows.push(r); r = []; f = ""; }
    else f += c; }
  if (f !== "" || r.length) { r.push(f); rows.push(r); }
  const h = rows.shift(); return { h, rows: rows.filter(x => x.length > 1).map(x => Object.fromEntries(h.map((k, i) => [k, x[i] ?? ""]))) };
};
const { h: cols, rows } = parseCSV(fs.readFileSync("words.csv", "utf8"));
const byId = new Map(rows.map(r => [r.id, r]));
let added = 0;
for (const w of load(wordsF)) {
  if (!w.en || !w.ex || !w.zh || byId.has(w.id)) continue;
  const r = Object.fromEntries(cols.map(k => [k, ""]));
  Object.assign(r, { id: w.id, en: w.en, zh: w.zh, example: w.ex, blank: w.cl || w.en,
    answers: (Array.isArray(w.ans) && w.ans.length ? w.ans : [w.cl || w.en]).join("|"), tip: w.tip || "",
    topic: w.topic || "", added: w.added || "", source_url: /^https:\/\//.test(w.src || "") ? w.src : "",
    source_title: w.srcTitle || "", status: "new", streak: "0", seen: "0", misses: "0" });
  rows.push(r); byId.set(w.id, r); added++;
}
let updated = 0;
for (const p of load(progF)) {
  const r = byId.get(p.id); if (!r || !p.status) continue;
  r.status = ["new", "review", "known"].includes(p.status) ? p.status : r.status;
  r.streak = String(p.streak ?? 0); r.seen = String(p.seen ?? 0); r.misses = String(p.miss ?? 0);
  const m = String(p.last || "").match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  r.last_practised = m ? `${m[3]}-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}` : (p.last || r.last_practised);
  updated++;
}
const q = v => { v = v == null ? "" : String(v); return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; };
fs.writeFileSync("words.csv", "﻿" + [cols, ...rows.map(r => cols.map(k => r[k]))].map(r => r.map(q).join(",")).join("\n") + "\n");
// Review table in mistakes.md
const md = fs.readFileSync("mistakes.md", "utf8");
const A = "<!-- review:start -->", B = "<!-- review:end -->";
if (md.includes(A) && md.includes(B)) {
  const list = rows.filter(r => r.status === "review" || +r.misses > 0 || r.earlier_wrong_answer)
    .sort((a, b) => (a.status === "review" ? 0 : 1) - (b.status === "review" ? 0 : 1) || (+b.misses) - (+a.misses));
  const lab = { review: "review again / 需复习", new: "new / 新词", known: "known / 已掌握" };
  const table = "| Word / 词 | 中文 | Status / 状态 | Misses in app / 应用中答错 | Last practised / 最近练习 |\n|---|---|---|---|---|\n" +
    list.map(r => `| ${r.en} | ${r.zh} | ${lab[r.status] || r.status} | ${r.misses || 0} | ${r.last_practised || "-"} |`).join("\n");
  fs.writeFileSync("mistakes.md", md.slice(0, md.indexOf(A) + A.length) + "\n" + table + "\n" + md.slice(md.indexOf(B)));
}
console.log(`words: ${rows.length} total, ${added} added; progress rows applied: ${updated}`);
