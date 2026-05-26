
-- Roles enum + table
create type public.app_role as enum ('admin','moderator','user');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  avatar_url text,
  minecraft_ign text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.profiles enable row level security;

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  created_at timestamptz not null default now(),
  unique (user_id, role)
);
alter table public.user_roles enable row level security;

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- Auto-create profile + default role on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, username)
  values (new.id, coalesce(new.raw_user_meta_data->>'username', split_part(new.email, '@', 1)));
  insert into public.user_roles (user_id, role) values (new.id, 'user');
  -- Auto-grant admin to designated email
  if new.email = 'echosmp8502@gmail.com' then
    insert into public.user_roles (user_id, role) values (new.id, 'admin')
      on conflict do nothing;
  end if;
  return new;
end;
$$;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- updated_at trigger helper
create or replace function public.tg_set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

create trigger profiles_updated before update on public.profiles
  for each row execute function public.tg_set_updated_at();

-- Profile policies
create policy "Profiles are viewable by everyone"
  on public.profiles for select using (true);
create policy "Users update own profile"
  on public.profiles for update using (auth.uid() = id);
create policy "Users insert own profile"
  on public.profiles for insert with check (auth.uid() = id);

-- user_roles policies
create policy "Users view own roles"
  on public.user_roles for select using (auth.uid() = user_id or public.has_role(auth.uid(),'admin'));
create policy "Admins manage roles"
  on public.user_roles for all using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- REVIEWS
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  rating int not null check (rating between 1 and 5),
  content text not null check (char_length(content) between 10 and 1000),
  approved boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.reviews enable row level security;
create policy "Approved reviews public"
  on public.reviews for select using (approved = true or auth.uid() = user_id or public.has_role(auth.uid(),'admin'));
create policy "Logged-in users post reviews"
  on public.reviews for insert with check (auth.uid() = user_id);
create policy "Users delete own review"
  on public.reviews for delete using (auth.uid() = user_id or public.has_role(auth.uid(),'admin'));
create policy "Admins update reviews"
  on public.reviews for update using (public.has_role(auth.uid(),'admin'));

-- REPORTS
create table public.reports (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  reported_player text not null check (char_length(reported_player) between 2 and 50),
  category text not null,
  description text not null check (char_length(description) between 20 and 2000),
  evidence_url text,
  status text not null default 'pending' check (status in ('pending','reviewing','resolved','rejected')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.reports enable row level security;
create trigger reports_updated before update on public.reports
  for each row execute function public.tg_set_updated_at();
create policy "Users view own reports"
  on public.reports for select using (auth.uid() = user_id or public.has_role(auth.uid(),'admin'));
create policy "Logged-in users create reports"
  on public.reports for insert with check (auth.uid() = user_id);
create policy "Admins update reports"
  on public.reports for update using (public.has_role(auth.uid(),'admin'));
create policy "Admins delete reports"
  on public.reports for delete using (public.has_role(auth.uid(),'admin'));

-- APPLICATIONS (media / media+)
create table public.applications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  application_type text not null check (application_type in ('media','media_plus','staff')),
  platform text,
  channel_url text,
  followers int,
  experience text not null,
  status text not null default 'pending' check (status in ('pending','approved','rejected')),
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.applications enable row level security;
create trigger applications_updated before update on public.applications
  for each row execute function public.tg_set_updated_at();
create policy "Users view own applications"
  on public.applications for select using (auth.uid() = user_id or public.has_role(auth.uid(),'admin'));
create policy "Users create applications"
  on public.applications for insert with check (auth.uid() = user_id);
create policy "Admins manage applications"
  on public.applications for update using (public.has_role(auth.uid(),'admin'));

-- ANNOUNCEMENTS
create table public.announcements (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  body text not null,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.announcements enable row level security;
create trigger announcements_updated before update on public.announcements
  for each row execute function public.tg_set_updated_at();
create policy "Public reads announcements"
  on public.announcements for select using (published or public.has_role(auth.uid(),'admin'));
create policy "Admins manage announcements"
  on public.announcements for all using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- EVENTS
create table public.events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  event_date timestamptz not null,
  image_url text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.events enable row level security;
create trigger events_updated before update on public.events
  for each row execute function public.tg_set_updated_at();
create policy "Public reads events"
  on public.events for select using (published or public.has_role(auth.uid(),'admin'));
create policy "Admins manage events"
  on public.events for all using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- NEWS POSTS
create table public.news_posts (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  excerpt text,
  body text not null,
  cover_image text,
  published boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.news_posts enable row level security;
create trigger news_updated before update on public.news_posts
  for each row execute function public.tg_set_updated_at();
create policy "Public reads news"
  on public.news_posts for select using (published or public.has_role(auth.uid(),'admin'));
create policy "Admins manage news"
  on public.news_posts for all using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- GALLERY
create table public.gallery (
  id uuid primary key default gen_random_uuid(),
  title text,
  image_url text not null,
  category text,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.gallery enable row level security;
create policy "Public reads gallery"
  on public.gallery for select using (published or public.has_role(auth.uid(),'admin'));
create policy "Admins manage gallery"
  on public.gallery for all using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- FEATURED CREATORS
create table public.featured_creators (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  platform text,
  url text,
  avatar_url text,
  followers text,
  bio text,
  rank text default 'Media',
  display_order int default 0,
  published boolean not null default true,
  created_at timestamptz not null default now()
);
alter table public.featured_creators enable row level security;
create policy "Public reads creators"
  on public.featured_creators for select using (published or public.has_role(auth.uid(),'admin'));
create policy "Admins manage creators"
  on public.featured_creators for all using (public.has_role(auth.uid(),'admin')) with check (public.has_role(auth.uid(),'admin'));

-- Storage bucket for report evidence
insert into storage.buckets (id, name, public) values ('report-evidence','report-evidence', true)
  on conflict (id) do nothing;
create policy "Auth users upload own evidence"
  on storage.objects for insert
  with check (bucket_id = 'report-evidence' and auth.uid()::text = (storage.foldername(name))[1]);
create policy "Public reads evidence"
  on storage.objects for select using (bucket_id = 'report-evidence');
create policy "Admins manage evidence"
  on storage.objects for all using (bucket_id = 'report-evidence' and public.has_role(auth.uid(),'admin'));
