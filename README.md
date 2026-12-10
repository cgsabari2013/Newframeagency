# NewFrame Agency — Website

Next.js 15 · TypeScript · Tailwind CSS · Framer Motion · Lucide. It builds to a fully static site, so you can host it anywhere (Hostinger, cPanel, Vercel, Netlify).

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site generated in /out
```

Deploy: upload the contents of `out/` to your host's `public_html`, or push the repo to Vercel or Netlify.

## Before launch: edit `lib/site.ts`

| Setting | What to do |
|---|---|
| `url` | Your real domain, or set `NEXT_PUBLIC_SITE_URL`. It is used for canonical URLs, the sitemap, Open Graph and structured data. |
| `phoneDisplay` / `whatsappNumber` | **Check the number.** As supplied it has 9 digits after +91, but Indian mobile numbers have 10. |
| `email` | Add the official email. Email links appear on the site automatically once it's set. |
| `social` | Paste your Instagram, Facebook, LinkedIn and YouTube URLs. Until you do, the icons show as "coming soon". |

## Forms

The forms check every field before they send. They never show a fake "sent" message.

- **No backend (default):** after validation, the visitor is told plainly that nothing has been sent yet. They get a WhatsApp button with all their details already filled in.
- **With a backend:** set `NEXT_PUBLIC_FORM_ENDPOINT` to a Formspree, Web3Forms or Getform endpoint (or your own API) and rebuild. Forms then post JSON and show a real success message.

The booking page always says that sessions are confirmed manually. When you add a calendar tool such as Cal.com or Calendly, update `/book`.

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
