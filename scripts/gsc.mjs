// Search Console report for this site, read-only, straight from Google's API.
// Usage: node scripts/gsc.mjs
// The key is a Google service account file kept outside this public repository:
// ../private/gsc-key.json, or the path in GSC_KEY. Never copy it into the repo.
import { createSign } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const HOST = "seoexpertinkarachi.online";
const keyFile = process.env.GSC_KEY || fileURLToPath(new URL("../../private/gsc-key.json", import.meta.url));
const stop = (msg) => { console.error(msg); process.exit(1); };
if (!existsSync(keyFile)) stop(`No Search Console key at ${keyFile}. Skip the Search Console steps.`);
let key;
try { key = JSON.parse(readFileSync(keyFile, "utf8")); } catch { stop("The key file is not valid JSON."); }
if (!key.client_email || !key.private_key) stop("The key file is not a service account key.");

const b64 = (o) => Buffer.from(JSON.stringify(o)).toString("base64url");
const at = Math.floor(Date.now() / 1000);
const claim = `${b64({ alg: "RS256", typ: "JWT" })}.${b64({ iss: key.client_email, scope: "https://www.googleapis.com/auth/webmasters.readonly", aud: "https://oauth2.googleapis.com/token", iat: at, exp: at + 3600 })}`;
const jwt = `${claim}.${createSign("RSA-SHA256").update(claim).sign(key.private_key, "base64url")}`;
const token = await (await fetch("https://oauth2.googleapis.com/token", { method: "POST", body: new URLSearchParams({ grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer", assertion: jwt }) })).json();
if (!token.access_token) stop(`Google refused the key: ${token.error_description || token.error}`);

const api = async (path, body) => {
  const r = await fetch(`https://www.googleapis.com/webmasters/v3/${path}`, { method: body ? "POST" : "GET", headers: { Authorization: `Bearer ${token.access_token}`, "Content-Type": "application/json" }, body: body && JSON.stringify(body) });
  const j = await r.json();
  if (!r.ok) stop(`Search Console error ${r.status}: ${j.error?.message}`);
  return j;
};
// Only this site's own property is ever read, even if the key can see others.
const sites = ((await api("sites")).siteEntry || []).map((s) => s.siteUrl);
const site = [`sc-domain:${HOST}`, `https://${HOST}/`, `https://www.${HOST}/`].find((s) => sites.includes(s));
if (!site) stop(`The key works but has no access to ${HOST}. Add ${key.client_email} as a user in Search Console, Settings, Users and permissions.`);

const day = (back) => new Date(Date.now() - back * 864e5).toISOString().slice(0, 10);
const now = { startDate: day(30), endDate: day(3) }, before = { startDate: day(58), endDate: day(31) }; // data lags about 3 days
const query = async (range, dimensions = [], rowLimit = 1000) => (await api(`sites/${encodeURIComponent(site)}/searchAnalytics/query`, { ...range, dimensions, rowLimit })).rows || [];
const [[a], [b], pages, oldPages, queries] = await Promise.all([query(now), query(before), query(now, ["page"]), query(before, ["page"]), query(now, ["query", "page"])]);
const zero = { clicks: 0, impressions: 0, ctr: 0, position: 0 };
const line = (r) => `${r.clicks} clicks, ${r.impressions} impressions, CTR ${(r.ctr * 100).toFixed(1)}%, position ${r.position.toFixed(1)}`;
const short = (u) => u.replace(/^https?:\/\/(www\.)?[^/]+/, "");
const list = (title, rows) => console.log(`\n${title}\n${rows.length ? rows.map((r) => `- ${r}`).join("\n") : "- none yet"}`);

console.log(`Property: ${site}${site.includes("www.") ? "  (WARNING: the site runs without www, add a Domain property)" : ""}`);
console.log(`${now.startDate} to ${now.endDate}: ${line(a || zero)}`);
console.log(`${before.startDate} to ${before.endDate}: ${line(b || zero)}`);
const old = new Map(oldPages.map((r) => [short(r.keys[0]), r]));
list("Pages", pages.sort((x, y) => y.impressions - x.impressions).slice(0, 30).map((r) => `${short(r.keys[0])}: ${line(r)} (before: ${old.get(short(r.keys[0]))?.clicks || 0} clicks, ${old.get(short(r.keys[0]))?.impressions || 0} impressions)`));
list("Close to page one (position 8 to 20)", queries.filter((r) => r.position >= 8 && r.position <= 20 && r.impressions >= 5).sort((x, y) => y.impressions - x.impressions).slice(0, 25).map((r) => `"${r.keys[0]}" on ${short(r.keys[1])}: ${line(r)}`));
list("On page one but rarely clicked (CTR under 2%)", queries.filter((r) => r.position < 8 && r.impressions >= 30 && r.ctr < 0.02).sort((x, y) => y.impressions - x.impressions).slice(0, 15).map((r) => `"${r.keys[0]}" on ${short(r.keys[1])}: ${line(r)}`));
list("Top searches", queries.sort((x, y) => y.clicks - x.clicks || y.impressions - x.impressions).slice(0, 20).map((r) => `"${r.keys[0]}" on ${short(r.keys[1])}: ${line(r)}`));
const maps = (await api(`sites/${encodeURIComponent(site)}/sitemaps`)).sitemap || [];
list("Sitemaps", maps.map((m) => `${m.path}: last read ${m.lastDownloaded || "never"}, ${m.errors || 0} errors, ${m.warnings || 0} warnings`));

// Index status of every sitemap page, from the URL Inspection API (limit 2,000 a day per property).
const urls = [...(await (await fetch(`https://${HOST}/sitemap.xml`)).text()).matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
const status = [];
const queue = [...urls];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) {
    const url = queue.shift();
    const r = await fetch("https://searchconsole.googleapis.com/v1/urlInspection/index:inspect", { method: "POST", headers: { Authorization: `Bearer ${token.access_token}`, "Content-Type": "application/json" }, body: JSON.stringify({ inspectionUrl: url, siteUrl: site }) });
    const j = await r.json(), s = j.inspectionResult?.indexStatusResult;
    status.push({ url, ok: s?.verdict === "PASS", state: s?.coverageState || j.error?.message || "unknown", crawled: s?.lastCrawlTime?.slice(0, 10) || "never", canonical: s?.googleCanonical });
  }
}));
status.sort((x, y) => urls.indexOf(x.url) - urls.indexOf(y.url));
list(`Index status: ${status.filter((s) => s.ok).length} of ${urls.length} pages are on Google`, status.map((s) => `${s.ok ? "OK " : "NO "} ${short(s.url)}: ${s.state}, last crawled ${s.crawled}${s.canonical && s.canonical !== s.url ? `, Google chose ${s.canonical}` : ""}`));
