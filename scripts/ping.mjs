// Tells Bing, Yandex and other IndexNow search engines which pages changed, after a deploy.
// Google does not use IndexNow: it reads the accurate <lastmod> dates in sitemap.xml.
// Git Bash on Windows turns "/services/" into "C:/Program Files/Git/services/"; that prefix is removed.
// Usage: node scripts/ping.mjs /blog/some-post/ /services/
const host = "seoexpertinkarachi.online", key = "f325ede819f9286d4aca5f2c944ce9fa";
const urls = process.argv.slice(2).map((p) => new URL(p.replace(/^[A-Za-z]:.*?\/Git(?=\/)/, ""), `https://${host}`).href);
if (!urls.length) { console.error("Give at least one path that changed."); process.exit(1); }
if (urls.some((u) => !u.startsWith(`https://${host}/`))) { console.error(`Not on ${host}: ${urls.join(" ")}`); process.exit(1); }
const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls }) });
console.log(`IndexNow: ${r.status} ${r.status === 200 || r.status === 202 ? "accepted" : await r.text()} (${urls.length} URLs)`);
