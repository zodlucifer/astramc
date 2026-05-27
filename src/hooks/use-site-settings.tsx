import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";

// ─── Defaults (used when DB has no entry for a key) ──────────────────────────
export const SETTING_DEFAULTS: Record<string, string> = {
  site_name: "AstraMC",
  server_ip: "astramc.playwithbao.com",
  bedrock_port: "59701",
  discord_link: "https://discord.gg/Z95yKT7AXD",
  hero_title: "ASTRAMC",
  hero_subtitle: "RULE. SURVIVE. CONQUER.",
  hero_tagline: "A cinematic Lifesteal SMP for Java & Bedrock. Every heart matters. Every kill echoes.",
  hero_cta_primary_label: "Join Discord",
  hero_cta_primary_url: "https://discord.gg/Z95yKT7AXD",
  hero_cta_secondary_label: "View Rankings",
  hero_cta_secondary_url: "/leaderboard",
  show_announcements: "true",
  show_events: "true",
  show_gallery: "true",
  show_features: "true",
  show_players_section: "true",
  footer_tagline: "A cinematic Lifesteal SMP built for serious players. Rule. Survive. Conquer.",
  twitter_url: "",
  youtube_url: "",
  tiktok_url: "",
  plan_api_url: "",
  announcement_banner: "",
  announcement_banner_color: "astral",
  maintenance_mode: "false",
};

export type SiteSettings = typeof SETTING_DEFAULTS;

type Ctx = {
  settings: SiteSettings;
  get: (key: keyof SiteSettings, fallback?: string) => string;
  bool: (key: keyof SiteSettings) => boolean;
  loading: boolean;
};

const SettingsCtx = createContext<Ctx>({
  settings: SETTING_DEFAULTS,
  get: (k) => SETTING_DEFAULTS[k as string] ?? "",
  bool: (k) => SETTING_DEFAULTS[k as string] === "true",
  loading: true,
});

export function SiteSettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<SiteSettings>(SETTING_DEFAULTS);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      const { data } = await supabase.from("site_settings" as any).select("key,value");
      if (data?.length) {
        const merged = { ...SETTING_DEFAULTS };
        data.forEach((row: any) => { if (row.key in merged || true) merged[row.key] = row.value ?? ""; });
        setSettings(merged);
      }
    } catch {
      // Table may not exist yet — silently use defaults
    }
    setLoading(false);
  }

  useEffect(() => {
    load();
    // Real-time subscription
    const channel = supabase
      .channel("site_settings_changes")
      .on("postgres_changes", { event: "*", schema: "public", table: "site_settings" }, () => load())
      .subscribe();
    return () => { supabase.removeChannel(channel); };
  }, []);

  const get = (key: keyof SiteSettings, fallback?: string) =>
    settings[key as string] ?? fallback ?? SETTING_DEFAULTS[key as string] ?? "";

  const bool = (key: keyof SiteSettings) =>
    (settings[key as string] ?? SETTING_DEFAULTS[key as string]) === "true";

  return (
    <SettingsCtx.Provider value={{ settings, get, bool, loading }}>
      {children}
    </SettingsCtx.Provider>
  );
}

export const useSiteSettings = () => useContext(SettingsCtx);
