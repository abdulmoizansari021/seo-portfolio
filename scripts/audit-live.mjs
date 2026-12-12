// Technical check of the live site. Usage: node scripts/audit-live.mjs [https://site]
// Crawls every sitemap URL plus all internal links and images, prints problems, exits 1 if any are found.
const SITE = (process.argv[2] || "https://seoexpertinkarachi.online").replace(/\/$/, "");
const problems = [];
const bad = (where, what) => problems.push(`${where}: ${what}`);
const get = async (url, method = "GET") => {
  for (let tries = 0; ; tries++) {
    try {
      const r = await fetch(url, { method, redirect: "manual", signal: AbortSignal.timeout(30000) });
      return { status: r.status, headers: r.headers, body: method === "GET" ? await r.text() : "" };
    } catch (e) { if (tries === 2) return { status: 0, headers: new Headers(), body: "", error: e.message }; }
  }
};
const each = async (items, fn, size = 8) => { const q = [...items]; await Promise.all(Array.from({ length: size }, async () => { while (q.length) await fn(q.shift()); })); };
const text = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">");

const map = (await get(`${SITE}/sitemap.xml`)).body;
const entries = [...map.matchAll(/<loc>(.*?)<\/loc>\s*<lastmod>(.*?)<\/lastmod>/g)].map((m) => ({ url: m[1], lastmod: m[2] }));
if (!entries.length) bad("/sitemap.xml", "empty or unreachable");
const dates = new Set(entries.map((e) => e.lastmod));
if (entries.length > 5 && dates.size === 1) bad("/sitemap.xml", `every page has the same lastmod (${[...dates][0]})`);
for (const e of entries) if (new Date(e.lastmod) > Date.now() + 864e5) bad(e.url, `lastmod is in the future (${e.lastmod})`);

const pages = new Map();
await each(entries, async ({ url }) => pages.set(url, await get(url)));
const titles = new Map(), descriptions = new Map(), targets = new Map(), inlinks = new Map();
const ids = new Map([...pages].map(([u, p]) => [u, new Set([...p.body.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
const note = (m, k, v) => m.set(k, [...(m.get(k) || []), v]);
for (const [url, { status, body, headers }] of pages) {
  const at = url.replace(SITE, "");
  if (status !== 200) { bad(at, `status ${status}`); continue; }
  const one = (re) => text(re.exec(body)?.[1] || "");
  const title = one(/<title>([\s\S]*?)<\/title>/), description = one(/name="description" content="([^"]*)"/);
  note(titles, title, at); note(descriptions, description, at);
  if (title.length < 25 || title.length > 62) bad(at, `title is ${title.length} characters`);
  if (description.length < 110 || description.length > 160) bad(at, `description is ${description.length} characters`);
  if (description.endsWith("...")) bad(at, "description is cut off");
  if (one(/rel="canonical" href="([^"]*)"/) !== url) bad(at, "canonical does not match the URL");
  if (/name="robots" content="[^"]*noindex/.test(body) || /noindex/.test(headers.get("x-robots-tag") || "")) bad(at, "page in the sitemap is noindex");
  const clean = body.replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, "");
  const heads = [...clean.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  if (heads.filter((h) => h === 1).length !== 1) bad(at, "needs exactly one H1");
  heads.forEach((h, i) => { if (i && h > heads[i - 1] + 1) bad(at, `heading jumps from h${heads[i - 1]} to h${h}`); });
  for (const [, j] of body.matchAll(/ld\+json">([\s\S]*?)<\/script>/g)) { try { JSON.parse(j); } catch { bad(at, "invalid JSON-LD"); } }
  if (!/ld\+json/.test(body)) bad(at, "no structured data");
  if (/%[A-Z]+%|\bundefined\b|\[object|lorem ipsum|localhost|vercel\.app/i.test(clean.replace(/<[^>]+>/g, " "))) bad(at, "leftover placeholder text");
  for (const [tag] of clean.matchAll(/<img\b[^>]*\ssrc=[^>]*>/g)) {
    if (!/\salt=/.test(tag)) bad(at, "image without alt");
    if (!/\swidth=/.test(tag)) bad(at, "image without width");
    for (const [, src] of tag.matchAll(/(\/images\/[^\s",]+)/g)) note(targets, SITE + src, at);
  }
  for (const [, raw] of clean.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const href = text(raw);
    if (/^(mailto|tel):/.test(href)) continue;
    const full = new URL(href, url), base = full.origin + full.pathname;
    if (full.origin !== SITE) {
      if (/casino|betting|slot|poker|viagra|porn/i.test(full.host)) bad(at, `suspicious outbound link ${full.host}`);
      continue;
    }
    note(targets, base, at);
    if (base !== url) inlinks.set(base, (inlinks.get(base) || new Set()).add(url));
    if (full.hash && ids.has(base) && !ids.get(base).has(decodeURIComponent(full.hash.slice(1)))) bad(at, `dead anchor ${href}`);
  }
}
for (const [k, v] of [...titles, ...descriptions]) if (v.length > 1) bad(v.join(", "), `duplicate title or description "${k.slice(0, 50)}"`);
for (const url of pages.keys()) if ((inlinks.get(url)?.size || 0) < 2) bad(url.replace(SITE, ""), "fewer than 2 pages link here");
await each(targets, async ([url, from]) => {
  if (pages.has(url)) return;
  const { status } = await get(url, "HEAD");
  if (status !== 200) bad(url.replace(SITE, ""), `status ${status}, used on ${from[0]}`);
});
const host = new URL(SITE).host;
for (const [url, want] of [[`https://www.${host}/`, 308], [`http://${host}/`, 308], [`${SITE}/no-such-page-check/`, 404], [`${SITE}/robots.txt`, 200], [`${SITE}/favicon.ico`, 200], [`${SITE}/blog/feed.xml`, 200]]) {
  const { status } = await get(url);
  if (status !== want && !(want === 308 && status === 301)) bad(url, `status ${status}, expected ${want}`);
}
if (/Disallow:\s*\/\s*$/m.test((await get(`${SITE}/robots.txt`)).body)) bad("/robots.txt", "blocks the whole site");
console.log(`Checked ${pages.size} pages and ${targets.size} links and images.`);
if (problems.length) { console.log(`${problems.length} problem(s):\n- ${problems.join("\n- ")}`); process.exitCode = 1; } else console.log("No technical problems found.");
