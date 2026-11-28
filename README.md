# OrganicOps

A responsive static website built with HTML, CSS, and JavaScript.

## Local development

From this directory, run `python3 -m http.server 3000 --bind 0.0.0.0` and open the server in a browser. No build or package installation is required.

## Deployment

Use `scripts/build_site.py` to produce a clean publishing directory containing all public pages and assets. Publish that output to a static host with HTTPS. The build excludes project notes and context files.

The configured domain is `https://organicops.com`. If using another domain, update the canonical and social URLs in index.html, the form `_next` field, robots.txt, and sitemap.xml.

## Enquiry delivery

The HTML form posts directly to FormSubmit for delivery to `hello@organicops.com`. Before launch, ensure that inbox exists, submit a real enquiry on the hosted domain, complete FormSubmit’s recipient activation, and verify receipt and the thank-you redirect. Actual delivery requires that activation. The direct email links provide another contact route. No email credentials are stored in the website.

## Content

Platform cards use illustrative public photography. Replace these images with approved portfolio photography when available. The homepage explains the agency offer and links to dedicated Shopify, WooCommerce, technical SEO, and content/on-page SEO service pages. Review pricing, scope, business details, and the privacy policy before public launch. The copy makes no performance guarantees. The header and footer use the supplied OrganicOps wordmark. Browser and mobile bookmark icons use the supplied square symbol. Both PNG originals are preserved in assets/.

Public image source URLs and attribution are recorded in assets/SOURCES.md. Typography uses locally hosted THICCCBOI with its SIL Open Font License in assets/. The current design closely follows the supplied Aaghaz reference, including its black and lime palette, capsule navigation, split photographic hero, centered section headings, and rounded dark cards. Native smooth anchor scrolling and one-time blur/fade reveals respect reduced-motion preferences. Content remains visible without JavaScript, and keyboard focus cancels any active reveal on the focused element.

## GitHub Pages preview

Build a clean publishing directory with the correct URLs for the repository site.

```sh
python3 scripts/build_site.py --output /tmp/organicops-pages --url https://the-rohan.github.io/organicops
```

The output directory must be new. Publish its contents to the `gh-pages` branch and configure GitHub Pages to deploy from that branch’s root. Source notes and context are excluded from the published website. The production source continues to target organicops.com.
