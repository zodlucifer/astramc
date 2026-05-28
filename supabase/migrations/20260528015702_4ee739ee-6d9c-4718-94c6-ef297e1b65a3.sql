
-- 1) site_settings
CREATE TABLE IF NOT EXISTS public.site_settings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  key TEXT NOT NULL UNIQUE,
  value TEXT,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.site_settings TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.site_settings TO authenticated;
GRANT ALL ON public.site_settings TO service_role;
ALTER TABLE public.site_settings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads site_settings" ON public.site_settings FOR SELECT USING (true);
CREATE POLICY "Admins manage site_settings" ON public.site_settings FOR ALL USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- 2) staff
CREATE TABLE IF NOT EXISTS public.staff (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  username TEXT NOT NULL,
  rank TEXT NOT NULL DEFAULT 'Helper',
  role_description TEXT,
  avatar_url TEXT,
  discord_tag TEXT,
  display_order INT NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.staff TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.staff TO authenticated;
GRANT ALL ON public.staff TO service_role;
ALTER TABLE public.staff ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads staff" ON public.staff FOR SELECT USING (published OR has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins manage staff" ON public.staff FOR ALL USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- 3) leaderboard
CREATE TABLE IF NOT EXISTS public.leaderboard (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  player_name TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT 'killers',
  score BIGINT NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.leaderboard TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.leaderboard TO authenticated;
GRANT ALL ON public.leaderboard TO service_role;
ALTER TABLE public.leaderboard ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads leaderboard" ON public.leaderboard FOR SELECT USING (true);
CREATE POLICY "Admins manage leaderboard" ON public.leaderboard FOR ALL USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- 4) faq
CREATE TABLE IF NOT EXISTS public.faq (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  question TEXT NOT NULL,
  answer TEXT NOT NULL,
  category TEXT,
  display_order INT NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.faq TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.faq TO authenticated;
GRANT ALL ON public.faq TO service_role;
ALTER TABLE public.faq ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads faq" ON public.faq FOR SELECT USING (published OR has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins manage faq" ON public.faq FOR ALL USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- 5) rules
CREATE TABLE IF NOT EXISTS public.rules (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  severity TEXT,
  punishment TEXT,
  display_order INT NOT NULL DEFAULT 0,
  published BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT ON public.rules TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.rules TO authenticated;
GRANT ALL ON public.rules TO service_role;
ALTER TABLE public.rules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public reads rules" ON public.rules FOR SELECT USING (published OR has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins manage rules" ON public.rules FOR ALL USING (has_role(auth.uid(), 'admin'::app_role)) WITH CHECK (has_role(auth.uid(), 'admin'::app_role));

-- 6) Add missing columns to existing tables (additive, non-breaking)
ALTER TABLE public.news_posts
  ADD COLUMN IF NOT EXISTS content TEXT,
  ADD COLUMN IF NOT EXISTS category TEXT,
  ADD COLUMN IF NOT EXISTS author TEXT,
  ADD COLUMN IF NOT EXISTS cover_image_url TEXT,
  ADD COLUMN IF NOT EXISTS featured BOOLEAN NOT NULL DEFAULT false;
ALTER TABLE public.news_posts ALTER COLUMN body DROP NOT NULL;

ALTER TABLE public.events
  ADD COLUMN IF NOT EXISTS banner_url TEXT;

ALTER TABLE public.applications
  ADD COLUMN IF NOT EXISTS minecraft_username TEXT,
  ADD COLUMN IF NOT EXISTS follower_count INT;
ALTER TABLE public.applications ALTER COLUMN application_type DROP NOT NULL;
ALTER TABLE public.applications ALTER COLUMN experience DROP NOT NULL;

-- 7) astramc-media storage bucket
INSERT INTO storage.buckets (id, name, public)
VALUES ('astramc-media', 'astramc-media', true)
ON CONFLICT (id) DO UPDATE SET public = EXCLUDED.public;

DROP POLICY IF EXISTS "Public read astramc-media" ON storage.objects;
DROP POLICY IF EXISTS "Admins upload astramc-media" ON storage.objects;
DROP POLICY IF EXISTS "Admins update astramc-media" ON storage.objects;
DROP POLICY IF EXISTS "Admins delete astramc-media" ON storage.objects;

CREATE POLICY "Public read astramc-media" ON storage.objects FOR SELECT USING (bucket_id = 'astramc-media');
CREATE POLICY "Admins upload astramc-media" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'astramc-media' AND has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins update astramc-media" ON storage.objects FOR UPDATE USING (bucket_id = 'astramc-media' AND has_role(auth.uid(), 'admin'::app_role));
CREATE POLICY "Admins delete astramc-media" ON storage.objects FOR DELETE USING (bucket_id = 'astramc-media' AND has_role(auth.uid(), 'admin'::app_role));
