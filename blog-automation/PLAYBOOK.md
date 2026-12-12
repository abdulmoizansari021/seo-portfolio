# Blog automation playbook

Runs twice a week (Monday and Thursday). Each run publishes one new blog post on seoexpertinkarachi.online (older posts are refreshed by REFRESH.md). Abdul Moiz Ansari gave standing permission on 30 Nov 2026 to research, write, publish, update and push blog content on this site without asking first. That permission covers this repository only. Never touch a client website, a client CMS, Search Console settings or anything outside this repo.

Repo: `C:\Users\DELL 7300\Desktop\SEO Agent\moiz-seo-portfolio` (GitHub main branch, Vercel deploys on push).
Featured image generator: `C:\Users\DELL 7300\Desktop\SEO Agent\moiz-portfolio-blog-plan\featured-images\make.py`.
Private facts about clients (never copy names into the repo): `C:\Users\DELL 7300\.claude\projects\C--Users-DELL-7300-Desktop-SEO-Agent\memory\` and `C:\Users\DELL 7300\Desktop\SEO Agent\portfolio-evidence-private\`.

## Positioning

Abdul Moiz does SEO for every kind of website, not one niche. Posts must relate to his services: technical SEO, on-page, content and keyword strategy, local SEO and Google Business Profile, e-commerce SEO, site migrations, schema, internal linking, AEO/GEO/AI search, Search Console and GA4 measurement, and SEO for specific industries. Rotate niches so the blog shows range (do not publish two posts in a row for the same industry).

## Step 1: Start

1. `git pull --ff-only` in the repo. If it fails, stop and report.
2. Read `blog-automation/log.md`, `blog-automation/topic-backlog.md`, the existing posts in `src/posts/`, and the case studies in `src/data.mjs` (these hold every public number you may quote).

## Step 2: Keyword research and topic choice

1. Take the top open topic in `topic-backlog.md` that does not repeat the last post's industry.
2. Check its volume and difficulty are still current. Semrush MCP first (`phrase_these`, database `us` and `pk`); if it has no API units, use the Semrush website in Chrome (Keyword Overview, bulk mode, type comma-separated keywords, read the table). Record volume, KD and intent.
3. Find 8 to 15 semantic keywords (required, never skip): Semrush related keywords and Keyword Magic Tool, the entities and subtopics the top-ranking pages share, plus "People also ask" and related searches on the Google results page. Prefer terms a reader would expect to see, such as tools, platforms, schema types and related questions.
4. When fewer than 6 topics remain in the backlog, research 10 more: seed Semrush with service terms and industries Moiz has documented work in (see memory files), keep KD under about 45 where possible, and add them to the backlog with volume, KD and the experience each can draw on. Write anonymised descriptions only.
5. Once a month (first Monday), run a competitor gap: Semrush Keyword Gap between seoexpertinkarachi.online and 2 to 3 sites ranking for "seo expert in karachi" / "seo services in karachi". Add winnable informational gaps to the backlog and note the date in the log.
6. Never invent a volume or difficulty. If no tool works, write "Data Required" and pick a topic that already has data.

## Step 3: Competitor check for the chosen keyword

Search the primary keyword on Google (Chrome) and read the top 3 to 5 organic results. Note:
- What page type ranks (guide, list, service page). If service pages dominate, the topic suits a landing page, not a post: skip it and note why in the backlog.
- Subtopics and questions all of them cover (must-haves), and what they miss (your angle, ideally from real client work).
- Their length, roughly, so the post is complete without padding.
Do not copy any wording.

## Step 4: Write the post

File: `src/posts/<slug>.md`. Slug = the primary keyword, short, hyphenated. Front matter:

```
---
title: <SEO title, 50 to 60 characters, primary keyword near the start>
h1: <visible headline, sentence case>
description: <meta description, 140 to 160 characters, includes the keyword>
answer: <the post's main question answered directly in 40 to 65 words, plain text, no links>
date: <today YYYY-MM-DD>
updated: <today, or the Karachi date and time like 2026-12-12T18:38:27+05:00>
order: <highest existing order + 1>
kicker: <2 to 3 word category>
semantic: <comma-separated semantic keywords>
keyword: <primary keyword>
image: /images/blog/<slug>.webp
imageAlt: <describes the featured image>
cases: <comma-separated case study slugs the post draws on, may be empty>
---
```

Meta title and description (Moiz wants them simple and instantly clickable):
- Write them for the searcher's intent: what they want to know or do when they type the keyword.
- Plain everyday words a non-SEO business owner understands. No jargon like "SERP", "GSC" or "entity" in the meta.
- Title: primary keyword at the start, then a clear benefit or answer ("How to Get More Patients", "What's the Difference", "Don't Lose Your Rankings"). 45 to 60 characters. No "From Client Work" style filler.
- Description: 140 to 160 characters. Start with the reader's problem or question, say what they will get, include the keyword once. Concrete, not vague.
- Read both out loud: if it doesn't make you want to click, rewrite it.

Voice (Moiz wants posts to read human-written):
- First person, his experience. Contractions. Short and long sentences mixed. Plain words.
- Open with a real situation or a client question, not a definition.
- No tidy "X, not Y" lines, no groups of three for rhythm, no "In conclusion", "Let's dive in", "In today's world", "game-changer", "unlock", "delve", "navigate", "landscape", "robust", "seamless".
- No em-dashes, no emojis, no bold inside paragraphs. End with one practical "where I'd start" note and the free audit line, never a summary section.
- 1,000 to 1,600 words. `##` and `###` headings phrased the way people search.

Facts:
- Numbers about clients only from `src/data.mjs` case studies (link the case) or from the private memory files, described anonymously ("a Karachi car rental company"). Never name a client, domain or person. Never invent a statistic, study, quote or result.
- Claims about Google or AI tools must be things Google or the vendor has stated publicly. If unsure, leave it out.
- Topics with no documented experience are written as general guides with no client stories.

SEO:
- Primary keyword in title, H1, first 100 words, one H2 and the description.
- Semantic keywords are mandatory: list 8 to 15 in the `semantic:` front matter and work at least 80% of them into the body text naturally, spread across sections (a term in a heading or a sentence where it genuinely belongs). Never stuff, never repeat one term to hit a count. They also feed the schema `keywords` automatically.
- 3 to 5 in-text internal links (hard maximum 5): related posts, matching case studies, and once to the homepage or a landing page (`/local-seo-karachi/`, `/seo-for-doctors-clinics/`, `/ecommerce-seo-pakistan/`, `/services/`).
- Supported Markdown only: `##`, `###`, paragraphs, `-` and `1.` lists, `[text](url)`, `>` quotes.

SEO, AEO and GEO together (required on every post and every refresh, Moiz's request 12 Dec 2026). A post must pass all three before it is published:

SEO, so it ranks:
- The rules above: one clear search intent, the keyword in the title, H1, first 100 words, one H2 and the description, semantic keywords, internal links.

AEO, so it gets used as the direct answer (featured snippets, People also ask, AI Overviews, voice):
- The first sentence under each question-style heading answers that heading on its own. Explanation and stories come after it.
- Including the FAQ, at least four headings are questions, and at least two of those are body headings where the topic allows, phrased the way people ask, taken from People also ask or related searches.
- The `answer:` field holds the main question's direct answer in 40 to 65 words. The site shows it as a "Short answer" box above the post and in the schema, so the opening story can stay. `scripts/semantic-check.mjs` fails without it.
- Steps go in a numbered list and options or checks in a bullet list, so they can be lifted cleanly.
- The FAQ section, as described below.

GEO, so AI assistants (ChatGPT, Gemini, Perplexity, AI Mode) can understand and cite it:
- Every key passage makes sense when read alone. Name the thing ("a Google Business Profile") instead of "it" or "this" in the sentence that carries the fact.
- At least two specific, checkable facts that other pages don't have: a number from a case study with its time period, or something found in real work. Link the case study.
- Say where a claim comes from in the sentence itself ("Google says...", "Search Console shows..."), after reading the official page.
- Use the full, consistent name of each tool, company and schema type.
- Include a limit or a "what this can't prove" where it applies.

None of this may make the writing stiff. If a rule fights the voice rules, rewrite the sentence until it meets both. Never add llms.txt, hidden text or FAQ markup for questions that aren't visible as a shortcut.

FAQ accordion (required on every post, Moiz's request 11 Dec 2026):
- Add a `## Frequently asked questions` section just before the closing `## Where I'd start` heading. Each `###` inside it is one question, and the paragraph under it is the answer. The build turns it into the site's accordion and adds FAQPage schema automatically, so write no HTML or JSON-LD by hand.
- 4 or 5 questions. Take them from Google's "People also ask" for the primary keyword first, then from related searches. Do not repeat a question the body already answers under its own heading.
- Answers: 2 to 4 sentences, first person, plain words, the direct answer in the first sentence. Same fact rules as the body: no invented numbers, only things Google or the vendor has said publicly, or the anonymised experience already used in the post.
- Never put the free audit line or any text after the last answer inside the FAQ section; the section ends at the next `##` heading.

## Step 5: Featured image

1. Add a card to `CARDS` in `make.py` (slug, kicker, title with the key phrase in `<em>`, visual). Visuals: steps, photo, chart, move, venn, pages; add a simple new one to `VISUALS` if none fits. In CSS inside `TPL`, every `%` must be written `%%`.
2. Run `python make.py` in that folder, then open the new PNG and look at it. Fix overlaps or cut-off text before continuing.
3. Copy `<slug>.webp` to `public/images/blog/`. Then run `python scripts/small-images.py` in the repo, which makes the 720 px copy phones load. Never overwrite an image already published under the same name (it is cached for a year); use a new name instead.

## Step 6: Refreshing older posts (moved)

Since 12 Dec 2026 a separate routine refreshes posts and runs the technical check every Monday, Wednesday and Friday. See REFRESH.md. This run only adds one internal link from an older relevant post to the new post, if that post has fewer than 5 in-text links, and then sets that post's `updated:` value.

## Step 7: Build, check, publish

1. `npm run build`, `npm run check` and `node scripts/semantic-check.mjs <slug>`. All three must pass (no broken links, no private strings, at least 8 semantic keywords with 80% used in the body).
2. Go through the SEO, AEO and GEO list in Step 4 line by line and fix anything that fails. Record "SEO / AEO / GEO: passed" in the log with one line on how each was met. Also check: no "—" character in `src/posts/`, the post has 4 or 5 FAQ accordion items with a matching FAQPage block, every JSON-LD block on the new post parses, the title is under 60 characters and the description under 161.
3. Commit only the files you changed (`src/posts`, `src/lastmod.json` if the build updated it, `public/images/blog`, `blog-automation`, and `scripts` only if you had to fix something):
   `git -c user.name="Abdul Moiz Ansari" -c user.email="abdulmoizansari021@gmail.com" commit -m "<message>"` ending with the line `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
4. `git pull --ff-only` again, then `GIT_TERMINAL_PROMPT=0 git push`.
5. Wait for Vercel (poll the live URL every 15 seconds, up to 3 minutes) and confirm the post and its image return 200 and the sitemap lists the post.
6. If the build, check or push fails, do not force anything. Leave the work uncommitted or on the last good commit and report the error.

## Step 8: Log and report

Append to `blog-automation/log.md`: date, post URL, primary keyword with volume and KD, semantic keywords used, internal links added, refresh changes (with before and after titles), competitor notes, anything skipped and why. Delete the topic from the backlog. Commit the log with the post.

Finish with a short report: what was published, what was refreshed, and anything that needs Moiz (for example, requesting indexing in Search Console, which he does himself).
