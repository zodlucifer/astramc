-- AstraMC new tables: leaderboard, staff, faq, rules, crates, news_posts, events, gallery, reports, featured_creators, applications

-- Leaderboard
create table if not exists public.leaderboard (
  id uuid primary key default gen_random_uuid(),
  player_name text not null,
  category text not null,
  score bigint not null default 0,
  avatar_url text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.leaderboard enable row level security;
create policy "Public read leaderboard" on public.leaderboard for select using (true);
create policy "Admin insert leaderboard" on public.leaderboard for insert with check (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);
create policy "Admin update leaderboard" on public.leaderboard for update using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);
create policy "Admin delete leaderboard" on public.leaderboard for delete using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);

-- Staff
create table if not exists public.staff (
  id uuid primary key default gen_random_uuid(),
  username text not null,
  rank text not null,
  role_description text,
  avatar_url text,
  discord_tag text,
  published boolean default true,
  display_order int default 0,
  created_at timestamptz default now()
);
alter table public.staff enable row level security;
create policy "Public read staff" on public.staff for select using (true);
create policy "Admin manage staff" on public.staff for all using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);

-- FAQ
create table if not exists public.faq (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  category text,
  published boolean default true,
  display_order int default 0,
  created_at timestamptz default now()
);
alter table public.faq enable row level security;
create policy "Public read faq" on public.faq for select using (true);
create policy "Admin manage faq" on public.faq for all using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);

-- Rules
create table if not exists public.rules (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  content text not null,
  category text,
  severity text default 'warning' check (severity in ('warning', 'ban', 'permanent')),
  published boolean default true,
  display_order int default 0,
  created_at timestamptz default now()
);
alter table public.rules enable row level security;
create policy "Public read rules" on public.rules for select using (true);
create policy "Admin manage rules" on public.rules for all using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);

-- News posts
create table if not exists public.news_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  excerpt text,
  body text,
  cover_image text,
  published boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.news_posts enable row level security;
create policy "Public read published news" on public.news_posts for select using (published = true);
create policy "Admin manage news" on public.news_posts for all using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);

-- Events
create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text,
  event_date timestamptz,
  image_url text,
  published boolean default true,
  created_at timestamptz default now()
);
alter table public.events enable row level security;
create policy "Public read events" on public.events for select using (true);
create policy "Admin manage events" on public.events for all using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);

-- Gallery
create table if not exists public.gallery (
  id uuid primary key default gen_random_uuid(),
  image_url text not null,
  title text,
  category text,
  published boolean default true,
  display_order int default 0,
  created_at timestamptz default now()
);
alter table public.gallery enable row level security;
create policy "Public read gallery" on public.gallery for select using (published = true);
create policy "Admin manage gallery" on public.gallery for all using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);

-- Reports
create table if not exists public.reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  reported_player text not null,
  category text not null,
  description text not null,
  evidence_url text,
  status text default 'pending' check (status in ('pending', 'reviewing', 'resolved', 'rejected')),
  admin_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.reports enable row level security;
create policy "Users read own reports" on public.reports for select using (auth.uid() = user_id);
create policy "Public read resolved reports" on public.reports for select using (status = 'resolved');
create policy "Authenticated insert reports" on public.reports for insert with check (auth.uid() = user_id);
create policy "Admin manage reports" on public.reports for all using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);

-- Announcements
create table if not exists public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text,
  published boolean default true,
  pinned boolean default false,
  created_at timestamptz default now()
);
alter table public.announcements enable row level security;
create policy "Public read announcements" on public.announcements for select using (published = true);
create policy "Admin manage announcements" on public.announcements for all using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);

-- Reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  rating int not null check (rating between 1 and 5),
  content text not null,
  approved boolean default false,
  created_at timestamptz default now(),
  unique (user_id)
);
alter table public.reviews enable row level security;
create policy "Public read approved reviews" on public.reviews for select using (approved = true);
create policy "User insert review" on public.reviews for insert with check (auth.uid() = user_id);
create policy "User read own review" on public.reviews for select using (auth.uid() = user_id);
create policy "Admin manage reviews" on public.reviews for all using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);

-- Featured creators
create table if not exists public.featured_creators (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  platform text,
  followers text,
  avatar_url text,
  url text,
  rank text,
  published boolean default true,
  display_order int default 0,
  created_at timestamptz default now()
);
alter table public.featured_creators enable row level security;
create policy "Public read creators" on public.featured_creators for select using (published = true);
create policy "Admin manage creators" on public.featured_creators for all using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);

-- Applications (media rank)
create table if not exists public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade not null,
  application_type text not null check (application_type in ('media', 'media_plus')),
  platform text,
  channel_url text,
  followers int,
  experience text,
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  admin_notes text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
alter table public.applications enable row level security;
create policy "Users read own applications" on public.applications for select using (auth.uid() = user_id);
create policy "Authenticated insert applications" on public.applications for insert with check (auth.uid() = user_id);
create policy "Admin manage applications" on public.applications for all using (
  exists (select 1 from public.user_roles where user_id = auth.uid() and role = 'admin')
);
