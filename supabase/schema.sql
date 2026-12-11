-- NewFrame Agency — leads table
-- Run once in Supabase: Dashboard → SQL Editor → New query → paste → Run.

do $$ begin
  create type public.lead_status as enum ('New', 'Contacted', 'Follow-up', 'Converted', 'Not Interested');
exception when duplicate_object then null; end $$;

create table if not exists public.leads (
  id                  uuid primary key default gen_random_uuid(),
  full_name           text not null check (char_length(full_name) between 2 and 120),
  email               text not null check (char_length(email) <= 254),
  phone               text not null check (char_length(phone) <= 25),
  company_name        text,
  service             text not null,
  budget              text,
  preferred_date      date,
  preferred_time      text,
  project_description text not null check (char_length(project_description) <= 4000),
  form_type           text not null default 'contact',   -- consultation | booking | project | service | contact
  source_page         text,
  status              public.lead_status not null default 'New',
  notification_sent   boolean not null default false,     -- true once the email to you was delivered to Resend
  notes               text,                               -- your private follow-up notes
  submitted_at        timestamptz not null default now(),
  updated_at          timestamptz not null default now()
);

create index if not exists leads_submitted_at_idx on public.leads (submitted_at desc);
create index if not exists leads_status_idx on public.leads (status);

create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end $$;

drop trigger if exists leads_set_updated_at on public.leads;
create trigger leads_set_updated_at before update on public.leads
  for each row execute function public.set_updated_at();

-- Security: lock the table down. With RLS on and no policies, the public (anon) and
-- logged-in (authenticated) roles can neither read nor write. Only the website's server,
-- using the secret / service-role key, can insert leads.
alter table public.leads enable row level security;
revoke all on public.leads from anon, authenticated;
