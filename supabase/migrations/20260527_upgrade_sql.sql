-- ============================================================
-- AstraMC — Upgrade SQL
-- Run all sections in Supabase SQL Editor
-- ============================================================

-- ─────────────────────────────────────────────
-- PART 1: Site Settings Table
-- ─────────────────────────────────────────────
create table if not exists public.site_settings (
  id          uuid primary key default gen_random_uuid(),
  key         text unique not null,
  value       text,
  type        text default 'string',
  category    text default 'general',
  label       text,
  description text,
  updated_at  timestamptz default now()
);

alter table public.site_settings enable row level security;

-- Anyone can read settings (they're public config)
create policy "Public read site_settings"
  on public.site_settings for select
  using (true);

-- Only admins can write settings
create policy "Admins can manage site_settings"
  on public.site_settings for all
  using (
    exists (
      select 1 from public.user_roles
      where user_id = auth.uid() and role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.user_roles
      where user_id = auth.uid() and role = 'admin'
    )
  );

-- ─────────────────────────────────────────────
-- PART 2: Player Stats Cache Table
-- ─────────────────────────────────────────────
create table if not exists public.player_stats_cache (
  id         uuid primary key default gen_random_uuid(),
  username   text unique not null,
  uuid       text,
  data       jsonb,
  source     text default 'plan',
  cached_at  timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.player_stats_cache enable row level security;

create policy "Public read player_stats_cache"
  on public.player_stats_cache for select
  using (true);

create policy "Admins manage player_stats_cache"
  on public.player_stats_cache for all
  using (
    exists (
      select 1 from public.user_roles
      where user_id = auth.uid() and role = 'admin'
    )
  )
  with check (
    exists (
      select 1 from public.user_roles
      where user_id = auth.uid() and role = 'admin'
    )
  );

-- ─────────────────────────────────────────────
-- PART 3: Add missing columns to existing tables
-- ─────────────────────────────────────────────

-- Add admin_notes to reports if missing
alter table public.reports add column if not exists admin_notes text;
alter table public.reports add column if not exists status text default 'pending';

-- Add rating to reviews if missing
alter table public.reviews add column if not exists rating integer check (rating >= 1 and rating <= 5);
alter table public.reviews add column if not exists featured boolean default false;

-- Add category to news_posts if missing
alter table public.news_posts add column if not exists category text;
alter table public.news_posts add column if not exists featured boolean default false;
alter table public.news_posts add column if not exists cover_image_url text;
alter table public.news_posts add column if not exists author text default 'AstraMC Team';

-- Add banner_url to events if missing
alter table public.events add column if not exists banner_url text;

-- Add display_order to staff if missing
alter table public.staff add column if not exists display_order integer default 0;
alter table public.staff add column if not exists discord text;
alter table public.staff add column if not exists active boolean default true;

-- ─────────────────────────────────────────────
-- PART 4: Supabase Storage Bucket Setup
-- ─────────────────────────────────────────────
-- Creates the media bucket for image uploads
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'astramc-media',
  'astramc-media',
  true,
  10485760, -- 10MB
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do nothing;

-- Allow public to read all files
create policy "Public read astramc-media"
  on storage.objects for select
  using (bucket_id = 'astramc-media');

-- Allow admins to upload
create policy "Admins upload astramc-media"
  on storage.objects for insert
  with check (
    bucket_id = 'astramc-media'
    and exists (
      select 1 from public.user_roles
      where user_id = auth.uid() and role = 'admin'
    )
  );

-- Allow admins to delete
create policy "Admins delete astramc-media"
  on storage.objects for delete
  using (
    bucket_id = 'astramc-media'
    and exists (
      select 1 from public.user_roles
      where user_id = auth.uid() and role = 'admin'
    )
  );

-- ─────────────────────────────────────────────
-- PART 5: Seed default site settings
-- (Optional — sets initial values so settings show up immediately)
-- ─────────────────────────────────────────────
insert into public.site_settings (key, value, category, label)
values
  ('site_name',               'AstraMC',                          'branding',    'Site Name'),
  ('server_ip',               'astramc.playwithbao.com',          'server',      'Java Server IP'),
  ('bedrock_port',            '59701',                            'server',      'Bedrock Port'),
  ('discord_link',            'https://discord.gg/Z95yKT7AXD',   'server',      'Discord Invite'),
  ('hero_title',              'ASTRAMC',                          'hero',        'Hero Title'),
  ('hero_subtitle',           'RULE. SURVIVE. CONQUER.',          'hero',        'Hero Subtitle'),
  ('hero_tagline',            'A cinematic Lifesteal SMP for Java & Bedrock. Every heart matters. Every kill echoes.', 'hero', 'Hero Tagline'),
  ('hero_cta_primary_label',  'Join Discord',                     'hero',        'Primary CTA Label'),
  ('hero_cta_primary_url',    'https://discord.gg/Z95yKT7AXD',   'hero',        'Primary CTA URL'),
  ('hero_cta_secondary_label','View Rankings',                    'hero',        'Secondary CTA Label'),
  ('hero_cta_secondary_url',  '/leaderboard',                     'hero',        'Secondary CTA URL'),
  ('show_features',           'true',                             'sections',    'Show Features'),
  ('show_announcements',      'true',                             'sections',    'Show Announcements'),
  ('show_events',             'true',                             'sections',    'Show Events'),
  ('show_gallery',            'true',                             'sections',    'Show Gallery'),
  ('show_players_section',    'true',                             'sections',    'Show Players Section'),
  ('maintenance_mode',        'false',                            'sections',    'Maintenance Mode'),
  ('footer_tagline',          'A cinematic Lifesteal SMP built for serious players. Rule. Survive. Conquer.', 'footer', 'Footer Tagline'),
  ('twitter_url',             '',                                 'social',      'Twitter/X URL'),
  ('youtube_url',             '',                                 'social',      'YouTube URL'),
  ('tiktok_url',              '',                                 'social',      'TikTok URL'),
  ('plan_api_url',            '',                                 'integrations','PLAN API URL'),
  ('announcement_banner',     '',                                 'ui',          'Announcement Banner'),
  ('announcement_banner_color','astral',                          'ui',          'Banner Color')
on conflict (key) do nothing;
