---
title: AI Search Optimization: 5 Steps to Show Up in AI Answers
h1: AI search optimization: the 5-step checklist I use on client sites
description: Want your site in ChatGPT and Google AI answers? Here are the 5 simple steps I use on client sites, from letting AI crawlers in to tracking results in GA4.
answer: To optimize a website for AI search, work through five steps: let AI crawlers reach your pages, describe your business clearly in structured data, answer each question near the top of the page, link guides to your service pages, and track results in Search Console's Generative AI performance report and GA4's AI Assistant channel.
date: 2026-11-30
updated: 2026-12-24T17:13:22+05:00
order: 1
kicker: AI search
semantic: generative engine optimization, GEO, LLM SEO, AI Overviews, AI Mode, ChatGPT, Perplexity, Gemini, structured data, schema markup, robots.txt, AI crawlers, E-E-A-T, AI citations, Search Console, GA4
keyword: ai search optimization
image: /images/blog/ai-search-optimization-checklist.webp
imageAlt: AI search optimization checklist: access, identity, answers, paths, measure
cases: healthcare-ai-assistant-visibility, print-shop-ai-overview-recovery, uk-furniture-ai-search-visibility
---
Almost every client who asks me about "AI search" this year, or GEO, or LLM SEO, depending on what they've been reading, expects me to install something. A file, a plugin, some kind of trick. I get why. The industry has been selling it that way.

What I actually end up doing is mostly old SEO work. Fixing what blocks crawlers, making the site say clearly who the business is, getting pages to answer the question near the top, and linking things properly. The only part that's genuinely new is measurement, and I'll get to that at the end. If you're still sorting out the labels, I've written about [AEO vs SEO](/blog/aeo-vs-seo/) separately.

It applies whether you care about Google AI Overviews and AI Mode, or about assistants like ChatGPT, Perplexity and Gemini. Here's the order I go in.

## 1. Check that AI crawlers can get in

AI tools can only quote pages their crawlers are allowed to fetch, so I always start with robots.txt. I've seen too many sites block the crawlers and then wonder why they never get citations in AI answers.

Open yourdomain.com/robots.txt and look for any rules mentioning GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot or Google-Extended. Some sites added these blocks in 2023 when everyone was worried about AI training, and nobody has looked at the file since. Allow or block them on purpose, whichever fits your business.

Then check the firewall. A UK furniture store I audited had robots.txt opting out of GPTBot, ClaudeBot and Google-Extended, and on top of that its firewall was refusing any visitor that wasn't a normal browser. Robots.txt alone wouldn't have told me that. Over the last three months, that store's impressions in Google's AI features went up 67%. I've written up the [furniture store case study](/case-studies/uk-furniture-ai-search-visibility/) with what it can prove and what it can't.

### Which robots.txt rule controls which AI tool?

Googlebot covers Google's AI answers, and OAI-SearchBot covers ChatGPT search. The other names get mixed up, and blocking the wrong one either does nothing or costs you visibility you wanted.

- Googlebot is what feeds Google Search, including AI Overviews and AI Mode.
- Google-Extended is a separate control for how Google's Gemini products use your content. Google says it has no effect on your inclusion or ranking in Search, so blocking it won't take you out of AI Overviews.
- The Search generative AI control isn't in robots.txt at all. It's in Search Console under Settings, and it's what takes a whole site out of AI Overviews and AI Mode. If a site has no AI impressions, check that nobody has switched it to exclude.
- OAI-SearchBot is the crawler OpenAI uses to show sites in ChatGPT search. GPTBot is the one it uses for training.

So a business that wants to appear in ChatGPT but stay out of training can allow OAI-SearchBot and block GPTBot. Plenty of sites block both without knowing there was a choice.

One more thing here. If your prices or FAQs only load after JavaScript runs, or sit behind a location pop-up, some crawlers simply won't see them. I check the raw HTML for anything important.

## 2. Make the site say who you are

AI answers are built around entities. A clinic, a dealership, a person. If your site is vague about what you are, the AI fills the gap with someone else's information.

So I add Organization or LocalBusiness schema markup that matches what's written on the page: name, address, phone, services, the areas you cover. I link the official profiles through sameAs, things like the Google Business Profile and LinkedIn page. Where a more specific type exists I use it. MedicalOrganization for a clinic, AutoDealer for a car showroom.

I only add FAQ markup when the questions are actually visible on the page. Marking up hidden FAQs is asking for trouble.

For a healthcare non-profit I work with, this meant describing the organisation, its blood bank, lab and clinic services, and every branch in structured data. That work sits behind the [AI assistant case study](/case-studies/healthcare-ai-assistant-visibility/).

## 3. Put the answer near the top

AI systems quote passages. They don't read your whole page and summarise your brand story. If the answer to a question is buried in paragraph six, it usually gets skipped.

When I review a page, I look at each heading and ask whether the first sentence under it answers that heading. Most of the time it doesn't. It warms up first. So we move the answer up and let the explanation follow.

A few other habits that help: headings written the way people actually search, short lists for steps, a table when you're comparing prices or options, and dates on anything that changes. On health, legal or money pages, show who wrote or reviewed the content. That's the E-E-A-T side of things, and AI answers lean on it heavily for those topics.

A quick test you can do today: search the question you want to own, read the AI Overview, and look at whose page gets cited. I go deeper into this in [how to rank in AI Overviews](/blog/how-to-rank-in-ai-overviews/). Then compare it honestly with yours.

## 4. Link your guides to the pages that make money

This one gets ignored a lot. Many sites get their AI visibility from blog guides, then never link those guides to the service or product pages that bring in leads.

A New York print shop I worked on had 39 links from the blog to its service pages, and almost all of them went through redirects. I rebuilt that to 138 direct links, plus links between related guides. A few months later its AI Overview impressions were up 84% over eight weeks. I want to be careful with that one, though. The site had a big drop in July before this, and it still hasn't fully recovered. The [print shop case study](/case-studies/print-shop-ai-overview-recovery/) has the full picture, drop included.

## 5. How do you measure AI search visibility?

You can measure AI search visibility in two places: the Generative AI performance report in Google Search Console and the AI Assistant channel in GA4. This is the part that changed in 2026. You no longer have to guess.

In Google Search Console, open the Generative AI performance report. It shows how often your pages appeared in AI Overviews and AI Mode and, since 1 December 2026, how many clicks they got from there. Before that the report only had impressions. It doesn't include the Gemini app.

In GA4, open Traffic acquisition and look for the AI Assistant channel. That's where GA4 groups visits from assistants such as ChatGPT, Gemini and Copilot. Google says the channel leaves out AI Overviews and AI Mode, so the two reports don't overlap and you need both.

When I compare, I use equal windows, like the last 8 weeks against the 8 weeks before, and I make sure the earlier window doesn't start before the report has data.

For the healthcare client, visits from AI assistants went from 94 to 183 in 90 days, and those visitors had the highest engagement rate of any channel on the site. It's still a small number, and 183 visits won't change anyone's business yet. I mention it because it's real data and it's heading the right way.

## A few things I'd skip

I don't recommend paying for special "AI files" or plugins sold as a shortcut, and that includes llms.txt as a ranking fix. If you want one for other tools, fine, but don't expect it to change your generative engine optimization results. Google's own guidance says its AI features don't need any special markup or files.

I also wouldn't rewrite your whole site to sound "AI friendly". Clear writing works for people and for machines. And claiming your business on an AI platform is worth doing to keep your details right, but don't expect it to make the AI recommend you.

If you'd like me to go through this on your site, put your website in the form below and I'll do a free audit.

## Frequently asked questions

### What is AI search optimization?

It means making your site easy for AI tools to reach, understand and quote. In practice that is letting AI crawlers in, describing your business clearly in structured data, putting direct answers near the top of pages and measuring the results in your own data.

### Does Google need special markup for AI Overviews?

Google has said there are no extra requirements to appear in its AI features. The same basics apply: the page must be indexed and eligible to show a snippet. Structured data still helps search engines understand the page, but it is not a special AI switch.

### Should I block AI crawlers in robots.txt?

Only if you have a clear reason, such as content you don't want reused. Blocking them means those tools can't read your pages, so they can't cite you either. I check robots.txt and the firewall on every audit, because some security settings block AI crawlers without anyone deciding to.

### Is llms.txt worth adding?

Not for Google. Google's guide to AI search says it ignores llms.txt files, and that having one neither helps nor harms your rankings. Spend the time on crawl access, clear answers and internal links first.

### How long does AI search optimization take to show results?

It depends on how often your pages get recrawled and how competitive the questions are. On the sites I track, changes in AI features impressions showed up over weeks, not days. Measure with fixed comparison windows so you are not reacting to daily swings.
