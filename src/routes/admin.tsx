import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import {
  Shield, LayoutDashboard, Newspaper, Megaphone, Trophy, Star, Flag,
  Users, HelpCircle, BookOpen, Image, Calendar, Video, Trash2,
  CheckCircle, XCircle, Eye, Plus, Save, ChevronLeft, X,
  RefreshCw, Crown,
} from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Panel — AstraMC" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

const TABS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "announcements", label: "Announcements", icon: Megaphone },
  { id: "news", label: "News", icon: Newspaper },
  { id: "leaderboard", label: "Leaderboard", icon: Trophy },
  { id: "reviews", label: "Reviews", icon: Star },
  { id: "reports", label: "Reports", icon: Flag },
  { id: "applications", label: "Media Apps", icon: Video },
  { id: "staff", label: "Staff", icon: Users },
  { id: "faq", label: "FAQ", icon: HelpCircle },
  { id: "rules", label: "Rules", icon: BookOpen },
  { id: "events", label: "Events", icon: Calendar },
  { id: "gallery", label: "Gallery", icon: Image },
  { id: "roles", label: "User Roles", icon: Crown },
] as const;

type TabId = (typeof TABS)[number]["id"];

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
    <button onClick={onClick}
      className="inline-flex items-center gap-1 rounded-lg bg-red-500/10 px-3 py-1.5 text-xs text-red-300 ring-1 ring-red-400/20 hover:bg-red-500/20 transition-colors">
      <Trash2 className="h-3.5 w-3.5" /> Delete
    </button>
  );
}

function StatusSelect({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <select value={value} onChange={(e) => onChange(e.target.value)}
      className="rounded-xl bg-white/5 px-3 py-1.5 text-xs text-foreground ring-1 ring-white/10 outline-none bg-background">
      {options.map((o) => <option key={o} value={o} className="bg-background">{o}</option>)}
    </select>
  );
}

function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button onClick={() => onChange(!value)}
      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs ring-1 transition-colors ${value ? "bg-green-500/10 text-green-300 ring-green-400/20" : "bg-white/5 text-muted-foreground ring-white/10"}`}>
      {value ? <CheckCircle className="h-3.5 w-3.5" /> : <XCircle className="h-3.5 w-3.5" />}
      {label}
    </button>
  );
}

function AdminPage() {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<TabId>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [data, setData] = useState<Record<string, any[]>>({});
  const [stats, setStats] = useState<Record<string, number>>({});
  const [refreshing, setRefreshing] = useState(false);

  // Form states
  const [form, setForm] = useState<Record<string, any>>({});
  const [editing, setEditing] = useState<any | null>(null);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) navigate({ to: "/" });
  }, [loading, user, isAdmin, navigate]);

  async function loadAll() {
    setRefreshing(true);
    const tables = ["announcements", "news_posts", "leaderboard", "reviews", "reports", "applications", "staff", "faq", "rules", "events", "gallery", "profiles"];
    const results = await Promise.all(tables.map((t) => supabase.from(t as any).select("*").order("created_at" as any, { ascending: false }).limit(50)));
    const newData: Record<string, any[]> = {};
    tables.forEach((t, i) => { newData[t] = results[i].data ?? []; });
    setData(newData);

    const newStats: Record<string, number> = {};
    tables.forEach((t, i) => { newStats[t] = results[i].data?.length ?? 0; });
    setStats(newStats);
    setRefreshing(false);
  }

  useEffect(() => { if (isAdmin) loadAll(); }, [isAdmin]);

  if (loading || !isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="text-center">
          <Shield className="h-10 w-10 text-muted-foreground mx-auto mb-3 animate-pulse" />
          <p className="text-sm text-muted-foreground">Checking access…</p>
        </div>
      </div>
    );
  }

  // Helpers
  async function del(table: string, id: string) {
    const { error } = await supabase.from(table as any).delete().eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Deleted."); loadAll(); }
  }

  async function update(table: string, id: string, updates: object) {
    const { error } = await supabase.from(table as any).update(updates).eq("id", id);
    if (error) toast.error(error.message);
    else { toast.success("Updated."); loadAll(); }
  }

  async function insert(table: string, payload: object) {
    const { error } = await supabase.from(table as any).insert(payload as any);
    if (error) toast.error(error.message);
    else { toast.success("Created."); setForm({}); loadAll(); }
  }

  const leaderboardCategories = ["richest", "killers", "voters", "playtime", "teams"];

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -280 }} animate={{ x: 0 }} transition={{ duration: 0.3 }}
        className={`fixed left-0 top-0 z-40 h-full glass-strong border-r border-white/5 flex flex-col transition-all duration-300 ${sidebarOpen ? "w-64" : "w-0 overflow-hidden"}`}>
        <div className="p-5 border-b border-white/5 flex items-center justify-between">
          <Link to="/home" className="flex items-center gap-2.5">
            <Shield className="h-5 w-5 text-foreground/70" />
            <span className="font-display text-sm text-gradient">AstraMC Admin</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="text-muted-foreground hover:text-foreground lg:hidden">
            <X className="h-4 w-4" />
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 px-2 space-y-0.5">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button key={id} onClick={() => setTab(id)}
              className={`w-full flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm transition-all text-left ${tab === id ? "bg-astral/20 text-foreground ring-1 ring-astral/30" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"}`}>
              <Icon className="h-4 w-4 shrink-0" /> {label}
              {id === "reports" && (data.reports?.filter((r) => r.status === "pending").length ?? 0) > 0 && (
                <span className="ml-auto rounded-full bg-red-500/30 px-1.5 py-0.5 text-[10px] text-red-300">
                  {data.reports?.filter((r) => r.status === "pending").length}
                </span>
              )}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-white/5">
          <div className="text-xs text-muted-foreground truncate">{user?.email}</div>
        </div>
      </motion.aside>

      {/* Main */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? "lg:ml-64" : ""}`}>
        <header className="sticky top-0 z-30 glass-strong border-b border-white/5 px-6 py-4 flex items-center gap-4">
          <button onClick={() => setSidebarOpen((v) => !v)} className="text-muted-foreground hover:text-foreground">
            <ChevronLeft className={`h-5 w-5 transition-transform ${sidebarOpen ? "" : "rotate-180"}`} />
          </button>
          <h1 className="font-display text-lg text-foreground flex-1">{TABS.find((t) => t.id === tab)?.label}</h1>
          <button onClick={loadAll} disabled={refreshing} className="inline-flex items-center gap-1.5 glass rounded-xl px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50">
            <RefreshCw className={`h-3.5 w-3.5 ${refreshing ? "animate-spin" : ""}`} /> Refresh
          </button>
          <Link to="/home" className="text-sm text-muted-foreground hover:text-foreground transition-colors">← Site</Link>
        </header>

        <main className="p-6">
          {/* Dashboard */}
          {tab === "dashboard" && (
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <Stat label="Total Users" value={stats.profiles ?? 0} />
                <Stat label="Reviews" value={stats.reviews ?? 0} />
                <Stat label="Reports" value={stats.reports ?? 0} color={((stats.reports ?? 0) > 0) ? "text-yellow-300" : ""} />
                <Stat label="News Posts" value={stats.news_posts ?? 0} />
                <Stat label="Pending Reports" value={(data.reports ?? []).filter((r) => r.status === "pending").length} color="text-red-300" />
                <Stat label="Announcements" value={stats.announcements ?? 0} />
                <Stat label="Staff Members" value={stats.staff ?? 0} />
                <Stat label="Leaderboard Entries" value={stats.leaderboard ?? 0} />
              </div>
              <div className="glass-strong border-gradient rounded-2xl p-5">
                <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-3">Quick Actions</div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "Add Announcement", action: () => setTab("announcements") },
                    { label: "Publish News", action: () => setTab("news") },
                    { label: "Update Leaderboard", action: () => setTab("leaderboard") },
                    { label: "Review Reports", action: () => setTab("reports") },
                  ].map(({ label, action }) => (
                    <button key={label} onClick={action}
                      className="rounded-xl glass px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Announcements */}
          {tab === "announcements" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SectionHeader title="Announcements">
                <button onClick={() => setEditing({ _new: true, published: true })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground hover:scale-[1.02] transition-transform">
                  <Plus className="h-3.5 w-3.5" /> New
                </button>
              </SectionHeader>
              {editing?._new && (
                <div className="glass-strong border-gradient rounded-2xl p-5 mb-4 space-y-3">
                  <input placeholder="Title" value={form.title ?? ""} onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-4 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <textarea placeholder="Body" rows={3} value={form.body ?? ""} onChange={(e) => setForm({ ...form, body: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-4 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none resize-none" />
                  <div className="flex gap-2">
                    <button onClick={() => insert("announcements", { title: form.title, body: form.body, published: true })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground">
                      <Save className="h-3.5 w-3.5" /> Save
                    </button>
                    <button onClick={() => { setEditing(null); setForm({}); }} className="glass rounded-xl px-3 py-2 text-xs text-muted-foreground">Cancel</button>
                  </div>
                </div>
              )}
              <div className="space-y-2">
                {(data.announcements ?? []).map((a) => (
                  <div key={a.id} className="glass rounded-xl px-5 py-4 flex items-start gap-3">
                    <div className="flex-1">
                      <div className="font-display text-sm text-foreground">{a.title}</div>
                      <div className="text-xs text-muted-foreground mt-1 line-clamp-2">{a.body}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Toggle value={a.published} onChange={(v) => update("announcements", a.id, { published: v })} label={a.published ? "Published" : "Draft"} />
                      <DeleteBtn onClick={() => del("announcements", a.id)} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* News */}
          {tab === "news" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SectionHeader title="News Posts">
                <button onClick={() => setEditing({ _new: true })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground hover:scale-[1.02] transition-transform">
                  <Plus className="h-3.5 w-3.5" /> New Post
                </button>
              </SectionHeader>
              {editing?._new && (
                <div className="glass-strong border-gradient rounded-2xl p-5 mb-4 space-y-3">
                  <input placeholder="Title" value={form.title ?? ""} onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-4 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <input placeholder="Excerpt (optional)" value={form.excerpt ?? ""} onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-4 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <input placeholder="Cover Image URL (optional)" value={form.cover_image ?? ""} onChange={(e) => setForm({ ...form, cover_image: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-4 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <textarea placeholder="Body (full article content)" rows={5} value={form.body ?? ""} onChange={(e) => setForm({ ...form, body: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-4 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none resize-none" />
                  <div className="flex gap-2">
                    <button onClick={() => insert("news_posts", { title: form.title, excerpt: form.excerpt, body: form.body, cover_image: form.cover_image || null, published: true })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground">
                      <Save className="h-3.5 w-3.5" /> Publish
                    </button>
                    <button onClick={() => { setEditing(null); setForm({}); }} className="glass rounded-xl px-3 py-2 text-xs text-muted-foreground">Cancel</button>
                  </div>
                </div>
              )}
              <div className="space-y-2">
                {(data.news_posts ?? []).map((p) => (
                  <div key={p.id} className="glass rounded-xl px-5 py-4 flex items-start gap-3">
                    <div className="flex-1 min-w-0">
                      <div className="font-display text-sm text-foreground truncate">{p.title}</div>
                      <div className="text-xs text-muted-foreground mt-1">{new Date(p.created_at).toLocaleDateString()}</div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <Toggle value={p.published} onChange={(v) => update("news_posts", p.id, { published: v })} label={p.published ? "Live" : "Draft"} />
                      <DeleteBtn onClick={() => del("news_posts", p.id)} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Leaderboard */}
          {tab === "leaderboard" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SectionHeader title="Leaderboard Manager">
                <button onClick={() => setEditing({ _new: true })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground hover:scale-[1.02] transition-transform">
                  <Plus className="h-3.5 w-3.5" /> Add Entry
                </button>
              </SectionHeader>
              {editing?._new && (
                <div className="glass-strong border-gradient rounded-2xl p-5 mb-4 grid grid-cols-2 gap-3">
                  <input placeholder="Player Name" value={form.player_name ?? ""} onChange={(e) => setForm({ ...form, player_name: e.target.value })}
                    className="rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <select value={form.category ?? ""} onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none bg-background">
                    <option value="">Category…</option>
                    {leaderboardCategories.map((c) => <option key={c} value={c} className="bg-background">{c}</option>)}
                  </select>
                  <input type="number" placeholder="Score" value={form.score ?? ""} onChange={(e) => setForm({ ...form, score: parseInt(e.target.value) || 0 })}
                    className="rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <input placeholder="Avatar URL (optional)" value={form.avatar_url ?? ""} onChange={(e) => setForm({ ...form, avatar_url: e.target.value })}
                    className="rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <div className="col-span-2 flex gap-2">
                    <button onClick={() => insert("leaderboard", { player_name: form.player_name, category: form.category, score: form.score ?? 0, avatar_url: form.avatar_url || null })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground">
                      <Save className="h-3.5 w-3.5" /> Save
                    </button>
                    <button onClick={() => { setEditing(null); setForm({}); }} className="glass rounded-xl px-3 py-2 text-xs text-muted-foreground">Cancel</button>
                  </div>
                </div>
              )}
              {leaderboardCategories.map((cat) => {
                const entries = (data.leaderboard ?? []).filter((e) => e.category === cat).sort((a, b) => b.score - a.score);
                if (!entries.length) return null;
                return (
                  <div key={cat} className="mb-6">
                    <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">{cat}</div>
                    <div className="space-y-1.5">
                      {entries.map((e, i) => (
                        <div key={e.id} className="glass rounded-xl px-5 py-3 flex items-center gap-4">
                          <span className="text-xs text-muted-foreground w-5 text-right">#{i + 1}</span>
                          <span className="font-display text-sm text-foreground flex-1">{e.player_name}</span>
                          <input type="number" defaultValue={e.score} onBlur={(ev) => { const v = parseInt(ev.target.value); if (!isNaN(v) && v !== e.score) update("leaderboard", e.id, { score: v }); }}
                            className="w-24 rounded-lg bg-white/5 px-2 py-1 text-sm text-right text-foreground ring-1 ring-white/10 outline-none" />
                          <DeleteBtn onClick={() => del("leaderboard", e.id)} />
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}

          {/* Reviews */}
          {tab === "reviews" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SectionHeader title="Reviews" />
              <div className="space-y-2">
                {(data.reviews ?? []).length === 0 ? <p className="text-sm text-muted-foreground">No reviews yet.</p> : null}
                {(data.reviews ?? []).map((r) => (
                  <div key={r.id} className="glass rounded-xl px-5 py-4 flex items-start gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="text-yellow-400">{"★".repeat(r.rating)}</div>
                        <span className="text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</span>
                      </div>
                      <p className="text-sm text-foreground/85">{r.content}</p>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Toggle value={r.approved} onChange={(v) => update("reviews", r.id, { approved: v })} label={r.approved ? "Visible" : "Hidden"} />
                      <DeleteBtn onClick={() => del("reviews", r.id)} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Reports */}
          {tab === "reports" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SectionHeader title="Reports" />
              <div className="space-y-2">
                {(data.reports ?? []).length === 0 ? <p className="text-sm text-muted-foreground">No reports.</p> : null}
                {(data.reports ?? []).map((r) => (
                  <div key={r.id} className="glass rounded-xl px-5 py-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <div>
                        <span className="font-display text-sm text-foreground">{r.reported_player}</span>
                        <span className="ml-2 text-xs text-muted-foreground">· {r.category}</span>
                        <span className="ml-2 text-xs text-muted-foreground">{new Date(r.created_at).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusSelect value={r.status} onChange={(v) => update("reports", r.id, { status: v })} options={["pending", "reviewing", "resolved", "rejected"]} />
                        <DeleteBtn onClick={() => del("reports", r.id)} />
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{r.description}</p>
                    {r.evidence_url && <a href={r.evidence_url} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs text-[oklch(0.62_0.22_300)] underline">View evidence</a>}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Applications */}
          {tab === "applications" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SectionHeader title="Media Applications" />
              <div className="space-y-2">
                {(data.applications ?? []).length === 0 ? <p className="text-sm text-muted-foreground">No applications.</p> : null}
                {(data.applications ?? []).map((a) => (
                  <div key={a.id} className="glass rounded-xl px-5 py-4">
                    <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                      <div>
                        <span className="font-display text-sm text-foreground">{a.application_type.replace("_", "+")}</span>
                        <span className="ml-2 text-xs text-muted-foreground">· {a.platform ?? "—"}</span>
                        {a.followers && <span className="ml-2 text-xs text-muted-foreground">· {a.followers?.toLocaleString()} followers</span>}
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusSelect value={a.status} onChange={(v) => update("applications", a.id, { status: v })} options={["pending", "approved", "rejected"]} />
                        <DeleteBtn onClick={() => del("applications", a.id)} />
                      </div>
                    </div>
                    {a.channel_url && <a href={a.channel_url} target="_blank" rel="noreferrer" className="text-xs text-[oklch(0.62_0.22_300)] underline">{a.channel_url}</a>}
                    <p className="mt-1 text-sm text-muted-foreground">{a.experience}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Staff Manager */}
          {tab === "staff" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SectionHeader title="Staff Manager">
                <button onClick={() => setEditing({ _new: true })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground hover:scale-[1.02] transition-transform">
                  <Plus className="h-3.5 w-3.5" /> Add Member
                </button>
              </SectionHeader>
              {editing?._new && (
                <div className="glass-strong border-gradient rounded-2xl p-5 mb-4 grid grid-cols-2 gap-3">
                  <input placeholder="Username" value={form.username ?? ""} onChange={(e) => setForm({ ...form, username: e.target.value })}
                    className="rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <input placeholder="Rank (Owner, Admin, Mod…)" value={form.rank ?? ""} onChange={(e) => setForm({ ...form, rank: e.target.value })}
                    className="rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <input placeholder="Role description" value={form.role_description ?? ""} onChange={(e) => setForm({ ...form, role_description: e.target.value })}
                    className="col-span-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <input placeholder="Avatar URL" value={form.avatar_url ?? ""} onChange={(e) => setForm({ ...form, avatar_url: e.target.value })}
                    className="rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <input placeholder="Discord tag" value={form.discord_tag ?? ""} onChange={(e) => setForm({ ...form, discord_tag: e.target.value })}
                    className="rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <div className="col-span-2 flex gap-2">
                    <button onClick={() => insert("staff", { username: form.username, rank: form.rank, role_description: form.role_description || null, avatar_url: form.avatar_url || null, discord_tag: form.discord_tag || null, published: true })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground">
                      <Save className="h-3.5 w-3.5" /> Save
                    </button>
                    <button onClick={() => { setEditing(null); setForm({}); }} className="glass rounded-xl px-3 py-2 text-xs text-muted-foreground">Cancel</button>
                  </div>
                </div>
              )}
              <div className="space-y-2">
                {(data.staff ?? []).map((s) => (
                  <div key={s.id} className="glass rounded-xl px-5 py-3.5 flex items-center gap-4">
                    <div className="flex-1">
                      <span className="font-display text-sm text-foreground">{s.username}</span>
                      <span className="ml-2 text-xs text-muted-foreground">· {s.rank}</span>
                    </div>
                    <Toggle value={s.published} onChange={(v) => update("staff", s.id, { published: v })} label={s.published ? "Visible" : "Hidden"} />
                    <DeleteBtn onClick={() => del("staff", s.id)} />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* FAQ Manager */}
          {tab === "faq" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SectionHeader title="FAQ Manager">
                <button onClick={() => setEditing({ _new: true })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground hover:scale-[1.02] transition-transform">
                  <Plus className="h-3.5 w-3.5" /> Add FAQ
                </button>
              </SectionHeader>
              {editing?._new && (
                <div className="glass-strong border-gradient rounded-2xl p-5 mb-4 space-y-3">
                  <input placeholder="Question" value={form.question ?? ""} onChange={(e) => setForm({ ...form, question: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <textarea placeholder="Answer" rows={3} value={form.answer ?? ""} onChange={(e) => setForm({ ...form, answer: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none resize-none" />
                  <input placeholder="Category" value={form.category ?? ""} onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <div className="flex gap-2">
                    <button onClick={() => insert("faq", { question: form.question, answer: form.answer, category: form.category || null, published: true, display_order: (data.faq?.length ?? 0) + 1 })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground">
                      <Save className="h-3.5 w-3.5" /> Save
                    </button>
                    <button onClick={() => { setEditing(null); setForm({}); }} className="glass rounded-xl px-3 py-2 text-xs text-muted-foreground">Cancel</button>
                  </div>
                </div>
              )}
              <div className="space-y-2">
                {(data.faq ?? []).map((f) => (
                  <div key={f.id} className="glass rounded-xl px-5 py-3.5 flex items-start gap-3">
                    <div className="flex-1">
                      <div className="text-sm text-foreground font-medium">{f.question}</div>
                      <div className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{f.answer}</div>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Toggle value={f.published} onChange={(v) => update("faq", f.id, { published: v })} label={f.published ? "Live" : "Off"} />
                      <DeleteBtn onClick={() => del("faq", f.id)} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Rules Manager */}
          {tab === "rules" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SectionHeader title="Rules Manager">
                <button onClick={() => setEditing({ _new: true })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground hover:scale-[1.02] transition-transform">
                  <Plus className="h-3.5 w-3.5" /> Add Rule
                </button>
              </SectionHeader>
              {editing?._new && (
                <div className="glass-strong border-gradient rounded-2xl p-5 mb-4 grid grid-cols-2 gap-3">
                  <input placeholder="Title" value={form.title ?? ""} onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <input placeholder="Category" value={form.category ?? ""} onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <select value={form.severity ?? "warning"} onChange={(e) => setForm({ ...form, severity: e.target.value })}
                    className="rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none bg-background">
                    {["warning", "ban", "permanent"].map((s) => <option key={s} value={s} className="bg-background">{s}</option>)}
                  </select>
                  <input type="number" placeholder="Display order" value={form.display_order ?? ""} onChange={(e) => setForm({ ...form, display_order: parseInt(e.target.value) || 0 })}
                    className="rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <textarea placeholder="Rule content" rows={3} value={form.content ?? ""} onChange={(e) => setForm({ ...form, content: e.target.value })}
                    className="col-span-2 rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none resize-none" />
                  <div className="col-span-2 flex gap-2">
                    <button onClick={() => insert("rules", { title: form.title, category: form.category, content: form.content, severity: form.severity || "warning", display_order: form.display_order ?? 0, published: true })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground">
                      <Save className="h-3.5 w-3.5" /> Save
                    </button>
                    <button onClick={() => { setEditing(null); setForm({}); }} className="glass rounded-xl px-3 py-2 text-xs text-muted-foreground">Cancel</button>
                  </div>
                </div>
              )}
              <div className="space-y-2">
                {(data.rules ?? []).map((r) => (
                  <div key={r.id} className="glass rounded-xl px-5 py-3.5 flex items-start gap-3">
                    <div className="flex-1">
                      <span className="font-display text-sm text-foreground">{r.title}</span>
                      <span className="ml-2 text-xs text-muted-foreground">· {r.category} · {r.severity}</span>
                    </div>
                    <div className="flex gap-2 shrink-0">
                      <Toggle value={r.published} onChange={(v) => update("rules", r.id, { published: v })} label={r.published ? "Live" : "Off"} />
                      <DeleteBtn onClick={() => del("rules", r.id)} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Events Manager */}
          {tab === "events" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SectionHeader title="Events Manager">
                <button onClick={() => setEditing({ _new: true })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground hover:scale-[1.02] transition-transform">
                  <Plus className="h-3.5 w-3.5" /> Add Event
                </button>
              </SectionHeader>
              {editing?._new && (
                <div className="glass-strong border-gradient rounded-2xl p-5 mb-4 space-y-3">
                  <input placeholder="Title" value={form.title ?? ""} onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <input type="datetime-local" value={form.event_date ?? ""} onChange={(e) => setForm({ ...form, event_date: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <textarea placeholder="Description" rows={3} value={form.description ?? ""} onChange={(e) => setForm({ ...form, description: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none resize-none" />
                  <div className="flex gap-2">
                    <button onClick={() => insert("events", { title: form.title, event_date: form.event_date, description: form.description, published: true })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground">
                      <Save className="h-3.5 w-3.5" /> Save
                    </button>
                    <button onClick={() => { setEditing(null); setForm({}); }} className="glass rounded-xl px-3 py-2 text-xs text-muted-foreground">Cancel</button>
                  </div>
                </div>
              )}
              <div className="space-y-2">
                {(data.events ?? []).map((e) => (
                  <div key={e.id} className="glass rounded-xl px-5 py-3.5 flex items-center gap-3">
                    <div className="flex-1">
                      <span className="font-display text-sm text-foreground">{e.title}</span>
                      <span className="ml-2 text-xs text-muted-foreground">· {new Date(e.event_date).toLocaleDateString()}</span>
                    </div>
                    <Toggle value={e.published} onChange={(v) => update("events", e.id, { published: v })} label={e.published ? "Live" : "Off"} />
                    <DeleteBtn onClick={() => del("events", e.id)} />
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Gallery Manager */}
          {tab === "gallery" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SectionHeader title="Gallery Manager">
                <button onClick={() => setEditing({ _new: true })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground hover:scale-[1.02] transition-transform">
                  <Plus className="h-3.5 w-3.5" /> Add Image
                </button>
              </SectionHeader>
              {editing?._new && (
                <div className="glass-strong border-gradient rounded-2xl p-5 mb-4 space-y-3">
                  <input placeholder="Image URL" value={form.image_url ?? ""} onChange={(e) => setForm({ ...form, image_url: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <input placeholder="Title (optional)" value={form.title ?? ""} onChange={(e) => setForm({ ...form, title: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <input placeholder="Category (optional)" value={form.category ?? ""} onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <div className="flex gap-2">
                    <button onClick={() => insert("gallery", { image_url: form.image_url, title: form.title || null, category: form.category || null, published: true })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground">
                      <Save className="h-3.5 w-3.5" /> Save
                    </button>
                    <button onClick={() => { setEditing(null); setForm({}); }} className="glass rounded-xl px-3 py-2 text-xs text-muted-foreground">Cancel</button>
                  </div>
                </div>
              )}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {(data.gallery ?? []).map((g) => (
                  <div key={g.id} className="relative group rounded-xl overflow-hidden aspect-video">
                    <img src={g.image_url} alt={g.title ?? ""} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                      <Toggle value={g.published} onChange={(v) => update("gallery", g.id, { published: v })} label="" />
                      <DeleteBtn onClick={() => del("gallery", g.id)} />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* User Roles */}
          {tab === "roles" && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <SectionHeader title="User Roles">
                <button onClick={() => setEditing({ _new: true })}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground hover:scale-[1.02] transition-transform">
                  <Plus className="h-3.5 w-3.5" /> Grant Role
                </button>
              </SectionHeader>
              {editing?._new && (
                <div className="glass-strong border-gradient rounded-2xl p-5 mb-4 space-y-3">
                  <p className="text-xs text-muted-foreground">Enter the user's UUID from the profiles table, or their email to look up.</p>
                  <input placeholder="User ID (UUID)" value={form.user_id ?? ""} onChange={(e) => setForm({ ...form, user_id: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none" />
                  <select value={form.role ?? "user"} onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="w-full rounded-xl bg-white/5 px-3 py-2.5 text-sm text-foreground ring-1 ring-white/10 outline-none bg-background">
                    {["admin", "moderator", "user"].map((r) => <option key={r} value={r} className="bg-background">{r}</option>)}
                  </select>
                  <div className="flex gap-2">
                    <button onClick={() => insert("user_roles", { user_id: form.user_id, role: form.role ?? "user" })}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-astral px-3 py-2 text-xs text-primary-foreground">
                      <Save className="h-3.5 w-3.5" /> Grant
                    </button>
                    <button onClick={() => { setEditing(null); setForm({}); }} className="glass rounded-xl px-3 py-2 text-xs text-muted-foreground">Cancel</button>
                  </div>
                </div>
              )}
              <div className="mb-4">
                <div className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">All Users</div>
                <div className="space-y-1.5">
                  {(data.profiles ?? []).map((p) => (
                    <div key={p.id} className="glass rounded-xl px-5 py-3 flex items-center gap-3">
                      <div className="flex-1 min-w-0">
                        <span className="font-display text-sm text-foreground">{p.username ?? "—"}</span>
                        <span className="ml-2 font-mono text-[10px] text-muted-foreground truncate">{p.id}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{new Date(p.created_at).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>
    </div>
  );
}
