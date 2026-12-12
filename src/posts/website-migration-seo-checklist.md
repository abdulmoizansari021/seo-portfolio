---
title: Website Migration SEO Checklist: Don't Lose Your Rankings
h1: Website migration SEO checklist, from two real launches
description: Moving to a new domain or redesigning your site? Use this simple checklist to keep your Google rankings: redirects, links, sitemap and what to check after.
answer: To migrate a website without losing rankings, list every URL that brings in traffic, map each one to its closest new page with a single 301 redirect, and test those redirects on launch day. Then check for leftover noindex tags, update internal links, submit the new sitemap and watch Search Console for a few weeks.
date: 2026-11-30
updated: 2026-12-12T19:24:50+05:00
order: 3
kicker: Site migrations
semantic: 301 redirects, redirect map, domain change, site relaunch, URL structure, canonical tags, XML sitemap, Change of Address tool, 404 errors, indexing, organic traffic
keyword: website migration seo checklist
image: /images/blog/website-migration-seo-checklist.webp
imageAlt: Website migration SEO checklist: old domain to new domain
cases: car-dealer-domain-migration, surgical-practice-site-rebuild
---
I've been pulled into two migrations this year after they'd already gone live. One was a domain change for a car dealership after a rebrand. The other was a surgical practice whose site relaunch changed most of its URL structure.

Neither was a disaster for organic traffic in the end. Both had problems nobody spotted on launch day, and both taught me something about what a migration checklist actually needs.

Here's the checklist I use now, split into before, launch day and the weeks after.

## Before you launch

Most migration damage is prevented before launch, with a list of the URLs that matter and a redirect for each one.

### Get the list of pages that bring in traffic

This is the step people skip, and it's the one that hurts most.

Export your top pages from Search Console, at least the last 12 months. Add anything with backlinks and anything in your main menu. That list is what you protect. Every URL on it needs a home on the new site.

When the surgical practice relaunched, 17 URLs that were still ranking on Google started returning 404 errors. The highest-traffic service page was redirecting to a blog post. Nobody did this on purpose. The old URL list simply never got checked against the new site.

### Map every old URL to its closest new page

Build a redirect map: for each URL on your list, write down where it should go. Pick the closest match. A treatment page goes to the new treatment page. A model page goes to the new model page.

Sending everything to the homepage is tempting because it's quick. Google tends to treat those as soft 404s, and the visitor lands somewhere that has nothing to do with what they clicked.

### Set up Search Console on the new site early

This is the lesson from the dealership. The new domain's Search Console data only starts on 6 August, so there's no clean "before" to compare against, and I couldn't see the old domain's data either.

If you're changing domains, verify the new domain in Search Console before launch, and make sure you keep access to the old one. You'll want both.

### Decide what you're not moving

Old tag pages, author archives, empty categories, test pages left over from the theme. A migration is a good moment to drop them. On the surgical site, author and uncategorised archives were indexable after the rebuild, so I set them to noindex.

## On launch day

Launch day is mostly checking: redirects, internal links, indexing settings, the sitemap and your Google Business Profile.

### Test the redirects yourself

Don't trust that they're working because someone said so. Take your URL list and check that every old URL returns a single 301 to the right page. 301 redirects are permanent, which is what you want for a migration. Watch for chains, where one redirect leads to another, and loops.

On the dealership, the redirect layer was actually done well: one hop, path kept, no slug changes. The problems were elsewhere.

### Look for the old domain inside the new site

This is where the dealership's problems were. The redirects worked, but the site was still linking to the old domain from the inside. At audit there were 1,021 references to it, including in every blog post and in the footer menu that linked all nine model pages.

Each of those links is a redirect Google has to follow and a signal pointing at a domain you've left. I replaced 274 of them across all 69 blog posts and checked each post afterwards. The rest lived in templates and settings, which needed separate fixes.

Other places to check: author profile URLs, social profile links, PDFs and price lists still hosted on the old domain, and your structured data.

### Check the Google Business Profile links

For a local business this matters more than almost anything else, which is why it's the first item in my [SEO checklist for doctors](/blog/seo-for-doctors-checklist/). Both website links on the surgeon's profile were broken after the relaunch. That's the link patients tap right before they call. Check it the same day you launch.

### Check the staging settings didn't come with you

New sites are usually built on a test address that's hidden from Google, and those settings have a habit of surviving launch day. Two of them can wipe out a site's visibility quietly: a noindex tag on every page, and a robots.txt file that disallows everything.

On WordPress, look under Settings, Reading, and make sure "Discourage search engines from indexing this site" is unticked. Then open the live robots.txt and view the source of three or four pages, searching for the word noindex.

Do it the other way round for the test site. Put it behind a password rather than relying on robots.txt, because a blocked URL can still end up indexed if something links to it.

### Update the sitemap and canonicals

The new XML sitemap should list only new URLs that return a 200. Canonical tags should point to the new pages, not the old ones. Submit the new sitemap in Search Console. If you changed domains, also use the Change of Address tool in the old domain's Search Console settings, which tells Google the move is deliberate.

## The weeks after

Give the move a few weeks before you judge it, and watch the pages on your original list first.

### Watch the right numbers

Expect some movement. Even a clean migration can wobble for a few weeks while Google recrawls everything.

What I watch: clicks and impressions on the pages from my original list, 404 errors in Search Console, and the Page indexing report for the new URLs. If a page that used to bring in traffic disappears, check its redirect first.

For the surgical practice, clicks over the last three months dipped as the new site went live. Year on year, though, clicks were still up 83%. For the dealership, comparing the latest 28 days with the first 28 days of tracking, clicks went from 262 to 655 and average position from 13.8 to 8.6. Part of that is simply the new domain picking up the old one's signals through the redirects, which is what's supposed to happen. Both case studies go into the details: [the dealership migration](/case-studies/car-dealer-domain-migration/) and [the surgical practice rebuild](/case-studies/surgical-practice-site-rebuild/).

### Use the migration to fix what was missing

A new site is a good time to add what the old one never had, including the structured data and answer-first pages from my [AI search optimization checklist](/blog/ai-search-optimization-checklist/). On the dealership, that meant AutoDealer structured data for both branches, internal links on posts that had none, merging a duplicate price post into the main price page, and proper alt text on the model images.

### Check for things that shouldn't be there

One more from the dealership audit, and it surprised me. The site had hidden spam links injected into the theme, on every page. They didn't show up in the posts themselves, only in the rendered HTML. I reported them for the developer to remove. If you're inheriting a site or a theme, look at the raw source of a few pages after launch.

## Frequently asked questions

### Will I lose traffic when I migrate my website?

Some short-term movement is normal, even when everything is done right. Big losses usually come from missing redirects, broken internal links or pages that were dropped without anyone checking whether they ranked.

### How long should I keep 301 redirects after a migration?

Google recommends keeping them for at least a year, and I keep them in place for as long as possible. Removing them early can undo the move for pages that still get links or visits.

### How long does it take Google to process a site move?

Google says a medium-sized site can take a few weeks for most pages to move over, and larger sites can take longer. Keep watching Search Console during that time rather than judging the move in the first few days.

### Should I change my URLs during a redesign?

Only if there is a real reason, such as a messy structure or a domain change. Every changed URL needs a redirect and carries some risk, so keeping the URLs that already rank is the safest choice.

## Where I'd start

If your launch is coming up, get that traffic list out of Search Console this week. Honestly, most of the problems I've seen would have been caught by it.

If you're planning a migration or you've just been through one and something feels off, put your website in the form below and I'll take a look for free.
