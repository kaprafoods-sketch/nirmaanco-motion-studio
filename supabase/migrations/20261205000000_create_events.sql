-- Applied to Supabase project nirmaanco-motion-studio (ref wpbwmwvveprzkzwcawdd, ap-south-1) on 5 Dec 2026.

create table public.events (
  id bigint generated always as identity primary key,
  received_at timestamptz not null default now(),
  client_ts timestamptz,
  event text not null check (event in ('visit','kit_saved','kit_loaded','kit_forgotten','pack_generated','prompt_copied','pack_downloaded','fix_copied','did_it_work')),
  anon text not null check (char_length(anon) between 6 and 64),
  visit integer check (visit between 0 and 100000),
  app text check (char_length(app) <= 40),
  props jsonb not null default '{}'::jsonb check (pg_column_size(props) <= 4096)
);
comment on table public.events is 'Anonymous usage events from Nirmaanco Motion Studio. No brand kit, brief or prompt text. Written only by the events edge function (service role).';

alter table public.events enable row level security;
-- No policies: anon and authenticated roles can neither read nor write. The edge function uses the service role.
revoke all on public.events from anon, authenticated;

create index events_event_received_idx on public.events (event, received_at desc);
create index events_anon_idx on public.events (anon);

-- Analysis views live in a schema the REST API does not expose.
create schema if not exists analytics;
revoke all on schema analytics from anon, authenticated;

create view analytics.kit_returns as
select date_trunc('day', received_at) as day,
       count(*) filter (where event = 'kit_saved') as kits_saved,
       count(*) filter (where event = 'kit_loaded') as kit_loads_on_return,
       count(distinct anon) filter (where event = 'kit_saved') as browsers_saving,
       count(distinct anon) filter (where event = 'kit_loaded') as browsers_returning_with_kit
from public.events group by 1 order by 1 desc;

create view analytics.did_it_work as
select props->>'template' as template, props->>'tool' as tool,
       count(*) as answers,
       count(*) filter (where props->>'answer' = 'yes') as worked,
       count(*) filter (where props->>'answer' = 'partly') as partly,
       count(*) filter (where props->>'answer' = 'no') as did_not_work,
       count(*) filter (where props->>'answer' = 'untried') as not_tried
from public.events where event = 'did_it_work' group by 1, 2 order by answers desc;

create view analytics.failure_reasons as
select props->>'template' as template, props->>'tool' as tool, r.reason, count(*) as times
from public.events, jsonb_array_elements_text(coalesce(props->'reasons', '[]'::jsonb)) as r(reason)
where event = 'did_it_work' group by 1, 2, 3 order by times desc;

create view analytics.funnel as
select props->>'template' as template, props->>'tool' as tool,
       count(*) filter (where event = 'pack_generated') as generated,
       count(*) filter (where event in ('prompt_copied','pack_downloaded')) as copied,
       count(*) filter (where event = 'fix_copied') as fix_copied,
       count(*) filter (where event = 'did_it_work') as answered
from public.events where props ? 'template' group by 1, 2 order by generated desc;

-- Second migration (events_origin)
alter table public.events add column origin text check (char_length(origin) <= 120);
comment on column public.events.origin is 'Host of the page that sent the event (e.g. the Vercel domain, localhost, or null for a local file), to filter out test traffic.';
