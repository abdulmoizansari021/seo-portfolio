# Refresh and technical check playbook

Runs every Monday, Wednesday and Friday. Each run checks the live site for technical problems, fixes them, and improves published blog posts. Abdul Moiz Ansari asked for this on 12 Dec 2026 and gave standing permission to fix, update and push in this repository without asking first. That covers this repository only: never DNS, Vercel settings, Search Console, client websites or anything else.

New posts are not written here. PLAYBOOK.md covers those (Monday and Thursday, on the other computer). This file replaces its Step 6.

## The one rule about dates

A date and time is the result of an update, never the goal. Google says it uses a page's last-modified date only when it is consistently accurate, and its guidance warns against changing dates to look fresh when the content hasn't really changed. So:

- `updated:` on a post changes only when a reader would notice the improvement.
- Never touch a post just to move its date. If nothing is worth improving, change nothing and say so in the log. That is a good run.
- `src/lastmod.json` handles every other page by itself. Never edit it by hand.

## Step 1: Start

1. `git pull --ff-only`. If it fails or the tree isn't clean, stop and report.
2. Read this file, the voice, facts and SEO rules in PLAYBOOK.md Step 4, and the top 5 entries of `log.md`.

## Step 2: Technical check

1. `node scripts/audit-live.mjs`. Fix every problem at its source (`scripts/build.mjs`, `src/data.mjs`, `src/posts/`), not in `dist/`.
2. On Mondays also run Lighthouse on the home page and one blog post, if Chrome is available: `npx -y lighthouse@12 <url> --only-categories=performance,accessibility,seo,best-practices --output=json --output-path=<temp file> --chrome-flags="--headless=new" --quiet`. One run is noisy, so use the median of 3. Note the scores in the log. Investigate if the median performance score falls more than 10 points below the last entry.
3. If a fix is risky (URLs, redirects, canonicals, robots.txt, removing a page, a visual redesign), don't make it. Describe it in the report for Moiz.

## Step 3: Pick 2 posts

Choose the 2 posts with the oldest `updated:` value, skipping any updated in the last 10 days. If Search Console data for this site is reachable, prefer posts at position 8 to 20 or with a low click-through rate. If no post qualifies, skip to Step 5.

## Step 4: Improve them

For each post, read it fully, search its keyword and read what the top results cover now. Then make one or two real improvements:

- Add a missing subtopic or answer (80 to 200 words), placed where it belongs.
- Correct anything that has gone out of date: a Google feature, a tool's menu name, a limit, a policy. Check the official page first.
- Replace a vague passage with a clearer, more specific one.
- Add a useful question to the FAQ (5 at most), or an internal link to a newer post if the post has fewer than 5.

Every refreshed post must work for SEO, AEO and GEO together. Before choosing what to improve, check the post against the "SEO, AEO and GEO together" list in PLAYBOOK.md Step 4. A failed item on that list is the first thing to fix, for example a question heading whose first sentence doesn't answer it, or a key fact with no source or time period.

Facts: numbers about clients only from `src/data.mjs`. Claims about Google or any vendor only after reading their official page in this run. Never invent a statistic, quote, client or result. Never remove a working section or change a slug, title or H1 without Search Console data to justify it.

Then set `updated:` to the real current time in Karachi: `node -p "new Date(Date.now()+5*36e5).toISOString().slice(0,19)+'+05:00'"`. The post shows it as "Updated 12 Dec 2026, 6:38 PM PKT", and the schema, sitemap and feed use the same value.

## Step 5: Build, check, publish

1. If there is a new image in `public/images/blog/`, run `python scripts/small-images.py`.
2. `npm run build`, `npm run check`, `node scripts/semantic-check.mjs`. All must pass. No "—" in `src/posts/`.
3. `git diff`: read the whole diff. Only intended files may change. `src/lastmod.json` belongs in the commit when it changed.
4. Add an entry to the top of `log.md`: date, technical problems found and fixed, each post updated and what changed, Lighthouse scores if measured, sources checked, anything skipped and why.
5. Commit only the changed files, ending the message with the session's usual Co-Authored-By line, `git pull --ff-only`, then `GIT_TERMINAL_PROMPT=0 git push origin main`. Never force. If the push fails, leave the commit and report it.
6. Wait for Vercel (poll up to 3 minutes), confirm the new `updated` time is on the live post, and run `node scripts/audit-live.mjs` again.
7. `node scripts/ping.mjs <each changed path>`.

## Step 6: Report

In Roman Urdu, under 10 lines: what was broken and fixed, which posts were improved and how, and anything Moiz has to do himself.
