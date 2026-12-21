-- iOS waitlist for the DayBoard website.
--
-- NOT APPLIED ANYWHERE. Intended for a separate Supabase project used only by this website,
-- never the DayBoard app's production project. Apply only after the owner approves.
--
-- Design:
--   * Tables live in a private schema that the Data API does not expose.
--   * RLS is on with no policies, and anon/authenticated get no grants: visitors can never read or write rows.
--   * The website's server calls three SECURITY DEFINER functions with the project's secret key.
--     The key never reaches the browser.
--   * Double opt-in: an entry is "pending" until the confirmation link is used.
--   * Tokens are stored only as SHA-256 hashes. IP addresses are stored only as keyed hashes (HMAC done by the server).
--   * Responses never reveal whether an email is already on the list.

create extension if not exists citext with schema extensions;

create schema if not exists waitlist;
revoke all on schema waitlist from public, anon, authenticated;

create table waitlist.subscribers (
  id                  uuid primary key default gen_random_uuid(),
  email               extensions.citext not null unique check (char_length(email::text) between 3 and 254),
  first_name          text check (first_name is null or char_length(first_name) between 1 and 50),
  status              text not null default 'pending' check (status in ('pending', 'confirmed')),
  consent_version     text not null check (char_length(consent_version) between 1 and 40),
  consented_at        timestamptz not null default now(),
  confirm_token_hash  text,
  confirm_expires_at  timestamptz,
  remove_token_hash   text not null unique,
  confirmed_at        timestamptz,
  last_sent_at        timestamptz,
  created_at          timestamptz not null default now()
);

create index subscribers_confirm_token_idx on waitlist.subscribers (confirm_token_hash) where confirm_token_hash is not null;

create table waitlist.attempts (
  id          bigint generated always as identity primary key,
  ip_hash     text not null check (char_length(ip_hash) = 64),
  created_at  timestamptz not null default now()
);

create index attempts_ip_time_idx on waitlist.attempts (ip_hash, created_at desc);

alter table waitlist.subscribers enable row level security;
alter table waitlist.attempts enable row level security;
revoke all on all tables in schema waitlist from public, anon, authenticated;

-- Join (or re-send). Returns 'send' when the server should email a confirmation link,
-- 'skip' when it should not (already confirmed, or sent too recently), 'limited' when rate limited.
-- The website returns the same message to the visitor for 'send' and 'skip'.
create or replace function public.waitlist_join(
  p_email text,
  p_first_name text,
  p_consent_version text,
  p_ip_hash text,
  p_confirm_token_hash text,
  p_remove_token_hash text
) returns text
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_row waitlist.subscribers%rowtype;
  v_recent int;
begin
  -- Housekeeping: forget attempts after a day, and unconfirmed entries after 7 days.
  delete from waitlist.attempts where created_at < now() - interval '1 day';
  delete from waitlist.subscribers where status = 'pending' and created_at < now() - interval '7 days';

  select count(*) into v_recent from waitlist.attempts
   where ip_hash = p_ip_hash and created_at > now() - interval '1 hour';
  if v_recent >= 5 then
    return 'limited';
  end if;
  insert into waitlist.attempts (ip_hash) values (p_ip_hash);

  select * into v_row from waitlist.subscribers where email = p_email::extensions.citext for update;

  if not found then
    insert into waitlist.subscribers (email, first_name, consent_version, confirm_token_hash, confirm_expires_at, remove_token_hash, last_sent_at)
    values (p_email, nullif(p_first_name, ''), p_consent_version, p_confirm_token_hash, now() + interval '24 hours', p_remove_token_hash, now());
    return 'send';
  end if;

  if v_row.status = 'confirmed' then
    return 'skip';
  end if;

  -- Pending: allow a fresh link at most every 10 minutes.
  if v_row.last_sent_at is not null and v_row.last_sent_at > now() - interval '10 minutes' then
    return 'skip';
  end if;

  update waitlist.subscribers
     set confirm_token_hash = p_confirm_token_hash,
         confirm_expires_at = now() + interval '24 hours',
         remove_token_hash  = p_remove_token_hash,
         first_name         = coalesce(nullif(p_first_name, ''), first_name),
         consent_version    = p_consent_version,
         consented_at       = now(),
         last_sent_at       = now()
   where id = v_row.id;
  return 'send';
end;
$$;

-- Confirm with the token from the email. Returns true if an entry was confirmed.
create or replace function public.waitlist_confirm(p_confirm_token_hash text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare v_id uuid;
begin
  update waitlist.subscribers
     set status = 'confirmed', confirmed_at = now(), confirm_token_hash = null, confirm_expires_at = null
   where confirm_token_hash = p_confirm_token_hash
     and status = 'pending'
     and confirm_expires_at > now()
  returning id into v_id;
  return v_id is not null;
end;
$$;

-- Remove (unsubscribe) with the token from any email. Deletes the entry outright.
create or replace function public.waitlist_remove(p_remove_token_hash text)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare v_id uuid;
begin
  delete from waitlist.subscribers where remove_token_hash = p_remove_token_hash returning id into v_id;
  return v_id is not null;
end;
$$;

-- Only the server (service_role / secret key) may call these.
revoke all on function public.waitlist_join(text, text, text, text, text, text) from public, anon, authenticated;
revoke all on function public.waitlist_confirm(text) from public, anon, authenticated;
revoke all on function public.waitlist_remove(text) from public, anon, authenticated;
grant execute on function public.waitlist_join(text, text, text, text, text, text) to service_role;
grant execute on function public.waitlist_confirm(text) to service_role;
grant execute on function public.waitlist_remove(text) to service_role;
