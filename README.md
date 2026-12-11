# NewFrame Agency — Website

Next.js 15 · TypeScript · Tailwind CSS · Framer Motion · Lucide. It is hosted on Vercel, with a server route (`/api/enquiry`) for lead capture: Supabase stores the leads and Resend sends the emails.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Deploy: push to the GitHub repo connected to Vercel. **Lead capture setup: see [SETUP-LEADS.md](SETUP-LEADS.md).**

## Before launch: edit `lib/site.ts`

| Setting | What to do |
|---|---|
| `url` | Your real domain, or set `NEXT_PUBLIC_SITE_URL`. It is used for canonical URLs, the sitemap, Open Graph and structured data. |
| `phoneDisplay` / `phoneHref` | **Check the number.** As supplied it has 9 digits after +91, but Indian mobile numbers have 10. |
| `email` | Add the official email to show on the site. Enquiries are delivered to `NEWFRAME_RECEIVING_EMAIL` (see SETUP-LEADS.md). |
| `social` | Paste your Instagram, Facebook, LinkedIn and YouTube URLs. Until you do, the icons show as "coming soon". |

## Forms and leads

Every CTA (Request Consultation, Book a Session, Start a Project, Enquire About This Service) opens the site's own enquiry form. Forms post to `/api/enquiry`, which:

1. validates the enquiry on the server;
2. checks the spam honeypot;
3. saves the lead to Supabase;
4. emails you the enquiry, and emails the customer an acknowledgement.

There are no WhatsApp redirects. Setup and environment variables are in [SETUP-LEADS.md](SETUP-LEADS.md).

## Replace placeholder content

- `lib/projects.ts`: 8 clearly labelled **sample concept** portfolio slots, drawn in code. Swap in real projects and images. Only add `verifiedResults` once the results are verified.
- `components/home/Testimonials.tsx`: 3 labelled placeholder slots. Publish only genuine, approved reviews.
- `app/terms` and `app/privacy`: draft legal text. Have a legal professional review it before publishing.

## Brand assets

`public/brand/` contains crops of the supplied logo master with the cream background removed. The colours are untouched:

- `nf-mark.png`
- `wordmark.png`
- `logo-full.png`
- `logo-original.png`

## Signature animations

The animations are built around digital and marketing ideas. All of them respect `prefers-reduced-motion`.

| Where | Animation |
|---|---|
| Hero headline | Figma-style selection box with corner handles and a collaborator cursor tag. It hops Brand → Business → Impact, labelled Design → Marketing → Growth. |
| Hero visual | A live studio scene. A website assembles itself in a browser and a cursor clicks its CTA. Around it: an analytics card drawing its curve and growing its bars, a social post collecting likes (with a heart burst), a brand kit popping in, a looping "New enquiry received" toast, floating 3D forms, mouse parallax and a rotating DESIGN • MARKETING • GROWTH badge. |
| Capabilities strip | A ticker that speeds up, skews and reverses with scroll velocity. |
| Design / Marketing / Growth cards | Pen-tool bezier drawing, megaphone signal waves, bars rising with a trend line. Hover adds a scan-line sweep. |
| Why NewFrame | Canvas marketing funnel. Audience particles pour in at the top, pass Awareness → Interest → Leads → Growth and leave glowing orange. |
| Services | Each icon has its own hover motion (heartbeat, pen writing, search orbit, send-off, rising bars, …) plus a radar ping. Two featured cards: a live brand strip and a video-editing timeline with a moving playhead. |
| Portfolio | Burgundy mask-wipe reveal, animated category filters and a "View" lens cursor. |
| Process | Pipeline line drawn by scroll. A data packet travels along it and nodes "connect" as the signal reaches them. |
| About | Integrated-agency ecosystem: data pulses flow between Design, Marketing, Content and Digital execution around the NF core. |
| Final CTA | A launch sequence lights Idea → Strategy → Design → Launch → Impact. |
| Site-wide | Design-tool cursor (desktop), magnetic pill buttons with ripple and press scale, "decoding" scramble eyebrows, word-by-word headings, scroll progress bar, route-transition sweep, animated mobile menu. |

## SEO included

- Per-page titles, descriptions, canonical URLs, Open Graph and Twitter cards
- `sitemap.xml` and `robots.txt`
- `ProfessionalService` local-business JSON-LD on every page, and `Service` / `OfferCatalog` JSON-LD on `/services`
- Semantic headings and alt text
- Target keywords used naturally, with no stuffing
