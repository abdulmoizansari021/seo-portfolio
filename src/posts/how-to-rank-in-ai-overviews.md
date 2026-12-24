---
title: How to Rank in AI Overviews: What Actually Works
h1: How to rank in AI Overviews: what my Search Console data shows
description: Want your page in Google's AI Overviews? See what gets pages picked, why clicks can drop even when rankings rise, and how to track it in Search Console.
answer: To rank in Google AI Overviews, get the page indexed and ranking in normal search first, then answer one specific question clearly near the top, with the facts in a list or table. Google says no special markup or file is needed. Track it in Search Console's Generative AI performance report, which now shows clicks and impressions.
date: 2026-11-30
updated: 2026-12-24T17:13:22+05:00
order: 5
kicker: AI Overviews
semantic: Google AI Overviews, AI Mode, SGE, featured snippet, zero-click searches, Generative AI performance report, informational queries, AI citations, structured data, E-E-A-T
keyword: how to rank in ai overviews
image: /images/blog/how-to-rank-in-ai-overviews.webp
imageAlt: How to rank in AI Overviews: what Search Console data shows
cases: print-shop-ai-overview-recovery, uk-furniture-ai-search-visibility, ecommerce-rankings-australia
---
I can't promise anyone a spot in Google AI Overviews, and I'd be wary of anyone who does. Google decides which pages to use, the answer changes with the wording of the question, and two people can see different results.

What I can do is show you what I've seen in Search Console across client sites since Google added AI features data to it. Some of it is encouraging. Some of it is uncomfortable, especially if your traffic depends on blog posts.

## How does Google choose pages for AI Overviews?

Google chooses pages for AI Overviews, which started life as SGE, and the newer AI Mode with the same systems it uses for regular search. Its guidance says a page has to be indexed and eligible to appear with a snippet before it can be used. There's no special markup or file that gets you in.

So the starting point for ranking in AI Overviews is ranking in normal search for the question, and ideally being the kind of page that would win a featured snippet. If your page isn't on Google's radar for that query, it's very unlikely to be cited.

## What I've seen earn AI Overview visibility

On a New York print shop's site, most AI Overview visibility comes from how-to guides. Paper types, print sizes, finishing questions. One guide on poster sizes went from about 300 to about 8,300 AI features impressions between two eight-week windows. It answers a common question quickly and plainly, near the top of the page, with the sizes laid out clearly.

That pattern repeats. The pages that show up most in AI features tend to:

- Answer one specific question, early
- Lay out facts in a list or table that's easy to lift
- Come from a site that already ranks for related topics and shows clear E-E-A-T signals, like a named author
- Use structured data that matches what's on the page
- Be easy for crawlers to reach and read

Over the same windows, the print shop's total AI features impressions rose 84%, after a sharp drop in July that it still hasn't fully recovered from. The [print shop case study](/case-studies/print-shop-ai-overview-recovery/) shows both, and it also shows how much of the gain depends on that one guide.

## Make sure Google can actually read the page

This sounds obvious, but it catches sites out. A UK furniture store I audited was blocking several AI crawlers in robots.txt, and its firewall was refusing visitors that weren't normal browsers. Its AI features impressions grew 67% over the last three months compared with the three before. The [furniture store case study](/case-studies/uk-furniture-ai-search-visibility/) explains why I can't tie that growth to one specific change.

If you only check one thing technically, check that your important content is in the HTML and not hidden behind JavaScript or a pop-up.

## The uncomfortable part: rankings up, clicks down

On an Australian football store, average position improved from 13.9 to 8.5 year on year, and clicks rose 33%. Then clicks started sliding back towards last year's level, even though rankings held. When I looked at the queries, AI Overviews were answering the informational queries the store's blog ranked for. People got the answer on Google and didn't need to visit. Zero-click searches, at scale.

That's the risk for any site whose traffic mostly comes from informational content. Earning citations in the AI Overview can mean more impressions and fewer visits, at least for that kind of search intent. My recommendation for that store was to build proper category pages for what people search when they're ready to buy, which I've written about in [category pages vs blog posts](/blog/category-pages-vs-blog-posts/). The store's numbers are in the [e-commerce case study](/case-studies/ecommerce-rankings-australia/).

## How to track AI Overview visibility

Search Console tracks AI Overviews in its Generative AI performance report, which sits with the other Performance reports. It covers AI Overviews and AI Mode together, broken down by page, country, date and device.

Until recently it only showed impressions. On 1 December 2026 Google added clicks and click-through rate, so you can finally see whether being cited brings anyone to your site. I still read it next to the normal Performance report for the same pages, because a page can gain AI impressions while its total clicks fall.

Google is also adding groups of similar AI searches to the Insights report, with an impression share for the larger ones. That's the percentage of AI answers for those searches that linked to your site. It's rolling out gradually, so don't worry if yours isn't there yet.

If you can't find the Generative AI performance report at all, Google says the usual reason is that the site hasn't had enough AI impressions.

A few habits that keep the data honest:

- Compare equal windows, like 8 weeks against the 8 before
- Don't start a comparison before 18 May 2026, when the report's data begins
- Look at which pages drive the change. One page can carry the whole total.
- Check whether clicks moved the same way. Often they don't.
- Treat any AI click-through rate as an early number for now, since Google only started showing it in December 2026

## Can you keep a page out of AI Overviews?

Yes, you can keep a page's text out of AI Overviews with a snippet tag, or take your whole site out with a setting in Search Console. Clients ask me this once they see clicks falling, and both options have a cost.

For one page, Google says its AI features follow the same preview rules as normal snippets. A nosnippet tag keeps the page's text out of them, max-snippet limits how much can be shown, and data-nosnippet hides one section of a page.

The catch is that nosnippet also removes your description from the normal result, which usually makes fewer people click. I wouldn't use it across a site. If you have one piece of content you really don't want quoted, such as a pricing table or original research, data-nosnippet around that section is the safer choice.

For a whole site, Search Console has a Search generative AI control under Settings. It's been available to all websites since 31 August 2026. If you choose to exclude your site, your links and content stop appearing in AI Overviews, AI Mode and the AI features in Discover, usually within a few days. Google says this isn't used as a ranking signal for the rest of Search. You also lose every visit those AI answers were sending you, and the AI Overview can still appear, built from other people's pages. For most businesses I'd leave it on.

Before you block anything, compare the page's clicks for two equal periods. Often the drop comes from one or two questions, and the rest of the page is still earning visits.

If you want the bigger picture of how this fits with normal SEO, I've also written about [AEO vs SEO](/blog/aeo-vs-seo/).

If you'd like me to look at your site's AI Overview data and tell you what's driving it, put your website in the form below and I'll do a free audit.

## Frequently asked questions

### Can you pay to appear in AI Overviews?

No, not in the organic AI Overview itself. Google has started showing ads in and around AI answers in some markets, but the cited sources are chosen by the system. Nobody can guarantee a citation.

### Do I need to rank on page one to appear in AI Overviews?

Google says the page has to be indexed and eligible to show a snippet. In my experience the cited pages usually already rank reasonably well for related searches, so normal SEO work is still the base.

### Why did my clicks drop when my rankings improved?

When an AI Overview answers the question on the results page, fewer people click through, even if your position gets better. I have seen this on informational blog content. Commercial pages tend to hold up better, which is why I push stores toward category and product pages.

### Does blocking Google-Extended remove my site from AI Overviews?

No. Google says Google-Extended limits how your content is used to train and ground some of its other AI products, such as Gemini, and has no effect on whether your site is included in Search. To leave AI Overviews you need the Search generative AI control in Search Console, or snippet rules on the page.
