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
  const ok = sem.length >= 8 && share >= 0.8;
  if (!ok) failed = true;
  console.log(`${ok ? "OK  " : "FAIL"} ${f}: ${sem.length - missing.length}/${sem.length} semantic keywords in the body${missing.length ? `, missing: ${missing.join(", ")}` : ""}${sem.length < 8 ? " (needs at least 8)" : ""}`);
}
process.exit(failed ? 1 : 0);
