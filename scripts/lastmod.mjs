// Honest last-modified dates. Google only uses <lastmod> when it is consistently accurate, so a
// page's date changes only when its own words, images or links change, never because of a redeploy.
// src/lastmod.json stores { "/path/": { hash, first, date } }; a local build updates it, commit it.
import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const file = new URL("../src/lastmod.json", import.meta.url);
const store = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};

// The shared contact box and the automatic "latest guides" cards are not the page's own content.
export const contentHash = (html) => {
  const main = (/<main id="main">([\s\S]*)<\/main>/.exec(html) || [, html])[1]
    .replace(/<section class="guides">[\s\S]*?<\/section>/g, "")
    .replace(/<section id="contact">[\s\S]*?<\/section>/g, "")
    .replace(/<svg[\s\S]*?<\/svg>/g, "");
  const links = [...main.matchAll(/<(?:a|img)\b[^>]*?\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]).join(" ");
  const words = main.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  return createHash("sha1").update(`${words}|${links}`).digest("hex").slice(0, 12);
};

const now = () => `${new Date(Date.now() + 5 * 36e5).toISOString().slice(0, 19)}+05:00`; // Karachi time

let changed = false;
export function stamp(pathname, html) {
  const hash = contentHash(html), old = store[pathname];
  if (!old || old.hash !== hash) {
    const date = now();
    store[pathname] = { hash, first: old?.first || date.slice(0, 10), date };
    changed = true;
  }
  return store[pathname];
}

export function saveStamps() {
  if (changed && !process.env.VERCEL) writeFileSync(file, `${JSON.stringify(store, null, 1)}\n`);
}
