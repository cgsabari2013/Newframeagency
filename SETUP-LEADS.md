# Lead capture setup (Supabase + Resend)

> **Status (Dec 2026): configured.**
> - Supabase database `newframe-leads` is connected.
> - Resend `newframe-email` is set up on `newframeagency.com`.
> - Enquiries are sent to connect.newframeagency@gmail.com from hello@newframeagency.com.
>
> The steps below are kept for reference.

Every form on the site posts to `/api/enquiry`. That server route:

1. validates the enquiry again on the server (required fields, email and mobile format, allowed options);
2. blocks spam (hidden honeypot field, minimum fill time, 5 submissions per 10 minutes per IP);
3. **saves the lead in Supabase.** The visitor sees the success message only after this save succeeds;
4. emails you the enquiry (subject: **New Enquiry Received – NewFrame Agency**) through Resend;
5. emails the customer an acknowledgement, if a verified sender is configured.

Until steps 1–3 below are done, the forms show a clear "system is being set up" error. They never show a fake success message.

---

## 1. Database: Supabase (≈3 minutes)

1. Open Vercel → **newframeagency** project → **Storage** → **Create Database** → **Supabase** (Marketplace) → choose the free plan → **Connect** it to the `newframeagency` project (Production + Preview).
   This adds `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` to the project automatically.
2. Open the new database in Supabase (**Open in Supabase**) → **SQL Editor** → **New query** → paste the contents of [`supabase/schema.sql`](supabase/schema.sql) → **Run**.
   This creates the `leads` table, with row-level security switched on and no public access.

**Manage leads:** Supabase → **Table Editor** → `leads`. Change `status` to `New`, `Contacted`, `Follow-up`, `Converted` or `Not Interested`, and use `notes` for your follow-ups.

## 2. Email: Resend (≈3 minutes)

1. Vercel → **newframeagency** → **Integrations** → browse the Marketplace → **Resend** → install it and connect it to the project. This adds `RESEND_API_KEY`.
   You can instead create a key at resend.com → API Keys and add it yourself as `RESEND_API_KEY`.
2. Vercel → **Settings → Environment Variables** → add:

| Name | Value | Needed? |
|---|---|---|
| `NEWFRAME_RECEIVING_EMAIL` | your business inbox, e.g. `hello@yourdomain.com` | **Required** to receive enquiry emails |
| `NEWFRAME_FROM_EMAIL` | e.g. `NewFrame Agency <hello@yourdomain.com>` | Optional, but needed for customer acknowledgements |

**About the sender address.** Until you verify your own domain in Resend (Resend → **Domains** → add your domain → add the DNS records it shows), Resend only lets the test sender `onboarding@resend.dev` send to the email address you signed up to Resend with. So:

- **Before domain verification:** set `NEWFRAME_RECEIVING_EMAIL` to the address you signed up to Resend with, and leave `NEWFRAME_FROM_EMAIL` empty. You get the enquiry emails; customers get no acknowledgement.
- **After verifying your domain:** set `NEWFRAME_FROM_EMAIL` to an address on that domain. Customers then receive the "We've received your enquiry" email too.

## 3. Redeploy

Environment variable changes apply on the next deployment: Vercel → **Deployments** → latest → **⋯ → Redeploy**.

## 4. Test

Submit the form on `/contact/`. You should see the success message, a new row in `leads` with status `New` and `notification_sent = true`, and the email in your inbox.
If the row exists but `notification_sent` is `false`, the email failed: check the Resend settings above, then look at the Vercel → **Logs** lines starting with `[enquiry]`.

## Environment variables (summary)

```
SUPABASE_URL=                 # added by the Supabase integration
SUPABASE_SERVICE_ROLE_KEY=    # added by the Supabase integration (server-only secret)
RESEND_API_KEY=               # added by the Resend integration (server-only secret)
NEWFRAME_RECEIVING_EMAIL=     # you add this: your business inbox
NEWFRAME_FROM_EMAIL=          # optional: sender on your verified domain
NEXT_PUBLIC_SITE_URL=https://newframeagency.vercel.app   # already set
```

All of these are read only on the server. None of them are ever sent to the browser.
