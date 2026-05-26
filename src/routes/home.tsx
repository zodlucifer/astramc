import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Users, Wifi, WifiOff, Activity, Copy, Check, ChevronRight,
  Star, Sword, Trophy, Zap, RefreshCw, Clock, Server, Signal,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { PageLayout } from "@/components/PageLayout";
import { Particles } from "@/components/Particles";
import logo from "@/assets/astramc-logo.jpeg";

export const Route = createFileRoute("/home")({
  head: () => ({
    meta: [
      { title: "AstraMC — Rule. Survive. Conquer. | Lifesteal SMP" },
      { name: "description", content: "AstraMC is a cinematic Lifesteal SMP for Java & Bedrock. Real players, real stakes." },
    ],
  }),
  component: HomePage,
});

// ─── Types ───────────────────────────────────────────────────────────────────
type ServerStatus = {
  online: boolean;
  players?: { online: number; max: number };
  version?: string;
  motd?: string[];
  ping?: number;
  checkedAt?: Date;
};

// ─── API calls ───────────────────────────────────────────────────────────────
async function fetchJava(): Promise<ServerStatus> {
  const start = Date.now();
  try {
    const res = await fetch("https://api.mcsrvstat.us/3/astramc.playwithbao.com");
    const ping = Date.now() - start;
    const json = await res.json();
    return {
      online: !!json.online,
      players: json.players,
      version: json.version,
      motd: json.motd?.clean,
      ping,
      checkedAt: new Date(),
    };
  } catch {
    return { online: false, checkedAt: new Date() };
  }
}

async function fetchBedrock(): Promise<ServerStatus> {
  const start = Date.now();
  try {
    const res = await fetch("https://api.mcsrvstat.us/bedrock/3/astramc.playwithbao.com:59701");
    const ping = Date.now() - start;
    const json = await res.json();
    return {
      online: !!json.online,
      players: json.players,
      version: json.version,
      ping,
      checkedAt: new Date(),
    };
  } catch {
    return { online: false, checkedAt: new Date() };
  }
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function CopyButton({ text, label }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={copy}
      className="inline-flex items-center gap-1.5 rounded-lg glass px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors group">
      {copied
        ? <Check className="h-3.5 w-3.5 text-green-400" />
        : <Copy className="h-3.5 w-3.5 group-hover:text-foreground" />}
      <span>{copied ? "Copied!" : (label ?? text)}</span>
    </button>
  );
}

function PingBar({ ping }: { ping?: number }) {
  if (!ping) return <span className="text-muted-foreground text-xs">—</span>;
  const color = ping < 100 ? "bg-green-400" : ping < 250 ? "bg-yellow-400" : "bg-red-400";
  const bars = ping < 80 ? 4 : ping < 150 ? 3 : ping < 250 ? 2 : 1;
  return (
    <div className="flex items-end gap-[3px] h-4">
      {[1, 2, 3, 4].map((b) => (
        <div key={b} className={`w-1 rounded-sm transition-all ${b <= bars ? color : "bg-white/10"}`}
          style={{ height: `${b * 25}%` }} />
      ))}
      <span className="ml-1 text-[10px] text-muted-foreground">{ping}ms</span>
    </div>
  );
}

function StatusPill({ online, loading }: { online: boolean; loading: boolean }) {
  if (loading) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
        <RefreshCw className="h-3 w-3 animate-spin" /> Checking…
      </div>
    );
  }
  return (
    <div className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.3em] ring-1 ${online
      ? "bg-green-500/10 text-green-300 ring-green-400/25"
      : "bg-red-500/10 text-red-300 ring-red-400/25"}`}>
      <span className={`h-2 w-2 rounded-full ${online ? "bg-green-400 animate-pulse" : "bg-red-500"}`} />
      {online ? "Server Online" : "Server Offline"}
    </div>
  );
}

// Countdown to next refresh
function Countdown({ seconds, onZero }: { seconds: number; onZero: () => void }) {
  const [count, setCount] = useState(seconds);
  useEffect(() => { setCount(seconds); }, [seconds]);
  useEffect(() => {
    const id = setInterval(() => {
      setCount((c) => {
        if (c <= 1) { onZero(); return seconds; }
        return c - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [seconds, onZero]);
  const pct = ((seconds - count) / seconds) * 100;
  return (
    <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
      <Clock className="h-3 w-3" />
      <span>Refreshing in {count}s</span>
      <div className="w-16 h-1 rounded-full bg-white/5 overflow-hidden">
        <motion.div className="h-full rounded-full bg-white/20"
          animate={{ width: `${pct}%` }} transition={{ duration: 1, ease: "linear" }} />
      </div>
    </div>
  );
}

// ─── Main component ───────────────────────────────────────────────────────────
function HomePage() {
  const [java, setJava] = useState<ServerStatus | null>(null);
  const [bedrock, setBedrock] = useState<ServerStatus | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);

  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);
  const [gallery, setGallery] = useState<any[]>([]);

  // Fetch both server statuses
  async function refreshStatus() {
    setLoading(true);
    const [j, b] = await Promise.all([fetchJava(), fetchBedrock()]);
    setJava(j);
    setBedrock(b);
    setLoading(false);
  }

  useEffect(() => { refreshStatus(); }, []);

  // DB data
  useEffect(() => {
    Promise.all([
      supabase.from("announcements").select("*").eq("published", true).order("created_at", { ascending: false }).limit(3),
      supabase.from("events").select("*").eq("published", true).order("event_date", { ascending: true }).limit(3),
      supabase.from("gallery").select("*").eq("published", true).order("created_at", { ascending: false }).limit(6),
    ]).then(([{ data: a }, { data: e }, { data: g }]) => {
      setAnnouncements(a ?? []);
      setEvents(e ?? []);
      setGallery(g ?? []);
    });
  }, []);

  const features = [
    { icon: Sword, title: "Lifesteal PvP", desc: "Hearts on the line. Every kill counts. Every death costs.", color: "text-red-400" },
    { icon: Trophy, title: "Competitive Leaderboards", desc: "Real-time rankings across kills, wealth, votes, and playtime.", color: "text-yellow-400" },
    { icon: Zap, title: "Custom Crates", desc: "Six tiers of loot — from Vote to Insane. Open one and see.", color: "text-purple-400" },
    { icon: Star, title: "Thriving Community", desc: "Active players, dedicated staff, and a Discord that never sleeps.", color: "text-blue-400" },
  ];

  const totalPlayers = (java?.players?.online ?? 0) + (bedrock?.players?.online ?? 0);
  const isOnline = java?.online || bedrock?.online;

  return (
    <PageLayout>
      {/* ── Hero ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-hero -mt-20 pt-20">
        <Particles />
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/3 h-[50rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[oklch(0.42_0.2_300/0.22)] blur-[140px]" />
          <div className="absolute bottom-10 right-0 h-[30rem] w-[40rem] rounded-full bg-[oklch(0.5_0.22_22/0.18)] blur-[120px]" />
        </div>

        <div className="relative mx-auto max-w-5xl px-6 py-24 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>

            {/* Logo */}
            <div className="mb-8 flex justify-center">
              <motion.img src={logo} alt="AstraMC"
                className="h-24 w-24 md:h-32 md:w-32 rounded-2xl ring-2 ring-white/10 animate-pulse-glow"
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }} />
            </div>

            {/* Live Status Pill */}
            <div className="mb-6">
              <StatusPill online={!!isOnline} loading={loading} />
            </div>

            {/* Title */}
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-shimmer leading-none tracking-wide mb-6">
              ASTRAMC
            </h1>
            <p className="text-xl md:text-2xl font-display text-foreground/60 tracking-[0.15em] mb-4">
              RULE. SURVIVE. CONQUER.
            </p>
            <p className="text-base md:text-lg text-muted-foreground max-w-xl mx-auto mb-10 leading-relaxed">
              A cinematic Lifesteal SMP for Java &amp; Bedrock. Every heart matters. Every kill echoes.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <a href="https://discord.gg/Z95yKT7AXD" target="_blank" rel="noreferrer"
                className="inline-flex items-center gap-2.5 rounded-2xl bg-astral px-7 py-4 text-base font-medium text-primary-foreground shadow-[0_0_60px_-15px_oklch(0.62_0.22_300/0.9)] transition-all hover:scale-[1.03] hover:shadow-[0_0_80px_-10px_oklch(0.62_0.22_300/0.9)] active:scale-[0.98]">
                Join Discord <ChevronRight className="h-4 w-4" />
              </a>
              <Link to="/leaderboard"
                className="inline-flex items-center gap-2.5 rounded-2xl glass border border-white/10 px-7 py-4 text-base font-medium text-foreground transition-all hover:bg-white/[0.06] hover:scale-[1.02]">
                View Rankings
              </Link>
            </div>

            {/* Copy IPs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <span className="text-xs text-muted-foreground">Java:</span>
              <CopyButton text="astramc.playwithbao.com" />
              <span className="text-xs text-muted-foreground hidden sm:block">·</span>
              <span className="text-xs text-muted-foreground">Bedrock Port:</span>
              <CopyButton text="59701" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Live Server Status Card ── */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="glass-strong border-gradient rounded-3xl p-6 md:p-8 overflow-hidden relative">

            {/* Glow when online */}
            {isOnline && (
              <div className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 h-40 w-80 rounded-full bg-green-500/10 blur-[60px]" />
            )}

            {/* Header */}
            <div className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className={`h-9 w-9 rounded-xl flex items-center justify-center ring-1 ${isOnline
                  ? "bg-green-500/10 ring-green-400/25" : "bg-red-500/10 ring-red-400/20"}`}>
                  <Server className={`h-4 w-4 ${isOnline ? "text-green-400" : "text-red-400"}`} />
                </div>
                <div>
                  <h2 className="font-display text-lg text-foreground">Live Server Status</h2>
                  <p className="text-xs text-muted-foreground">astramc.playwithbao.com</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Countdown seconds={60} onZero={refreshStatus} />
                <button onClick={refreshStatus} disabled={loading}
                  className="inline-flex items-center gap-1.5 glass rounded-xl px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50">
                  <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
                  Refresh
                </button>
              </div>
            </div>

            {/* Total players banner */}
            <AnimatePresence mode="wait">
              {!loading && isOnline && (
                <motion.div key="banner" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="relative mb-5 rounded-2xl bg-green-500/5 ring-1 ring-green-400/15 px-5 py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
                    <span className="text-sm font-medium text-green-300">Server is Online</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-foreground">
                    <Users className="h-4 w-4 text-green-400" />
                    <span className="font-display">{totalPlayers}</span>
                    <span className="text-muted-foreground text-xs">players online</span>
                  </div>
                </motion.div>
              )}
              {!loading && !isOnline && (
                <motion.div key="offline" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                  className="mb-5 rounded-2xl bg-red-500/5 ring-1 ring-red-400/15 px-5 py-3 flex items-center gap-2">
                  <WifiOff className="h-4 w-4 text-red-400" />
                  <span className="text-sm text-red-300">Server is currently offline — check Discord for updates</span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Java + Bedrock panels */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
              {/* Java */}
              <div className={`rounded-2xl p-5 ring-1 transition-all ${java?.online
                ? "bg-green-500/5 ring-green-400/15"
                : "bg-white/[0.03] ring-white/5"}`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Signal className={`h-4 w-4 ${java?.online ? "text-green-400" : "text-muted-foreground"}`} />
                    <span className="font-display text-sm text-foreground">Java Edition</span>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] ring-1 ${java?.online
                    ? "bg-green-500/10 text-green-300 ring-green-400/20"
                    : "bg-red-500/10 text-red-300 ring-red-400/20"}`}>
                    {loading ? "…" : java?.online ? "Online" : "Offline"}
                  </span>
                </div>
                <div className="space-y-2.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Players</span>
                    <span className="text-foreground font-medium">
                      {loading ? "—" : java?.online ? `${java.players?.online ?? 0} / ${java.players?.max ?? 0}` : "—"}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Version</span>
                    <span className="text-foreground font-medium">{loading ? "—" : java?.version ?? "—"}</span>
                  </div>
                  <div className="flex justify-between text-xs items-center">
                    <span className="text-muted-foreground">Ping</span>
                    {loading ? <span className="text-muted-foreground">—</span> : <PingBar ping={java?.ping} />}
                  </div>
                  <div className="flex justify-between text-xs items-center pt-1">
                    <span className="text-muted-foreground">IP</span>
                    <CopyButton text="astramc.playwithbao.com" label="Copy IP" />
                  </div>
                </div>
                {/* Player bar */}
                {java?.online && java.players && (
                  <div className="mt-4">
                    <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                      <span>Capacity</span>
                      <span>{Math.round((java.players.online / java.players.max) * 100)}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div className="h-full rounded-full bg-green-400/60"
                        initial={{ width: 0 }}
                        animate={{ width: `${(java.players.online / java.players.max) * 100}%` }}
                        transition={{ duration: 1, ease: "easeOut" }} />
                    </div>
                  </div>
                )}
              </div>

              {/* Bedrock */}
              <div className={`rounded-2xl p-5 ring-1 transition-all ${bedrock?.online
                ? "bg-green-500/5 ring-green-400/15"
                : "bg-white/[0.03] ring-white/5"}`}>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Signal className={`h-4 w-4 ${bedrock?.online ? "text-green-400" : "text-muted-foreground"}`} />
                    <span className="font-display text-sm text-foreground">Bedrock Edition</span>
                  </div>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] uppercase tracking-[0.2em] ring-1 ${bedrock?.online
                    ? "bg-green-500/10 text-green-300 ring-green-400/20"
                    : "bg-red-500/10 text-red-300 ring-red-400/20"}`}>
                    {loading ? "…" : bedrock?.online ? "Online" : "Offline"}
                  </span>
                </div>
                <div className="space-y-2.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Players</span>
                    <span className="text-foreground font-medium">
                      {loading ? "—" : bedrock?.online ? `${bedrock.players?.online ?? 0} / ${bedrock.players?.max ?? 0}` : "—"}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Version</span>
                    <span className="text-foreground font-medium">{loading ? "—" : bedrock?.version ?? "—"}</span>
                  </div>
                  <div className="flex justify-between text-xs items-center">
                    <span className="text-muted-foreground">Ping</span>
                    {loading ? <span className="text-muted-foreground">—</span> : <PingBar ping={bedrock?.ping} />}
                  </div>
                  <div className="flex justify-between text-xs items-center pt-1">
                    <span className="text-muted-foreground">Port</span>
                    <CopyButton text="59701" label="Copy Port" />
                  </div>
                </div>
                {/* Player bar */}
                {bedrock?.online && bedrock.players && (
                  <div className="mt-4">
                    <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
                      <span>Capacity</span>
                      <span>{Math.round((bedrock.players.online / bedrock.players.max) * 100)}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div className="h-full rounded-full bg-green-400/60"
                        initial={{ width: 0 }}
                        animate={{ width: `${(bedrock.players.online / bedrock.players.max) * 100}%` }}
                        transition={{ duration: 1, ease: "easeOut" }} />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* MOTD */}
            {java?.motd?.length ? (
              <div className="rounded-xl bg-white/[0.03] px-4 py-3 text-xs text-foreground/60 ring-1 ring-white/5 font-mono mb-3">
                {java.motd.join(" ")}
              </div>
            ) : null}

            {/* Footer */}
            <div className="flex items-center justify-between text-[10px] text-muted-foreground">
              <span className="flex items-center gap-1">
                <Activity className="h-3 w-3" />
                Powered by mcsrvstat.us
              </span>
              {java?.checkedAt && (
                <span>Last checked: {java.checkedAt.toLocaleTimeString()}</span>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-16 px-6">
        <div className="mx-auto max-w-6xl">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-12">
            <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground mb-4">
              Network Features
            </div>
            <h2 className="font-display text-3xl md:text-4xl text-gradient">Built for the Elite</h2>
            <p className="mt-3 text-muted-foreground max-w-xl mx-auto">
              Every system engineered for endgame. Every mechanic refined for serious players.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {features.map(({ icon: Icon, title, desc, color }, i) => (
              <motion.div key={title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="glass border-gradient rounded-2xl p-6 hover:bg-white/[0.04] transition-colors group">
                <div className={`mb-4 ${color}`}><Icon className="h-7 w-7" /></div>
                <h3 className="font-display text-base text-foreground mb-2">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Announcements ── */}
      {announcements.length > 0 && (
        <section className="py-16 px-6">
          <div className="mx-auto max-w-4xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display text-2xl text-foreground">Announcements</h2>
              <Link to="/news" className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-1">
                All News <ChevronRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="space-y-3">
              {announcements.map((a, i) => (
                <motion.div key={a.id} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                  className="glass-strong border-gradient rounded-2xl p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-display text-base text-foreground">{a.title}</h3>
                    <span className="shrink-0 text-xs text-muted-foreground">
                      {new Date(a.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  {a.body && <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{a.body}</p>}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Events ── */}
      {events.length > 0 && (
        <section className="py-16 px-6">
          <div className="mx-auto max-w-4xl">
            <h2 className="font-display text-2xl text-foreground mb-8">Upcoming Events</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {events.map((e, i) => (
                <motion.div key={e.id} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="glass border-gradient rounded-2xl p-5 hover:bg-white/[0.04] transition-colors">
                  <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">
                    {new Date(e.event_date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </div>
                  <h3 className="font-display text-sm text-foreground mb-2">{e.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{e.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Gallery ── */}
      {gallery.length > 0 && (
        <section className="py-16 px-6">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-display text-2xl text-foreground mb-8">Gallery</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {gallery.map((g, i) => (
                <motion.div key={g.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.05 }}
                  className="aspect-video rounded-2xl overflow-hidden ring-1 ring-white/5">
                  <img src={g.image_url} alt={g.title ?? "Gallery"}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── CTA ── */}
      <section className="py-24 px-6">
        <div className="mx-auto max-w-2xl text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-3xl md:text-4xl text-gradient mb-4">Ready to Conquer?</h2>
            <p className="text-muted-foreground mb-8">
              Join thousands of players competing for the top of the leaderboard.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="https://discord.gg/Z95yKT7AXD" target="_blank" rel="noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-astral px-8 py-4 text-sm font-medium text-primary-foreground shadow-[0_0_60px_-15px_oklch(0.62_0.22_300/0.9)] hover:scale-[1.03] transition-all">
                Join the Discord
              </a>
              <Link to="/vote"
                className="inline-flex items-center justify-center gap-2 rounded-2xl glass border border-white/10 px-8 py-4 text-sm font-medium text-foreground hover:bg-white/[0.06] transition-all">
                Vote for Rewards
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}
