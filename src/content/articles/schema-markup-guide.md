---
title: "Schema Markup Guide: What Still Works?"
excerpt: "A practical schema markup guide for 2026: which rich results Google still supports, which it retired, JSON-LD examples, and how to test. Start with these types."
date: "2026-11-22"
category: "Technical SEO"
readTime: "8 min read"
image: "/images/schema-markup-guide.webp"
imageAlt: "Schema markup guide showing JSON-LD mapped to visible page content."
featured: false
faqs:
  - question: "Is schema markup a ranking factor?"
    answer: "No. Schema markup doesn't directly improve rankings. It helps search engines understand your content and can make you eligible for rich results, which may improve click-through rate."
  - question: "Is FAQ schema still worth adding in 2026?"
    answer: "Not for Google rich results. Google stopped showing FAQ rich results on May 7, 2026\\. The FAQPage type is still valid and harmless to keep, and Google says it continues to use structured data to understand pages, but don't expect a visible SERP benefit."
  - question: "What's the best format for schema markup?"
    answer: "JSON-LD. Google recommends it, and it keeps structured data separate from your HTML, which makes it easier to add, update, and debug."
---

## What Is Schema Markup?

[Schema markup](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) is structured data, usually written in JSON-LD, that describes a page's content in a standard vocabulary from Schema.org. 

In 2026, the highest-value types are Organization, Article, Product (with Offer), LocalBusiness, BreadcrumbList, Review snippet, Event, Video, and Recipe. FAQ and HowTo rich results no longer appear in Google, though the markup itself is still valid.

<div class="internal-link-card" style="display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;background:linear-gradient(180deg,#ecfdf5,#ffffff);border:1px solid #a7f3d0;border-radius:20px;padding:24px 28px;margin:44px 0;"><div style="flex:1;min-width:180px;"><div style="font-size:10px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#047857;margin-bottom:6px;">Internal link</div><a href="/blog/technical-seo-checks/" style="font-size:15px;font-weight:700;color:#111418;line-height:1.3;text-decoration:none;">Technical SEO checks: 25-point website checklist</a></div><a href="/blog/technical-seo-checks/" class="internal-link-btn" style="display:inline-block;white-space:nowrap;background:#059669;color:#fff;font-size:13px;font-weight:600;padding:11px 20px;border-radius:999px;text-decoration:none;">Read article →</a></div>

*Schema markup is code that labels the content on a page so machines don't have to guess. A human sees "₹1,299" next to a product photo and knows it's a price. A crawler sees a string of characters. Schema markup says: this is a Product, this is its Offer, the price is 1299, the currency is INR, and it's in stock.*

The vocabulary comes from Schema.org, a shared standard backed by Google, Microsoft, Yahoo, and Yandex. There are three formats for writing it:

| Format | How it works | Recommendation |
| ----- | ----- | ----- |
| **JSON-LD** | A separate \<script\> block, usually in the \<head\> | Google's recommended format; easiest to maintain |
| Microdata | Attributes added inside your HTML tags | Works, but mixes markup with layout |
| RDFa | Attributes in HTML, common in some CMSs | Works, rarely chosen for new builds |

## Does Schema Markup Help SEO?

Yes, but not the way it's often sold.

### What does schema do?

* **Makes you eligible for rich results:** star ratings, prices, availability, event dates, recipe cards, video thumbnails. These can lift click-through rate.  
* **Helps Google understand the page and the entities on it.** Google says it uses structured data to understand page content and to gather information about the people, products, and organizations described.  
* **Supports entity clarity.** Consistent Organization markup with sameAs links to your official profiles helps tie your brand together across the web.

### What schema doesn't do?

* **It isn't a direct ranking factor.** Adding schema won't move a page up by itself.  
* **It doesn't guarantee a rich result.** Valid markup makes you *eligible*; Google decides whether to show it.  
* **It isn't required for Google's AI features.** Google's own documentation says you don't need special schema.org structured data to appear in AI Overviews or AI Mode.

## Which Rich Results Google Still Supports (and Which It Retired)

Google has been steadily trimming the search results page. If your schema strategy was built before 2025, check it against this list.

### Retired or restricted

| Feature | What happened |
| ----- | ----- |
| **HowTo** | Removed from mobile in August 2023, then dropped entirely |
| **FAQ** | Restricted to government and health sites in August 2023; **no longer shown in Google Search as of May 7, 2026** |
| **Course Info, Claim Review, Estimated Salary, Learning Video, Special Announcement, Vehicle Listing** | Phased out from June 2025 |
| **Practice Problem** | Deprecated November 2025; Search Console support removed January 2026 |
| **Dataset** | Now used only by Dataset Search, not Google Search |
| **Breadcrumb (mobile)** | Breadcrumbs no longer shown on mobile results since January 2025; still shown on desktop |

Google says unused structured data doesn't cause problems in Search. You don't need to rip out old FAQ or HowTo markup, but stop building new work around those rich results.

### Still supported (as of November 2026 \- [https\://developers.google.com/search/docs/appearance/structured-data/search-gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery) )

| Type | Rich result/use | Best for |
| ----- | ----- | ----- |
| **Organization** | Logo, knowledge panel signals, site details | Every business site |
| **Article** | Headline, image, and date in Top Stories and Discover | Blogs, news, publishers |
| **BreadcrumbList** | Breadcrumb trail on desktop results | Sites with category hierarchy |
| **Product \+ Offer** | Price, availability, ratings, shipping, returns | E-commerce |
| **Merchant return/shipping policy, Loyalty program** | Extra merchant listing details | E-commerce |
| **Review snippet / AggregateRating** | Star ratings | Products, recipes, software, local businesses |
| **LocalBusiness** | Business details for local results | Clinics, shops, service businesses |
| **Event** | Event dates and venue | Public, bookable events at a physical location |
| **VideoObject** | Video thumbnail, key moments | Any page with an embedded video |
| **Recipe** | Recipe card with image, time, rating | Food sites |
| **JobPosting** | Google Jobs listing | Careers pages, job boards |
| **ProfilePage** | Creator/author profile details | Author pages, forums |
| **DiscussionForumPosting, QAPage** | Forum and Q\&A results | Communities, Q\&A sites |
| **SoftwareApplication** | App ratings and price | SaaS, apps |
| **Paywalled content** | Let's Google crawl paywalled pages without a cloaking penalty | Subscription publishers |

Google Search Central \- [Structured data search gallery](https://developers.google.com/search/docs/appearance/structured-data/search-gallery)

## Which Schema Should Your Site Use?

| Site type | Start with | Add next |
| ----- | ----- | ----- |
| Blog/content site | Organization, Article, BreadcrumbList | ProfilePage (authors), VideoObject |
| E-commerce | Organization, Product \+ Offer, BreadcrumbList | AggregateRating, shipping and return policy |
| Local business/clinic | Organization or LocalBusiness subtype, BreadcrumbList | Review snippet (first-party reviews only) |
| SaaS | Organization, SoftwareApplication, Article | VideoObject for demos |
| Healthcare / medical content | Organization, Article (with author and reviewer), BreadcrumbList | MedicalWebPage for understanding (no rich result) |
| Publisher | Organization, NewsArticle, BreadcrumbList | Paywalled content markup if applicable |

## JSON-LD Examples You Can Copy

Replace every example.com value with your real data. Every property must match what users can see on the page.

### Organization (put on the homepage)

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": "https://www.example.com/#organization",
  "name": "Example Brand",
  "url": "https://www.example.com/",
  "logo": "https://www.example.com/logo.png",
  "sameAs": [
    "https://www.linkedin.com/company/example",
    "https://www.youtube.com/@example",
    "https://x.com/example"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer support",
    "email": "support@example.com"
  }
}
```

### Article with author (blog posts)

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Schema Markup Guide: What Still Works for SEO in 2026",
  "image": "https://www.example.com/images/schema-guide.webp",
  "datePublished": "2026-11-05",
  "dateModified": "2026-11-05",
  "author": {
    "@type": "Person",
    "name": "Author Name",
    "url": "https://www.example.com/authors/author-name/"
  },
  "publisher": { "@id": "https://www.example.com/#organization" }
}
```

### Product with Offer and rating (e-commerce)

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Organic Cotton Baby Romper",
  "image": "https://www.example.com/images/romper.webp",
  "description": "Soft organic cotton romper with snap buttons, 0–6 months.",
  "sku": "ROMP-001",
  "brand": { "@type": "Brand", "name": "Example Brand" },
  "offers": {
    "@type": "Offer",
    "url": "https://www.example.com/products/romper/",
    "priceCurrency": "INR",
    "price": "699",
    "availability": "https://schema.org/InStock",
    "itemCondition": "https://schema.org/NewCondition"
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.6",
    "reviewCount": "128"
  }
}
```

### LocalBusiness (location pages)

Use the most specific subtype available, such as MedicalClinic, Dentist, Restaurant, or Store.

```json
{
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "name": "Example Health Clinic",
  "url": "https://www.example.com/locations/coimbatore/",
  "telephone": "+91-00000-00000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "123 Example Road",
    "addressLocality": "Coimbatore",
    "addressRegion": "Tamil Nadu",
    "postalCode": "641001",
    "addressCountry": "IN"
  },
  "openingHoursSpecification": [{
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
    "opens": "09:00",
    "closes": "19:00"
  }],
  "parentOrganization": { "@id": "https://www.example.com/#organization" }
}
```

### BreadcrumbList

```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "@type": "ListItem", "position": 1, "name": "Blog", "item": "https://www.example.com/blog/" },
    { "@type": "ListItem", "position": 2, "name": "Technical SEO", "item": "https://www.example.com/blog/technical-seo/" },
    { "@type": "ListItem", "position": 3, "name": "Schema Markup Guide" }
  ]
}
```

### Connect entities with @graph and @id

Instead of several disconnected blocks, link them. Give each entity a stable @id and reference it elsewhere. This tells machines that the publisher of every article, the brand of every product, and the operator of every location are the same organization.

```json
{
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": "https://www.example.com/#organization", "name": "Example Brand" },
    { "@type": "WebSite", "@id": "https://www.example.com/#website", "url": "https://www.example.com/", "publisher": { "@id": "https://www.example.com/#organization" } },
    { "@type": "Article", "@id": "https://www.example.com/schema-markup-guide/#article", "isPartOf": { "@id": "https://www.example.com/#website" }, "publisher": { "@id": "https://www.example.com/#organization" } }
  ]
}
```

## How to Test and Monitor Schema Markup

1. **Rich Results Test:** Shows which Google rich results a page is eligible for and flags errors. Test the live URL, not just pasted code, so you catch rendering issues.  
2. **Schema Markup Validator (validator.schema.org):** Validates any Schema.org type, including ones Google doesn't use for rich results.  
3. **Search Console enhancement reports:** Track errors and valid items across the whole site for each supported type. Check them after every template change.  
4. **Check the raw HTML:** If schema is injected by JavaScript, confirm it renders. Crawlers that don't run JavaScript won't see it.

```sh
curl -s https://www.example.com/products/romper/ | grep -c "application/ld+json"
```

A result of 0 means the markup only exists after JavaScript runs.

Free tools to test Schema Markup:

* [*https\://search.google.com/test/rich-results*](https://search.google.com/test/rich-results)  
* [*https\://validator.schema.org/*](https://validator.schema.org/) 

## Common Schema Mistakes That Cost You

* **Marking up content users can't see.** Schema must reflect visible content. Hidden reviews or prices that don't match the page break Google's structured data policies.  
* **Fake or self-serving reviews.** LocalBusiness and Organization sites can't use review snippets for reviews about themselves that they host and control. This is one of the most common causes of structured data manual actions.  
* **Stale data.** A Product marked InStock that's sold out, or an Event whose date has passed, erodes trust. Generate schema from the same data source as the page.  
* **Wrong type.** Use Article for blog posts, not Product. Use the most specific LocalBusiness subtype.  
* **Duplicate, conflicting blocks.** A theme and an SEO plugin both outputting Organization or Product markup with different values. Pick one source.  
* **Chasing retired rich results.** Building new FAQ or HowTo blocks to "win" SERP space that Google no longer shows.

A structured data manual action removes rich result eligibility. Google says it doesn't affect how the page ranks, but you lose the visual benefit until you fix it and request a review.

## Conclusion

The era of adding schema just to grab extra SERP space is mostly over. What remains is more durable: clear, accurate structured data that tells every machine reading your site who you are, what you sell, and who wrote what.

Start with three steps: add a complete Organization block with sameAs links on your homepage, add Article or Product markup to your main templates, and run your top 10 URLs through the Rich Results Test. Then check Search Console's enhancement reports monthly.

**Want your schema audited across every template?** <a href="/contact/" class="internal-link-inline" style="display:inline-block;border:1.5px solid #a7f3d0;border-radius:999px;padding:1px 10px;background:#ecfdf5;color:#047857;font-weight:600;text-decoration:none;">Book a structured data audit →</a> and get a prioritized fix list.

## FAQ

### Is schema markup a ranking factor?

No. Schema markup doesn't directly improve rankings. It helps search engines understand your content and can make you eligible for rich results, which may improve click-through rate.

### Is FAQ schema still worth adding in 2026?

Not for Google rich results. Google stopped showing FAQ rich results on May 7, 2026\. The FAQPage type is still valid and harmless to keep, and Google says it continues to use structured data to understand pages, but don't expect a visible SERP benefit.

### What's the best format for schema markup?

JSON-LD. Google recommends it, and it keeps structured data separate from your HTML, which makes it easier to add, update, and debug.
