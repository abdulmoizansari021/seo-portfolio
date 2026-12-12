---
title: Technical SEO Audit Checklist: What to Check First
h1: Technical SEO audit checklist: the order I actually work in
description: Not sure where a technical SEO audit should start? Here's my technical SEO audit checklist in the order I work, with the problems I find on real sites.
answer: Run a technical SEO audit in this order: check the site for hacks, crawl it and review robots.txt, compare Google's indexed pages with the pages you want indexed, fix redirects and broken links, then repair template problems. Page speed comes last. The order matters because each step can change what the next one finds.
date: 2026-12-10
updated: 2026-12-12T19:24:50+05:00
order: 10
kicker: Technical SEO
semantic: robots.txt, XML sitemap, Google Search Console, page indexing report, canonical tags, noindex, redirect chains, orphan pages, internal links, structured data, JavaScript rendering, Core Web Vitals, Screaming Frog, crawl budget
keyword: technical seo audit checklist
image: /images/blog/technical-seo-audit-checklist.webp
imageAlt: Technical SEO audit checklist card showing five steps in order: security, crawling, indexing, redirects and templates
cases: surgical-practice-site-rebuild, car-dealer-domain-migration
---
The first crawl I ran on a New York print shop's website this year said the site was in decent shape. A few weeks later I crawled it again properly, and it turned out only about half of its live pages could actually be indexed. The first pass had also flagged seven "duplicate" pages that weren't duplicates at all. Most of that gap came down to how I'd crawled it the first time.

That's the problem with most versions of a technical SEO audit checklist. They tell you what to look at, but they don't tell you the order, and order is where an audit earns its money. I manage SEO for more than 20 websites, from car dealers and clinics to furniture stores and a university, so what follows is the sequence I actually use. Each step can change what the next one finds, which is why I don't shuffle them.

## What a technical SEO audit checklist should cover

A technical audit checks whether Google can reach your pages and whether it decides they're worth keeping in its index. Content quality and backlinks come later. If a page can't be crawled, nothing you write on it matters.

My tools are boring. A crawler like Screaming Frog, Google Search Console, the CMS itself and a browser with the developer tools open.

## Step 1: Check the site hasn't been hacked

I start here because a hack changes everything else in the report. I learned that the hard way. On one furniture store, my crawl had recorded casino links on several pages, but my analysis only flagged broken outbound links. The spam links returned a normal 200 status, so they slipped through. The hidden code turned up later in 14 pages. Since then, I check where every outbound link goes before I look at anything else.

What I look for:

- Outbound links to gambling, betting, crypto or pharma domains, listed by domain with the pages they sit on
- Hidden blocks of links, usually a div pushed thousands of pixels off screen or shrunk to zero size
- Differences between what a browser sees and what a Googlebot fetch returns
- Google searches like site:yourdomain.com casino, plus any foreign-language pages in the index
- Strange lines in robots.txt

That last one sounds odd, but on a software company's site the robots.txt file was full of casino and crypto URLs. Nobody on the team had written them. On a car dealer's site, 35 hidden links to 30 gambling and supplement domains were injected into every page, and they even showed on the 404 template, which told me the code lived in the theme or a plugin. Cleaning the posts would never have found it.

If you find a hack, stop the audit and get it cleaned. Everything else can wait.

## Step 2: Can Google crawl the pages you care about?

Next I crawl the whole site, and I find URLs three ways: following links from the homepage, pulling every published page from the CMS, and reading every XML sitemap.

On that print shop, the combined crawl found 310 URLs. 291 returned 200, but 75 of those were set to noindex and another 64 were blocked in robots.txt. Only 152 pages were truly crawlable and indexable. The single-method crawl I'd run first had made the picture look much healthier.

The mistake behind those fake duplicates is worth sharing. My first crawler followed redirects automatically, so it recorded the destination page's HTML against the old URL. Seven redirects looked like seven duplicate pages. Turn redirect following off when you audit, or you'll chase duplicates that don't exist.

Two robots.txt problems come up again and again:

- Folders blocked in robots.txt while the same URLs sit in the XML sitemap. Google can't fetch them, so it can't see your noindex tags or redirects either.
- Category folders blocked even though blog posts link to them, which turns real internal links into dead ends.

That print shop also had a services page that turned out to be the theme's demo template, filled with placeholder Latin text, indexable and in the sitemap. It had zero internal links pointing to it. Orphan pages like that are easy to miss unless you compare the crawl against the CMS list.

## Step 3: Compare what's indexed with what should be

Now I open the page indexing report in Google Search Console and compare it with the crawl. I'm looking for two things: pages that should be indexed but aren't, and pages that are indexed but shouldn't be.

On a Karachi car rental site, 221 tag archives made up 43% of the URLs submitted in the sitemap. Most held a single post and around 49 words. We set tags to noindex and the submitted URL count went from 515 to 291. On the same site, five new service pages had been built and then left password protected, so Google couldn't see them at all.

Canonical tags cause quieter problems. A dessert brand's corporate gifting page was missing from its sitemap, and Search Console showed a vague processing error. The real cause was a canonical tag someone had set by hand, without the trailing slash. The SEO plugin treated the page as a duplicate of a URL that didn't exist and left it out of the sitemap.

Crawl budget gets talked about a lot. For most small and mid-sized sites I audit, it isn't the real limit. Thin archives, blocked folders and wrong canonicals are.

### The sitemap date almost nobody checks

A sitemap's lastmod date should change only when the page itself changes. I got this wrong on my own website until December 2026. Every time I published anything, the build stamped all 26 URLs in my XML sitemap with that day's date, including case studies I hadn't touched since October.

It sounds harmless. But Google says it uses the lastmod date only when it's consistently accurate, so a sitemap that claims everything changed today teaches Google to ignore the field. I went back through the site's history, worked out when each page's content had really changed, and now the date moves only when the words, images or links on that page do.

To check yours, open the sitemap and look at the dates. If every page shows the same one, and it matches your last plugin update or deployment, the dates mean nothing. The same goes for changing the "updated" date on a post without changing the post.

## Step 4: Redirects, broken links and redirect chains

This step matters most after a rebuild or a domain change.

When a two-surgeon practice rebuilt its website, 17 URLs that still ranked started returning 404 errors, and the highest-traffic service URL was redirecting to a blog post. I checked every ranking URL against the new site and mapped 23 redirects. Clicks still grew 83% year on year, which I wrote up in the [site rebuild case study](/case-studies/surgical-practice-site-rebuild/). On an electronics store, 8 URLs that still ranked were hard 404s with no redirect, and six of them were linked from the main menu.

Then I check internal links against redirects. A car dealership that moved to a new domain still had 1,021 references to the old domain inside the site, including every blog post and the footer menu. The redirects worked, but every one of those links added a hop. Fixing them is in the [domain migration case study](/case-studies/car-dealer-domain-migration/), and the full process is in my [website migration SEO checklist](/blog/website-migration-seo-checklist/).

What I flag here:

- Ranking URLs that now return 404, from Search Console's pages report
- Redirect chains of two or more hops, and redirects that land on an unrelated page
- Internal links that point to a redirect instead of the final URL
- A plugin that sends every 404 to the homepage

That last one hides problems. One store's plugin had quietly sent 21,844 logged 404s to the homepage, and 563 of those were fake casino URLs left over from a hack.

## Step 5: Template problems that repeat on every page

By this point, the site-wide patterns are usually obvious. These are the cheapest fixes in the whole audit, because one change to a template fixes hundreds of pages.

On the car rental site, 495 of 512 pages had no H1 at all, because the page builder output every heading as an H2. A university site had no SEO plugin, a one-word homepage title and zero meta descriptions. The same program page also existed at two URLs with identical content.

JavaScript rendering belongs in this step too. On a pizza chain's ordering site, the category and product pages showed crawlers a page title and nothing else. The whole menu was invisible to anything that didn't run the JavaScript. If your site is built as a JavaScript app, compare the raw HTML with the rendered page before you write a single meta description.

Structured data is the other template job. I check what the SEO plugin already outputs before adding anything, because duplicate organisation or breadcrumb markup is common. Run your key templates through the Schema Markup Validator and Google's Rich Results Test.

## Where page speed and Core Web Vitals fit

I check Core Web Vitals last on purpose. Speed matters, but it rarely explains a big traffic drop on its own, and fixes usually need a developer. On the university site, the admissions page scored 61 out of 100 on mobile, with real-user Largest Contentful Paint of 3.8 seconds. That went in the report as a developer task, ranked below the duplicate URLs and missing titles because those were blocking more.

The current targets are a Largest Contentful Paint within 2.5 seconds, an Interaction to Next Paint of 200 milliseconds or less and a layout shift score of 0.1 or less. INP replaced First Input Delay in March 2024, so an older checklist that still mentions FID is out of date.

Look at third-party scripts before you touch your images. On my own site the analytics script was the single biggest delay on phones, and in a lab test one case study page went from a Lighthouse score of 68 to 98 with it blocked. I didn't remove it. I made it wait until the visitor scrolls, taps or has been on the page for a few seconds.

Start with the Core Web Vitals report in Search Console, which shows real-user data, then use PageSpeed Insights to find the cause.

## How I prioritise the findings

Every issue gets one question: how many pages does it affect, and does it stop Google from seeing them? A hack or a robots.txt block goes first, whatever the page count. Then anything that stops important pages being indexed. Then redirects and internal links. Template fixes after that, then speed.

I also write down what I couldn't check. If I don't have Search Console access, the report says so, and I don't guess at indexing numbers. If you'd rather hand the whole thing over, this is the work I do on my [SEO services](/services/) page.

## Frequently asked questions

### How do you perform a technical SEO audit?

Crawl the whole site, compare it with what Search Console says is indexed, then work through security, crawling, indexing, redirects, templates and speed in that order. Fix the issues that stop Google seeing your pages first.

### What is included in a technical SEO audit?

Hack and spam checks, robots.txt, XML sitemaps, indexing, canonical tags, redirects, broken links, internal links, structured data, headings and titles at the template level, JavaScript rendering and Core Web Vitals. Content quality and backlinks belong in a full SEO audit.

### How often should I run a technical SEO audit?

I'd run a full one at least once a year and always before and after a redesign, a platform change or a domain move. A quick monthly check of Search Console's indexing and Core Web Vitals reports catches most new problems in between.

### Can I do a technical SEO audit myself?

You can do the basics with a crawler like Screaming Frog and Google Search Console. The hard part is knowing which findings matter and in what order, which is where experience saves time.

### How long does a technical SEO audit take?

For a small site of a few hundred pages, a day or two of work. Large stores and sites with many templates take longer, mainly because every pattern needs checking against Search Console data.

## Where I'd start

If you only have an hour, open your robots.txt file, then run a site: search for your domain with the word casino. Then open the page indexing report and look at which pages Google has chosen not to index. Those three checks catch the problems that do the most damage.

If you'd like me to run the full audit on your site, put the address in the form below and I'll do a free one.
