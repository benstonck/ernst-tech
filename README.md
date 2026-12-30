# ERNST Technologies website

The company website: 12 pages built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4. Every page is prerendered. The only server code is the route that emails enquiries. There is no database.

## Install and run

You need Node.js 20.9 or later.

```bash
npm install
npm run dev        # development, http://localhost:3000
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Checks the TypeScript types |
| `npm run build` | Makes the production build |
| `npm run start` | Serves the production build. Run `build` first |

## Before launch

- [ ] Confirm the live domain and set `NEXT_PUBLIC_SITE_URL`
- [ ] Set the mail settings, change `MAIL_TO` from the test inbox to the sales address, and send a real test enquiry from the live site
- [ ] Confirm the official phone number and set `phone`
- [ ] Confirm the Google Maps listing and set `mapsListing`
- [ ] Confirm social profiles and set `social`
- [ ] Have someone who knows Ernix, RemitIQ and the HR system check the sample screens
- [ ] Back up the WordPress site before the domain is moved

## Company details

Everything is in [`src/data/site.ts`](src/data/site.ts). Anything left as `null` or empty is not shown on the site.

| Setting | Now | Effect when set |
| --- | --- | --- |
| `email` | `sales@ernsttechnologies.ae` | Email links and the form's email fallback |
| `phone` | `null` | "Call now" appears in the top bar, menu, footer, contact button and contact page |
| `social` | empty | Links appear in the footer and on the contact page |
| `mapsListing` | `null` | Map links open the company's own listing. Until then they search for the address |
| `address` | Technohub 1, Block B | Footer, contact page, map and structured data |

Page names, menu links and the sitemap list are in [`src/data/navigation.ts`](src/data/navigation.ts).

## Environment variables

Copy `.env.example` to `.env.local` for your own machine, or add the same names in your hosting settings. All of them are optional.

- Names that start with `NEXT_PUBLIC_` are visible to visitors and fixed at build time. Never put a password in one, and **build again after changing one.**
- The mail settings stay on the server. Restart the site after changing one. `.env.local` is ignored by git; never commit a password.

| Name | Example |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://www.example.com` |
| `SMTP_HOST` | `smtp.gmail.com` |
| `SMTP_PORT` | `465` (default) or `587` |
| `SMTP_USER` | the mailbox that sends |
| `SMTP_PASSWORD` | its password or app password |
| `MAIL_FROM` | sender address. Empty means `SMTP_USER` |
| `MAIL_TO` | where enquiries arrive |
| `NEXT_PUBLIC_FORM_ENDPOINT` | `https://formspree.io/f/your-id` |
| `NEXT_PUBLIC_EMAILJS_SERVICE_ID` | `service_abc123` |
| `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` | `template_abc123` |
| `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` | your EmailJS public key |

## Enquiry forms

All 12 pages use the same form. The browser sends it to `/api/enquiry`, which checks the fields again and hands the message to your mail server ([`src/lib/mailer.ts`](src/lib/mailer.ts)). The visitor's address is the Reply-To.

**Mail settings**

1. Set `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD` and `MAIL_TO`. Any provider with SMTP works. For Gmail, create an App Password in the Google account; the normal password is refused.
2. Set `MAIL_FROM` only to an address the provider allows for that account. Its domain must exist and have the SPF and DKIM records the provider gives you. Gmail replaces an address it does not know with the account's own.
3. Restart the site and send a test. The server log shows `Enquiry accepted` or the reason it failed, never the password.

While a setting is missing, the form says the message was not sent and offers an email with everything the visitor typed. The log names the missing settings.

The route takes 20 requests in 10 minutes from one address. Each server process counts separately, so add the host's own rate limit if spam becomes a problem.

You can use an outside service instead. All sending goes through [`src/lib/form-service.ts`](src/lib/form-service.ts).

**Formspree**

1. Create a form in Formspree that delivers to the sales address.
2. Set `NEXT_PUBLIC_FORM_ENDPOINT` to its address and build.
3. In Formspree, restrict the form to your domain. Do not turn on a CAPTCHA that needs its own page, because the form will treat that page as a failure.

**EmailJS**

1. Create an email service and a template.
2. In the template use `{{subject}}` as the subject and `{{reply_to}}` as Reply-To. The body can use `{{name}}`, `{{email}}`, `{{phone}}`, `{{company}}`, `{{interest}}` and `{{message}}`.
3. Set the three `NEXT_PUBLIC_EMAILJS_` variables and build. If the Formspree variable is also set, Formspree is used.
4. In EmailJS, restrict requests to your domain.

**Your own API** also works with `NEXT_PUBLIC_FORM_ENDPOINT`. It receives a JSON POST and must answer `{ "ok": true }` once the message is accepted.

The thank-you message appears only when the mail server or service accepts the message. That is not proof it reached the inbox, so check the spam folder when testing. An error, a timeout after 30 seconds or any other answer shows "not sent" and keeps what the visitor typed. Subjects look like `Enquiry: ERP system` or `Demo request: Ernix`.

The fields, their checks and the topics are in [`src/lib/enquiry.ts`](src/lib/enquiry.ts). A link such as `/contact?topic=erp` opens the contact form with that topic chosen.

## Domain and search engines

While `NEXT_PUBLIC_SITE_URL` is empty, the site keeps search engines out: `robots.txt` blocks everything, every page is marked `noindex`, the sitemap is empty, and no page states a web address for itself.

Setting it turns on canonical addresses, share images, the sitemap and indexing together. **Set it only for the live site, not for previews.** After launch, submit `/sitemap.xml` in Google Search Console.

## Deployment

The site runs on any host that supports Next.js.

- **Vercel or similar:** import the project, add the domain and mail variables for production only, and deploy.
- **Your own server:** run `npm ci`, `npm run build` and `npm run start` behind a web server that handles HTTPS. Use `npm run start -- -p 8080` to change the port.

Check a preview address first. Then set the domain variable, build, and point the domain at the new host. Email may use the same domain, so leave the MX and other mail records as they are.

A static export (`output: "export"`) would lose the enquiry route and the redirects below, so do not use one unless the host can provide them.

## Old WordPress addresses

These are in [`next.config.ts`](next.config.ts) and work with or without a slash at the end.

| Old address | New address | Type |
| --- | --- | --- |
| `/about-us`, `/gallery` | `/about` | Permanent |
| `/contact-us` | `/contact` | Permanent |
| `/our-product` | `/products` | Permanent |
| `/ernix` | `/products/ernix` | Permanent |
| `/remitiq` | `/products/remitiq` | Permanent |
| `/hr-payroll-finance` | `/products/hr-payroll-finance` | Permanent |
| `/category/erp-solutions` | `/erp-solutions` | Permanent |
| `/category/digital-marketing` | `/digital-marketing` | Permanent |
| `/blogs`, `/hello-world`, `/author/redsky` | `/` | Permanent |
| `/search-engine-optimization` | `/digital-marketing#seo` | Temporary |
| `/social-media-marketing` | `/digital-marketing#social-media` | Temporary |
| `/content-marketing` | `/digital-marketing#content` | Temporary |
| `/online-advertising` | `/digital-marketing#advertising` | Temporary |
| `/email-marketing` | `/digital-marketing#email` | Temporary |

The marketing addresses are temporary so that each service can get its own page later.

## Project structure

```
public/            Logos, photos and the share image (og.png)
src/
  app/             Pages, layout, sitemap, robots and global styles
  components/
    ui/            Button, input, accordion and other basics
    navigation/    Header, desktop menu, mobile menu, breadcrumbs
    layout/        Top bar, footer, floating contact button
    forms/         The enquiry form
    motion/        Scroll reveal, and the Motion provider for the homepage
    sections/      Contact and FAQ sections shared by pages
    <page>/        Sections that belong to one page
  data/            Company details and navigation
  lib/             SEO, enquiry rules and form sending
  hooks/           Scroll progress for homepage animations
```

## Working on the code

- Pages and sections are Server Components. Add `"use client"` only to the small part that needs it.
- Use `Reveal` for blocks that appear on scroll. It is CSS with one shared observer. Motion loads only on the homepage, for the scenes tied to scrolling.
- The menus use the browser's own `<dialog>`, `popover` and `<details>`, so they need no library.
- The site follows the visitor's reduced-motion setting. Check new animations with it turned on.
- Product screens are illustrations with sample data and are labelled that way. Keep the labels.
- `AGENTS.md` is written by Next.js for coding assistants.
