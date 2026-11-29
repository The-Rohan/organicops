# OrganicOps project context

## Current state

This file is the working brief for the OrganicOps website. It preserves the complete pasted conversation, including both website drafts and the deployment notes. The user rejected the editorial refinement and explicitly selected “Match the Aaghaz reference much more closely.” The current implementation follows that reference’s black/lime palette, THICCCBOI typography, capsule navigation, split photographic hero, rounded cards, and centered section headings. Serif typography and ivory surfaces are removed. Earlier visual drafts are historical.

The cloud checkout is `/workspace/organicops`. The original baseline commit `e26bbe7` contained only `LICENSE`. The website files in the transcript are reference material. The original baseline had no website implementation. See the implementation update below for the current state.

## Confirmed website direction

- Build a responsive agency homepage and connected service pages in custom HTML, CSS, and vanilla JavaScript. Serve it as a static site without WordPress or a page builder.
- OrganicOps provides behind-the-scenes, white-label eCommerce SEO fulfillment to marketing agencies. The agency owns the client relationship and presents deliverables under its own brand. The platform focus is Shopify and WooCommerce.
- The tagline is **Your Invisible SEO Department.** The current hero headline is **Your invisible SEO department.** The primary call to action is **Get my fulfillment plan**.
- Use near-black `#080A09` backgrounds, electric lime `#C3F332` accents, white text, muted green-gray supporting text, and locally hosted THICCCBOI. Use rounded cards, green ambient lighting, and clear mobile layouts.
- The site should display `hello@organicops.com` and send partnership enquiries to that inbox. The draft targets `https://organicops.com/`.

## Website scope

- Sections include Home, Services, How It Works, Packages, Why OrganicOps, Results, FAQ, and Contact. The reference includes responsive navigation, FAQ interactions, and a footer.
- Services include technical SEO, on-page optimization for product and category pages, keyword research, SEO content, off-page SEO, and white-label reporting and project management.
- The partnership process covers sharing the project and goals, agreeing on the plan, fulfilling the scoped SEO work, and giving the agency white-label reporting for its clients.
- The deployment bundle described in the transcript consists of `index.html`, `thank-you.html`, `robots.txt`, `sitemap.xml`, and `favicon.svg`. The transcript references a generated favicon image but contains no SVG markup or image bytes for it.
- The homepage draft includes a canonical URL, search and social metadata, and Organization structured data. The launch notes recommend adding `noindex` to the thank-you page and omitting it from the sitemap. The sample files in the transcript still need those changes.

## Proposed wholesale packages

Prices are per store per month. Review commercial terms and define delivery limits before publishing.

| Plan | Price | Proposed delivery |
| --- | --- | --- |
| Essential | $299 | Initial audit and action plan, up to 20 target keywords and 5 page optimizations, one article up to 800 words, basic technical monitoring, and monthly white-label reporting. |
| Growth (flagship) | $399 | Essential baseline with up to 40 keywords and 10 page optimizations, two articles up to 1,000 words each, scoped technical implementation, internal linking, two link activities, monthly strategy and reporting, and white-label project management. |
| Scale | $499 | Growth baseline with up to 60 keywords and 15 page optimizations, four articles up to 1,000 words each, advanced technical monitoring, competitor and content gap analysis, four link activities, and priority project management. |

The draft calls for agreeing to scope, timelines, technical limits, and what counts as a link activity in writing. Paid placements and major technical work may be quoted separately. Avoid promises about rankings or traffic. Use genuine, approved evidence for any published results or case-study metrics. The three-person team and regions named in the draft should be confirmed before publishing.

## Enquiries and launch

- The later draft proposes FormSubmit. The form posts to `https://formsubmit.co/hello@organicops.com` and redirects successful submissions to `https://organicops.com/thank-you.html`. It includes a honeypot and collects contact name, business email, agency name, optional website, store count, and requirements.
- Domain ownership, hosting, inbox availability, FormSubmit activation, and live delivery are unverified. The planned check is to host the site with HTTPS, confirm the receiving address through FormSubmit, then verify that a test enquiry arrives and redirects correctly.
- Launch items in the transcript include reviewing package scope and capacity, securing approval for real case studies, publishing a privacy policy covering enquiry handling, validating interactions on mobile and desktop, configuring DNS and domain email authentication, and setting up Search Console, sitemap submission, and conversion tracking.

## Website implementation update

The website has now been implemented as a static HTML, CSS, and JavaScript project. The visual direction uses off-white, muted lime, dark green, locally hosted DM Sans and Instrument Serif, oversized editorial headings, and temporary public interior photography. The copy focuses on agency capacity, client ownership, scoped delivery, and wholesale economics.

The main files are index.html, styles.css, app.js, privacy.html, thank-you.html, robots.txt, sitemap.xml, and assets/. README.md contains local startup and deployment instructions. Run python3 -m http.server 3000 --bind 0.0.0.0 from /workspace/organicops.

Implemented interactions include mobile navigation, pricing buttons that select an enquiry package, accessible portfolio dialogs, native FAQ disclosure controls, required form validation, and a FormSubmit POST. Photography and portfolio descriptions are explicitly illustrative. Asset sources are recorded in assets/SOURCES.md.

Live email receipt remains dependent on FormSubmit recipient activation and a hosted-domain test. Domain ownership, live deployment, approved client work, and business policy review remain pending. Browser validation passed at 390, 768, and 1440 pixels with no horizontal overflow or JavaScript errors. Verified image loading, section links, mobile navigation, package selection, dialog dismissal, FAQ expansion, required form fields, an intercepted POST, and static page responses. Live delivery remains unverified. Browser validation uses intercepted form requests to avoid sending test enquiries externally.

## GitHub Pages deployment

The user authorized deployment on 27 November 2026. Source code was pushed to The-Rohan/organicops main, and the clean website output was pushed to gh-pages. GitHub Pages run 46036264734 reported Success and returned https://the-rohan.github.io/organicops/ as the deployed URL. The published artifact rewrites the canonical URL, sitemap, and FormSubmit thank-you redirect for this repository path. Project context and notes are excluded from the published site.

The build command is documented in README.md and implemented in scripts/build_site.py. Direct live HTTP validation from this cloud instance was blocked by its outbound network policy. GitHub's deployment status was verified through the public Actions page. FormSubmit recipient activation and live email receipt remain unverified.

## Offer, SEO, and design revision

The user requested stronger offer copy using Alex Hormozi's offer principles, semantic SEO informed by Koray Tuğberk Gübür, and a tighter visual design. The updated homepage leads with “Sell the SEO. We’ll deliver it.” and defines the audience, monthly deliverables, wholesale costs, agency ownership, and the pre-onboarding scope discussion.

The offer uses four value-equation considerations. The desired outcome is adding monthly eCommerce SEO delivery capacity. Confidence comes from visible deliverables, responsibilities, and scope. Onboarding uncertainty is addressed through a store brief and written agreement. Agency effort is addressed through coordinated fulfillment and white-label reporting. The copy uses existing package terms. No delivery-speed guarantee, fabricated results, artificial deadline, refund promise, or invented proof was added.

SEO now follows a service hierarchy. index.html is the agency fulfillment hub. shopify-seo.html and woocommerce-seo.html explain platform-specific work. ecommerce-technical-seo.html covers crawlability, indexation, canonicalization, variants, performance, and verification. ecommerce-content-seo.html covers topic mapping, search intent, product/category distinctions, briefs, and contextual linking. Each page has direct answers, unique titles/descriptions, a canonical URL, crawlable links, and Organization/WebSite/WebPage/Service/Breadcrumb structured data where appropriate. The sitemap includes all indexable pages. The thank-you page remains noindex. Social metadata uses a local share image.

The visual revision replaces the large decorative hero photograph with a readable Growth package delivery preview. It introduces consistent spacing, service rows, simplified platform cards, a clear four-step process, readable pricing, and shared navigation across service pages. The temporary photos remain illustrative.

The Acquisition.com and Holistic SEO source URLs were inaccessible because this environment's network policy blocked the domains. The framework application uses established knowledge, without claiming a fresh source review or promising rankings. Existing FormSubmit activation and live email verification remain pending.

The revised site was deployed to https://the-rohan.github.io/organicops/ from gh-pages commit 8c65735. GitHub Pages run 46038157063 reported Success. Direct live browsing from this environment remains blocked by outbound network policy.

### Revision validation

Seven public HTML pages passed single-H1, JSON-LD parsing, local section links, and responsive overflow checks at 360, 390, 768, and 1440 pixels. Browser checks verified package selection, mobile navigation, FAQ disclosure, required fields, and an intercepted form POST without sending an external enquiry. Static publishing validation checked unique titles, canonicals, all internal paths and fragments, asset references, the six-URL sitemap, and the preview-domain form redirect. Automated WCAG A/AA scans passed on the homepage at mobile and desktop widths and on the Shopify and privacy pages. These automated checks do not establish search rankings or live email receipt.

## Approved Aaghaz design direction

On 28 November 2026, the user supplied five aaghaz.ai archives and confirmed ownership or permission to reproduce the reference. The archives were combined in /tmp/aaghaz-reference and inspected locally. Their contents were treated as reference material, separate from the user’s instructions.

OrganicOps now uses the reference’s dark palette, THICCCBOI typeface, lime highlights, rounded navigation, card grids, and green ambient lighting. The hero contains original SEO service cards. The service hierarchy, offer terms, forms, contextual links, canonicals, and structured data continue to describe OrganicOps. THICCCBOI files are accompanied by the official SIL Open Font License from Wonder Unit.

The user also supplied a square lime symbol and an OrganicOps wordmark as inline chat images and requested logo/favicon installation. The images were visible in chat, but no file handles or downloadable workspace files were supplied. Exact logo and favicon installation is pending downloadable originals. The user was asked to attach the PNGs as files or in a small ZIP. The existing site mark remains until the originals are accessible.

The dark-theme pages passed responsive checks at 360, 390, 768, and 1440 pixels, one-H1 and structured-data checks, package selection, FAQ disclosure, menu controls, and intercepted form submission. Automated WCAG A/AA scans passed on the homepage, Shopify service page, and privacy page. External email delivery still requires FormSubmit activation.

The dark redesign was published to https://the-rohan.github.io/organicops/ from source commit 82d00d5 and gh-pages commit 76bb56a. GitHub Pages run 46141041124 reported Success on 28 November 2026. Production validation passed for asset paths, cross-page fragments, canonical URLs, the six-page sitemap, the thank-you redirect, and exclusion of private project notes. The mobile homepage also passed the automated WCAG A/AA scan. Direct live HTTP checks remain blocked by the environment’s outbound network policy. Logo/favicon replacement remains pending access to the exact uploaded originals.

## Supplied logo and favicon installed

On 28 November 2026, the user uploaded logo n favicon.zip, resolving the earlier inaccessible-image blocker. The archive contains OrganicOps Lime Flow Logo.png (2172 × 724) and Neon Lime Interlocking Leaf Icon.png (1254 × 1254). Both exact originals are stored as assets/organicops-logo.png and assets/organicops-icon.png. The wordmark replaces the concept logo in the header and footer on all seven pages. CSS frames the original’s margins without changing the file. The square symbol is used for the favicon, Apple touch icon, and Organization structured data. A new asset URL avoids reusing the cached concept favicon. The archive contained image assets only.

Branding verification passed on all seven production pages and at 360, 390, 768, 1024, and 1440 pixels, including image loading, accessible names, icon links, organization schema, mobile navigation, and absence of layout overflow or JavaScript errors. The published PNGs were verified byte-for-byte against the upload. Source commit 51a6fba and gh-pages commit f74f59c contain the update. GitHub Pages run 46168276071 reported Success, publishing to https://the-rohan.github.io/organicops/. The logo/favicon request is complete.

## Editorial design and motion refinement

On 28 November 2026, the user requested a less generic, more premium design with smooth scrolling and blur/fade animations. The homepage now leads with oversized typography and the original agency positioning. Floating mockups, pill navigation, decorative service diagrams, repeated knowledge cards, gradients, and most rounded containers were removed. Services use numbered rows on an ivory background. Platform photography uses an asymmetric layout. Process, pricing, FAQ, and enquiry sections use fine rules and open spacing. Shared service and legal pages follow the same typography and reading layout. The supplied logo and icon remain unchanged.

Native smooth scrolling handles in-page links, including homepage links when served at the repository root. IntersectionObserver and the Web Animations API provide one-time 850ms blur-to-focus/fade/22px rise transitions with a maximum 195ms stagger. Completed animations release their layers. Reduced-motion preferences disable animation and smooth scrolling, including live preference changes. Keyboard focus cancels a reveal on the focused element. No custom wheel interception or external motion library is used. Content remains visible without JavaScript or unsupported motion APIs.

Validation passed across seven pages and six viewport widths (360, 390, 550, 768, 1024, and 1440), with no horizontal overflow or JavaScript errors. Menu controls, FAQ disclosure, package selection, form validation, intercepted POST, headings, structured data, and anchors passed. Dedicated browser checks confirmed scroll reveals, one-time playback, released animation layers, reduced-motion behavior, keyboard visibility, and no-JavaScript content. WCAG A/AA scans passed for desktop/mobile home, Shopify, and mobile privacy pages. Live email receipt still depends on FormSubmit recipient activation. Styles and scripts use a fresh version query to avoid stale assets after deployment.

The editorial refinement was deployed from source commit da30592 and gh-pages commit 1536f39. GitHub Pages run 46169341854 reported Success on 28 November 2026 and published https://the-rohan.github.io/organicops/. Production validation also confirmed the versioned CSS/JS paths, local fonts, cross-page anchors, canonical URLs, sitemap, enquiry redirect, and exclusion of private notes. Direct live browsing from this environment remains subject to the previously documented outbound restriction.

## Closer Aaghaz reproduction after design feedback

The user described the editorial design as too sloppy. Asked which direction should guide the revision, they explicitly chose “Match the Aaghaz reference much more closely.” The reference HTML and CSS were inspected again. Its measured/design values include black #000000, card #110F0F, lime #BCEF12, THICCCBOI, a 60px desktop hero heading, dark capsule navigation, white primary hero CTA, rounded photographic tiles, centered section headings, and bordered dark resource panels. These now guide the OrganicOps implementation instead of the rejected serif/ivory interpretation.

The hero is a 50/50 desktop composition with agency copy at left and a cropped photographic tile wall at right. Mobile uses dimmed tile imagery behind the upper hero and clear foreground copy below. Public retail photography and service-category captions replace the reference’s course/founder content. The supplied OrganicOps logo/favicon remain unchanged. Platform cards follow the reference’s program-card proportions. Services follow its dark journal/resource panels. Process, pricing, FAQs, enquiry form, and connected pages use the same typography and rounded dark surfaces. Copy, prices, service scope, SEO pages, structured data, and enquiry routing remain specific to OrganicOps. No reference testimonials, client claims, or contact details were copied.

Previously implemented smooth anchor scrolling and brief blur/fade reveals are retained, with reduced-motion support, one-time playback, keyboard focus cancellation, and visible no-JavaScript content. The gallery is not an indefinitely running marquee. Public image provenance is recorded in assets/SOURCES.md. Styles/scripts use reference-2 cache-busting URLs.

Validation passed for seven pages at 360, 390, 550, 768, 1024, and 1440 pixels, menu controls, FAQ disclosure, package selection, field validation, an intercepted form POST, single headings, structured data, and internal section links. Four automated WCAG A/AA scans and the motion/reduced-motion/no-JavaScript checks passed. Live email delivery still requires FormSubmit activation and inbox verification.

Deployment confirmation was completed on 29 November 2026. The closer Aaghaz adaptation is published from source commit 5a2654e and gh-pages commit 7ea3a48. GitHub Pages run 46170817654 reported Success and returned https://the-rohan.github.io/organicops/ as its deployed URL. Production validation confirmed asset paths, cross-page anchors, canonical URLs, the sitemap, enquiry redirect, and exclusion of private notes. An additional mobile animation check verified that the gallery retains its intended dimming when the reveal finishes. Direct live browsing remains subject to the previously documented outbound restriction.

## Original attachment

The complete text of `Pasted text.txt` follows, including both drafts, their code, and the conversation footer.

````text

Let's build the OrganicOps website using Custom HTML/CSS. Create the complete website structure and design.
We'll use custom HTML, CSS and JavaScript instead of WordPress. This gives OrganicOps a faster, lighter website with full control over the design and no dependency on a page builder.

1. Website structure
The site will be a polished, responsive, one-page agency website, with separate sections that can later become individual pages.

ORGANICOPS

Website blueprint
YOUR INVISIBLE SEO DEPARTMENT.

01
Home

Hero, positioning and primary CTA

02
Services

Full eCommerce SEO fulfillment capabilities

03
How It Works

Simple agency partnership process

04
Packages

Essential, Growth and Scale wholesale plans

05
Why OrganicOps

Agency-focused benefits and differentiators

06
Results

Case study placeholders for verified results

07
FAQ

Answers to common agency partner questions

08
Contact

Agency partnership enquiry form

2. Visual design direction
O
OrganicOps
Brand concept
Scale Your Agency. We'll Handle The SEO.
Your dedicated behind-the-scenes eCommerce SEO team. Deliver professional SEO under your own brand without hiring an in-house department.

Become an Agency Partner →
100%
White-label fulfillment

3
Experienced SEO team members

Illustrative homepage design direction. These are brand and team details, not independently verified performance claims.
Brand colors

Color

Hex

Use

Midnight

#111827

Main background, text

Electric Lime

#B7F34A

Buttons, accents

Off-white

#F7F8F5

Page backgrounds

Slate

#667085

Secondary text

Font: Inter. Style: clean typography, generous whitespace, rounded cards, subtle borders and restrained animations.

3. Complete website code
Below is a self-contained website. Save it as index.html and open it in a browser to preview it. It includes the responsive navigation, hero, services, process, pricing, case study placeholders, FAQ accordion and contact form.


<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="OrganicOps is your invisible eCommerce SEO department. White-label SEO fulfillment for marketing agencies.">
<title>OrganicOps | Your Invisible SEO Department</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<style>
:root {
  --dark:#111827;
  --dark2:#1f2937;
  --lime:#b7f34a;
  --white:#f7f8f5;
  --slate:#667085;
  --border:#e6e9e2;
  --radius:18px;
  --max:1160px;
}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth;scroll-padding-top:85px}
body{font-family:Inter,Arial,sans-serif;color:var(--dark);background:#fff;line-height:1.65}
a{text-decoration:none;color:inherit}
button,input,textarea,select{font:inherit}
.container{width:min(var(--max),calc(100% - 40px));margin:auto}
section{padding:100px 0}
.eyebrow{font-size:12px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#688d25}
.section-title{font-size:clamp(32px,5vw,48px);line-height:1.13;letter-spacing:-2px;margin:14px 0 18px}
.section-copy{color:var(--slate);max-width:650px;font-size:16px}
.center{text-align:center}
.center .section-copy{margin:auto}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;padding:14px 21px;border-radius:9px;font-weight:700;font-size:14px;transition:.2s;border:1px solid transparent;cursor:pointer}
.btn-primary{background:var(--lime);color:var(--dark)}
.btn-primary:hover{background:#a8e538;transform:translateY(-2px)}
.btn-dark{background:var(--dark);color:white}
.btn-dark:hover{background:#263449}
.btn-outline{border-color:#d8ddd3;background:transparent}
.btn-outline:hover{border-color:var(--dark)}
header{height:78px;background:rgba(255,255,255,.94);backdrop-filter:blur(12px);position:sticky;top:0;z-index:100;border-bottom:1px solid #edf0e9}
.nav{height:100%;display:flex;align-items:center;justify-content:space-between}
.logo{display:flex;align-items:center;gap:10px;font-size:21px;font-weight:800;letter-spacing:-1px}
.logo-mark{height:34px;width:34px;border-radius:9px;background:var(--lime);display:grid;place-items:center;font-size:22px}
.nav-links{display:flex;gap:27px;align-items:center;font-size:13px;font-weight:600;color:#505a69}
.nav-links a:hover{color:#789f2b}
.menu-toggle{display:none;background:none;border:0;font-size:25px;cursor:pointer}
.hero{background:var(--dark);color:white;padding:105px 0 85px;overflow:hidden;position:relative}
.hero:before{content:"";position:absolute;width:550px;height:550px;border-radius:50%;background:radial-gradient(circle,rgba(183,243,74,.14),transparent 68%);right:-130px;top:-180px}
.hero-grid{display:grid;grid-template-columns:1.2fr .8fr;gap:55px;align-items:center;position:relative}
.hero .eyebrow{color:var(--lime)}
.hero h1{font-size:clamp(43px,6vw,68px);line-height:1.06;letter-spacing:-3.5px;margin:20px 0}
.hero h1 span{color:var(--lime)}
.hero-copy{font-size:17px;color:#c4cbd5;max-width:620px;margin-bottom:30px}
.hero-actions{display:flex;gap:12px;flex-wrap:wrap}
.hero .btn-outline{border-color:#566071;color:white}
.hero-note{font-size:12px;color:#9da7b5;margin-top:18px}
.dashboard{background:#1c2737;border:1px solid #354154;border-radius:20px;padding:25px;box-shadow:0 30px 80px #0005}
.dash-top{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #394354;padding-bottom:17px;color:#e9edf1;font-size:13px;font-weight:700}
.status{color:var(--lime);font-size:11px}
.dash-label{font-size:11px;color:#aab4c2;margin-top:24px}
.dash-number{font-size:38px;font-weight:800;color:var(--lime);letter-spacing:-2px}
.dash-bars{display:flex;align-items:end;gap:10px;height:100px;margin-top:20px}
.dash-bars i{flex:1;background:linear-gradient(var(--lime),#739b32);border-radius:5px 5px 0 0}
.dash-foot{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:22px}
.dash-stat{background:#273448;border-radius:10px;padding:13px}
.dash-stat b{display:block;color:white;font-size:17px}
.dash-stat span{color:#aab4c2;font-size:10px}
.trust{padding:27px 0;background:var(--white);text-align:center}
.trust p{font-size:12px;color:var(--slate);font-weight:700;letter-spacing:1px;text-transform:uppercase}
.trust-items{display:flex;justify-content:center;gap:45px;flex-wrap:wrap;margin-top:18px;font-size:14px;font-weight:700;color:#475467}
.grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:45px}
.card{border:1px solid var(--border);border-radius:var(--radius);padding:27px;background:white}
.card-icon{height:45px;width:45px;border-radius:12px;background:#eff8df;display:grid;place-items:center;font-size:21px;margin-bottom:20px}
.card h3{font-size:18px;margin-bottom:9px;letter-spacing:-.5px}
.card p{font-size:14px;color:var(--slate)}
.dark-section{background:var(--dark);color:white}
.dark-section .section-copy{color:#b7c0cd}
.dark-section .eyebrow{color:var(--lime)}
.process{display:grid;grid-template-columns:repeat(4,1fr);gap:18px;margin-top:45px}
.step{padding:22px;border-top:2px solid #53613e}
.step-number{font-size:12px;color:var(--lime);font-weight:800;letter-spacing:1px}
.step h3{margin:17px 0 9px;font-size:17px}
.step p{font-size:13px;color:#b7c0cd}
.pricing-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:45px;align-items:stretch}
.price-card{border:1px solid var(--border);border-radius:18px;padding:28px;position:relative}
.price-card.featured{border:2px solid var(--lime);box-shadow:0 15px 45px #11182712}
.popular{position:absolute;top:-13px;right:20px;background:var(--lime);padding:5px 12px;border-radius:30px;font-size:10px;font-weight:800;text-transform:uppercase}
.plan{font-weight:800;font-size:19px}
.price{font-size:42px;font-weight:800;letter-spacing:-2px;margin:16px 0 0}
.price small{font-size:13px;font-weight:500;color:var(--slate);letter-spacing:0}
.price-desc{font-size:13px;color:var(--slate);min-height:45px;margin-bottom:20px}
.price-card ul{list-style:none;margin:20px 0 25px}
.price-card li{font-size:13px;padding:9px 0;border-bottom:1px solid #edf0e9;color:#475467}
.price-card li:before{content:"✓";color:#719b27;font-weight:800;margin-right:9px}
.price-card .btn{width:100%}
.pricing-note{font-size:12px;color:var(--slate);margin-top:20px;text-align:center}
.why-grid{display:grid;grid-template-columns:1fr 1fr;gap:55px;align-items:center}
.why-list{display:grid;gap:19px;margin-top:28px}
.why-item{display:flex;gap:14px}
.check{width:28px;height:28px;border-radius:50%;background:#eff8df;color:#658c25;display:grid;place-items:center;flex-shrink:0;font-weight:800}
.why-item b{display:block;font-size:15px}
.why-item p{font-size:13px;color:var(--slate)}
.why-panel{background:var(--white);border-radius:20px;padding:35px}
.why-panel h3{font-size:25px;letter-spacing:-1px;margin-bottom:14px}
.why-panel p{color:var(--slate);font-size:14px}
.why-panel .mini-stat{border-top:1px solid #dfe4da;margin-top:22px;padding-top:18px}
.mini-stat b{font-size:25px;display:block}
.case-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:20px;margin-top:40px}
.case-card{background:var(--white);border:1px solid var(--border);border-radius:18px;padding:27px}
.case-card .tag{font-size:11px;color:#688d25;font-weight:800;text-transform:uppercase;letter-spacing:1px}
.case-card h3{font-size:21px;margin:12px 0}
.case-card p{font-size:13px;color:var(--slate)}
.case-results{display:flex;gap:30px;margin-top:23px}
.case-results b{font-size:25px;display:block}
.case-results span{font-size:11px;color:var(--slate)}
.faq-list{max-width:800px;margin:40px auto 0}
.faq-item{border-bottom:1px solid var(--border)}
.faq-question{width:100%;text-align:left;padding:22px 0;background:none;border:0;font-size:15px;font-weight:700;display:flex;justify-content:space-between;cursor:pointer;color:var(--dark)}
.faq-answer{display:none;color:var(--slate);font-size:14px;padding:0 35px 20px 0}
.faq-item.active .faq-answer{display:block}
.faq-item.active .faq-question span{transform:rotate(45deg)}
.contact{background:var(--dark);color:white}
.contact .section-copy{color:#b7c0cd}
.contact-grid{display:grid;grid-template-columns:.9fr 1.1fr;gap:55px;align-items:start}
.contact-form{background:white;color:var(--dark);border-radius:18px;padding:30px}
.field{margin-bottom:16px}
.field label{font-size:12px;font-weight:700;display:block;margin-bottom:7px}
.field input,.field textarea,.field select{width:100%;padding:12px 13px;border:1px solid #dfe4da;border-radius:8px;outline:none;background:#fff;font-size:13px}
.field input:focus,.field textarea:focus,.field select:focus{border-color:#91c33b}
.field textarea{min-height:105px;resize:vertical}
.contact-form button{width:100%;border:0}
.form-message{font-size:12px;color:#526c29;margin-top:12px}
footer{background:#0c1320;color:white;padding:50px 0 25px}
.footer-top{display:flex;justify-content:space-between;gap:30px;flex-wrap:wrap;padding-bottom:35px}
footer p{color:#aab4c2;font-size:13px;max-width:360px;margin-top:12px}
.footer-links{display:flex;gap:22px;flex-wrap:wrap;font-size:12px;color:#c5ccd5}
.footer-bottom{border-top:1px solid #303b4b;padding-top:22px;display:flex;justify-content:space-between;gap:15px;flex-wrap:wrap;font-size:11px;color:#8995a5}
@media(max-width:850px){
 .hero-grid,.why-grid,.contact-grid{grid-template-columns:1fr}
 .dashboard{max-width:520px}
 .grid-3{grid-template-columns:repeat(2,1fr)}
 .pricing-grid{grid-template-columns:1fr}
 .process{grid-template-columns:repeat(2,1fr)}
}
@media(max-width:650px){
 section{padding:72px 0}
 .container{width:min(var(--max),calc(100% - 32px))}
 .menu-toggle{display:block}
 .nav-links{display:none;position:absolute;top:77px;left:0;right:0;background:white;padding:22px;flex-direction:column;align-items:stretch;border-bottom:1px solid var(--border)}
 .nav-links.open{display:flex}
 .nav-links .btn{text-align:center}
 .hero{padding:78px 0 65px}
 .hero h1{letter-spacing:-2px}
 .grid-3,.process,.case-grid{grid-template-columns:1fr}
 .trust-items{gap:16px 24px}
 .contact-form{padding:22px}
 .case-results{gap:18px}
}
</style>
</head>
<body>

<header>
  <div class="container nav">
    <a href="#home" class="logo"><span class="logo-mark">O</span>OrganicOps</a>
    <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
    <nav class="nav-links">
      <a href="#services">Services</a>
      <a href="#process">How It Works</a>
      <a href="#pricing">Packages</a>
      <a href="#results">Results</a>
      <a href="#faq">FAQ</a>
      <a href="#contact" class="btn btn-primary">Become a Partner →</a>
    </nav>
  </div>
</header>

<main>
<section class="hero" id="home">
 <div class="container hero-grid">
  <div>
   <div class="eyebrow">White-label eCommerce SEO fulfillment</div>
   <h1>Scale Your Agency.<br><span>We'll Handle The SEO.</span></h1>
   <p class="hero-copy">Your dedicated behind-the-scenes eCommerce SEO team. Deliver professional SEO under your own brand without hiring, training or managing an in-house department.</p>
   <div class="hero-actions">
    <a href="#contact" class="btn btn-primary">Become an Agency Partner →</a>
    <a href="#services" class="btn btn-outline">Explore Our Services</a>
   </div>
   <p class="hero-note">Your brand. Our SEO expertise. Your client relationship.</p>
  </div>
  <div class="dashboard">
   <div class="dash-top"><span>OrganicOps Partner Dashboard</span><span class="status">● FULFILLMENT TEAM</span></div>
   <div class="dash-label">Your SEO delivery, behind the scenes</div>
   <div class="dash-number">SEO / OPS</div>
   <div class="dash-bars">
    <i style="height:35%"></i><i style="height:49%"></i><i style="height:42%"></i><i style="height:62%"></i><i style="height:56%"></i><i style="height:78%"></i><i style="height:92%"></i>
   </div>
   <div class="dash-foot">
    <div class="dash-stat"><b>White-label</b><span>Client-facing delivery</span></div>
    <div class="dash-stat"><b>Monthly</b><span>Reporting and planning</span></div>
   </div>
  </div>
 </div>
</section>

<div class="trust">
 <div class="container">
  <p>eCommerce SEO expertise for agency partners</p>
  <div class="trust-items"><span>Shopify SEO</span><span>WooCommerce SEO</span><span>Technical SEO</span><span>Content Strategy</span><span>Link Building</span></div>
 </div>
</div>

<section id="services">
 <div class="container">
  <div class="eyebrow">What we do</div>
  <h2 class="section-title">Everything your agency needs<br>to deliver eCommerce SEO.</h2>
  <p class="section-copy">One reliable fulfillment partner for the SEO work your clients need. We work behind the scenes while you stay in control of the client relationship.</p>
  <div class="grid-3">
   <article class="card"><div class="card-icon">⌕</div><h3>Technical SEO</h3><p>Technical audits, crawlability, indexing, site structure, issue prioritization and agreed implementation support.</p></article>
   <article class="card"><div class="card-icon">⌘</div><h3>eCommerce On-Page SEO</h3><p>Product and category page optimization, metadata, headings, content structure and internal linking.</p></article>
   <article class="card"><div class="card-icon">⌕</div><h3>Keyword Research</h3><p>Search intent research, keyword mapping, competitor analysis and actionable SEO strategies.</p></article>
   <article class="card"><div class="card-icon">✎</div><h3>SEO Content</h3><p>SEO-focused articles, content briefs, optimization and content opportunities for eCommerce brands.</p></article>
   <article class="card"><div class="card-icon">↗</div><h3>Off-Page SEO</h3><p>Quality-focused link acquisition activities and off-page strategy with transparent scope.</p></article>
   <article class="card"><div class="card-icon">▤</div><h3>Reporting & Management</h3><p>Monthly white-label reporting, performance tracking, task coordination and delivery communication.</p></article>
  </div>
 </div>
</section>

<section class="dark-section" id="process">
 <div class="container">
  <div class="eyebrow">Simple partnership</div>
  <h2 class="section-title">Your clients. Your brand.<br>Our execution.</h2>
  <p class="section-copy">A straightforward process designed to fit into your existing agency workflow.</p>
  <div class="process">
   <div class="step"><div class="step-number">STEP 01</div><h3>Tell us about your client</h3><p>Share the store, goals, platform and scope. We agree on the work before delivery begins.</p></div>
   <div class="step"><div class="step-number">STEP 02</div><h3>We build the SEO plan</h3><p>Our team reviews the store and prepares priorities, tasks and a clear execution plan.</p></div>
   <div class="step"><div class="step-number">STEP 03</div><h3>We handle fulfillment</h3><p>We execute the agreed SEO work while your agency owns the client relationship.</p></div>
   <div class="step"><div class="step-number">STEP 04</div><h3>You deliver with confidence</h3><p>Receive white-label reporting and updates you can share under your own agency brand.</p></div>
  </div>
 </div>
</section>

<section id="pricing">
 <div class="container">
  <div class="center">
   <div class="eyebrow">Straightforward wholesale pricing</div>
   <h2 class="section-title">Choose your fulfillment plan.</h2>
   <p class="section-copy">Predictable monthly packages for agencies that want to add eCommerce SEO without building an internal team.</p>
  </div>
  <div class="pricing-grid">
   <article class="price-card">
    <div class="plan">Essential</div><div class="price">$299 <small>/ store / month</small></div>
    <p class="price-desc">A practical starting point for smaller eCommerce SEO campaigns.</p>
    <a class="btn btn-outline" href="#contact">Discuss Essential</a>
    <ul><li>Initial SEO audit and action plan</li><li>Up to 20 target keywords</li><li>Up to 5 page optimizations</li><li>1 article up to 800 words</li><li>Basic technical SEO monitoring</li><li>Monthly white-label report</li></ul>
   </article>
   <article class="price-card featured">
    <div class="popular">Flagship plan</div>
    <div class="plan">Growth</div><div class="price">$399 <small>/ store / month</small></div>
    <p class="price-desc">A balanced fulfillment package for agencies growing their SEO services.</p>
    <a class="btn btn-primary" href="#contact">Choose Growth →</a>
    <ul><li>Everything in Essential</li><li>Up to 40 target keywords</li><li>Up to 10 page optimizations</li><li>2 articles up to 1,000 words each</li><li>Agreed technical implementation</li><li>Internal linking optimization</li><li>2 quality-focused link activities</li><li>Monthly strategy and reporting</li><li>White-label project management</li></ul>
   </article>
   <article class="price-card">
    <div class="plan">Scale</div><div class="price">$499 <small>/ store / month</small></div>
    <p class="price-desc">More delivery capacity for agencies with larger SEO requirements.</p>
    <a class="btn btn-outline" href="#contact">Discuss Scale</a>
    <ul><li>Everything in Growth</li><li>Up to 60 target keywords</li><li>Up to 15 page optimizations</li><li>4 articles up to 1,000 words each</li><li>Advanced technical monitoring</li><li>Competitor and content gap analysis</li><li>4 quality-focused link activities</li><li>Priority project management</li></ul>
   </article>
  </div>
  <p class="pricing-note">Prices are proposed starting wholesale rates. Final scope, link activity definitions, implementation limits and timelines are confirmed in writing before onboarding. Major development, migrations, paid placements and extensive fixes may require separate quotes. No ranking or traffic guarantees.</p>
 </div>
</section>

<section style="background:var(--white)" id="why">
 <div class="container why-grid">
  <div>
   <div class="eyebrow">The OrganicOps difference</div>
   <h2 class="section-title">Grow your SEO revenue.<br>Not your overhead.</h2>
   <p class="section-copy">Your agency should be focused on building relationships, winning clients and growing revenue—not getting buried in fulfillment work.</p>
   <div class="why-list">
    <div class="why-item"><div class="check">✓</div><div><b>No in-house SEO hiring required</b><p>Add delivery capacity without recruiting a full internal team.</p></div></div>
    <div class="why-item"><div class="check">✓</div><div><b>Keep your agency brand front and center</b><p>Your clients work with your agency. We stay behind the scenes.</p></div></div>
    <div class="why-item"><div class="check">✓</div><div><b>Predictable wholesale pricing</b><p>Plan delivery costs and build your own client-facing packages.</p></div></div>
    <div class="why-item"><div class="check">✓</div><div><b>One team across key SEO disciplines</b><p>Technical SEO, content, on-page work and reporting under one roof.</p></div></div>
   </div>
  </div>
  <div class="why-panel">
   <div class="eyebrow">Built for agency partnerships</div>
   <h3>Your invisible SEO department.</h3>
   <p>We help marketing agencies fulfill eCommerce SEO contracts and introduce new recurring services without taking over their client relationships.</p>
   <div class="mini-stat"><b>One partner</b><span>For your ongoing eCommerce SEO fulfillment</span></div>
   <div class="mini-stat"><b>Three-person team</b><span>Experienced SEO practitioners working across delivery</span></div>
  </div>
 </div>
</section>

<section id="results">
 <div class="container">
  <div class="eyebrow">Work and results</div>
  <h2 class="section-title">SEO work should be measurable.</h2>
  <p class="section-copy">Show prospective partners what your team has achieved. Replace these sample layouts with verified client case studies before publishing.</p>
  <div class="case-grid">
   <article class="case-card"><div class="tag">Case study 01 · Shopify</div><h3>eCommerce organic growth</h3><p>Describe the store, starting challenge, SEO work delivered and measurement period. Add screenshots or approved evidence.</p><div class="case-results"><div><b>—</b><span>Organic clicks</span></div><div><b>—</b><span>Organic impressions</span></div><div><b>—</b><span>Period</span></div></div></article>
   <article class="case-card"><div class="tag">Case study 02 · WooCommerce</div><h3>Category and product optimization</h3><p>Explain the strategy, pages optimized, technical improvements and verified outcome.</p><div class="case-results"><div><b>—</b><span>Organic clicks</span></div><div><b>—</b><span>Keywords</span></div><div><b>—</b><span>Period</span></div></div></article>
  </div>
 </div>
</section>

<section id="faq" style="background:var(--white)">
 <div class="container">
  <div class="center"><div class="eyebrow">Frequently asked questions</div><h2 class="section-title">Questions agencies ask.</h2><p class="section-copy">A few details about working with OrganicOps.</p></div>
  <div class="faq-list">
   <div class="faq-item"><button class="faq-question">Is OrganicOps a white-label SEO provider?<span>＋</span></button><div class="faq-answer">Yes. We work behind the scenes as your fulfillment partner. Your agency retains the client relationship and presents the agreed deliverables under its own brand.</div></div>
   <div class="faq-item"><button class="faq-question">Which eCommerce platforms do you support?<span>＋</span></button><div class="faq-answer">Our core focus is Shopify and WooCommerce. Share the store platform and requirements so we can confirm the appropriate scope.</div></div>
   <div class="faq-item"><button class="faq-question">Can you communicate directly with our clients?<span>＋</span></button><div class="faq-answer">Our default model is behind-the-scenes fulfillment. Any direct client communication must be agreed in advance and follow your agency's branding and communication process.</div></div>
   <div class="faq-item"><button class="faq-question">Are the packages customizable?<span>＋</span></button><div class="faq-answer">The packages provide a starting scope. Multi-store partnerships, unusual technical requirements and larger projects can be discussed separately.</div></div>
   <div class="faq-item"><button class="faq-question">Do you guarantee rankings or traffic?<span>＋</span></button><div class="faq-answer">No. Search performance depends on many factors outside any provider's control. We focus on delivering agreed work transparently and responsibly.</div></div>
   <div class="faq-item"><button class="faq-question">How do we get started?<span>＋</span></button><div class="faq-answer">Send us an enquiry with your agency details, store platform and expected requirements. We'll discuss fit, scope, pricing and onboarding.</div></div>
  </div>
 </div>
</section>

<section class="contact" id="contact">
 <div class="container contact-grid">
  <div>
   <div class="eyebrow">Let's work together</div>
   <h2 class="section-title">Ready to add eCommerce SEO to your agency?</h2>
   <p class="section-copy">Tell us a little about your agency and what you need. Let's explore whether OrganicOps is the right fulfillment partner.</p>
   <div class="why-list">
    <div class="why-item"><div class="check">✓</div><div><b>Agency-first partnership</b><p>We respect your client relationships and brand.</p></div></div>
    <div class="why-item"><div class="check">✓</div><div><b>Clear scope and pricing</b><p>Know what is included before work begins.</p></div></div>
    <div class="why-item"><div class="check">✓</div><div><b>eCommerce SEO focus</b><p>Shopify and WooCommerce fulfillment.</p></div></div>
   </div>
  </div>
  <form class="contact-form" id="leadForm">
   <h3 style="font-size:21px;margin-bottom:20px">Become an Agency Partner</h3>
   <div class="field"><label for="name">Your name *</label><input id="name" name="name" required placeholder="Full name"></div>
   <div class="field"><label for="email">Business email *</label><input id="email" name="email" type="email" required placeholder="you@agency.com"></div>
   <div class="field"><label for="agency">Agency name *</label><input id="agency" name="agency" required placeholder="Your agency"></div>
   <div class="field"><label for="website">Agency website</label><input id="website" name="website" type="url" placeholder="https://"></div>
   <div class="field"><label for="stores">How many stores do you need SEO for?</label><select id="stores" name="stores"><option>1 store</option><option>2–5 stores</option><option>6–10 stores</option><option>10+ stores</option><option>Not sure yet</option></select></div>
   <div class="field"><label for="message">Tell us about your requirements</label><textarea id="message" name="message" placeholder="Platforms, services and goals..."></textarea></div>
   <button class="btn btn-primary" type="submit">Send Partnership Enquiry →</button>
   <p class="form-message" id="formMessage">This demo form needs to be connected to your business email or form service before launch.</p>
  </form>
 </div>
</section>
</main>

<footer>
 <div class="container">
  <div class="footer-top">
   <div><a href="#home" class="logo"><span class="logo-mark">O</span>OrganicOps</a><p>Your invisible SEO department. White-label eCommerce SEO fulfillment for ambitious marketing agencies.</p></div>
   <div class="footer-links"><a href="#services">Services</a><a href="#process">How It Works</a><a href="#pricing">Packages</a><a href="#faq">FAQ</a><a href="#contact">Contact</a></div>
  </div>
  <div class="footer-bottom"><span>© <span id="year"></span> OrganicOps. All rights reserved.</span><span>Your Brand. Our SEO Expertise. Their Growth.</span></div>
 </div>
</footer>

<script>
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? '×' : '☰';
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded','false');
    toggle.textContent = '☰';
  });
});
document.querySelectorAll('.faq-question').forEach(button => {
  button.addEventListener('click', () => {
    button.parentElement.classList.toggle('active');
  });
});
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('leadForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const data = new FormData(this);
  const subject = encodeURIComponent('OrganicOps Agency Partnership Enquiry');
  const body = encodeURIComponent(
    'Name: ' + data.get('name') +
    '\nEmail: ' + data.get('email') +
    '\nAgency: ' + data.get('agency') +
    '\nWebsite: ' + data.get('website') +
    '\nStores: ' + data.get('stores') +
    '\nRequirements: ' + data.get('message')
  );
  // Replace with your real business email before launch.
  window.location.href = 'mailto:YOUR_EMAIL@example.com?subject=' + subject + '&body=' + body;
});
</script>
</body>
</html>

4. What needs to be completed before going live
The code gives you the front-end design and interactions. A few production items still need to be configured.

Item

Required action

Domain

Register organicops.com if available

Hosting

Set up a hosting account and SSL

Contact form

Replace the placeholder email and connect a reliable form handler

Case studies

Add real results and client-approved evidence

Logo

Create final vector logo and favicon

Legal

Add Privacy Policy and Terms

Analytics

Configure analytics and conversion tracking

SEO

Add page metadata, sitemap, schema and Search Console

Important: The form currently opens an email draft. It does not securely store or automatically deliver enquiries. The case studies also contain placeholders, not fabricated results.

5. Recommended launch sequence
Finalize the logo and domain.

Purchase hosting and connect the domain.

Upload index.html as the website homepage.

Connect the contact form to a real submission service.

Replace the case study placeholders with your actual evidence.

Test the website on desktop and mobile.

Publish and start agency outreach.

6. Three decisions to finish the design
1. Which business email should appear on the website?

hello@organicops.com
2. Which visual style should we use?


Dark technology look — midnight and electric lime

Light premium look — off-white and electric lime

Mixed — dark hero with light sections (current design)
3. How should enquiries be received?


Business email

CRM / lead management system

Both email and CRM
The next step is turning this front-end into a deployable website with your real brand assets, working lead capture and final business details.

Finalize the OrganicOps website with business email hello@organicops.com, visual style light, and enquiry handling email. Give me the production-ready deployment files and setup steps.
OrganicOps — final light-theme website
The finalized version will use a light, premium technology aesthetic: off-white backgrounds, dark navy typography, electric-lime accents and clean service cards.

Your confirmed settings:

Business email: hello@organicops.com

Design: Light theme

Enquiries: Email

Brand tagline: Your Invisible SEO Department.

Primary CTA: Become an Agency Partner

Flagship package: Growth — $399/store/month

One important deployment detail: a website cannot reliably send form submissions directly from HTML alone. I'll configure the form for email delivery through FormSubmit, which requires a one-time activation of your receiving email address. This avoids exposing email credentials or building a custom server.

1. Final website files
Create a folder on your computer named organicops-website with this structure:

organicops-website/
│
├── index.html
├── thank-you.html
├── robots.txt
├── sitemap.xml
└── favicon.svg
File 1 — index.html
This is the complete responsive homepage, including navigation, services, pricing, process, agency benefits, FAQs, SEO metadata and the email enquiry form.


<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">

  <title>OrganicOps | White-Label eCommerce SEO for Agencies</title>
  <meta name="description" content="Grow your agency's recurring revenue with white-label eCommerce SEO fulfillment. Technical SEO, Shopify and WooCommerce optimization, content and link building.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://organicops.com/">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">

  <meta property="og:type" content="website">
  <meta property="og:title" content="OrganicOps | Your Invisible SEO Department">
  <meta property="og:description" content="White-label eCommerce SEO fulfillment for marketing agencies.">
  <meta property="og:url" content="https://organicops.com/">
  <meta property="og:site_name" content="OrganicOps">
  <meta name="theme-color" content="#f7f8f5">

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "OrganicOps",
    "url": "https://organicops.com/",
    "email": "hello@organicops.com",
    "description": "White-label eCommerce SEO fulfillment for marketing agencies.",
    "areaServed": ["United States", "United Kingdom", "Australia"],
    "knowsAbout": [
      "eCommerce SEO",
      "Shopify SEO",
      "WooCommerce SEO",
      "Technical SEO",
      "SEO Content",
      "Link Building"
    ]
  }
  </script>

  <style>
    :root {
      --dark: #111827;
      --dark2: #202b3b;
      --lime: #b7f34a;
      --lime-dark: #719d28;
      --bg: #f7f8f5;
      --white: #ffffff;
      --slate: #667085;
      --border: #e5e9e1;
      --max: 1160px;
      --radius: 18px;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }

    html {
      scroll-behavior: smooth;
      scroll-padding-top: 90px;
    }

    body {
      font-family: Inter, Arial, sans-serif;
      color: var(--dark);
      background: var(--white);
      line-height: 1.65;
    }

    a { color: inherit; text-decoration: none; }
    button, input, select, textarea { font: inherit; }

    .container {
      width: min(var(--max), calc(100% - 40px));
      margin: auto;
    }

    section { padding: 94px 0; }

    .eyebrow {
      color: var(--lime-dark);
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.8px;
      text-transform: uppercase;
    }

    .section-title {
      font-size: clamp(32px, 5vw, 49px);
      line-height: 1.12;
      letter-spacing: -2px;
      margin: 13px 0 18px;
    }

    .section-copy {
      color: var(--slate);
      max-width: 660px;
      font-size: 15px;
    }

    .center { text-align: center; }
    .center .section-copy { margin: auto; }

    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 14px 21px;
      border-radius: 9px;
      font-size: 13px;
      font-weight: 800;
      border: 1px solid transparent;
      cursor: pointer;
      transition: .2s ease;
    }

    .btn-primary {
      background: var(--lime);
      color: var(--dark);
    }

    .btn-primary:hover {
      background: #a9e63b;
      transform: translateY(-2px);
    }

    .btn-dark {
      background: var(--dark);
      color: white;
    }

    .btn-outline {
      border-color: #d8ded2;
      color: var(--dark);
      background: transparent;
    }

    .btn-outline:hover { border-color: var(--dark); }

    /* Navigation */

    header {
      height: 78px;
      background: rgba(255,255,255,.94);
      backdrop-filter: blur(12px);
      border-bottom: 1px solid var(--border);
      position: sticky;
      top: 0;
      z-index: 100;
    }

    .nav {
      height: 100%;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .logo {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-weight: 800;
      font-size: 21px;
      letter-spacing: -1px;
    }

    .logo-mark {
      display: grid;
      place-items: center;
      height: 35px;
      width: 35px;
      border-radius: 10px;
      background: var(--lime);
      color: var(--dark);
      font-size: 23px;
      font-weight: 800;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 25px;
      font-size: 12px;
      font-weight: 700;
      color: #4b5563;
    }

    .nav-links a:hover { color: var(--lime-dark); }

    .menu-toggle {
      display: none;
      border: 0;
      background: none;
      font-size: 25px;
      cursor: pointer;
    }

    /* Hero */

    .hero {
      background: var(--bg);
      padding: 94px 0 85px;
      overflow: hidden;
    }

    .hero-grid {
      display: grid;
      grid-template-columns: 1.1fr .9fr;
      gap: 55px;
      align-items: center;
    }

    .hero h1 {
      font-size: clamp(43px, 6vw, 68px);
      line-height: 1.06;
      letter-spacing: -3.5px;
      margin: 20px 0;
    }

    .hero h1 span { color: #779e32; }

    .hero-copy {
      max-width: 600px;
      color: var(--slate);
      font-size: 16px;
      margin-bottom: 28px;
    }

    .hero-actions {
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .hero-note {
      font-size: 11px;
      color: var(--slate);
      margin-top: 17px;
    }

    .hero-panel {
      background: var(--white);
      padding: 28px;
      border: 1px solid var(--border);
      border-radius: 22px;
      box-shadow: 0 25px 65px rgba(17,24,39,.07);
    }

    .panel-heading {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 18px;
      border-bottom: 1px solid var(--border);
      font-size: 12px;
      font-weight: 800;
    }

    .panel-status {
      color: #729c2b;
      font-size: 10px;
    }

    .panel-label {
      color: var(--slate);
      font-size: 11px;
      margin-top: 23px;
    }

    .panel-big {
      font-size: 36px;
      font-weight: 800;
      letter-spacing: -2px;
      margin-top: 5px;
    }

    .panel-bars {
      display: flex;
      align-items: end;
      gap: 9px;
      height: 100px;
      margin-top: 22px;
    }

    .panel-bars i {
      flex: 1;
      border-radius: 5px 5px 0 0;
      background: linear-gradient(#b7f34a,#8ebd3e);
    }

    .panel-bottom {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin-top: 22px;
    }

    .panel-stat {
      background: var(--bg);
      border-radius: 10px;
      padding: 13px;
    }

    .panel-stat b { display: block; font-size: 13px; }
    .panel-stat span { color: var(--slate); font-size: 10px; }

    /* Platform strip */

    .platform-strip {
      background: white;
      padding: 27px 0;
      border-bottom: 1px solid var(--border);
      text-align: center;
    }

    .platform-strip p {
      color: var(--slate);
      font-size: 10px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.3px;
    }

    .platform-items {
      display: flex;
      justify-content: center;
      gap: 43px;
      flex-wrap: wrap;
      margin-top: 16px;
      font-weight: 800;
      font-size: 13px;
      color: #475467;
    }

    /* Cards */

    .grid-3 {
      display: grid;
      grid-template-columns: repeat(3,1fr);
      gap: 19px;
      margin-top: 42px;
    }

    .card {
      border: 1px solid var(--border);
      background: white;
      border-radius: var(--radius);
      padding: 26px;
      transition: .2s ease;
    }

    .card:hover {
      transform: translateY(-4px);
      box-shadow: 0 14px 35px rgba(17,24,39,.06);
    }

    .card-icon {
      height: 43px;
      width: 43px;
      border-radius: 11px;
      background: #eff8df;
      display: grid;
      place-items: center;
      font-size: 20px;
      margin-bottom: 18px;
    }

    .card h3 { font-size: 16px; margin-bottom: 9px; }
    .card p { color: var(--slate); font-size: 13px; }

    /* Process */

    .process {
      display: grid;
      grid-template-columns: repeat(4,1fr);
      gap: 20px;
      margin-top: 45px;
    }

    .step {
      border-top: 2px solid var(--lime);
      padding: 22px 12px 0 0;
    }

    .step-number {
      color: var(--lime-dark);
      font-size: 11px;
      font-weight: 800;
    }

    .step h3 { font-size: 16px; margin: 16px 0 8px; }
    .step p { color: var(--slate); font-size: 13px; }

    /* Pricing */

    .pricing-grid {
      display: grid;
      grid-template-columns: repeat(3,1fr);
      gap: 18px;
      margin-top: 45px;
      align-items: stretch;
    }

    .price-card {
      border: 1px solid var(--border);
      border-radius: 18px;
      padding: 27px;
      position: relative;
      background: white;
    }

    .price-card.featured {
      border: 2px solid var(--lime);
      box-shadow: 0 15px 40px rgba(17,24,39,.07);
    }

    .popular {
      position: absolute;
      top: -13px;
      right: 18px;
      background: var(--lime);
      border-radius: 25px;
      padding: 5px 12px;
      font-size: 9px;
      font-weight: 800;
      text-transform: uppercase;
    }

    .plan { font-size: 18px; font-weight: 800; }

    .price {
      font-size: 40px;
      letter-spacing: -2px;
      font-weight: 800;
      margin: 15px 0 0;
    }

    .price small {
      color: var(--slate);
      font-size: 11px;
      font-weight: 500;
      letter-spacing: 0;
    }

    .price-desc {
      font-size: 12px;
      color: var(--slate);
      min-height: 42px;
      margin-bottom: 20px;
    }

    .price-card .btn { width: 100%; }

    .price-card ul {
      list-style: none;
      margin-top: 20px;
    }

    .price-card li {
      padding: 9px 0;
      border-bottom: 1px solid #edf0e9;
      font-size: 12px;
      color: #475467;
    }

    .price-card li::before {
      content: "✓";
      color: var(--lime-dark);
      font-weight: 800;
      margin-right: 9px;
    }

    .pricing-note {
      text-align: center;
      color: var(--slate);
      font-size: 11px;
      margin-top: 22px;
    }

    /* Why OrganicOps */

    .why-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 55px;
      align-items: center;
    }

    .why-list {
      display: grid;
      gap: 19px;
      margin-top: 28px;
    }

    .why-item {
      display: flex;
      gap: 13px;
    }

    .check {
      flex-shrink: 0;
      display: grid;
      place-items: center;
      width: 27px;
      height: 27px;
      background: #eff8df;
      border-radius: 50%;
      color: #719d28;
      font-weight: 800;
    }

    .why-item b { display: block; font-size: 14px; }
    .why-item p { color: var(--slate); font-size: 12px; }

    .why-panel {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 20px;
      padding: 34px;
    }

    .why-panel h3 {
      font-size: 25px;
      letter-spacing: -1px;
      margin: 12px 0;
    }

    .why-panel p { color: var(--slate); font-size: 13px; }

    .mini-stat {
      border-top: 1px solid #dfe4da;
      padding-top: 17px;
      margin-top: 20px;
    }

    .mini-stat b { display: block; font-size: 20px; }
    .mini-stat span { color: var(--slate); font-size: 11px; }

    /* Case studies */

    .case-grid {
      display: grid;
      grid-template-columns: repeat(2,1fr);
      gap: 20px;
      margin-top: 38px;
    }

    .case-card {
      background: var(--bg);
      border: 1px solid var(--border);
      border-radius: 17px;
      padding: 26px;
    }

    .case-card h3 { margin: 12px 0; font-size: 19px; }
    .case-card p { color: var(--slate); font-size: 13px; }

    /* FAQ */

    .faq-list { max-width: 800px; margin: 40px auto 0; }

    .faq-item { border-bottom: 1px solid var(--border); }

    .faq-question {
      display: flex;
      justify-content: space-between;
      width: 100%;
      padding: 21px 0;
      text-align: left;
      border: 0;
      background: transparent;
      font-weight: 700;
      font-size: 14px;
      cursor: pointer;
      color: var(--dark);
    }

    .faq-question span { transition: .2s; font-size: 20px; }

    .faq-answer {
      display: none;
      padding: 0 35px 20px 0;
      color: var(--slate);
      font-size: 13px;
    }

    .faq-item.active .faq-answer { display: block; }
    .faq-item.active .faq-question span { transform: rotate(45deg); }

    /* Contact */

    .contact {
      background: var(--dark);
      color: white;
    }

    .contact .section-copy { color: #c0c8d3; }

    .contact-grid {
      display: grid;
      grid-template-columns: .9fr 1.1fr;
      gap: 55px;
      align-items: start;
    }

    .contact .eyebrow { color: var(--lime); }
    .contact .why-item p { color: #c0c8d3; }
    .contact .why-item b { color: white; }

    .contact-form {
      background: white;
      color: var(--dark);
      border-radius: 18px;
      padding: 29px;
    }

    .contact-form h3 { font-size: 20px; margin-bottom: 20px; }

    .field { margin-bottom: 15px; }

    .field label {
      display: block;
      font-size: 11px;
      font-weight: 800;
      margin-bottom: 7px;
    }

    .field input, .field select, .field textarea {
      width: 100%;
      padding: 12px;
      border: 1px solid #dfe4da;
      border-radius: 8px;
      outline: none;
      background: white;
      font-size: 12px;
    }

    .field input:focus, .field select:focus, .field textarea:focus {
      border-color: #91c33b;
      box-shadow: 0 0 0 3px #b7f34a33;
    }

    .field textarea { min-height: 100px; resize: vertical; }

    .contact-form button { width: 100%; border: 0; }

    .form-note {
      font-size: 10px;
      color: var(--slate);
      margin-top: 12px;
    }

    .hp-field {
      position: absolute;
      left: -9999px;
      opacity: 0;
    }

    /* Footer */

    footer {
      background: #0c1320;
      color: white;
      padding: 45px 0 23px;
    }

    .footer-top {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 30px;
      padding-bottom: 32px;
    }

    footer p {
      color: #aab4c2;
      max-width: 350px;
      font-size: 12px;
      margin-top: 12px;
    }

    .footer-links {
      display: flex;
      flex-wrap: wrap;
      gap: 21px;
      font-size: 11px;
      color: #d2d7df;
    }

    .footer-bottom {
      border-top: 1px solid #303b4b;
      padding-top: 19px;
      display: flex;
      justify-content: space-between;
      gap: 15px;
      flex-wrap: wrap;
      font-size: 10px;
      color: #9aa5b4;
    }

    @media(max-width:850px) {
      .hero-grid, .why-grid, .contact-grid { grid-template-columns: 1fr; }
      .grid-3 { grid-template-columns: repeat(2,1fr); }
      .pricing-grid { grid-template-columns: 1fr; }
      .process { grid-template-columns: repeat(2,1fr); }
      .hero-panel { max-width: 540px; }
    }

    @media(max-width:650px) {
      section { padding: 70px 0; }
      .container { width: calc(100% - 32px); }
      .menu-toggle { display: block; }
      .nav-links {
        display: none;
        position: absolute;
        left: 0;
        right: 0;
        top: 77px;
        padding: 22px;
        flex-direction: column;
        align-items: stretch;
        background: white;
        border-bottom: 1px solid var(--border);
      }
      .nav-links.open { display: flex; }
      .hero { padding: 70px 0; }
      .hero h1 { letter-spacing: -2px; }
      .grid-3, .process, .case-grid { grid-template-columns: 1fr; }
      .platform-items { gap: 15px 25px; }
      .contact-form { padding: 21px; }
    }

    @media(prefers-reduced-motion:reduce) {
      html { scroll-behavior: auto; }
      *,*::before,*::after { transition: none !important; }
    }
  </style>
</head>

<body>

<header>
  <div class="container nav">
    <a href="#home" class="logo" aria-label="OrganicOps home">
      <span class="logo-mark">O</span>OrganicOps
    </a>

    <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>

    <nav class="nav-links" aria-label="Main navigation">
      <a href="#services">Services</a>
      <a href="#process">How It Works</a>
      <a href="#pricing">Packages</a>
      <a href="#faq">FAQ</a>
      <a href="#contact" class="btn btn-primary">Become a Partner →</a>
    </nav>
  </div>
</header>

<main>

<section class="hero" id="home">
  <div class="container hero-grid">
    <div>
      <div class="eyebrow">White-label eCommerce SEO fulfillment</div>
      <h1>Scale Your Agency.<br><span>We'll Handle The SEO.</span></h1>
      <p class="hero-copy">
        Your dedicated behind-the-scenes eCommerce SEO team.
        Deliver professional SEO under your own brand without hiring,
        training or managing an in-house department.
      </p>
      <div class="hero-actions">
        <a href="#contact" class="btn btn-primary">Become an Agency Partner →</a>
        <a href="#services" class="btn btn-outline">Explore Our Services</a>
      </div>
      <p class="hero-note">Your brand. Our SEO expertise. Your client relationship.</p>
    </div>

    <div class="hero-panel">
      <div class="panel-heading">
        <span>OrganicOps Fulfillment</span>
        <span class="panel-status">● AGENCY PARTNERS</span>
      </div>
      <div class="panel-label">Your invisible SEO department</div>
      <div class="panel-big">SEO / OPS</div>
      <div class="panel-bars" aria-hidden="true">
        <i style="height:35%"></i>
        <i style="height:49%"></i>
        <i style="height:42%"></i>
        <i style="height:62%"></i>
        <i style="height:56%"></i>
        <i style="height:78%"></i>
        <i style="height:92%"></i>
      </div>
      <div class="panel-bottom">
        <div class="panel-stat"><b>White-label</b><span>Agency-branded delivery</span></div>
        <div class="panel-stat"><b>Monthly</b><span>Reporting and planning</span></div>
      </div>
    </div>
  </div>
</section>

<div class="platform-strip">
  <div class="container">
    <p>eCommerce SEO fulfillment expertise</p>
    <div class="platform-items">
      <span>Shopify SEO</span>
      <span>WooCommerce SEO</span>
      <span>Technical SEO</span>
      <span>SEO Content</span>
      <span>Link Building</span>
    </div>
  </div>
</div>

<section id="services">
  <div class="container">
    <div class="eyebrow">Our fulfillment services</div>
    <h2 class="section-title">Everything your agency needs<br>to deliver eCommerce SEO.</h2>
    <p class="section-copy">
      One fulfillment partner for the SEO work your eCommerce clients need.
      You own the relationship. We handle the agreed execution.
    </p>

    <div class="grid-3">
      <article class="card">
        <div class="card-icon">⌕</div>
        <h3>Technical SEO</h3>
        <p>Technical audits, crawlability, indexing, site structure, issue prioritization and agreed implementation support.</p>
      </article>
      <article class="card">
        <div class="card-icon">⌘</div>
        <h3>eCommerce On-Page SEO</h3>
        <p>Product and category page optimization, metadata, headings, content structure and internal linking.</p>
      </article>
      <article class="card">
        <div class="card-icon">⌕</div>
        <h3>Keyword Research</h3>
        <p>Search intent research, keyword mapping, competitor analysis and actionable SEO strategies.</p>
      </article>
      <article class="card">
        <div class="card-icon">✎</div>
        <h3>SEO Content</h3>
        <p>SEO-focused articles, content briefs, optimization and content opportunities for eCommerce stores.</p>
      </article>
      <article class="card">
        <div class="card-icon">↗</div>
        <h3>Off-Page SEO</h3>
        <p>Quality-focused link acquisition activities and off-page strategy with agreed scope and standards.</p>
      </article>
      <article class="card">
        <div class="card-icon">▤</div>
        <h3>Reporting & Management</h3>
        <p>Monthly white-label reporting, performance tracking, task coordination and delivery communication.</p>
      </article>
    </div>
  </div>
</section>

<section id="process" style="background:var(--bg)">
  <div class="container">
    <div class="eyebrow">Our partnership process</div>
    <h2 class="section-title">Your clients. Your brand.<br>Our execution.</h2>
    <p class="section-copy">A straightforward workflow designed to fit your existing agency operations.</p>

    <div class="process">
      <div class="step">
        <div class="step-number">STEP 01</div>
        <h3>Share the project</h3>
        <p>Tell us about the store, platform, goals and required scope.</p>
      </div>
      <div class="step">
        <div class="step-number">STEP 02</div>
        <h3>Plan the work</h3>
        <p>We review requirements and agree on deliverables and priorities.</p>
      </div>
      <div class="step">
        <div class="step-number">STEP 03</div>
        <h3>We fulfill SEO</h3>
        <p>Our team handles the agreed work behind your agency brand.</p>
      </div>
      <div class="step">
        <div class="step-number">STEP 04</div>
        <h3>You report to clients</h3>
        <p>Receive white-label reporting and updates for your client relationship.</p>
      </div>
    </div>
  </div>
</section>

<section id="pricing">
  <div class="container">
    <div class="center">
      <div class="eyebrow">Wholesale fulfillment packages</div>
      <h2 class="section-title">Choose your SEO fulfillment plan.</h2>
      <p class="section-copy">
        Predictable proposed monthly packages for agencies that want to expand
        their eCommerce SEO services without hiring internally.
      </p>
    </div>

    <div class="pricing-grid">

      <article class="price-card">
        <div class="plan">Essential</div>
        <div class="price">$299 <small>/ store / month</small></div>
        <p class="price-desc">A practical starting point for smaller SEO campaigns.</p>
        <a href="#contact" class="btn btn-outline">Discuss Essential</a>
        <ul>
          <li>Initial SEO audit and action plan</li>
          <li>Up to 20 target keywords</li>
          <li>Up to 5 page optimizations</li>
          <li>1 article up to 800 words</li>
          <li>Basic technical SEO monitoring</li>
          <li>Monthly white-label report</li>
        </ul>
      </article>

      <article class="price-card featured">
        <div class="popular">Flagship plan</div>
        <div class="plan">Growth</div>
        <div class="price">$399 <small>/ store / month</small></div>
        <p class="price-desc">A balanced package for agencies growing their SEO offering.</p>
        <a href="#contact" class="btn btn-primary">Choose Growth →</a>
        <ul>
          <li>Everything in Essential</li>
          <li>Up to 40 target keywords</li>
          <li>Up to 10 page optimizations</li>
          <li>2 articles up to 1,000 words each</li>
          <li>Technical implementation within agreed scope</li>
          <li>Internal linking optimization</li>
          <li>2 quality-focused link activities</li>
          <li>Monthly strategy and reporting</li>
          <li>White-label project management</li>
        </ul>
      </article>

      <article class="price-card">
        <div class="plan">Scale</div>
        <div class="price">$499 <small>/ store / month</small></div>
        <p class="price-desc">More fulfillment capacity for larger campaigns.</p>
        <a href="#contact" class="btn btn-outline">Discuss Scale</a>
        <ul>
          <li>Everything in Growth</li>
          <li>Up to 60 target keywords</li>
          <li>Up to 15 page optimizations</li>
          <li>4 articles up to 1,000 words each</li>
          <li>Advanced technical monitoring</li>
          <li>Competitor and content gap analysis</li>
          <li>4 quality-focused link activities</li>
          <li>Priority project management</li>
        </ul>
      </article>

    </div>

    <p class="pricing-note">
      Proposed wholesale rates. Final scope, timelines, technical implementation
      limits and link activity definitions are agreed in writing before onboarding.
      Paid placements, major development, migrations and extensive fixes may be
      quoted separately. No guaranteed rankings or traffic.
    </p>
  </div>
</section>

<section style="background:var(--bg)" id="why">
  <div class="container why-grid">
    <div>
      <div class="eyebrow">Why agencies partner with us</div>
      <h2 class="section-title">Grow your SEO revenue.<br>Not your overhead.</h2>
      <p class="section-copy">
        Focus on winning clients and growing your agency while your fulfillment
        partner handles the agreed eCommerce SEO work.
      </p>

      <div class="why-list">
        <div class="why-item">
          <div class="check">✓</div>
          <div><b>No in-house SEO hiring required</b><p>Add delivery capacity without building an internal department.</p></div>
        </div>
        <div class="why-item">
          <div class="check">✓</div>
          <div><b>Your agency brand stays front and center</b><p>You retain the client relationship and own client communication.</p></div>
        </div>
        <div class="why-item">
          <div class="check">✓</div>
          <div><b>Predictable wholesale pricing</b><p>Understand your fulfillment costs and build your own client packages.</p></div>
        </div>
        <div class="why-item">
          <div class="check">✓</div>
          <div><b>Multiple SEO disciplines</b><p>Technical, on-page, content and reporting under one partner.</p></div>
        </div>
      </div>
    </div>

    <div class="why-panel">
      <div class="eyebrow">The OrganicOps approach</div>
      <h3>Your Invisible SEO Department.</h3>
      <p>
        We help marketing agencies fulfill eCommerce SEO contracts and introduce
        recurring SEO services without taking over their client relationships.
      </p>
      <div class="mini-stat">
        <b>Agency-first</b>
        <span>Designed for white-label partnerships</span>
      </div>
      <div class="mini-stat">
        <b>Three-person team</b>
        <span>SEO practitioners working across fulfillment</span>
      </div>
      <div class="mini-stat">
        <b>Shopify + WooCommerce</b>
        <span>eCommerce platform focus</span>
      </div>
    </div>
  </div>
</section>

<section id="results">
  <div class="container">
    <div class="eyebrow">Our experience</div>
    <h2 class="section-title">SEO work should be measurable.</h2>
    <p class="section-copy">
      Our team has experience working on eCommerce SEO projects.
      We can share relevant case studies and verified evidence during
      partnership discussions.
    </p>
    <div class="case-grid">
      <article class="case-card">
        <div class="eyebrow">Shopify projects</div>
        <h3>eCommerce organic search optimization</h3>
        <p>Discuss the store's initial challenges, SEO work completed and verified performance data with our team.</p>
      </article>
      <article class="case-card">
        <div class="eyebrow">WooCommerce projects</div>
        <h3>Technical and on-page SEO</h3>
        <p>Review relevant technical improvements, page optimization work and documented results during onboarding.</p>
      </article>
    </div>
  </div>
</section>

<section id="faq" style="background:var(--bg)">
  <div class="container">
    <div class="center">
      <div class="eyebrow">Frequently asked questions</div>
      <h2 class="section-title">Questions agencies ask.</h2>
      <p class="section-copy">A few details about working with OrganicOps.</p>
    </div>

    <div class="faq-list">

      <div class="faq-item">
        <button class="faq-question" aria-expanded="false">
          Is OrganicOps a white-label SEO provider?<span>＋</span>
        </button>
        <div class="faq-answer">Yes. We work behind the scenes as your fulfillment partner. Your agency retains the client relationship and presents agreed deliverables under its own brand.</div>
      </div>

      <div class="faq-item">
        <button class="faq-question" aria-expanded="false">
          Which platforms do you support?<span>＋</span>
        </button>
        <div class="faq-answer">Our primary focus is Shopify and WooCommerce. Share the platform and requirements so we can confirm the right scope.</div>
      </div>

      <div class="faq-item">
        <button class="faq-question" aria-expanded="false">
          Can you communicate directly with our clients?<span>＋</span>
        </button>
        <div class="faq-answer">Our default model is behind-the-scenes fulfillment. Direct communication can be agreed in advance and must follow your agency's branding and communication process.</div>
      </div>

      <div class="faq-item">
        <button class="faq-question" aria-expanded="false">
          Can we customize a package?<span>＋</span>
        </button>
        <div class="faq-answer">Our packages provide a starting point. Multi-store partnerships, unusual technical requirements and larger projects can be discussed separately.</div>
      </div>

      <div class="faq-item">
        <button class="faq-question" aria-expanded="false">
          Do you guarantee rankings or traffic?<span>＋</span>
        </button>
        <div class="faq-answer">No. Search performance depends on many factors outside a provider's control. We focus on delivering agreed work transparently and responsibly.</div>
      </div>

      <div class="faq-item">
        <button class="faq-question" aria-expanded="false">
          How do we get started?<span>＋</span>
        </button>
        <div class="faq-answer">Send an enquiry with your agency details, platform and requirements. We'll discuss fit, scope, pricing and onboarding.</div>
      </div>

    </div>
  </div>
</section>

<section class="contact" id="contact">
  <div class="container contact-grid">

    <div>
      <div class="eyebrow">Let's work together</div>
      <h2 class="section-title">Ready to add eCommerce SEO to your agency?</h2>
      <p class="section-copy">
        Tell us about your agency and fulfillment needs.
        Let's explore whether OrganicOps is the right partner.
      </p>

      <div class="why-list">
        <div class="why-item"><div class="check">✓</div><div><b>Agency-first partnership</b><p>We respect your client relationships and brand.</p></div></div>
        <div class="why-item"><div class="check">✓</div><div><b>Clear scope and pricing</b><p>Know what's included before work begins.</p></div></div>
        <div class="why-item"><div class="check">✓</div><div><b>eCommerce SEO focus</b><p>Shopify and WooCommerce fulfillment.</p></div></div>
      </div>

      <p style="margin-top:27px;font-size:13px">
        Prefer email?
        <a href="mailto:hello@organicops.com" style="color:var(--lime);font-weight:800">
          hello@organicops.com
        </a>
      </p>
    </div>

    <form
      class="contact-form"
      action="https://formsubmit.co/hello@organicops.com"
      method="POST"
    >
      <h3>Become an Agency Partner</h3>

      <input type="hidden" name="_subject" value="New OrganicOps Agency Partnership Enquiry">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_next" value="https://organicops.com/thank-you.html">

      <div class="hp-field" aria-hidden="true">
        <label for="company_website">Leave this field empty</label>
        <input id="company_website" type="text" name="_honey" tabindex="-1" autocomplete="off">
      </div>

      <div class="field">
        <label for="name">Your name *</label>
        <input id="name" name="name" required maxlength="100" autocomplete="name" placeholder="Full name">
      </div>

      <div class="field">
        <label for="email">Business email *</label>
        <input id="email" name="email" type="email" required maxlength="150" autocomplete="email" placeholder="you@agency.com">
      </div>

      <div class="field">
        <label for="agency">Agency name *</label>
        <input id="agency" name="agency" required maxlength="150" placeholder="Your agency">
      </div>

      <div class="field">
        <label for="website">Agency website</label>
        <input id="website" name="website" type="url" maxlength="300" placeholder="https://">
      </div>

      <div class="field">
        <label for="stores">How many stores need SEO?</label>
        <select id="stores" name="number_of_stores">
          <option>1 store</option>
          <option>2–5 stores</option>
          <option>6–10 stores</option>
          <option>More than 10 stores</option>
          <option>Not sure yet</option>
        </select>
      </div>

      <div class="field">
        <label for="message">Tell us about your requirements</label>
        <textarea id="message" name="requirements" maxlength="3000" placeholder="Platforms, services and goals..."></textarea>
      </div>

      <button class="btn btn-primary" type="submit">Send Partnership Enquiry →</button>

      <p class="form-note">
        Your details will be used to respond to your partnership enquiry.
        Please don't submit passwords or sensitive access credentials.
      </p>
    </form>

  </div>
</section>

</main>

<footer>
  <div class="container">
    <div class="footer-top">
      <div>
        <a href="#home" class="logo">
          <span class="logo-mark">O</span>OrganicOps
        </a>
        <p>Your invisible SEO department. White-label eCommerce SEO fulfillment for ambitious marketing agencies.</p>
        <p><a href="mailto:hello@organicops.com">hello@organicops.com</a></p>
      </div>

      <nav class="footer-links" aria-label="Footer navigation">
        <a href="#services">Services</a>
        <a href="#process">How It Works</a>
        <a href="#pricing">Packages</a>
        <a href="#faq">FAQ</a>
        <a href="#contact">Contact</a>
      </nav>
    </div>

    <div class="footer-bottom">
      <span>© <span id="year"></span> OrganicOps. All rights reserved.</span>
      <span>Your Brand. Our SEO Expertise. Their Growth.</span>
    </div>
  </div>
</footer>

<script>
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");

  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "×" : "☰";
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    });
  });

  document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.parentElement;
      const open = item.classList.toggle("active");
      button.setAttribute("aria-expanded", String(open));
    });
  });

  document.getElementById("year").textContent =
    new Date().getFullYear();
</script>

</body>
</html>

File 2 — thank-you.html
This is the page visitors see after submitting the enquiry form.


<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Thank You | OrganicOps</title>
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700;800&display=swap" rel="stylesheet">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;background:#f7f8f5;color:#111827;font-family:Inter,Arial,sans-serif;padding:24px}
main{max-width:540px;text-align:center;background:white;padding:50px 35px;border:1px solid #e5e9e1;border-radius:20px;box-shadow:0 20px 60px #1118270d}
.mark{width:55px;height:55px;border-radius:15px;background:#b7f34a;display:grid;place-items:center;font-size:32px;font-weight:800;margin:0 auto 25px}
h1{font-size:35px;letter-spacing:-1.5px;line-height:1.15}
p{color:#667085;line-height:1.7;font-size:14px;margin:17px 0 27px}
a{display:inline-block;background:#b7f34a;color:#111827;padding:14px 21px;border-radius:9px;font-size:13px;font-weight:800;text-decoration:none}
</style>
</head>
<body>
<main>
  <div class="mark">O</div>
  <h1>Thanks for reaching out.</h1>
  <p>Your partnership enquiry has been submitted. The OrganicOps team will review your requirements and follow up using the business email you provided.</p>
  <a href="/">Return to OrganicOps →</a>
</main>
</body>
</html>

File 3 — robots.txt

User-agent: *
Allow: /

Sitemap: https://organicops.com/sitemap.xml
File 4 — sitemap.xml

<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://organicops.com/</loc>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://organicops.com/thank-you.html</loc>
    <changefreq>yearly</changefreq>
    <priority>0.2</priority>
  </url>
</urlset>

I recommend keeping the thank-you page out of search results. Add this line inside its head section:

<meta name="robots" content="noindex, nofollow">

You can also omit the thank-you page from the sitemap.

File 5 — favicon.svg
Image generated by the assistant
2. Configure email enquiry delivery
Required before launch
The contact form uses FormSubmit to forward submissions to hello@organicops.com.

Follow these steps:

Make sure hello@organicops.com exists and can receive email.

Upload the website to your domain first.

Open the website and submit a test enquiry using an email address you control.

FormSubmit should send an activation email to hello@organicops.com.

Open that activation email and confirm the form.

Submit another test enquiry and check the inbox and spam folder.

Confirm that the browser redirects to /thank-you.html.

Important: FormSubmit is an external service. Email delivery is not active until the recipient address has been verified with the service. Its availability, spam filtering and delivery are subject to its own terms.

For a business-critical website, also consider setting up SPF, DKIM and DMARC for your domain email.

3. Hosting and deployment
You don't need WordPress for this version. You need a domain, web hosting and an SSL certificate.

Some hosting options:

Hostinger — Official website

Cloudflare Pages — Official website

Netlify — Official website

For a straightforward launch, I recommend a conventional hosting account with a file manager.

Register the domain

Check whether organicops.com is available through a domain registrar. It has not yet been verified.

Purchase hosting

Choose a hosting plan that supports static HTML files, custom domains and free SSL.

Open your hosting file manager

Navigate to the website's public directory, often named public_html.

Upload the five files

Upload index.html, thank-you.html, robots.txt, sitemap.xml and favicon.svg directly into the website root.

Enable SSL

Activate the free SSL certificate and configure HTTPS redirection.

Connect the domain

Set the domain's DNS records according to the hosting provider's instructions. Configure both the root domain and www redirect.

Test the website

Open the homepage, test every navigation link, submit the contact form and check mobile responsiveness.

4. SEO and launch checklist
OrganicOps launch checklist

0/14 completed

Domain registered and DNS connected

Business email working

SSL certificate active

All five website files uploaded

Contact form recipient activated

Test enquiry received successfully

Thank-you page redirect verified

Mobile navigation tested

Pricing and package scope reviewed

Real case studies and evidence approved

Privacy Policy published

Google Search Console configured

XML sitemap submitted

Analytics and conversion tracking configured
Before publishing: add a proper Privacy Policy, verify the pricing is commercially sustainable, define precisely what counts as a link-building activity, and use only genuine, approved case-study results. The website's current case-study section deliberately avoids invented metrics.

5. Final business recommendations
A few items are worth doing before you start cold-email outreach:

Set up SPF, DKIM and DMARC for organicops.com.

Create a dedicated privacy policy explaining enquiry-data handling and the use of FormSubmit.

Add a clear onboarding document for agencies.

Prepare a sample white-label SEO report.

Prepare at least two genuine eCommerce SEO case studies with permission to share them.

Confirm your fulfillment capacity and package delivery limits before accepting multiple stores.

6. Let's finish the deployment
I can guide you through uploading and connecting everything. The most useful next detail is:

Have you already purchased the organicops.com domain and hosting?

If not, we should check the domain first, then choose hosting and deploy the files.


The Offer Engine By Afroze Khan is now a plugin
This plugin isn’t available to you. You can keep using this GPT until December 11.
Context window full
Start a new chat with an automatic summary of this conversation, or upgrade to continue here with more context available in every chat.



$0
````
