import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Activity, Users, Wifi, WifiOff } from "lucide-react";

type Status = {
  online: boolean;
  players?: { online: number; max: number };
  version?: string;
  motd?: string[];
};

async function fetchStatus(): Promise<Status> {
  try {
    const res = await fetch("https://api.mcsrvstat.us/3/astramc.playwithbao.com");
    const json = await res.json();
    return {
      online: !!json.online,
      players: json.players,
      version: json.version,
      motd: json.motd?.clean,
    };
  } catch {
    return { online: false };
  }
}

export function LiveStatus({ compact = false }: { compact?: boolean }) {
  const [s, setS] = useState<Status | null>(null);

  useEffect(() => {
    let alive = true;
    const load = async () => {
      const r = await fetchStatus();
      if (alive) setS(r);
    };
    load();
    const id = setInterval(load, 60_000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs">
        <span
          className={`h-2 w-2 rounded-full ${
            s?.online ? "bg-green-400 animate-pulse" : "bg-red-500"
          }`}
        />
        <span className="text-foreground/90">
          {s ? (s.online ? `${s.players?.online ?? 0} online` : "Offline") : "Checking…"}
        </span>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-strong border-gradient rounded-2xl p-5"
    >
      <div className="flex items-center justify-between">
        <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
          Live Server Status
        </div>
        <div
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.25em] ${
            s?.online
              ? "bg-green-500/10 text-green-300 ring-1 ring-green-400/20"
              : "bg-red-500/10 text-red-300 ring-1 ring-red-400/20"
          }`}
        >
          {s?.online ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
          {s ? (s.online ? "Online" : "Offline") : "Checking"}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">
        <div className="rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/5">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            <Users className="h-3 w-3" /> Players
          </div>
          <div className="mt-1 font-display text-2xl text-foreground">
            {s?.players ? `${s.players.online}/${s.players.max}` : "—"}
          </div>
        </div>
        <div className="rounded-xl bg-white/[0.04] p-3 ring-1 ring-white/5">
          <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
            <Activity className="h-3 w-3" /> Version
          </div>
          <div className="mt-1 font-display text-sm text-foreground truncate">
            {s?.version ?? "—"}
          </div>
        </div>
      </div>

      {s?.motd?.length ? (
        <div className="mt-3 rounded-xl bg-white/[0.03] p-3 text-xs text-foreground/80 ring-1 ring-white/5">
          {s.motd.join(" · ")}
        </div>
      ) : null}

      <div className="mt-3 text-[10px] text-muted-foreground">
        Java &amp; Bedrock supported · auto-refresh every 60s
      </div>
    </motion.div>
  );
}
