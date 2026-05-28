import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, useCallback, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { useSiteSettings, SETTING_DEFAULTS } from "@/hooks/use-site-settings";
import { useUpload } from "@/hooks/use-upload";
import { ImageUpload } from "@/components/ImageUpload";
import { toast } from "sonner";
import {
  Shield, LayoutDashboard, Newspaper, Megaphone, Trophy, Star, Flag,
  Users, HelpCircle, BookOpen, Image, Calendar, Video, Trash2,
  CheckCircle, XCircle, Eye, Plus, Save, X, RefreshCw, Crown,
  Settings, Upload, BarChart2, Activity, Globe, Link2, Type,
  ToggleLeft, ChevronDown, ChevronUp, Sliders, Eye as EyeIcon,
  Server, Palette, Loader2, Hash, AlertCircle, Menu,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Panel — AstraMC" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

// ─── Tabs ─────────────────────────────────────────────────────────────────────
const TABS = [
  { id: "dashboard",     label: "Dashboard",    icon: LayoutDashboard, group: "Overview" },
  { id: "settings",      label: "Site Settings", icon: Settings,        group: "Overview" },
  { id: "uploads",       label: "Media Library", icon: Upload,          group: "Overview" },
  { id: "announcements", label: "Announcements", icon: Megaphone,       group: "Content" },
  { id: "news",          label: "News",          icon: Newspaper,       group: "Content" },
  { id: "events",        label: "Events",        icon: Calendar,        group: "Content" },
  { id: "gallery",       label: "Gallery",       icon: Image,           group: "Content" },
  { id: "leaderboard",   label: "Leaderboard",   icon: Trophy,          group: "Community" },
  { id: "reviews",       label: "Reviews",       icon: Star,            group: "Community" },
  { id: "reports",       label: "Reports",       icon: Flag,            group: "Community" },
  { id: "applications",  label: "Media Apps",    icon: Video,           group: "Community" },
  { id: "staff",         label: "Staff",         icon: Users,           group: "Server" },
  { id: "faq",           label: "FAQ",           icon: HelpCircle,      group: "Server" },
  { id: "rules",         label: "Rules",         icon: BookOpen,        group: "Server" },
  { id: "roles",         label: "User Roles",    icon: Crown,           group: "Server" },
] as const;

type TabId = (typeof TABS)[number]["id"];

// ─── Shared helpers ────────────────────────────────────────────────────────────
function Input({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</label>}
      <input {...props}
        className="w-full rounded-xl bg-white/5 px-3 py-2 text-sm text-foreground ring-1 ring-white/10 outline-none focus:ring-[oklch(0.62_0.22_300/0.5)] transition placeholder:text-muted-foreground/50" />
    </div>
  );
}

function Textarea({ label, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</label>}
      <textarea {...props} rows={props.rows ?? 3}
        className="w-full rounded-xl bg-white/5 px-3 py-2 text-sm text-foreground ring-1 ring-white/10 outline-none focus:ring-[oklch(0.62_0.22_300/0.5)] transition resize-y placeholder:text-muted-foreground/50" />
    </div>
  );
}

function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" onClick={() => onChange(!value)}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs ring-1 transition-colors ${value ? "bg-green-500/10 text-green-300 ring-green-400/20" : "bg-white/5 text-muted-foreground ring-white/10"}`}>
      {value ? <CheckCircle className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
      {label}
    </button>
  );
}

function Select({ label, value, onChange, options }: { label?: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <div className="space-y-1.5">
      {label && <label className="text-xs uppercase tracking-[0.2em] text-muted-foreground">{label}</label>}
      <select value={value} onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl bg-white/5 px-3 py-2 text-sm text-foreground ring-1 ring-white/10 outline-none bg-background appearance-none">
        {options.map((o) => <option key={o.value} value={o.value} className="bg-background">{o.label}</option>)}
      </select>
    </div>
  );
}

function Stat({ label, value, color = "" }: { label: string; value: number | string; color?: string }) {
  return (
    <div className="glass-strong border-gradient rounded-2xl p-5">
      <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-1">{label}</div>
      <div className={`font-display text-3xl ${color || "text-foreground"}`}>{value}</div>
    </div>
  );
}

function SectionHeader({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h2 className="font-display text-xl text-foreground">{title}</h2>
      {children}
    </div>
  );
}

function DeleteBtn({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick}
      className="inline-flex items-center gap-1 rounded-lg bg-red-500/10 px-3 py-1.5 text-xs text-red-300 ring-1 ring-red-400/20 hover:bg-red-500/20 transition-colors">
      <Trash2 className="h-3.5 w-3.5" /> Delete
    </button>
  );
}

function SaveBtn({ onClick, loading }: { onClick: () => void; loading?: boolean }) {
  return (
    <button type="button" onClick={onClick} disabled={loading}
      className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-5 py-2 text-sm font-medium text-primary-foreground disabled:opacity-60 hover:scale-[1.02] transition-transform">
      {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
      Save
    </button>
  );
}

function SettingAccordion({ title, icon: Icon, children }: { title: string; icon: any; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="glass-strong border-gradient rounded-2xl overflow-hidden">
      <button type="button" onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-6 py-4 hover:bg-white/[0.02] transition-colors">
        <div className="flex items-center gap-3">
          <Icon className="h-4 w-4 text-muted-foreground" />
          <span className="font-display text-base text-foreground">{title}</span>
        </div>
        {open ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.2 }}
            className="overflow-hidden">
            <div className="px-6 pb-6 pt-1 border-t border-white/5 space-y-4">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Settings Tab ──────────────────────────────────────────────────────────────
function SettingsTab() {
  const { settings } = useSiteSettings();
  const [saving, setSaving] = useState<string | null>(null);
  const [local, setLocal] = useState<Record<string, string>>({ ...SETTING_DEFAULTS, ...settings });

  useEffect(() => { setLocal({ ...SETTING_DEFAULTS, ...settings }); }, [settings]);

  const set = (key: string, value: string) => setLocal((prev) => ({ ...prev, [key]: value }));
  const setb = (key: string, value: boolean) => set(key, value ? "true" : "false");
  const bool = (key: string) => local[key] === "true";

  async function save(keys: string[]) {
    const group = keys.join(",");
    setSaving(group);
    try {
      for (const key of keys) {
        await supabase.from("site_settings" as any).upsert(
          { key, value: local[key] ?? "", updated_at: new Date().toISOString() },
          { onConflict: "key" }
        );
      }
      toast.success("Settings saved!");
    } catch (e: any) {
      toast.error("Failed to save: " + e?.message);
    }
    setSaving(null);
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <SectionHeader title="Site Settings" />
        <div className="flex items-center gap-2 text-xs text-muted-foreground glass rounded-xl px-3 py-1.5">
          <Activity className="h-3.5 w-3.5 text-green-400" />
          Changes apply site-wide in real time
        </div>
      </div>

      {/* Server Identity */}
      <SettingAccordion title="Server Identity" icon={Server}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Site Name" value={local.site_name ?? ""} onChange={(e) => set("site_name", e.target.value)} placeholder="AstraMC" />
          <Input label="Java Server IP" value={local.server_ip ?? ""} onChange={(e) => set("server_ip", e.target.value)} placeholder="astramc.playwithbao.com" />
          <Input label="Bedrock Port" value={local.bedrock_port ?? ""} onChange={(e) => set("bedrock_port", e.target.value)} placeholder="59701" />
          <Input label="Discord Invite Link" value={local.discord_link ?? ""} onChange={(e) => set("discord_link", e.target.value)} placeholder="https://discord.gg/..." />
        </div>
        <SaveBtn onClick={() => save(["site_name", "server_ip", "bedrock_port", "discord_link"])} loading={saving === "site_name,server_ip,bedrock_port,discord_link"} />
      </SettingAccordion>

      {/* Hero Section */}
      <SettingAccordion title="Hero Section" icon={Type}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Hero Title" value={local.hero_title ?? ""} onChange={(e) => set("hero_title", e.target.value)} placeholder="ASTRAMC" />
          <Input label="Subtitle" value={local.hero_subtitle ?? ""} onChange={(e) => set("hero_subtitle", e.target.value)} placeholder="RULE. SURVIVE. CONQUER." />
        </div>
        <Textarea label="Tagline" value={local.hero_tagline ?? ""} onChange={(e) => set("hero_tagline", e.target.value)} rows={2} placeholder="A cinematic Lifesteal SMP..." />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input label="Primary CTA Label" value={local.hero_cta_primary_label ?? ""} onChange={(e) => set("hero_cta_primary_label", e.target.value)} placeholder="Join Discord" />
          <Input label="Primary CTA URL" value={local.hero_cta_primary_url ?? ""} onChange={(e) => set("hero_cta_primary_url", e.target.value)} placeholder="https://discord.gg/..." />
          <Input label="Secondary CTA Label" value={local.hero_cta_secondary_label ?? ""} onChange={(e) => set("hero_cta_secondary_label", e.target.value)} placeholder="View Rankings" />
          <Input label="Secondary CTA URL" value={local.hero_cta_secondary_url ?? ""} onChange={(e) => set("hero_cta_secondary_url", e.target.value)} placeholder="/leaderboard" />
        </div>
        <SaveBtn onClick={() => save(["hero_title","hero_subtitle","hero_tagline","hero_cta_primary_label","hero_cta_primary_url","hero_cta_secondary_label","hero_cta_secondary_url"])}
          loading={saving?.startsWith("hero_title")} />
      </SettingAccordion>

      {/* Section Visibility */}
      <SettingAccordion title="Section Visibility" icon={ToggleLeft}>
        <p className="text-xs text-muted-foreground">Toggle which sections appear on the home page.</p>
        <div className="flex flex-wrap gap-3">
          {[
            { key: "show_features", label: "Features" },
            { key: "show_announcements", label: "Announcements" },
            { key: "show_events", label: "Events" },
            { key: "show_gallery", label: "Gallery" },
            { key: "show_players_section", label: "Players Section" },
          ].map(({ key, label }) => (
            <Toggle key={key} value={bool(key)} onChange={(v) => setb(key, v)} label={label} />
          ))}
        </div>
        <Toggle value={bool("maintenance_mode")} onChange={(v) => setb("maintenance_mode", v)} label="Maintenance Mode" />
        <SaveBtn onClick={() => save(["show_features","show_announcements","show_events","show_gallery","show_players_section","maintenance_mode"])}
          loading={saving?.startsWith("show_features")} />
      </SettingAccordion>

      {/* Announcement Banner */}
      <SettingAccordion title="Announcement Banner" icon={Megaphone}>
        <p className="text-xs text-muted-foreground">Shows a sitewide banner below the navbar. Leave empty to hide.</p>
        <Input label="Banner Text" value={local.announcement_banner ?? ""} onChange={(e) => set("announcement_banner", e.target.value)} placeholder="Server resets this Saturday at 6PM EST!" />
        <Select label="Banner Color" value={local.announcement_banner_color ?? "astral"}
          onChange={(v) => set("announcement_banner_color", v)}
          options={[{ value: "astral", label: "Purple (Astral)" }, { value: "ember", label: "Red (Ember)" }, { value: "green", label: "Green" }, { value: "yellow", label: "Yellow" }]} />
        <SaveBtn onClick={() => save(["announcement_banner", "announcement_banner_color"])}
          loading={saving === "announcement_banner,announcement_banner_color"} />
      </SettingAccordion>

      {/* Social Links */}
      <SettingAccordion title="Social Links" icon={Link2}>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input label="Twitter / X URL" value={local.twitter_url ?? ""} onChange={(e) => set("twitter_url", e.target.value)} placeholder="https://x.com/astramc" />
          <Input label="YouTube URL" value={local.youtube_url ?? ""} onChange={(e) => set("youtube_url", e.target.value)} placeholder="https://youtube.com/@astramc" />
          <Input label="TikTok URL" value={local.tiktok_url ?? ""} onChange={(e) => set("tiktok_url", e.target.value)} placeholder="https://tiktok.com/@astramc" />
        </div>
        <SaveBtn onClick={() => save(["twitter_url", "youtube_url", "tiktok_url"])}
          loading={saving === "twitter_url,youtube_url,tiktok_url"} />
      </SettingAccordion>

      {/* Footer */}
      <SettingAccordion title="Footer" icon={Globe}>
        <Textarea label="Footer Tagline" value={local.footer_tagline ?? ""} onChange={(e) => set("footer_tagline", e.target.value)} rows={2} />
        <SaveBtn onClick={() => save(["footer_tagline"])} loading={saving === "footer_tagline"} />
      </SettingAccordion>

      {/* PLAN API */}
      <SettingAccordion title="PLAN Plugin Integration" icon={BarChart2}>
        <div className="rounded-xl bg-yellow-500/5 ring-1 ring-yellow-400/20 px-4 py-3 text-xs text-yellow-300 flex items-start gap-2 mb-3">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <div>
            <strong>Security Note:</strong> The PLAN API URL is stored here. The API key/token should be stored as an environment variable (<code>PLAN_API_KEY</code>) on your server — never in the database.
          </div>
        </div>
        <Input label="PLAN Web API URL" value={local.plan_api_url ?? ""} onChange={(e) => set("plan_api_url", e.target.value)}
          placeholder="https://your-server.com:8804" />
        <p className="text-xs text-muted-foreground">
          The PLAN plugin must have its web server enabled. Player stats will be fetched automatically once configured.
        </p>
        <SaveBtn onClick={() => save(["plan_api_url"])} loading={saving === "plan_api_url"} />
      </SettingAccordion>
    </div>
  );
}

// ─── Upload Manager Tab ────────────────────────────────────────────────────────
function UploadsTab() {
  const { list, remove, uploading } = useUpload();
  const { upload } = useUpload();
  const [files, setFiles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [folder, setFolder] = useState("general");
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);

  const folders = ["general", "gallery", "news", "staff", "events", "banners"];

  async function loadFiles() {
    setLoading(true);
    const result = await list(folder);
    setFiles(result);
    setLoading(false);
  }

  useEffect(() => { loadFiles(); }, [folder]);

  function getPublicUrl(name: string) {
    const { data } = supabase.storage.from("astramc-media").getPublicUrl(`${folder}/${name}`);
    return data.publicUrl;
  }

  async function handleDelete(name: string) {
    const url = getPublicUrl(name);
    const ok = await remove(url);
    if (ok) { toast.success("Deleted"); loadFiles(); }
    else toast.error("Delete failed");
  }

  function copyUrl(url: string) {
    navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    toast.success("URL copied!");
    setTimeout(() => setCopiedUrl(null), 2000);
  }

  return (
    <div className="space-y-5">
      <SectionHeader title="Media Library">
        <button onClick={loadFiles}
          className="inline-flex items-center gap-1.5 glass rounded-xl px-3 py-2 text-xs text-muted-foreground hover:text-foreground transition-colors">
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} /> Refresh
        </button>
      </SectionHeader>

      {/* Storage setup notice */}
      <div className="rounded-xl bg-blue-500/5 ring-1 ring-blue-400/20 px-4 py-3 text-xs text-blue-300 flex items-start gap-2">
        <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
        <div>
          <strong>Setup required:</strong> Run the Storage SQL (see SQL output below) in Supabase to enable uploads.
          Create a bucket named <code>astramc-media</code> with public access.
        </div>
      </div>

      {/* Folder selector + upload */}
      <div className="glass-strong border-gradient rounded-2xl p-5 space-y-4">
        <div className="flex items-center gap-3 flex-wrap">
          <span className="text-xs text-muted-foreground">Folder:</span>
          <div className="flex flex-wrap gap-2">
            {folders.map((f) => (
              <button key={f} onClick={() => setFolder(f)}
                className={`rounded-lg px-3 py-1.5 text-xs transition-colors ${folder === f ? "bg-astral text-primary-foreground" : "glass text-muted-foreground hover:text-foreground"}`}>
                {f}
              </button>
            ))}
          </div>
        </div>

        <ImageUpload folder={folder} label={`Upload to /${folder}`} onChange={(url) => { if (url) { toast.success("Uploaded!"); loadFiles(); } }} />
      </div>

      {/* File grid */}
      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-2xl bg-white/5 animate-pulse" />
          ))}
        </div>
      ) : files.length === 0 ? (
        <div className="glass-strong border-gradient rounded-2xl p-12 text-center">
          <Upload className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-30" />
          <p className="text-sm text-muted-foreground">No files in /{folder} yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {files.map((file) => {
            const url = getPublicUrl(file.name);
            return (
              <div key={file.name} className="group relative aspect-square rounded-2xl overflow-hidden ring-1 ring-white/5 bg-white/[0.03]">
                <img src={url} alt={file.name} className="h-full w-full object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = "none"; }} />
                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 p-2">
                  <p className="text-[10px] text-white/70 truncate w-full text-center">{file.name}</p>
                  <button onClick={() => copyUrl(url)}
                    className="rounded-lg bg-white/15 px-3 py-1.5 text-[11px] text-white hover:bg-white/25 transition-colors">
                    {copiedUrl === url ? "Copied!" : "Copy URL"}
                  </button>
                  <button onClick={() => handleDelete(file.name)}
                    className="rounded-lg bg-red-500/20 px-3 py-1.5 text-[11px] text-red-300 hover:bg-red-500/30 transition-colors">
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── Main AdminPage ────────────────────────────────────────────────────────────
function AdminPage() {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<TabId>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window === "undefined" ? true : window.innerWidth >= 1024
  );
  const [data, setData] = useState<Record<string, any[]>>({});
  const [stats, setStats] = useState<Record<string, number>>({});
  const [refreshing, setRefreshing] = useState(false);
  const [form, setForm] = useState<Record<string, any>>({});
  const [editing, setEditing] = useState<any | null>(null);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) navigate({ to: "/" });
  }, [loading, user, isAdmin, navigate]);

  async function loadAll() {
    setRefreshing(true);
    const tables = ["announcements","news_posts","leaderboard","reviews","reports","applications","staff","faq","rules","events","gallery","user_roles"];
    const results = await Promise.allSettled(
      tables.map((t) => supabase.from(t as any).select("*").order("created_at", { ascending: false }))
    );
    const newData: Record<string, any[]> = {};
    tables.forEach((t, i) => {
      const r = results[i];
      if (r.status === "fulfilled" && r.value.data) newData[t] = r.value.data;
    });
    setData(newData);
    const newStats: Record<string, number> = {};
    tables.forEach((t) => { newStats[t] = newData[t]?.length ?? 0; });
    setStats(newStats);
    setRefreshing(false);
  }

  useEffect(() => { if (isAdmin) loadAll(); }, [isAdmin]);

  const f = (key: string, val?: any) => val !== undefined
    ? setForm((p) => ({ ...p, [key]: val }))
    : form[key] ?? "";

  async function save(table: string, fields: Record<string, any>, editId?: string) {
    if (editId) {
      const { error } = await supabase.from(table as any).update(fields).eq("id", editId);
      if (error) { toast.error(error.message); return; }
    } else {
      const { error } = await supabase.from(table as any).insert(fields);
      if (error) { toast.error(error.message); return; }
    }
    toast.success("Saved!");
    setForm({});
    setEditing(null);
    loadAll();
  }

  async function del(table: string, id: string) {
    const { error } = await supabase.from(table as any).delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Deleted"); loadAll(); }
  }

  async function toggle(table: string, id: string, field: string, current: boolean) {
    await supabase.from(table as any).update({ [field]: !current }).eq("id", id);
    loadAll();
  }

  if (loading) return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
    </div>
  );

  if (!user || !isAdmin) return null;

  const groups = [...new Set(TABS.map((t) => t.group))];

  return (
    <div className="relative flex min-h-screen bg-background">
      {/* Mobile backdrop */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar — overlay on mobile, persistent on desktop */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            initial={{ x: -260, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -260, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed lg:sticky top-0 left-0 z-40 h-screen w-64 shrink-0 border-r border-white/5 bg-[#070707]"
          >
            <div className="flex h-full flex-col">
              <div className="flex items-center justify-between gap-2.5 px-5 py-5 border-b border-white/5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Shield className="h-5 w-5 text-foreground shrink-0" />
                  <span className="font-display text-sm text-foreground tracking-wide">Admin</span>
                </div>
                <button onClick={() => setSidebarOpen(false)}
                  className="lg:hidden rounded-lg p-1.5 text-muted-foreground hover:text-foreground hover:bg-white/5 transition-colors">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <nav className="flex-1 overflow-y-auto py-3 px-2">
                {groups.map((group) => (
                  <div key={group} className="mb-4">
                    <div className="px-3 py-1.5 text-[10px] uppercase tracking-[0.3em] text-muted-foreground/60">{group}</div>
                    {TABS.filter((t) => t.group === group).map(({ id, label, icon: Icon }) => (
                      <button key={id} onClick={() => { setTab(id as TabId); if (window.innerWidth < 1024) setSidebarOpen(false); }}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-sm transition-colors mb-0.5 ${tab === id ? "bg-white/[0.08] text-foreground ring-1 ring-white/10" : "text-muted-foreground hover:text-foreground hover:bg-white/[0.04]"}`}>
                        <Icon className="h-4 w-4 shrink-0" />
                        {label}
                        {id === "reports" && (data.reports?.filter((r) => r.status === "pending")?.length ?? 0) > 0 && (
                          <span className="ml-auto rounded-full bg-red-500/20 px-1.5 py-0.5 text-[10px] text-red-300">
                            {data.reports?.filter((r) => r.status === "pending")?.length}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                ))}
              </nav>
              <div className="border-t border-white/5 p-3">
                <button onClick={loadAll} disabled={refreshing}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-white/[0.04] px-3 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-white/[0.08] transition-colors disabled:opacity-50">
                  <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} />
                  Refresh
                </button>
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-white/5 bg-background/80 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-3 min-w-0">
            <button onClick={() => setSidebarOpen((v) => !v)}
              className="rounded-xl bg-white/[0.04] hover:bg-white/[0.08] p-2 text-muted-foreground hover:text-foreground transition-colors ring-1 ring-white/5">
              <Menu className="h-4 w-4" />
            </button>
            <span className="font-display text-sm sm:text-base text-foreground capitalize truncate">
              {TABS.find((t) => t.id === tab)?.label}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
            <span className="truncate max-w-[200px]">{user.email}</span>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <AnimatePresence mode="wait">
            <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.15 }}>


              {/* ── Dashboard ── */}
              {tab === "dashboard" && (
                <div className="space-y-6">
                  <SectionHeader title="Dashboard" />
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <Stat label="News Posts" value={stats.news_posts ?? 0} />
                    <Stat label="Leaderboard" value={stats.leaderboard ?? 0} />
                    <Stat label="Pending Reports" value={data.reports?.filter((r) => r.status === "pending")?.length ?? 0} color="text-red-400" />
                    <Stat label="Staff Members" value={stats.staff ?? 0} />
                    <Stat label="Reviews" value={stats.reviews ?? 0} />
                    <Stat label="Gallery Images" value={stats.gallery ?? 0} />
                    <Stat label="FAQ Items" value={stats.faq ?? 0} />
                    <Stat label="User Roles" value={stats.user_roles ?? 0} />
                  </div>
                  <div className="glass-strong border-gradient rounded-2xl p-5">
                    <div className="font-display text-base text-foreground mb-4">Quick Actions</div>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { label: "New Announcement", tab: "announcements" as TabId },
                        { label: "Add News Post", tab: "news" as TabId },
                        { label: "Upload Media", tab: "uploads" as TabId },
                        { label: "Edit Settings", tab: "settings" as TabId },
                        { label: "Review Reports", tab: "reports" as TabId },
                      ].map(({ label, tab: t }) => (
                        <button key={t} onClick={() => setTab(t)}
                          className="rounded-xl glass px-4 py-2 text-xs text-muted-foreground hover:text-foreground hover:bg-white/[0.06] transition-colors">
                          {label}
                        </button>
                      ))}
                    </div>
                  </div>
                  {data.announcements?.length > 0 && (
                    <div className="glass-strong border-gradient rounded-2xl p-5">
                      <div className="font-display text-base text-foreground mb-4">Recent Announcements</div>
                      <div className="space-y-2">
                        {data.announcements?.slice(0, 3).map((a) => (
                          <div key={a.id} className="flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-2.5">
                            <span className="text-sm text-foreground">{a.title}</span>
                            <span className="text-xs text-muted-foreground">{new Date(a.created_at).toLocaleDateString()}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* ── Site Settings ── */}
              {tab === "settings" && <SettingsTab />}

              {/* ── Media Library ── */}
              {tab === "uploads" && <UploadsTab />}

              {/* ── Announcements ── */}
              {tab === "announcements" && (
                <div className="space-y-5">
                  <SectionHeader title="Announcements" />
                  <div className="glass-strong border-gradient rounded-2xl p-5 space-y-3">
                    <div className="font-display text-base text-foreground mb-3">{editing ? "Edit Announcement" : "New Announcement"}</div>
                    <Input label="Title" value={f("ann_title")} onChange={(e) => f("ann_title", e.target.value)} />
                    <Textarea label="Body" value={f("ann_body")} onChange={(e) => f("ann_body", e.target.value)} rows={4} />
                    <div className="flex items-center gap-3">
                      <Toggle value={f("ann_published") === true || f("ann_published") === "true"} onChange={(v) => f("ann_published", v)} label="Published" />
                      <SaveBtn onClick={() => save("announcements", { title: f("ann_title"), body: f("ann_body"), published: f("ann_published") === true || f("ann_published") === "true" }, editing?.id)} />
                      {editing && <button onClick={() => { setEditing(null); setForm({}); }} className="text-xs text-muted-foreground hover:text-foreground">Cancel</button>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    {data.announcements?.map((a) => (
                      <div key={a.id} className="glass-strong border-gradient rounded-2xl p-4 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="font-display text-sm text-foreground mb-1">{a.title}</div>
                          <div className="text-xs text-muted-foreground line-clamp-2">{a.body}</div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`rounded-full px-2 py-0.5 text-[10px] ring-1 ${a.published ? "bg-green-500/10 text-green-300 ring-green-400/20" : "bg-white/5 text-muted-foreground ring-white/10"}`}>
                            {a.published ? "Live" : "Draft"}
                          </span>
                          <button onClick={() => { setEditing(a); setForm({ ann_title: a.title, ann_body: a.body, ann_published: a.published }); }}
                            className="glass rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
                            Edit
                          </button>
                          <DeleteBtn onClick={() => del("announcements", a.id)} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── News ── */}
              {tab === "news" && (
                <div className="space-y-5">
                  <SectionHeader title="News Posts" />
                  <div className="glass-strong border-gradient rounded-2xl p-5 space-y-3">
                    <div className="font-display text-base text-foreground mb-3">{editing ? "Edit Post" : "New Post"}</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Input label="Title" value={f("news_title")} onChange={(e) => f("news_title", e.target.value)} />
                      <Input label="Category" value={f("news_category")} onChange={(e) => f("news_category", e.target.value)} placeholder="update, event, announcement" />
                    </div>
                    <Textarea label="Content (Markdown supported)" value={f("news_content")} onChange={(e) => f("news_content", e.target.value)} rows={8} />
                    <Input label="Author" value={f("news_author")} onChange={(e) => f("news_author", e.target.value)} placeholder="AstraMC Team" />
                    <ImageUpload label="Cover Image" value={f("news_cover_image_url")} onChange={(url) => f("news_cover_image_url", url)} folder="news" />
                    <div className="flex items-center gap-3">
                      <Toggle value={f("news_published") === true || f("news_published") === "true"} onChange={(v) => f("news_published", v)} label="Published" />
                      <Toggle value={f("news_featured") === true || f("news_featured") === "true"} onChange={(v) => f("news_featured", v)} label="Featured" />
                      <SaveBtn onClick={() => save("news_posts", {
                        title: f("news_title"), category: f("news_category"), content: f("news_content"),
                        author: f("news_author"), cover_image_url: f("news_cover_image_url"),
                        published: f("news_published") === true || f("news_published") === "true",
                        featured: f("news_featured") === true || f("news_featured") === "true",
                      }, editing?.id)} />
                      {editing && <button onClick={() => { setEditing(null); setForm({}); }} className="text-xs text-muted-foreground hover:text-foreground">Cancel</button>}
                    </div>
                  </div>
                  <div className="space-y-2">
                    {data.news_posts?.map((p) => (
                      <div key={p.id} className="glass-strong border-gradient rounded-2xl p-4 flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3 min-w-0">
                          {p.cover_image_url && <img src={p.cover_image_url} alt="" className="h-12 w-20 rounded-lg object-cover shrink-0" />}
                          <div className="min-w-0">
                            <div className="font-display text-sm text-foreground mb-1">{p.title}</div>
                            <div className="flex gap-2 text-[10px]">
                              {p.category && <span className="text-muted-foreground">{p.category}</span>}
                              <span className="text-muted-foreground">{new Date(p.created_at).toLocaleDateString()}</span>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`rounded-full px-2 py-0.5 text-[10px] ring-1 ${p.published ? "bg-green-500/10 text-green-300 ring-green-400/20" : "bg-white/5 text-muted-foreground ring-white/10"}`}>
                            {p.published ? "Live" : "Draft"}
                          </span>
                          {p.featured && <span className="rounded-full px-2 py-0.5 text-[10px] ring-1 bg-yellow-500/10 text-yellow-300 ring-yellow-400/20">Featured</span>}
                          <button onClick={() => {
                            setEditing(p);
                            setForm({ news_title: p.title, news_category: p.category, news_content: p.content, news_author: p.author, news_cover_image_url: p.cover_image_url, news_published: p.published, news_featured: p.featured });
                          }} className="glass rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">Edit</button>
                          <DeleteBtn onClick={() => del("news_posts", p.id)} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Leaderboard ── */}
              {tab === "leaderboard" && (
                <div className="space-y-5">
                  <SectionHeader title="Leaderboard" />
                  <div className="glass-strong border-gradient rounded-2xl p-5 space-y-3">
                    <div className="font-display text-base text-foreground mb-3">{editing ? "Edit Entry" : "Add Entry"}</div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <Input label="Player Name" value={f("lb_name")} onChange={(e) => f("lb_name", e.target.value)} />
                      <Select label="Category" value={f("lb_cat") || "killers"} onChange={(v) => f("lb_cat", v)}
                        options={[{ value: "killers", label: "Kills" }, { value: "richest", label: "Richest" }, { value: "voters", label: "Voters" }, { value: "playtime", label: "Playtime" }]} />
                      <Input label="Score" type="number" value={f("lb_score")} onChange={(e) => f("lb_score", e.target.value)} />
                    </div>
                    <div className="flex items-center gap-3">
                      <SaveBtn onClick={() => save("leaderboard", { player_name: f("lb_name"), category: f("lb_cat") || "killers", score: Number(f("lb_score")) }, editing?.id)} />
                      {editing && <button onClick={() => { setEditing(null); setForm({}); }} className="text-xs text-muted-foreground hover:text-foreground">Cancel</button>}
                    </div>
                  </div>
                  {["killers", "richest", "voters", "playtime"].map((cat) => {
                    const entries = data.leaderboard?.filter((e) => e.category === cat).sort((a, b) => b.score - a.score);
                    if (!entries?.length) return null;
                    return (
                      <div key={cat} className="glass-strong border-gradient rounded-2xl p-4">
                        <div className="font-display text-sm text-foreground mb-3 capitalize">{cat}</div>
                        <div className="space-y-1.5">
                          {entries.map((e, i) => (
                            <div key={e.id} className="flex items-center gap-3 rounded-xl bg-white/[0.03] px-4 py-2">
                              <span className="text-xs text-muted-foreground w-5">#{i + 1}</span>
                              <span className="flex-1 text-sm text-foreground">{e.player_name}</span>
                              <span className="text-sm font-medium text-foreground">{e.score?.toLocaleString()}</span>
                              <button onClick={() => { setEditing(e); setForm({ lb_name: e.player_name, lb_cat: e.category, lb_score: e.score }); }}
                                className="glass rounded-lg px-2 py-1 text-xs text-muted-foreground hover:text-foreground">Edit</button>
                              <DeleteBtn onClick={() => del("leaderboard", e.id)} />
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* ── Reviews ── */}
              {tab === "reviews" && (
                <div className="space-y-5">
                  <SectionHeader title="Reviews">
                    <div className="text-xs text-muted-foreground">{data.reviews?.filter((r) => r.approved).length ?? 0} approved</div>
                  </SectionHeader>
                  <div className="space-y-3">
                    {data.reviews?.map((r) => (
                      <div key={r.id} className="glass-strong border-gradient rounded-2xl p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-display text-sm text-foreground">{r.player_name}</span>
                              {r.rating && (
                                <div className="flex">
                                  {Array.from({ length: 5 }).map((_, i) => (
                                    <Star key={i} className={`h-3 w-3 ${i < r.rating ? "text-yellow-400 fill-yellow-400" : "text-white/10"}`} />
                                  ))}
                                </div>
                              )}
                              {r.approved && <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] text-green-300 ring-1 ring-green-400/20">Approved</span>}
                            </div>
                            <p className="text-xs text-muted-foreground line-clamp-2">{r.content}</p>
                          </div>
                          <div className="flex gap-2 shrink-0">
                            <button onClick={() => toggle("reviews", r.id, "approved", r.approved)}
                              className={`rounded-lg px-3 py-1.5 text-xs ring-1 transition-colors ${r.approved ? "bg-white/5 text-muted-foreground ring-white/10 hover:bg-red-500/10 hover:text-red-300" : "bg-green-500/10 text-green-300 ring-green-400/20 hover:bg-green-500/20"}`}>
                              {r.approved ? "Unapprove" : "Approve"}
                            </button>
                            <DeleteBtn onClick={() => del("reviews", r.id)} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Reports ── */}
              {tab === "reports" && (
                <div className="space-y-5">
                  <SectionHeader title="Reports">
                    <div className="flex gap-2 text-xs">
                      <span className="glass rounded-lg px-2.5 py-1.5 text-muted-foreground">{data.reports?.length ?? 0} total</span>
                      <span className="rounded-lg bg-red-500/10 px-2.5 py-1.5 text-red-300">{data.reports?.filter((r) => r.status === "pending")?.length ?? 0} pending</span>
                    </div>
                  </SectionHeader>
                  <div className="space-y-3">
                    {data.reports?.map((r) => (
                      <div key={r.id} className="glass-strong border-gradient rounded-2xl p-4">
                        <div className="flex items-start justify-between gap-4 mb-3">
                          <div>
                            <div className="font-display text-sm text-foreground mb-1">
                              {r.reporter_name} → <span className="text-red-300">{r.reported_player}</span>
                            </div>
                            <div className="text-xs text-muted-foreground">{r.reason}</div>
                            {r.evidence_url && (
                              <a href={r.evidence_url} target="_blank" rel="noreferrer" className="text-xs text-[oklch(0.7_0.22_300)] hover:underline">
                                View evidence →
                              </a>
                            )}
                          </div>
                          <div className="shrink-0">
                            <select value={r.status ?? "pending"}
                              onChange={async (e) => { await supabase.from("reports" as any).update({ status: e.target.value }).eq("id", r.id); loadAll(); }}
                              className="rounded-xl bg-white/5 px-3 py-1.5 text-xs text-foreground ring-1 ring-white/10 outline-none bg-background">
                              {["pending", "reviewing", "solved", "rejected"].map((s) => (
                                <option key={s} value={s} className="bg-background capitalize">{s}</option>
                              ))}
                            </select>
                          </div>
                        </div>
                        {/* Admin notes */}
                        <div className="flex gap-2">
                          <input
                            defaultValue={r.admin_notes ?? ""}
                            placeholder="Add admin notes…"
                            onBlur={async (e) => { await supabase.from("reports" as any).update({ admin_notes: e.target.value }).eq("id", r.id); }}
                            className="flex-1 rounded-xl bg-white/5 px-3 py-1.5 text-xs text-foreground ring-1 ring-white/10 outline-none" />
                          <DeleteBtn onClick={() => del("reports", r.id)} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Staff ── */}
              {tab === "staff" && (
                <div className="space-y-5">
                  <SectionHeader title="Staff Members" />
                  <div className="glass-strong border-gradient rounded-2xl p-5 space-y-3">
                    <div className="font-display text-base text-foreground mb-3">{editing ? "Edit Staff" : "Add Staff"}</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Input label="Username" value={f("staff_name")} onChange={(e) => f("staff_name", e.target.value)} />
                      <Input label="Role / Title" value={f("staff_role")} onChange={(e) => f("staff_role", e.target.value)} placeholder="Owner, Admin, Moderator..." />
                    </div>
                    <Textarea label="Bio" value={f("staff_bio")} onChange={(e) => f("staff_bio", e.target.value)} rows={2} />
                    <ImageUpload label="Avatar Image" value={f("staff_avatar_url")} onChange={(url) => f("staff_avatar_url", url)} folder="staff" compact />
                    <div className="grid grid-cols-2 gap-3">
                      <Input label="Discord Username" value={f("staff_discord")} onChange={(e) => f("staff_discord", e.target.value)} />
                      <Input label="Display Order" type="number" value={f("staff_order")} onChange={(e) => f("staff_order", e.target.value)} />
                    </div>
                    <Toggle value={f("staff_active") === true || f("staff_active") === "true"} onChange={(v) => f("staff_active", v)} label="Active" />
                    <SaveBtn onClick={() => save("staff", {
                      username: f("staff_name"), role: f("staff_role"), bio: f("staff_bio"),
                      avatar_url: f("staff_avatar_url"), discord: f("staff_discord"),
                      display_order: Number(f("staff_order") || 0),
                      active: f("staff_active") === true || f("staff_active") === "true",
                    }, editing?.id)} />
                    {editing && <button onClick={() => { setEditing(null); setForm({}); }} className="text-xs text-muted-foreground hover:text-foreground">Cancel</button>}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {data.staff?.sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)).map((s) => (
                      <div key={s.id} className="glass-strong border-gradient rounded-2xl p-4 flex items-center gap-3">
                        <div className="h-12 w-12 rounded-xl overflow-hidden bg-gradient-to-br from-[oklch(0.5_0.22_300/0.3)] to-[oklch(0.55_0.24_22/0.2)] ring-1 ring-white/10 shrink-0">
                          {s.avatar_url ? (
                            <img src={s.avatar_url} alt={s.username} className="h-full w-full object-cover" />
                          ) : (
                            <div className="h-full w-full flex items-center justify-center font-display text-lg">
                              {s.username?.[0]?.toUpperCase()}
                            </div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="font-display text-sm text-foreground">{s.username}</div>
                          <div className="text-xs text-muted-foreground">{s.role}</div>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button onClick={() => {
                            setEditing(s);
                            setForm({ staff_name: s.username, staff_role: s.role, staff_bio: s.bio, staff_avatar_url: s.avatar_url, staff_discord: s.discord, staff_order: s.display_order, staff_active: s.active });
                          }} className="glass rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground">Edit</button>
                          <DeleteBtn onClick={() => del("staff", s.id)} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── FAQ ── */}
              {tab === "faq" && (
                <div className="space-y-5">
                  <SectionHeader title="FAQ" />
                  <div className="glass-strong border-gradient rounded-2xl p-5 space-y-3">
                    <Input label="Question" value={f("faq_q")} onChange={(e) => f("faq_q", e.target.value)} />
                    <Textarea label="Answer" value={f("faq_a")} onChange={(e) => f("faq_a", e.target.value)} />
                    <Input label="Category" value={f("faq_cat")} onChange={(e) => f("faq_cat", e.target.value)} placeholder="General, Technical, Gameplay..." />
                    <Input label="Order" type="number" value={f("faq_order")} onChange={(e) => f("faq_order", e.target.value)} />
                    <SaveBtn onClick={() => save("faq", { question: f("faq_q"), answer: f("faq_a"), category: f("faq_cat"), display_order: Number(f("faq_order") || 0) }, editing?.id)} />
                  </div>
                  <div className="space-y-2">
                    {data.faq?.sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)).map((q) => (
                      <div key={q.id} className="glass-strong border-gradient rounded-2xl p-4 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="text-sm text-foreground mb-1">{q.question}</div>
                          <div className="text-xs text-muted-foreground line-clamp-2">{q.answer}</div>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button onClick={() => { setEditing(q); setForm({ faq_q: q.question, faq_a: q.answer, faq_cat: q.category, faq_order: q.display_order }); }}
                            className="glass rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground">Edit</button>
                          <DeleteBtn onClick={() => del("faq", q.id)} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Rules ── */}
              {tab === "rules" && (
                <div className="space-y-5">
                  <SectionHeader title="Rules" />
                  <div className="glass-strong border-gradient rounded-2xl p-5 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Input label="Rule Title" value={f("rule_title")} onChange={(e) => f("rule_title", e.target.value)} />
                      <Input label="Severity" value={f("rule_sev")} onChange={(e) => f("rule_sev", e.target.value)} placeholder="minor, major, permanent" />
                    </div>
                    <Textarea label="Description" value={f("rule_desc")} onChange={(e) => f("rule_desc", e.target.value)} />
                    <Input label="Punishment" value={f("rule_punishment")} onChange={(e) => f("rule_punishment", e.target.value)} />
                    <Input label="Order" type="number" value={f("rule_order")} onChange={(e) => f("rule_order", e.target.value)} />
                    <SaveBtn onClick={() => save("rules", {
                      title: f("rule_title"), severity: f("rule_sev"), description: f("rule_desc"),
                      punishment: f("rule_punishment"), display_order: Number(f("rule_order") || 0)
                    }, editing?.id)} />
                  </div>
                  <div className="space-y-2">
                    {data.rules?.sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0)).map((r) => (
                      <div key={r.id} className="glass-strong border-gradient rounded-2xl p-4 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm text-foreground">{r.title}</span>
                            {r.severity && <span className="rounded-full bg-red-500/10 px-2 py-0.5 text-[10px] text-red-300">{r.severity}</span>}
                          </div>
                          <div className="text-xs text-muted-foreground line-clamp-2">{r.description}</div>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button onClick={() => { setEditing(r); setForm({ rule_title: r.title, rule_sev: r.severity, rule_desc: r.description, rule_punishment: r.punishment, rule_order: r.display_order }); }}
                            className="glass rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground">Edit</button>
                          <DeleteBtn onClick={() => del("rules", r.id)} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Events ── */}
              {tab === "events" && (
                <div className="space-y-5">
                  <SectionHeader title="Events" />
                  <div className="glass-strong border-gradient rounded-2xl p-5 space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Input label="Event Title" value={f("ev_title")} onChange={(e) => f("ev_title", e.target.value)} />
                      <Input label="Date" type="datetime-local" value={f("ev_date")} onChange={(e) => f("ev_date", e.target.value)} />
                    </div>
                    <Textarea label="Description" value={f("ev_desc")} onChange={(e) => f("ev_desc", e.target.value)} />
                    <ImageUpload label="Event Banner" value={f("ev_banner")} onChange={(url) => f("ev_banner", url)} folder="events" />
                    <Toggle value={f("ev_pub") === true || f("ev_pub") === "true"} onChange={(v) => f("ev_pub", v)} label="Published" />
                    <SaveBtn onClick={() => save("events", {
                      title: f("ev_title"), event_date: f("ev_date"), description: f("ev_desc"),
                      banner_url: f("ev_banner"), published: f("ev_pub") === true || f("ev_pub") === "true"
                    }, editing?.id)} />
                  </div>
                  <div className="space-y-2">
                    {data.events?.map((e) => (
                      <div key={e.id} className="glass-strong border-gradient rounded-2xl p-4 flex items-start justify-between gap-4">
                        <div className="flex items-start gap-3 min-w-0">
                          {e.banner_url && <img src={e.banner_url} alt="" className="h-10 w-16 rounded-lg object-cover shrink-0" />}
                          <div className="min-w-0">
                            <div className="text-sm text-foreground mb-0.5">{e.title}</div>
                            <div className="text-xs text-muted-foreground">{new Date(e.event_date).toLocaleString()}</div>
                          </div>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <button onClick={() => { setEditing(e); setForm({ ev_title: e.title, ev_date: e.event_date?.slice(0, 16), ev_desc: e.description, ev_banner: e.banner_url, ev_pub: e.published }); }}
                            className="glass rounded-lg px-2.5 py-1.5 text-xs text-muted-foreground hover:text-foreground">Edit</button>
                          <DeleteBtn onClick={() => del("events", e.id)} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Gallery ── */}
              {tab === "gallery" && (
                <div className="space-y-5">
                  <SectionHeader title="Gallery" />
                  <div className="glass-strong border-gradient rounded-2xl p-5 space-y-3">
                    <Input label="Title (optional)" value={f("gal_title")} onChange={(e) => f("gal_title", e.target.value)} />
                    <ImageUpload label="Gallery Image" value={f("gal_url")} onChange={(url) => f("gal_url", url)} folder="gallery" />
                    <Toggle value={f("gal_pub") === true || f("gal_pub") === "true"} onChange={(v) => f("gal_pub", v)} label="Published" />
                    <SaveBtn onClick={() => {
                      if (!f("gal_url")) { toast.error("Upload an image first"); return; }
                      save("gallery", { title: f("gal_title"), image_url: f("gal_url"), published: f("gal_pub") === true || f("gal_pub") === "true" }, editing?.id);
                    }} />
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {data.gallery?.map((g) => (
                      <div key={g.id} className="relative group rounded-2xl overflow-hidden aspect-video ring-1 ring-white/5">
                        <img src={g.image_url} alt={g.title ?? "Gallery"} className="h-full w-full object-cover" />
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2 flex-col p-2">
                          <span className="text-xs text-white truncate max-w-full">{g.title ?? "Untitled"}</span>
                          <div className="flex gap-2">
                            <button onClick={() => toggle("gallery", g.id, "published", g.published)}
                              className={`rounded-lg px-2.5 py-1.5 text-[11px] transition-colors ${g.published ? "bg-white/10 text-white" : "bg-green-500/20 text-green-300"}`}>
                              {g.published ? "Hide" : "Publish"}
                            </button>
                            <button onClick={() => del("gallery", g.id)}
                              className="rounded-lg bg-red-500/20 px-2.5 py-1.5 text-[11px] text-red-300">Delete</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── Media Applications ── */}
              {tab === "applications" && (
                <div className="space-y-5">
                  <SectionHeader title="Media Applications">
                    <span className="text-xs text-muted-foreground">{data.applications?.filter((a) => a.status === "pending")?.length ?? 0} pending</span>
                  </SectionHeader>
                  <div className="space-y-3">
                    {data.applications?.length === 0 && (
                      <div className="glass-strong border-gradient rounded-2xl p-10 text-center text-sm text-muted-foreground">No applications yet.</div>
                    )}
                    {data.applications?.map((a) => (
                      <div key={a.id} className="glass-strong border-gradient rounded-2xl p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <div className="font-display text-sm text-foreground mb-1">{a.minecraft_username}</div>
                            <div className="text-xs text-muted-foreground">Platform: {a.platform} · Followers: {a.follower_count?.toLocaleString()}</div>
                            {a.channel_url && <a href={a.channel_url} target="_blank" rel="noreferrer" className="text-xs text-[oklch(0.7_0.22_300)] hover:underline">{a.channel_url}</a>}
                          </div>
                          <select value={a.status ?? "pending"}
                            onChange={async (e) => { await supabase.from("applications" as any).update({ status: e.target.value }).eq("id", a.id); loadAll(); }}
                            className="rounded-xl bg-white/5 px-3 py-1.5 text-xs text-foreground ring-1 ring-white/10 outline-none bg-background shrink-0">
                            {["pending", "reviewing", "approved", "rejected"].map((s) => (
                              <option key={s} value={s} className="bg-background capitalize">{s}</option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── User Roles ── */}
              {tab === "roles" && (
                <div className="space-y-5">
                  <SectionHeader title="User Roles" />
                  <div className="glass-strong border-gradient rounded-2xl p-5 space-y-3">
                    <p className="text-xs text-muted-foreground">Grant admin access to users by their Supabase UUID.</p>
                    <Input label="User UUID" value={f("role_uid")} onChange={(e) => f("role_uid", e.target.value)} placeholder="xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx" />
                    <SaveBtn onClick={() => save("user_roles", { user_id: f("role_uid"), role: "admin" })} />
                  </div>
                  <div className="space-y-2">
                    {data.user_roles?.map((r) => (
                      <div key={r.id} className="glass-strong border-gradient rounded-2xl p-4 flex items-center justify-between">
                        <div>
                          <div className="text-xs font-mono text-foreground/70">{r.user_id}</div>
                          <div className="text-xs text-muted-foreground mt-0.5 capitalize">{r.role}</div>
                        </div>
                        <DeleteBtn onClick={() => del("user_roles", r.id)} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
