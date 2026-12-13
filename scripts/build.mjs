// Static site build: renders src/data.mjs into dist/ with no runtime dependencies.
// Canonical URL: SITE_URL, else the custom domain on Vercel builds, else localhost.
import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { COMPARE, profile, enquiry, verified, caseStudies, services, audiences, industries, processSteps, promises, faq, servicesFaq, skills, tools, experience, education, courses, credentialWallet, landings } from "../src/data.mjs";
import { rootCss, assertContrast, fxVars } from "../src/theme.mjs";
import { heroFx } from "./theme-fx.mjs";
import { readFileSync } from "node:fs";
import { stamp, saveStamps } from "./lastmod.mjs";
import { loadPosts, fmtDate, fmtDateTime } from "./blog.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const posts = loadPosts(path.join(root, "src/posts"));

const DOMAIN = "https://seoexpertinkarachi.online";
const rawSite = process.env.SITE_URL
  || (process.env.VERCEL && DOMAIN)
  || "http://localhost:4173";
const SITE = rawSite.replace(/\/+$/, "");
const PUBLISHED = "2026-10-30"; // launch day; later case studies use the day they first appeared

assertContrast();
const minify = (t) => t.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/ ?([{};,]) ?/g, "$1").replace(/: /g, ":").replace(/;}/g, "}").trim();
const css = [
  rootCss(),
  await readFile(path.join(root, "src/styles.css"), "utf8"),
  await readFile(path.join(root, "src/motion.css"), "utf8"),
  await readFile(path.join(root, "src/studio.css"), "utf8"),
  `.hero-dark,.studio-hero{${Object.entries(fxVars).map(([k, v]) => `--${k}:${v}`).join(";")}}`,
].map(minify).join("\n");
const motionJs = await readFile(path.join(root, "src/motion.js"), "utf8");
// Modern Emerald hero layers; the case pages use the calmer glow only.
const homeFx = heroFx(false, ["glow", "bars", "graph"]);
const caseFx = heroFx(true, ["glow"]);
// Banner decoration: curved wireframe meshes, a node network and drifting particles (all aria-hidden).
const meshSvg = (cls, rows, cols, amp) => {
  const lines = [];
  for (let i = 0; i <= rows; i++) {
    let d = "";
    for (let j = 0; j <= 40; j++) {
      const x = (j / 40) * 600, y = 40 + i * (320 / rows) + Math.sin(j / 40 * Math.PI * 1.6 + i * 0.35) * amp * (1 - i / (rows * 1.6));
      d += `${j ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    lines.push(`<path d="${d}"/>`);
  }
  for (let j = 0; j <= cols; j++) {
    let d = "";
    for (let i = 0; i <= 20; i++) {
      const t = i / 20, x = (j / cols) * 600 + Math.sin(t * Math.PI) * 30, y = 40 + t * 320 + Math.sin((j / cols) * Math.PI * 1.6 + t * 2) * amp * 0.6;
      d += `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    }
    lines.push(`<path d="${d}"/>`);
  }
  return `<svg class="mesh ${cls}" viewBox="0 0 600 400" preserveAspectRatio="none" aria-hidden="true">${lines.join("")}</svg>`;
};
const particles = Array.from({ length: 26 }, (_, i) => {
  const x = (i * 37.3) % 100, y = (i * 61.7) % 100, s = 2 + (i % 3), dl = (i * 0.37) % 4;
  return `<i style="left:${x.toFixed(1)}%;top:${y.toFixed(1)}%;width:${s}px;height:${s}px;animation-delay:-${dl.toFixed(2)}s"></i>`;
}).join("");
const bannerFx = `<div class="banner-fx" aria-hidden="true">
<span class="glow g1"></span><span class="glow g2"></span><span class="glow g3"></span>
${meshSvg("m-left", 16, 18, 46)}${meshSvg("m-right", 18, 20, 60)}
${heroFx(false, ["net"]).replace('<div class="fx-scrim"></div>', "")}
<div class="sparks">${particles}</div>
</div>`;
// Verified figures such as "+107.8%" count up; anything else renders as plain text.
const counter = (value) => {
  const m = /^(\+?)(\d+(?:\.\d+)?)(%?)$/.exec(value);
  if (!m) return esc(value);
  const dec = (m[2].split(".")[1] || "").length;
  return `<span aria-hidden="true" data-count="${m[2]}" data-dec="${dec}" data-prefix="${m[1]}" data-suffix="${m[3]}">${esc(value)}</span><span class="sr">${esc(value)}</span>`;
};
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const SIZES = JSON.parse(readFileSync(new URL("../src/evidence-sizes.json", import.meta.url), "utf8"));
const img = (file, alt, { eager = false, sizes = "(min-width: 760px) 50vw, 100vw" } = {}) => {
  const d = SIZES[file];
  if (!d) throw new Error(`No size recorded for evidence image ${file}`);
  const srcset = d.w > d.w720 ? ` srcset="/images/evidence/${file}-720.webp ${d.w720}w, /images/evidence/${file}.webp ${d.w}w" sizes="${sizes}"` : "";
  return `<img src="/images/evidence/${file}-720.webp"${srcset} alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" width="${d.w720}" height="${d.h720}">`;
};
const SHORT = { yoy: "year on year", m3: "3 months vs previous", m6: "6 months vs previous", d60: "60 days vs previous", since: "since May 2026", t28: "vs first 28 days", w8: "8 weeks vs previous", d28: "28 days vs previous" };
const typeOf = (m) => m.type || "yoy";

const OG_IMAGE = "/images/og-seo-expert-karachi.jpg";
const GA_ID = "G-SBKL8H3PVW";
// GA4 lead events: one listener catches every WhatsApp and email link, wherever it sits on the page.
const leadEvents = `document.addEventListener("click", function (e) {
  var a = e.target.closest && e.target.closest('a[href^="https://wa.me/"], a[href^="mailto:"]');
  if (!a || typeof gtag !== "function") return;
  var where = a.closest("header") ? "header" : a.closest("footer") ? "footer" : (a.closest("[id]") || {}).id || "page";
  gtag("event", a.href.indexOf("mailto:") === 0 ? "email_click" : "whatsapp_click", {
    link_text: (a.textContent.trim() || a.getAttribute("aria-label") || "").slice(0, 100),
    link_location: where,
    page_path: location.pathname
  });
});`;
// Trim to the last whole word under max, so meta descriptions never end mid-word.
const clip = (t, max = 155) => t.length <= max ? t : `${t.slice(0, max).replace(/[\s,;:]+\S*$/, "")}...`;

function page({ title, description, pathname, body, jsonld, crumb, trail, ogType = "website", ogImage = OG_IMAGE, ogAlt = `${profile.name}, SEO expert in Karachi` }) {
  const url = `${SITE}${pathname}`;
  // BreadcrumbList for every inner page; the visible crumbs come from band() or the case hero.
  const steps = trail || (crumb ? [{ name: crumb, path: pathname }] : null);
  const crumbs = steps && { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` }, ...steps.map((st, i) => ({ "@type": "ListItem", position: i + 2, name: st.name, item: `${SITE}${st.path}` }))] };
  const ld = jsonld && crumbs ? { "@context": "https://schema.org", "@graph": [...(jsonld["@graph"] || [Object.fromEntries(Object.entries(jsonld).filter(([k]) => k !== "@context"))]), crumbs] } : jsonld;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag("js", new Date()); gtag("config", "${GA_ID}");
// GA4 is 180 KB of script, so it waits for the first tap, scroll or key press, or 4 seconds. Calls made before then queue in dataLayer.
(function () { var on = 0, ev = ["pointerdown", "scroll", "keydown", "touchstart"]; function go() { if (on) return; on = 1; ev.forEach(function (e) { removeEventListener(e, go); }); var s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=${GA_ID}"; document.head.appendChild(s); } ev.forEach(function (e) { addEventListener(e, go, { passive: true }); }); addEventListener("load", function () { setTimeout(go, 4000); }); })();</script>
<meta name="google-site-verification" content="eyZck6bram0ETZtG5IT-C3_rx0rNizEDyOIrYWUNysE">
${pathname === "/" ? `<meta name="google-site-verification" content="ST1KUcsK505C974xG0IL9YTU7vW5chPxugotft0qhy4">\n` : ""}<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
<meta property="og:type" content="${ogType}">
<meta property="og:site_name" content="${esc(profile.name)}, SEO Expert in Karachi">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(ogAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${SITE}${ogImage}">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="alternate" type="application/rss+xml" title="${esc(profile.name)} SEO Blog" href="/blog/feed.xml">
<link rel="preload" href="/fonts/barlow-semi-condensed-700-latin.woff2" as="font" type="font/woff2" crossorigin>
<style>${css}</style>
<script>document.documentElement.classList.add("js")</script>
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ""}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head"><div class="wrap">
<a class="logo" href="/"><svg class="mark" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" stroke-width="3"/><path d="M9 20l5-5 4 4 6-7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>${esc(profile.name)}</a>
<nav class="nav" aria-label="Main">
<a href="/services/">Services</a><a href="/#results">Results</a><a href="/#case-studies">Case studies</a>${posts.length ? '<a href="/blog/">Blog</a>' : ""}<a href="/about/">About</a><a href="/#faq">FAQ</a>
</nav>
<div class="head-right"><div class="socials head-socials">${socialLinks()}</div>
<button type="button" class="menu-btn" aria-expanded="false" aria-controls="menu-panel" aria-label="Open menu"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path class="l1" d="M5 7h14"/><path class="l2" d="M5 12h14"/><path class="l3" d="M5 17h14"/></svg></button></div>
</div>
<div class="menu-panel" id="menu-panel" hidden>
<nav aria-label="Menu"><a href="/">Home</a><a href="/services/">Services</a><a href="/#results">Results</a><a href="/#case-studies">Case studies</a>${posts.length ? '<a href="/blog/">Blog</a>' : ""}<a href="/about/">About</a><a href="/#faq">FAQ</a></nav>
<a class="btn btn-hero" href="#contact">Get in touch <span class="arr" aria-hidden="true">&rarr;</span></a>
<p class="menu-mail"><a href="${mailto}">${esc(profile.email)}</a></p>
</div></header>
<main id="main">
${body}
</main>
<footer class="site-foot"><div class="wrap">
<p>${esc(profile.name)}, ${esc(profile.title)}, Karachi. <a href="/services/">Services</a> &middot; ${landings.map((l) => `<a href="/${l.slug}/">${esc(l.crumb)}</a> &middot; `).join("")}${posts.length ? '<a href="/blog/">Blog</a> &middot; ' : ""}<a href="/about/">About</a> &middot; <a href="${profile.cv}" download>CV</a></p>
<p>Case study results come from projects delivered as Senior SEO Specialist at Digital Eggheads. Metrics come from Google Search Console, GA4 and Semrush screenshots captured in October and November 2026; Semrush traffic is a modelled estimate. Client names are withheld until each client approves publication.</p>
</div></footer>
<dialog class="lb" id="lb" aria-labelledby="lb-title">
<img alt="">
<div class="lb-bar"><div><strong id="lb-title" data-lb-title></strong><span data-lb-cap></span></div><button type="button" class="btn btn-ghost btn-sm" data-lb-close>Close</button></div>
</dialog>
<button type="button" class="to-top" aria-label="Back to top"><svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle class="track" cx="24" cy="24" r="22"/><circle class="prog" cx="24" cy="24" r="22" pathLength="1"/></svg><svg class="up" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>
<script>${motionJs}</script>
<script>${leadEvents}
${auditJs}</script>
<!-- Vercel Web Analytics: the script is served by Vercel, so it only loads on deployments. -->
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
</body>
</html>
`;
}

const headlineMetrics = (c) => {
  const good = c.metrics.filter((m) => m.change.startsWith("+") || m.change.includes("better"));
  const picked = [];
  for (const m of good) if (picked.length < 2 && !picked.some((p) => typeOf(p) === typeOf(m))) picked.push(m);
  for (const m of good) if (picked.length < 2 && !picked.includes(m)) picked.push(m);
  return picked;
};

function caseCard(c, i) {
  const ev = c.evidence[0];
  return `<div class="cw rv" style="--i:${i}" data-tags="${esc(c.tags.join("|"))}"><div class="gb tilt"><article class="card">
<div class="shot">${img(ev.file, `${ev.platform} ${ev.report} for ${c.label}`, { sizes: "(min-width: 1060px) 33vw, (min-width: 760px) 50vw, 100vw" })}
<div class="more" aria-hidden="true"><b>What I did</b>${c.actions.slice(0, 3).map((a) => `<span>${esc(a.date)}: ${esc(a.text.split(/[.:]\s/)[0])}</span>`).join("")}</div></div>
<div class="body">
<span class="kicker">${esc(c.label)} &middot; ${esc(c.industry)} &middot; ${esc(c.market)}</span>
<div class="title-row"><h3><a href="/case-studies/${c.slug}/">${esc(c.title)}</a></h3><a class="arrow-btn" href="/case-studies/${c.slug}/" aria-label="Read ${esc(c.label)}: ${esc(c.title)}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg></a></div>
<p>${esc(c.summary)}</p>
<ul class="chips">${c.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
<div class="mini">${headlineMetrics(c).map((m) => `<div><b>${esc(m.change)}</b><span>${esc(m.name)}</span><small>${esc(m.source.split(" ")[0])}, ${esc(SHORT[typeOf(m)])}</small></div>`).join("")}</div>
<p class="cmp-types"><span>Compared:</span> ${[...new Set(c.metrics.map(typeOf))].map((t) => esc(COMPARE[t])).join(" &middot; ")}</p>
</div>
</article></div></div>`;
}

// A 720 px copy of a blog image is used when it exists (scripts/small-images.py makes them).
const postSrcset = (src, sizes) => { const small = src.replace(/\.webp$/, "-720.webp"); return small !== src && existsSync(path.join(root, "public", small)) ? ` srcset="${esc(small)} 720w, ${esc(src)} 1200w" sizes="${sizes}"` : ""; };
const postCard = (p, i = 0) => `<article class="post-card rv" style="--i:${i % 3}">
<a class="post-img" href="/blog/${p.slug}/" tabindex="-1" aria-hidden="true"><img src="${esc(p.image)}"${postSrcset(p.image, "(min-width: 1100px) 370px, (min-width: 760px) 46vw, calc(100vw - 32px)")} alt="" width="1200" height="630" loading="lazy" decoding="async"></a>
<div class="post-body"><span class="kicker">${esc(p.kicker || "SEO")} &middot; <time datetime="${p.date}">${fmtDate(p.date)}</time> &middot; ${p.minutes} min read</span>
<h3><a href="/blog/${p.slug}/">${esc(p.h1)}</a></h3>
<p>${esc(p.description)}</p></div>
</article>`;
// "Related guides" block: posts whose front matter lists any of these case slugs.
const guidesFor = (slugs) => posts.filter((p) => p.cases.some((c) => slugs.includes(c))).slice(0, 3);
const guidesBlock = (list, title = "Related guides") => list.length ? `<section class="guides"><div class="wrap">${head("Blog", title)}<div class="post-grid">${list.map(postCard).join("\n")}</div><p class="guides-more"><a href="/blog/">All guides on the blog</a></p></div></section>` : "";

// A filter is only worth a button if it narrows the list.
const tagCounts = caseStudies.flatMap((c) => c.tags).reduce((m, t) => m.set(t, (m.get(t) || 0) + 1), new Map());
const allTags = ["All", ...[...tagCounts].filter(([, n]) => n < caseStudies.length).map(([t]) => t)];
const mailto = `mailto:${profile.email}?subject=${encodeURIComponent(enquiry.subject)}&body=${encodeURIComponent(enquiry.body)}`;
const contactButtons = (primary = "Get a free traffic check") => `<a class="btn btn-hero" href="${mailto}">${esc(primary)}</a>
${profile.whatsapp ? `<a class="btn btn-hero-ghost" href="https://wa.me/${esc(profile.whatsapp)}" rel="noopener">WhatsApp</a>` : ""}
${profile.links.map((l) => `<a class="btn btn-hero-ghost" href="${esc(l.href)}" rel="me noopener">${esc(l.label)}</a>`).join("")}`;
// Free audit form on the right of every contact box: website and email.
// AUDIT_ENDPOINT, when set, receives the form as JSON (for example a Web3Forms
// key); until then the details are carried into a pre-filled email instead.
// Without JavaScript the form is hidden and the plain buttons take over.
const AUDIT_ENDPOINT = "https://api.web3forms.com/submit";
const AUDIT_KEY = "e91e9881-1559-4e46-84d1-5e690f4b985a";
const auditForm = `<form class="audit-form" data-mail="${esc(profile.email)}" data-subject="${esc(enquiry.subject)}" data-body="${esc(enquiry.body)}" data-endpoint="${esc(AUDIT_ENDPOINT)}" data-key="${esc(AUDIT_KEY)}">
<h3>Get your free SEO audit</h3>
<label for="audit-url">Your website</label>
<input id="audit-url" name="website" type="text" inputmode="url" autocomplete="url" placeholder="yourwebsite.com" required>
<label for="audit-email">Your email</label>
<input id="audit-email" name="email" type="email" autocomplete="email" placeholder="you@company.com" required>
<input type="checkbox" name="botcheck" class="audit-trap" tabindex="-1" autocomplete="off" aria-hidden="true">
<button class="btn btn-hero" type="submit">Get my free audit</button>
<p class="audit-note" role="status" aria-live="polite">Free, no obligation. I reply within 24 hours.</p>
</form>`;
const auditJs = `document.addEventListener("submit", function (e) {
  var f = e.target;
  if (!f.classList || !f.classList.contains("audit-form")) return;
  e.preventDefault();
  if (!f.reportValidity()) return;
  var site = f.website.value.trim(), email = f.email.value.trim(), note = f.querySelector(".audit-note");
  if (typeof gtag === "function") gtag("event", "audit_request", { page_path: location.pathname });
  if (!f.dataset.endpoint) {
    location.href = "mailto:" + f.dataset.mail + "?subject=" + encodeURIComponent(f.dataset.subject) + "&body=" + encodeURIComponent(f.dataset.body.replace("Website:", "Website: " + site + "\\nMy email: " + email));
    return;
  }
  var btn = f.querySelector("button"); btn.disabled = true; note.textContent = "Sending...";
  // FormData keeps this a simple request (no CORS pre-check), which Web3Forms requires.
  var data = new FormData();
  data.append("access_key", f.dataset.key); data.append("subject", "Free SEO audit request: " + site);
  data.append("from_name", "seoexpertinkarachi.online"); data.append("replyto", email);
  data.append("website", site); data.append("email", email); data.append("page", location.href);
  if (f.botcheck.checked) data.append("botcheck", "on");
  fetch(f.dataset.endpoint, { method: "POST", body: data })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (!j.success) throw 0; f.reset(); note.textContent = "Thanks. I will reply to " + email + " within 24 hours."; })
    .catch(function () { note.textContent = "Could not send. Please email " + f.dataset.mail + " instead."; })
    .finally(function () { btn.disabled = false; });
});`;
const contactBlock = (heading, text) => `<section id="contact"><div class="wrap"><div class="contact rv">
<div class="contact-copy">
<h2>${esc(heading)}</h2><p>${esc(text)}</p>
<div class="cta contact-btns" style="display:flex;flex-wrap:wrap;gap:12px">${contactButtons()}</div>
<p class="contact-mail">Or write to <a href="${mailto}">${esc(profile.email)}</a>.</p>
</div>
${auditForm}
</div></div></section>`;
const band = ({ crumbs, eyebrow, title, lede }) => `<section class="hero-dark case-band">
${caseFx}
<div class="wrap"><div class="hero-content" style="max-width:780px">
<nav class="crumbs rise" aria-label="Breadcrumb"><a href="/">Home</a> / ${crumbs}</nav>
<span class="eyebrow rise" style="--dl:.06s;margin-top:18px">${esc(eyebrow)}</span>
<h1>${esc(title)}</h1>
<p class="lede rise" style="--dl:.16s">${esc(lede)}</p>
</div></div>
</section>`;
const resultCards = verified.map((v, i) => `<div class="stat rv" style="--i:${i}"><span class="badge badge-ok">Verified</span><span class="v">${counter(v.value)}</span><span class="l">${esc(v.label)}</span><span class="d">${esc(v.detail)}</span><a href="/case-studies/${v.caseSlug}/">See the evidence</a><span class="s">${esc(v.source)}</span></div>`).join("\n");
const steps = () => `<ol class="num-cards">${processSteps.map((p, i) => `<li class="rv" style="--i:${i}"><h3><span class="num">${String(i + 1).padStart(2, "0")}.</span>${esc(p.step)}</h3><p>${esc(p.text)}</p></li>`).join("")}</ol>`;
const head = (kicker, title, intro = "", center = false) => `<div class="sec-head${center ? " center" : ""}"><span class="kicker-sm">${esc(kicker)}</span><h2 class="split">${esc(title)}</h2>${intro ? `<p class="section-intro">${esc(intro)}</p>` : ""}</div>`;
const icon = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const socialLinks = () => [
  `<a href="${mailto}" aria-label="Email">${icon('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>')}</a>`,
  profile.whatsapp ? `<a href="https://wa.me/${esc(profile.whatsapp)}" rel="noopener" aria-label="WhatsApp">${icon('<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1.2-1.2 2 1-.5 1.7c-3.6.4-7.6-3.6-7.2-7.2l1.7-.5 1 2z"/>')}</a>` : "",
  ...profile.links.map((l) => `<a href="${esc(l.href)}" rel="me noopener" target="_blank" aria-label="${esc(l.label)} (opens in a new tab)">${/linkedin/i.test(l.label) ? '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.9 8.6H3.6V20h3.3zM5.25 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.4c0-3.1-1.7-4.9-4.3-4.9-1.4 0-2.4.7-2.9 1.5V8.6H10V20h3.3v-5.7c0-1.5.5-2.6 1.9-2.6s1.9 1.1 1.9 2.7V20h3.3z"/></svg>' : icon('<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>')}</a>`),
].join("");
// Named reference, so a page that is read on its own still says who the person is.
const personRef = { "@type": "Person", "@id": `${SITE}/#person`, name: profile.name, jobTitle: profile.title, url: `${SITE}/about/` };
const personLd = {
  "@type": "Person", "@id": `${SITE}/#person`, name: profile.name, ...(profile.photo ? { image: `${SITE}${profile.photo}` } : {}), jobTitle: profile.title, email: `mailto:${profile.email}`, url: `${SITE}/`,
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
  worksFor: { "@type": "Organization", name: "Digital Eggheads" },
  hasCredential: courses.filter((c) => c.credential).map((c) => ({ "@type": "EducationalOccupationalCredential", name: c.title, credentialCategory: "certification", url: c.link, recognizedBy: { "@type": "Organization", name: "Google" } })),
  knowsAbout: ["Search engine optimization", "Technical SEO", "Local SEO", "Structured data", "Answer engine optimization", "Generative engine optimization"],
  makesOffer: services.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, description: s.outcome } })),
  // Several people in Karachi share this name, including a software engineer, so say plainly who this is.
  disambiguatingDescription: `${profile.title} in Karachi, Pakistan, at Digital Eggheads. Runs ${SITE.replace("https://", "")}.`,
  sameAs: profile.links.map((l) => l.href),
};

const serviceLd = {
  "@type": "ProfessionalService", "@id": `${SITE}/#service`, name: profile.name, alternateName: `${profile.name}, SEO Expert in Karachi`, url: `${SITE}/`,
  ...(profile.photo ? { image: `${SITE}${profile.photo}` } : {}), email: `mailto:${profile.email}`,
  ...(profile.whatsapp ? { telephone: `+${profile.whatsapp}` } : {}),
  address: { "@type": "PostalAddress", addressLocality: "Karachi", addressRegion: "Sindh", addressCountry: "PK" },
  areaServed: [{ "@type": "City", name: "Karachi" }, { "@type": "Country", name: "Pakistan" }],
  founder: { "@id": `${SITE}/#person` },
  hasMap: profile.googleMaps, sameAs: [profile.googleMaps, profile.googleEntity],
};

const home = page({
  title: `SEO Expert in Karachi | ${profile.name}, SEO Specialist`,
  description: "SEO expert in Karachi with 4+ years growing organic traffic and leads through technical SEO, content, local SEO and AI search. Results you can check in GA4.",
  pathname: "/",
  jsonld: { "@context": "https://schema.org", "@graph": [{ "@type": "WebSite", "@id": `${SITE}/#website`, url: `${SITE}/`, name: profile.name, publisher: { "@id": `${SITE}/#person` } }, personLd, serviceLd,
    { "@type": "FAQPage", "@id": `${SITE}/#faq`, mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] },
  body: `
<section class="studio-hero${profile.cutout ? " has-cutout hero-banner" : ""}">
${profile.cutout ? bannerFx : ""}
<div class="outline-band" aria-hidden="true"><div class="row"><span>SEO SPECIALIST</span><span class="dim">ORGANIC GROWTH</span><span>SEO SPECIALIST</span><span class="dim">ORGANIC GROWTH</span></div></div>
<div class="wrap hero-grid">
<div class="hero-left">
<span class="hello rise">Hello, I&rsquo;m</span>
<h1 class="hero-name">${esc(profile.name)} <span class="hero-role">SEO Expert in Karachi</span></h1>
<div class="cta rise" style="--dl:.2s"><a class="btn btn-hero btn-lg" href="#case-studies">View Case Studies <span class="arr" aria-hidden="true">&rarr;</span></a></div>
</div>
<div class="hero-visual">
${profile.cutout
  ? `<img class="hero-cutout" src="${esc(profile.cutout)}" srcset="${esc(profile.cutoutSmall)} 420w, ${esc(profile.cutoutMedium)} 600w, ${esc(profile.cutout)} 800w" sizes="(min-width: 980px) 467px, 326px" alt="${esc(profile.name)}, ${esc(profile.title)}" width="800" height="908" fetchpriority="high">`
  : profile.photo
    ? `<img class="studio-portrait" src="${esc(profile.photo)}" alt="${esc(profile.name)}, ${esc(profile.title)}" width="346" height="346" fetchpriority="high" decoding="async">`
    : `<div class="graph-card" aria-hidden="true"><div class="gc-head"><span>Organic clicks</span><span class="badge badge-demo">Illustration</span></div>${heroFx(true, ["graph"])}</div>`}
</div>
<div class="hero-right rise" style="--dl:.22s">
<h2>About Me</h2>
<p>I&rsquo;m a <strong>Senior SEO Specialist</strong> in Karachi helping brands get more <strong>leads and sales from Google and AI search</strong>. Every result is tracked in your own Search Console and GA4.</p>
<h2>Find me on</h2>
<div class="socials">${socialLinks()}</div>
</div>
</div></section>

<section id="results"><div class="wrap">
${head("Proof", "Results from real client work", "Projects I delivered as Senior SEO Specialist at Digital Eggheads. Client names are withheld, and every figure links to the Search Console or GA4 report it comes from. Each card says which periods it compares: year on year, back-to-back months, or equal windows in Google's new AI features report.")}
<div class="stats">
${resultCards}
</div>
</div></section>

<section id="services"><div class="wrap">
${head("Services", "How I can help", "Pick one piece or combine them. Every engagement starts from your own data.", true)}
<div class="grid-3">
${services.map((s, i) => `<a class="svc rv" style="--i:${i % 3}" href="/services/#${s.id}"><span class="ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${s.icon}</svg></span><h3>${esc(s.name)}</h3><p>${esc(s.outcome)}</p><span class="more-link">Learn more</span></a>`).join("\n")}
</div>
</div></section>

<section id="case-studies"><div class="wrap">
${head("Case studies", "Real problems, measured results", "What the problem was, what I changed and when, the before and after numbers, and what the evidence cannot prove.", true)}
<div class="filters" role="group" aria-label="Filter case studies">
${allTags.map((t, i) => `<button type="button" data-filter="${esc(t)}" aria-pressed="${i === 0}">${esc(t)}</button>`).join("")}
</div>
<div class="cards even" id="cards">
${caseStudies.map(caseCard).join("\n")}
</div>
<p id="filter-status" class="section-intro" aria-live="polite"></p>
</div></section>

<section id="process"><div class="wrap">
${head("Process", "How we work together")}
${steps()}
</div></section>

<section id="why"><div class="wrap">
${head("Why me", "What you can expect")}
<div class="promise-grid">
${promises.map((p, i) => `<div class="panel rv" style="--i:${i % 2}"><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join("\n")}
</div>
<div class="two" style="margin-top:22px">
<div class="panel rv"><h3>Who I work with</h3><ul>${audiences.map((a) => `<li>${esc(a)}</li>`).join("")}</ul></div>
<div class="panel rv" style="--i:1"><h3>Industries I have worked in</h3><ul class="tools" style="margin:6px 0 0">${industries.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></div>
</div>
</div></section>

<section id="about-teaser"><div class="wrap"><div class="exp">
<div class="exp-main rv">
<div class="big"><b>4+</b><span>Years of<br>SEO experience</span>${profile.avatar ? `<img class="avatar" src="${esc(profile.avatar)}" alt="${esc(profile.name)}, SEO expert in Karachi" width="168" height="168" loading="lazy" decoding="async">` : ""}</div>
<h2>Meet Moiz</h2>
<p>I am a Senior SEO Specialist based in Karachi. I have managed end-to-end SEO for more than 20 websites, from local clinics to e-commerce stores and software companies, across technical, on-page, off-page, local and AI search.</p>
<a class="btn btn-hero" href="/about/">More about me</a>
</div>
<div class="exp-side">
<div class="rv"><b>20+</b><span>Websites managed</span></div>
<div class="rv" style="--i:1"><b>${industries.length}</b><span>Industries worked in</span></div>
<div class="rv" style="--i:2"><b>4</b><span>Countries targeted: Pakistan, Australia, UK, US</span></div>
<div class="rv" style="--i:3"><b>3</b><span>Data sources behind every report: GSC, GA4, Semrush</span></div>
</div>
</div></div></section>

<section id="tools"><div class="wrap">
${head("Toolkit", "Tools I work with every day", "", true)}
<ul class="tool-grid">${tools.slice(0, 12).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
</div></section>

<section id="faq"><div class="wrap">
${head("FAQ", "Questions clients ask")}
<div class="faq">${faq.map((f) => `<details class="rv"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div>
</div></section>

${guidesBlock(posts.slice(0, 3), "Latest from the blog")}
${contactBlock("Is your website traffic dropping?", "Fewer clicks, fewer leads, rankings slipping and no clear reason why. Enter your website and email and I will do a free SEO audit, then tell you exactly why your traffic dropped and what to fix first to get it back.")}
`,
});

const servicesPage = page({
  title: "SEO Services in Karachi | Audits, Technical, Local and AI SEO",
  description: "SEO services in Karachi: audits, technical SEO and migrations, content strategy, local SEO and Google Business Profile, AI search and monthly SEO.",
  pathname: "/services/",
  crumb: "Services",
  jsonld: { "@context": "https://schema.org", "@graph": [personLd, ...services.map((s) => ({ "@type": "Service", name: s.name, description: s.outcome, provider: personRef, areaServed: [{ "@type": "City", name: "Karachi" }, { "@type": "Country", name: "Pakistan" }] })), { "@type": "FAQPage", "@id": `${SITE}/services/#faq`, mainEntity: servicesFaq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] },
  body: `
${band({ crumbs: "Services", eyebrow: "Services", title: "SEO services in Karachi that start from your data", lede: "Every engagement begins with your own Search Console and GA4, so we agree on the starting point before any work begins." })}
<div class="wrap">
<section style="padding-bottom:10px">${head("What I offer", "Six ways I can help your brand grow")}
<ul class="svc-rows">${services.map((s, i) => `<li class="rv from-left" style="--i:${i}"><a href="#${s.id}"><span class="ic">${icon(s.icon)}</span><b>${esc(s.name)}</b><span class="desc">${esc(s.outcome)}</span><span class="go">Details &rarr;</span></a></li>`).join("")}</ul></section>
${services.map((s) => `<section id="${s.id}" class="svc-detail rv"><div><h2>${esc(s.name)}</h2><p class="lede-sm">${esc(s.outcome)}</p><a href="/case-studies/${s.proof.slug}/">${esc(s.proof.label)}</a></div>
<div class="panel"><h3>What is included</h3><ul>${s.includes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div></section>`).join("\n")}
<section>${head("Specialist SEO", "SEO for your business type")}
<div class="grid-3">${landings.map((l, i) => `<div class="panel rv" style="--i:${i}"><h3><a href="/${l.slug}/">${esc(l.h1)}</a></h3><p>${esc(l.description)}</p></div>`).join("")}</div></section>
<section>${head("Process", "How we work together")}
${steps()}</section>
</div>
<section id="faq"><div class="wrap">
${head("FAQ", "Questions about my SEO services")}
<div class="faq">${servicesFaq.map((f) => `<details class="rv"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div>
</div></section>
${contactBlock("Not sure which service you need?", "Enter your website for a free SEO audit. I will tell you what is holding it back and where I would start.")}`,
});

const aboutPage = page({
  title: `About ${profile.name} | SEO Expert in Karachi`,
  description: `${profile.name} is a ${profile.title} in Karachi with 4+ years of experience and 20+ websites managed across technical, on-page, local, AEO and GEO.`,
  pathname: "/about/",
  crumb: "About",
  jsonld: { "@context": "https://schema.org", "@type": "ProfilePage", url: `${SITE}/about/`, mainEntity: personLd },
  body: `
${band({ crumbs: "About", eyebrow: `${profile.title} · ${profile.location}`, title: `About ${profile.name}`, lede: profile.summary })}
<div class="wrap">
<section class="about-intro">${profile.photo ? `<img class="about-photo rv" src="${esc(profile.photo)}" alt="${esc(profile.name)}, SEO expert in Karachi" width="600" height="600" loading="lazy" decoding="async">` : ""}<div><h2>How I approach SEO</h2>
<div class="prose rv"><p>I care about the numbers a business owner can check: clicks, sessions, leads and calls in their own accounts. That is why every result on this site links to the report it comes from, and why I label anything I cannot verify.</p>
<p>I do SEO for every kind of website. Over the last few years that has meant car dealerships and rental companies, clinics and hospitals, online stores, POS and accounting software, schools, non-profits, restaurants, printers, furniture brands and construction firms. The fundamentals stay the same; what changes is which problems matter most in each niche, and I plan around that.</p></div></div></section>

<section><h2>Experience</h2>
<div class="timeline">
${experience.map((j) => `<div class="job rv"><h3>${esc(j.role)}, ${esc(j.org)}</h3><div class="when">${esc(j.period)}</div><ul>${j.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul></div>`).join("\n")}
</div></section>

<section><h2>Skills</h2>
<div class="grid-3">
${skills.map((s, i) => `<div class="panel rv" style="--i:${i % 3}"><h3>${esc(s.group)}</h3><ul>${s.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("\n")}
</div>
<h3 style="margin-top:30px">Tools and platforms</h3>
<ul class="tools">${tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
</section>

<section><div class="two">
<div class="panel rv"><h3>Education</h3><ul>${education.map((e) => `<li>${esc(e.title)}, ${esc(e.org)} (${esc(e.period)})</li>`).join("")}</ul></div>
<div class="panel rv" style="--i:1"><h3>Certifications and courses</h3><ul>${courses.map((e) => `<li>${e.link ? `<a href="${esc(e.link)}" target="_blank" rel="noopener">${esc(e.title)}</a>` : esc(e.title)}, ${esc(e.org)}${e.date ? ` (${esc(e.date)})` : ""}${e.link ? " <small>Verified credential</small>" : ""}</li>`).join("")}</ul><p><a href="${esc(credentialWallet)}" target="_blank" rel="noopener">See all verified credentials</a></p></div>
</div>
<p style="margin-top:18px"><a href="${profile.cv}" download>Download my CV (PDF)</a></p></section>
</div>
${contactBlock("Want to work together?", "Start with a free SEO audit of your website. I will tell you what is holding it back and what to fix first.")}`,
});

function casePage(c) {
  return page({
    title: c.metaTitle || (c.title.length <= 47 ? `${c.title} | SEO Case Study` : c.title),
    description: c.metaDescription || clip(c.summary),
    pathname: `/case-studies/${c.slug}/`,
    crumb: c.title,
    ogType: "article",
    jsonld: { "@context": "https://schema.org", "@type": "Article", headline: c.title, description: c.metaDescription || clip(c.summary),
      ...(c.evidence?.length ? { image: `${SITE}/images/evidence/${c.evidence[0].file}.webp` } : {}),
      author: { "@type": "Person", "@id": `${SITE}/#person`, name: profile.name, url: `${SITE}/about/` }, publisher: { "@id": `${SITE}/#person` },
      datePublished: "%PUBLISHED%", dateModified: "%MODIFIED%", mainEntityOfPage: `${SITE}/case-studies/${c.slug}/`, inLanguage: "en" },
    body: `
<section class="hero-dark case-band">
${caseFx}
<div class="wrap"><div class="hero-content" style="max-width:780px">
<nav class="crumbs rise" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/#case-studies">Case studies</a> / ${esc(c.label)}</nav>
<span class="eyebrow rise" style="--dl:.06s;margin-top:18px">${esc(c.label)} &middot; ${esc(c.industry)}</span>
<h1>${esc(c.title)}</h1>
<p class="lede rise" style="--dl:.16s">${esc(c.summary)}</p>
</div></div>
</section>
<div class="wrap">
<section style="padding:22px 0 0">
<div class="facts rv">
<div><b>Client</b>${esc(c.client)}</div>
<div><b>Market</b>${esc(c.market)}</div>
<div><b>Focus</b>${esc(c.tags.join(", "))}</div>
</div>
</section>

<section style="padding-top:20px"><h2>Results</h2>
<div class="table-wrap rv"><table>
<thead><tr><th scope="col">Metric</th><th scope="col">Before</th><th scope="col">After</th><th scope="col">Change</th><th scope="col">Comparison and source</th></tr></thead>
<tbody>${c.metrics.map((m) => `<tr><th scope="row" style="color:var(--ink);text-transform:none;letter-spacing:0;font-size:.93rem">${esc(m.name)}</th><td data-label="Before">${esc(m.before)}</td><td data-label="After">${esc(m.after)}</td><td class="up" data-label="Change">${esc(m.change)}</td><td class="src-cell"><span class="cmp-chip">${esc(COMPARE[typeOf(m)])}</span>${esc(m.source)}<br><small>${esc(m.period)}</small></td></tr>`).join("")}</tbody>
</table></div>
</section>

<section><div class="case-two">
<div class="panel rv"><h2>The challenge</h2><p>${esc(c.challenge)}</p></div>
<div class="panel rv" style="--i:1"><h2>My role</h2><p>${esc(c.role)}</p></div>
</div></section>

<section><h2>What I did</h2>
<ol class="steps">${c.actions.map((a, i) => `<li class="rv" style="--i:${i}"><time>${esc(a.date)}</time><span>${esc(a.text)}</span></li>`).join("")}</ol>
</section>

<section><h2>Evidence</h2>
<div class="gallery">${c.evidence.map((e, i) => `<figure class="rv" style="--i:${i % 2}">
<a href="/images/evidence/${e.file}.webp" data-lb>${img(e.file, `${e.platform}: ${e.report}`)}</a>
<figcaption><strong>${esc(e.platform)}</strong>${esc(e.caption)}<span class="src">${esc(e.report)} &middot; ${esc(e.period)}</span></figcaption>
</figure>`).join("")}</div>
</section>

<section><div class="note rv"><h2>Limits of this evidence</h2><ul>${c.limitations.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></div></section>

</div>
${guidesBlock(guidesFor([c.slug]), "Guides based on this project")}
${contactBlock("Want results like this for your brand?", "Send me your website for a free SEO audit. I will tell you what is holding it back and how I would approach it.")}`,
  });
}

function landingPage(l) {
  const url = `${SITE}/${l.slug}/`;
  return page({
    title: l.title,
    description: l.description,
    pathname: `/${l.slug}/`,
    crumb: l.crumb,
    jsonld: { "@context": "https://schema.org", "@graph": [
      { "@type": "Service", "@id": `${url}#service`, name: l.h1, serviceType: l.crumb, description: l.description, url,
        provider: personRef, areaServed: [{ "@type": "City", name: "Karachi" }, { "@type": "Country", name: "Pakistan" }] },
      { "@type": "FAQPage", mainEntity: l.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ] },
    body: `
${band({ crumbs: esc(l.crumb), eyebrow: l.eyebrow, title: l.h1, lede: l.lede })}
<div class="wrap">
${l.sections.map((s) => `<section class="rv"><h2>${esc(s.h2)}</h2><div class="prose">${s.paras.map((p) => `<p>${esc(p)}</p>`).join("")}</div></section>`).join("\n")}
<section><div class="panel rv"><h2>${esc(l.includesTitle)}</h2><ul>${l.includes.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
<p><a href="/services/">See all SEO services</a></p></div></section>
<section>${head("Process", "How we work together")}
${steps()}</section>
</div>
<section id="case-studies"><div class="wrap">
${head("Proof", "Related case studies", l.proofIntro, true)}
<div class="cards even">${caseStudies.filter((c) => l.cases.includes(c.slug)).map(caseCard).join("\n")}</div>
</div></section>
<section id="faq"><div class="wrap">
${head("FAQ", "Questions clients ask")}
<div class="faq">${l.faq.map((f) => `<details class="rv"><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join("")}</div>
</div></section>
${guidesBlock(guidesFor(l.cases))}
${contactBlock("Get a free audit of your website", "Enter your website and I will do a free SEO audit, then tell you what is holding it back and where I would start.")}`,
  });
}




const blogIndex = page({
  title: "SEO Blog: Practical Guides from Real Client Work",
  description: "Practical SEO guides on AI search, local SEO, technical fixes and Search Console, written from real client work in Pakistan, Australia, the UK and the US.",
  pathname: "/blog/",
  crumb: "Blog",
  jsonld: { "@context": "https://schema.org", "@type": "Blog", "@id": `${SITE}/blog/#blog`, name: `${profile.name} SEO Blog`, url: `${SITE}/blog/`, author: personRef, publisher: { "@id": `${SITE}/#person` }, inLanguage: "en",
    blogPost: posts.map((p) => ({ "@type": "BlogPosting", headline: p.h1, url: `${SITE}/blog/${p.slug}/`, datePublished: p.date })) },
  body: `
${band({ crumbs: "Blog", eyebrow: "SEO blog", title: "Practical SEO, from real client work", lede: "Guides on AI search, local SEO, technical fixes and measurement. Every example comes from a real project, and every number links to its evidence." })}
<div class="wrap"><section><h2 class="vh">All guides</h2><div class="post-grid">${posts.map(postCard).join("\n")}</div></section></div>
${contactBlock("Is your website traffic dropping?", "Enter your website and email and I will do a free SEO audit, then tell you why your traffic dropped and what to fix first.")}`,
});

function postPage(p) {
  const url = `${SITE}/blog/${p.slug}/`;
  const related = caseStudies.filter((c) => p.cases.includes(c.slug));
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  return page({
    title: p.title,
    description: p.description,
    pathname: `/blog/${p.slug}/`,
    trail: [{ name: "Blog", path: "/blog/" }, { name: p.h1, path: `/blog/${p.slug}/` }],
    ogType: "article",
    ogImage: p.image,
    ogAlt: p.imageAlt,
    jsonld: { "@context": "https://schema.org", "@graph": [{ "@type": "BlogPosting", "@id": `${url}#article`, headline: p.h1, description: p.description, ...(p.answer ? { abstract: p.answer } : {}),
      image: { "@type": "ImageObject", url: `${SITE}${p.image}`, width: 1200, height: 630 },
      author: { "@type": "Person", "@id": `${SITE}/#person`, name: profile.name, url: `${SITE}/about/`, jobTitle: profile.title },
      publisher: { "@id": `${SITE}/#person` }, datePublished: p.date, dateModified: p.updated, mainEntityOfPage: url,
      isPartOf: { "@type": "Blog", "@id": `${SITE}/blog/#blog`, name: `${profile.name} SEO Blog`, url: `${SITE}/blog/` }, ...(p.keyword ? { keywords: [p.keyword, ...(p.semantic ? p.semantic.split(",").map((k) => k.trim()) : [])].join(", ") } : {}), wordCount: p.words, inLanguage: "en" },
      ...(p.faq.length ? [{ "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: p.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }] : [])] },
    body: `
<section class="hero-dark case-band post-hero">
${caseFx}
<div class="wrap"><div class="hero-content">
<nav class="crumbs rise" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/blog/">Blog</a> / ${esc(p.kicker || "Post")}</nav>
<span class="eyebrow rise" style="--dl:.06s;margin-top:18px">${esc(p.kicker || "SEO")}</span>
<h1>${esc(p.h1)}</h1>
<p class="post-meta rise" style="--dl:.16s">By <a href="/about/">${esc(profile.name)}</a>, ${esc(profile.title)} &middot; <time datetime="${p.date}">${fmtDate(p.date)}</time>${p.updated !== p.date ? ` &middot; Updated <time datetime="${p.updated}">${fmtDateTime(p.updated)}</time>` : ""} &middot; ${p.minutes} min read</p>
</div></div>
</section>
<div class="wrap post-wrap">
<figure class="post-cover"><img src="${esc(p.image)}"${postSrcset(p.image, "(min-width: 820px) 788px, calc(100vw - 32px)")} alt="${esc(p.imageAlt)}" width="1200" height="630" fetchpriority="high" decoding="async"></figure>
${p.answer ? `<div class="short-answer"><b>Short answer</b><p>${esc(p.answer)}</p></div>` : ""}
${p.toc.length > 2 ? `<nav class="post-toc" aria-label="In this guide"><b>In this guide</b><ol>${p.toc.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join("")}</ol></nav>` : ""}
<article class="post-content">${p.html}</article>
<aside class="author-box">
<img src="${esc(profile.cutoutSmall)}" alt="" width="84" height="84" loading="lazy">
<div><b>Written by <a href="/about/">${esc(profile.name)}</a></b><p>${esc(profile.title)} in Karachi with 4+ years of experience and 20+ websites managed. Every result I mention links to its Search Console or GA4 evidence.</p></div>
</aside>
</div>
${related.length ? `<section id="case-studies"><div class="wrap">${head("Proof", "Case studies behind this guide", "", true)}<div class="cards even">${related.map(caseCard).join("\n")}</div></div></section>` : ""}
${more.length ? `<section><div class="wrap">${head("Blog", "More guides")}<div class="post-grid">${more.map(postCard).join("\n")}</div></div></section>` : ""}
${contactBlock("Want this checked on your site?", "Enter your website and email and I will do a free SEO audit, then tell you what is holding it back and what to fix first.")}`,
  });
}

const notFound = page({ title: `Page not found | ${profile.name}`, description: "This page does not exist.", pathname: "/404", body: `<section class="hero"><div class="wrap"><h1>Page not found</h1><p class="lede">That page does not exist. Try the <a href="/">home page</a> or the <a href="/services/">services</a>.</p></div></section>` });

await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
await cp(path.join(root, "public"), dist, { recursive: true });
// Case studies carry their own dates in the schema, filled in from the same record as the sitemap.
const caseHtml = new Map(caseStudies.map((c) => {
  const html = casePage(c), at = stamp(`/case-studies/${c.slug}/`, html);
  return [c.slug, html.replace("%PUBLISHED%", at.first > PUBLISHED ? at.first : PUBLISHED).replace("%MODIFIED%", at.date)];
}));
await writeFile(path.join(dist, "index.html"), home);
for (const [dir, html] of [["services", servicesPage], ["about", aboutPage], ...landings.map((l) => [l.slug, landingPage(l)])]) {
  await mkdir(path.join(dist, dir), { recursive: true });
  await writeFile(path.join(dist, dir, "index.html"), html);
}
await writeFile(path.join(dist, "404.html"), notFound.replace(/<meta name="robots"[^>]+>\n/, "").replace(/<link rel="canonical"[^>]+>\n/, '<meta name="robots" content="noindex">\n'));
for (const c of caseStudies) {
  await mkdir(path.join(dist, "case-studies", c.slug), { recursive: true });
  await writeFile(path.join(dist, "case-studies", c.slug, "index.html"), caseHtml.get(c.slug));
}
if (posts.length) {
  await mkdir(path.join(dist, "blog"), { recursive: true });
  await writeFile(path.join(dist, "blog", "index.html"), blogIndex);
  for (const p of posts) {
    await mkdir(path.join(dist, "blog", p.slug), { recursive: true });
    await writeFile(path.join(dist, "blog", p.slug, "index.html"), postPage(p));
  }
}
const urls = [["/", home], ["/services/", servicesPage], ...landings.map((l) => [`/${l.slug}/`, landingPage(l)]), ["/about/", aboutPage], ...caseStudies.map((c) => [`/case-studies/${c.slug}/`, casePage(c)])]
  .map(([u, html]) => [u, stamp(u, html).date]);
saveStamps();
if (posts.length) urls.push(["/blog/", posts.map((p) => p.updated).sort().at(-1)], ...posts.map((p) => [`/blog/${p.slug}/`, p.updated]));
await writeFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, d]) => `<url><loc>${SITE}${u}</loc><lastmod>${d}</lastmod></url>`).join("\n")}\n</urlset>\n`);
await writeFile(path.join(dist, "blog", "feed.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(profile.name)} SEO Blog</title><link>${SITE}/blog/</link><description>Practical SEO guides from real client work</description><language>en</language><atom:link href="${SITE}/blog/feed.xml" rel="self" type="application/rss+xml"/>\n${[...posts].sort((a, b) => b.updated.localeCompare(a.updated)).map((p) => `<item><title>${esc(p.h1)}</title><link>${SITE}/blog/${p.slug}/</link><guid>${SITE}/blog/${p.slug}/</guid><description>${esc(p.description)}</description><pubDate>${new Date(`${p.date}T00:00:00Z`).toUTCString()}</pubDate><atom:updated>${p.updated}</atom:updated></item>`).join("\n")}\n</channel></rss>\n`);
await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

for (const c of caseStudies) for (const e of c.evidence) {
  for (const f of [`${e.file}.webp`, `${e.file}-720.webp`]) if (!existsSync(path.join(dist, "images/evidence", f))) throw new Error(`Missing evidence image ${f}`);
}
console.log(`Built ${urls.length} pages + 404 for ${SITE}`);
