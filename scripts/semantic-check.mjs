// Fails if a post uses too few of the semantic keywords listed in its front matter.
// Usage: node scripts/semantic-check.mjs [slug]   (no slug = every post)
import { readdirSync, readFileSync } from "node:fs";
const dir = new URL("../src/posts/", import.meta.url);
const only = process.argv[2];
let failed = false;
for (const f of readdirSync(dir).filter((x) => x.endsWith(".md") && (!only || x === `${only}.md`))) {
  const raw = readFileSync(new URL(f, dir), "utf8").replace(/\r/g, "");
  const [, head, body] = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw) || [];
  const sem = (/^semantic:\s*(.*)$/m.exec(head || "")?.[1] || "").split(",").map((s) => s.trim()).filter(Boolean);
  const text = (body || "").toLowerCase();
  const missing = sem.filter((k) => !text.includes(k.toLowerCase()));
  const share = sem.length ? (sem.length - missing.length) / sem.length : 0;
  // AEO: every post opens with a direct answer and uses headings people ask. GEO: it links its evidence.
  const answer = (/^answer:\s*(.*)$/m.exec(head || "")?.[1] || "").split(/\s+/).filter(Boolean).length;
  const asks = [...(body || "").matchAll(/^#{2,3} .*\?\s*$/gm)].length;
  const gaps = [answer < 40 || answer > 65 ? `short answer is ${answer} words, needs 40 to 65` : "", asks < 4 ? `only ${asks} question headings` : "", /^## Frequently asked questions/m.test(body || "") ? "" : "no FAQ section"].filter(Boolean);
  const ok = sem.length >= 8 && share >= 0.8 && !gaps.length;
  if (!ok) failed = true;
  console.log(`${ok ? "OK  " : "FAIL"} ${f}: ${sem.length - missing.length}/${sem.length} semantic keywords in the body${missing.length ? `, missing: ${missing.join(", ")}` : ""}${sem.length < 8 ? " (needs at least 8)" : ""}${gaps.length ? `; ${gaps.join("; ")}` : ""}`);
}
process.exit(failed ? 1 : 0);
