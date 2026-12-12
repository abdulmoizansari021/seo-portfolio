---
title: WooCommerce SEO: What to Fix First on Your Store
h1: WooCommerce SEO: what I fix first on a store
description: Store getting visits but no orders, or no visits at all? Here's the WooCommerce SEO order I work in, from checkout and crawling to products and schema.
answer: For WooCommerce SEO, fix things in this order: place a test order to prove checkout works, make sure Google can crawl the store, improve product category pages, replace copied product descriptions, then check product schema. Category pages usually deserve the most effort, because most buying searches are for a type of product.
date: 2026-12-03
updated: 2026-12-12T19:24:50+05:00
order: 8
kicker: E-commerce SEO
semantic: product category pages, product descriptions, product schema, Rank Math, Yoast, XML sitemap, permalinks, breadcrumbs, duplicate content, image alt text, page speed, customer reviews, Google Search Console, robots.txt
keyword: woocommerce seo
image: /images/blog/woocommerce-seo.webp
imageAlt: WooCommerce SEO: five numbered steps reading checkout, crawling, categories, products and schema
cases: uk-furniture-ai-search-visibility
---
A perfume store owner messaged me in August asking why his WooCommerce SEO wasn't bringing in sales. Traffic looked fine. Orders had just stopped. When we placed a test order, the checkout threw a "critical error" the moment I pressed Place Order. Nobody had been able to complete an order for about three weeks.

That's why I don't start a store audit with keywords. I've audited WooCommerce stores for two furniture brands and a perfume shop this year, and the order I work in has settled into something fairly fixed. Here it is, with the problems I actually found.

## Before any WooCommerce SEO, place a test order

The perfume store's crash had nothing to do with SEO, but SEO traffic was landing on a shop that couldn't take money. The host had disabled PHP's mail function, and the email plugin was still set to use it. So WooCommerce tried to send the order confirmation email, the mail call failed, and the whole order died with it. Once we read the fatal error log under WooCommerce, Status, Logs, the fix was a change in the email plugin's settings.

The same store had a second problem that only showed up on phones. An AMP plugin was running in reader mode, which serves a stripped-down version of the page in its own theme. The desktop checkout was fine. The mobile checkout came out completely unstyled, with plain serif text and raw form boxes, on a store where a lot of buyers shop from their phones.

So my first ten minutes on any store are boring. I buy something cheap on a phone, I buy something on a laptop, and I check the confirmation email arrives. If either fails, everything else waits.

## Can Google crawl the store properly?

Often it can't, and the usual causes are a robots.txt rule, a firewall, a broken sitemap or endless filter links. Here's how I check each one.

### Robots.txt and firewalls

On a UK furniture store I audited in June, robots.txt was blocking Google-Extended, GPTBot, ClaudeBot and several other AI crawlers, along with the main SEO tools. On top of that, a firewall refused anything that didn't look like a normal browser. Put together, that shut out the crawlers several AI companies use to read the web, and the tools I'd normally use to audit a site. That work is written up in my [UK furniture case study](/case-studies/uk-furniture-ai-search-visibility/), including the parts I can't take credit for.

Open yoursite.com/robots.txt and read it line by line. If you don't understand a rule, find out who added it and why. I go through the AI crawler side in more detail in my [AI search optimization checklist](/blog/ai-search-optimization-checklist/).

### Filter, sort and add-to-cart links

WooCommerce creates a lot of URLs you never asked for. Every sort order, price filter and "add to cart" link can produce an address with a question mark in it, and a crawler that follows them all spends its time on copies of the same category.

Open the Crawl stats report in Google Search Console, under Settings, and look at the example URLs. If you see long lists with add-to-cart, orderby or min_price in them, that's crawling you'd rather have spent on products. Google's guidance is that filtered URLs you don't need in search can be disallowed in robots.txt. Before you add a rule, make sure none of those filtered pages is bringing in clicks.

### The XML sitemap that keeps breaking

The perfume store's XML sitemap returned a 404. The sitemap module in Rank Math was switched on and set up correctly. The rewrite rules were stale, and re-saving the permalinks under Settings fixed it. Then it broke again the next time someone saved a Rank Math settings page, and again after that. In the end I added a small rewrite block at the top of the .htaccess file so the sitemap works no matter what state WordPress is in.

The lesson I took from it: after any plugin update or settings change, open your sitemap URL in a browser and make sure it loads. Then check the Sitemaps report in Google Search Console says "Success" rather than an error. It takes a minute and catches this kind of thing weeks earlier.

### Template-level problems

On a Karachi furniture store, 71 of 77 blog posts had no H1. The theme printed the post title in a span instead of a heading. Fixing the template sorted all of them at once, which is why I always look at the template before I start counting individual pages.

## Product category pages do the heavy lifting

Most of the money searches for a store are category-level: "corner sofa", "men's perfume", "dining table set". In WooCommerce those land on product category pages, and those pages are usually the weakest part of the site.

On the Karachi furniture store, 11 of its 18 categories were bare archives with "Archives" in the title and nothing on the page but a product grid. I'd put a short, useful intro at the top of each category (what's in it, sizes, materials, delivery) and a few FAQs below the grid, written for people choosing between products.

Check your permalinks too. WooCommerce's default category base is /product-category/, and some stores change it to /collections/ or something custom halfway through their life. That's fine if the old URLs redirect. If they don't, you've quietly thrown away every link the old ones had.

Breadcrumbs matter more on stores than on most sites, because they connect each product back to its category with an internal link. Yoast and Rank Math can both output them, though some themes print their own as well, so check you don't end up with two sets.

If you're tempted to answer buying searches with blog posts instead, I explain why that rarely works in [category pages vs blog posts](/blog/category-pages-vs-blog-posts/).

## Product descriptions and duplicate content

The Karachi furniture store had 553 products. 455 of them shared just 17 product descriptions between them, copied and pasted with the product name swapped. Google has said duplicate content on its own isn't grounds for a penalty, but it has no reason to rank one of those pages over another, or over a competitor who actually describes the sofa.

You don't have to rewrite 500 descriptions this month. I'd start with the products that already get impressions in Search Console, then the best sellers, and write each one around what a buyer needs: dimensions, material, what's included, delivery time, and how it differs from the product next to it.

Image alt text is part of the same job. On a furniture or fashion store the image is often the thing people search for, so describe the actual product ("three-seater velvet sofa in emerald green") instead of leaving the file name.

## Product schema and what plugins get wrong

Rank Math and Yoast's WooCommerce add-on both output product schema with price, currency and stock status. On the perfume store, Rank Math was doing most of it well. Three things still needed fixing.

First, there was no brand on the products, so I added it. Second, there was no shipping information in the offer. Google's product structured data documentation includes shipping details as a property, so I added the flat delivery fee and the two to three day delivery time the owner confirmed. Third, I tried to add FAQ schema to the FAQ page through Rank Math's schema filter, and it silently vanished from the output. Printing it as its own separate block fixed that. Always check the live page source after adding schema. Don't trust the settings screen.

The Karachi furniture store had the opposite problem. Most of its products were quote-only, with no price shown, so 515 of the 553 product pages had no product schema at all. Google's merchant listing results need a price in the offer, and the only priced items were 38 lamps. If you can show even a "starting from" price, it opens up a lot more.

### Customer reviews you can't see

Here's one that tripped me up. The perfume store's WordPress Comments screen said zero, so I told the owner he had no reviews. He did. Newer versions of WooCommerce move product reviews out of Comments into their own screen under Products, and he had five. They were already showing as star ratings in the schema.

If you want more customer reviews, a review-request email that goes out a few days after the order is marked complete works better than anything I've seen people try by hand. Just make sure orders actually get marked complete. On that store, most were stuck in Processing, which meant the emails would never have sent.

## Page speed: fix what's slow, leave the rest alone

Caching and image compression help most WooCommerce stores, and the usual LiteSpeed or WP Rocket setup is fine. The thing I'd warn you about is turning on every option. On the perfume store, the caching plugin's lazy-load feature turned the logo and product images into one-pixel placeholders. Combining JavaScript files broke the theme on that store too, so it stays off. Change one setting, load a product page and the cart, then change the next.

## Frequently asked questions

### Which WooCommerce SEO plugin is best?

Rank Math and Yoast both work well for most stores. The plugin matters less than how it's set up: check the sitemap, the product schema it outputs and whether it conflicts with your theme.

### Is WooCommerce good for SEO compared with Shopify?

Both can rank well. WooCommerce gives you more control over URLs, templates and schema, but you also carry the maintenance, updates and security. Shopify handles more of that for you but limits some technical changes.

### Is WooCommerce free?

The plugin itself is free. Hosting, a theme, paid extensions and someone to maintain the store are the real costs, and those choices affect speed and SEO too.

### How do I add product schema in WooCommerce?

WooCommerce and most SEO plugins add basic product schema automatically. Check a product page in Google's Rich Results Test to see what's actually there, especially price, availability and reviews, and fix gaps in the plugin settings before adding custom code.

## Where I'd start

Place a real order on your phone today. Then open your robots.txt and your sitemap in a browser, and look at your five biggest product category pages to see whether they have any words on them at all. On every WooCommerce store I've audited, at least one of those checks turned up something worth fixing before any keyword work.

I've written more about how I work with online shops on my [e-commerce SEO page](/ecommerce-seo-pakistan/). If you'd like me to look at your store, add your URL to the form below and I'll do a free audit.
