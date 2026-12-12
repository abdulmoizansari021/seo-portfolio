// Blog posts: Markdown files in src/posts/ with a small front-matter block.
// Supported Markdown: ## and ### headings, paragraphs, "- " and "1. " lists,
// [text](url) links, `code` and > quotes. Kept tiny on purpose: no dependencies.
// A "## Frequently asked questions" section renders as an accordion: each "###"
// inside it is a question, and the paragraphs or lists below it are the answer.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function inline(text) {
  let s = esc(text);
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => {
    const external = /^https?:\/\//.test(u);
    return `<a href="${u}"${external ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`;
  });
  return s;
}

export function markdown(src) {
  const lines = src.replace(/\r/g, "").split("\n");
  const out = [];
  const toc = [];
  let para = [];
  let list = null;
  const faq = [];
  let inFaq = false;
  let faqOpen = false;
  const closeFaqItem = () => { if (faqOpen) { out.push("</div></details>"); faqOpen = false; } };
  const closeFaq = () => { closeFaqItem(); if (inFaq) { out.push("</div>"); inFaq = false; } };
  const plain = (t) => t.replace(/\[([^\]]+)\]\([^)\s]+\)/g, "$1").replace(/`([^`]+)`/g, "$1");
  const addAnswer = (t) => { if (inFaq && faqOpen && faq.length) faq[faq.length - 1].a.push(plain(t)); };
  const flushPara = () => { if (para.length) { addAnswer(para.join(" ")); out.push(`<p>${inline(para.join(" "))}</p>`); para = []; } };
  const flushList = () => { if (list) { list.items.forEach(addAnswer); out.push(`<${list.tag}>${list.items.map((i) => `<li>${inline(i)}</li>`).join("")}</${list.tag}>`); list = null; } };
  for (const raw of lines) {
    const line = raw.trimEnd();
    let m;
    if (!line.trim()) { flushPara(); flushList(); continue; }
    if ((m = /^(#{2,3})\s+(.*)$/.exec(line))) {
      flushPara(); flushList();
      const level = m[1].length, text = m[2], id = slugify(text);
      if (level === 3 && inFaq) {
        closeFaqItem();
        faq.push({ q: plain(text), a: [] });
        out.push(`<details class="rv"><summary>${inline(text)}</summary><div class="faq-a">`);
        faqOpen = true;
        continue;
      }
      if (level === 2) closeFaq();
      if (level === 2) toc.push({ id, text: text.replace(/^\d+\.\s*/, "") });
      out.push(`<h${level} id="${id}">${inline(text)}</h${level}>`);
      if (level === 2 && /^(frequently asked questions|faqs?)$/i.test(text.trim())) { out.push('<div class="faq post-faq">'); inFaq = true; }
      continue;
    }
    if ((m = /^\s*[-*]\s+(.*)$/.exec(line)) || (m = /^\s*\d+\.\s+(.*)$/.exec(line))) {
      flushPara();
      const tag = /^\s*\d+\./.test(line) ? "ol" : "ul";
      if (!list || list.tag !== tag) { flushList(); list = { tag, items: [] }; }
      list.items.push(m[1]);
      continue;
    }
    if ((m = /^>\s?(.*)$/.exec(line))) { flushPara(); flushList(); out.push(`<blockquote><p>${inline(m[1])}</p></blockquote>`); continue; }
    flushList();
    para.push(line.trim());
  }
  flushPara(); flushList(); closeFaq();
  return { html: out.join("\n"), toc, faq: faq.map((f) => ({ q: f.q, a: f.a.join(" ") })).filter((f) => f.a) };
}

export function loadPosts(dir) {
  let files = [];
  try { files = readdirSync(dir).filter((f) => f.endsWith(".md")); } catch { return []; }
  return files.map((f) => {
    const raw = readFileSync(path.join(dir, f), "utf8").replace(/\r/g, "");
    const m = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(raw);
    if (!m) throw new Error(`Post ${f} is missing its front matter`);
    const meta = Object.fromEntries(m[1].split("\n").filter(Boolean).map((l) => {
      const i = l.indexOf(":");
      return [l.slice(0, i).trim(), l.slice(i + 1).trim()];
    }));
    for (const k of ["title", "description", "date", "image", "imageAlt"]) if (!meta[k]) throw new Error(`Post ${f} needs "${k}" in its front matter`);
    const body = markdown(m[2]);
    const words = m[2].split(/\s+/).filter(Boolean).length;
    return {
      slug: f.replace(/\.md$/, ""),
      ...meta,
      h1: meta.h1 || meta.title,
      updated: meta.updated || meta.date,
      cases: (meta.cases || "").split(",").map((s) => s.trim()).filter(Boolean),
      html: body.html,
      toc: body.toc,
      faq: body.faq,
      words,
      minutes: Math.max(1, Math.round(words / 220)),
    };
  }).sort((a, b) => b.date.localeCompare(a.date) || (Number(b.order) || 0) - (Number(a.order) || 0));
}

export const fmtDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
// "updated" may carry a time (2026-12-12T18:30:00+05:00); it is shown in Karachi time.
export const fmtDateTime = (iso) => iso.length <= 10 ? fmtDate(iso) : `${new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Karachi" })}, ${new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Karachi" })} PKT`;
