# Website SEO, AEO and GEO automation

Runs every Monday, Wednesday and Friday, and looks after SEO, AEO and GEO for the whole website: technical health, speed, schema, blog posts, service pages, case studies, the home page and the about page. On 12 Dec 2026 Abdul Moiz Ansari gave standing permission to decide and implement whatever the site needs, and to commit and push it, without asking first.

What the permission covers: everything inside this repository. Use judgement, make the change, and explain it in the report.

What it doesn't cover, ever: DNS, Vercel or Search Console settings, email, client websites or client data, spending money, posting anywhere else in his name, or anything outside this repository.

Limits that protect the rankings the site already has:
- Never delete a page or change a URL. If one truly must go, write the case for it in the report.
- Never set noindex, block a crawler, or change canonicals or robots.txt, except to repair something that is clearly broken.
- Change the title or H1 of a page at most once in 60 days, and record the old and new text in the log. Don't change several titles in one run, or nobody can tell what worked.
- At most one new landing page a month, and only for a real search with its own intent, checked keyword data and enough real experience to fill it. No near-copies that swap a city or industry name.
- Never invent a number, review, client, credential, address or service. New facts about Moiz or his clients come only from him.
- Keep the design. Small layout fixes are fine, redesigns are not.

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

0. `node scripts/gsc.mjs` prints this site's Search Console numbers for the last 28 days against the 28 before. It also lists which sitemap pages Google has indexed and when it last crawled them. Use all of it to decide what to work on in every step below. For a page that isn't indexed 14 days after publishing, check it for a technical cause, add a natural link to it from a page Google crawls often, and name it in the report so Moiz can request indexing. With small numbers (under about 100 impressions for a page), don't read a trend into them or change a title because of them. If it says there is no key or no access, carry on without it and mention that once in the report. Never use the Windsor.ai connector for this site: it belongs to the agency account and holds client sites, and Moiz keeps the two separate. The log is public, so write what you decided and why there, not the full list of searches.
1. `node scripts/audit-live.mjs`. Fix every problem at its source (`scripts/build.mjs`, `src/data.mjs`, `src/posts/`), not in `dist/`.
2. On Mondays also run Lighthouse on the home page and one blog post, if Chrome is available: `npx -y lighthouse@12 <url> --only-categories=performance,accessibility,seo,best-practices --output=json --output-path=<temp file> --chrome-flags="--headless=new" --quiet`. One run is noisy, so use the median of 3. Note the scores in the log. Investigate if the median performance score falls more than 10 points below the last entry.
3. Make every fix that stays inside the limits above. Describe anything outside them in the report.

## Step 3: The day's focus

Every run does Step 2. Then:
- Monday: speed and schema. Run Lighthouse, check that every page's schema matches what is visible, and fix the weakest thing found.
- Wednesday: one page that isn't a blog post (home, services, a landing page, about or a case study), taking the one with the oldest date in `src/lastmod.json`. Improve one thing a visitor or an AI tool would miss: an unanswered question, a vague claim, a missing internal link or an out-of-date fact. Skip it if the page was changed in the last 21 days.
- Friday: visibility. Search 3 of the site's target keywords, note which pages rank, who is cited in AI Overviews and what they cover, and use that to choose the next improvements and to add topics to `topic-backlog.md`.

Then improve 2 posts, as below, if any qualify.

### Picking 2 posts


Choose the 2 posts with the oldest `updated:` value, skipping any updated in the last 10 days. If `node scripts/gsc.mjs` returns data, prefer posts at position 8 to 20 or with a low click-through rate. If no post qualifies, skip to Step 5.

## Step 4: Improve them

For each post, read it fully, search its keyword and read what the top results cover now. Then make one or two real improvements:

- Add a missing subtopic or answer (80 to 200 words), placed where it belongs.
- Correct anything that has gone out of date: a Google feature, a tool's menu name, a limit, a policy. Check the official page first.
- Replace a vague passage with a clearer, more specific one.
- Add a useful question to the FAQ (5 at most), or an internal link to a newer post if the post has fewer than 5.

Every refreshed post must work for SEO, AEO and GEO together. Before choosing what to improve, check the post against the "SEO, AEO and GEO together" list in PLAYBOOK.md Step 4. A failed item on that list is the first thing to fix, for example a question heading whose first sentence doesn't answer it, or a key fact with no source or time period.

Facts: numbers about clients only from `src/data.mjs`. Claims about Google or any vendor only after reading their official page in this run. Never invent a statistic, quote, client or result. Never change a slug or remove a section that works. If you change the meaning of a post, rewrite its `answer:` field to match.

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
