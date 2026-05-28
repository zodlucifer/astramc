import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Users, Sword, Trophy, Clock, Star, X, ExternalLink, Loader2 } from "lucide-react";
import { PageLayout, PageHero } from "@/components/PageLayout";
import { SkeletonPlayerCard } from "@/components/Skeleton";

export const Route = createFileRoute("/players")({
  head: () => ({
    meta: [
      { title: "Players — AstraMC" },
      { name: "description", content: "Search and view AstraMC player profiles, stats, and rankings." }
    ]
  }),
  component: PlayersPage,
});

// Avatar helper
const mcHead = (name: string) =>
  `https://crafatar.com/avatars/${encodeURIComponent(name)}?size=64&overlay=true`;

function StatChip({ icon: Icon, label, value, color = "text-muted-foreground" }: { icon: any; label: string; value: string | number; color?: string; }) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <Icon className={`h-3.5 w-3.5 shrink-0 ${color}`} />
      <span className="text-muted-foreground">{label}:</span>
      <span className="text-foreground font-medium">{value}</span>
    </div>
  );
}

type Player = {
  uuid: string;
  username: string;
  kills?: number;
  deaths?: number;
  playtime?: number;
  balance?: number;
  votes?: number;
  rank?: string;
};

function PlayerCard({ player, onClick }: { player: Player; onClick: () => void }) { /* ...reuse your previous PlayerCard UI... */ }
function PlayerModal({ player, onClose }: { player: Player; onClose: () => void }) { /* ...reuse your previous PlayerModal UI... */ }

function PlayersPage() {
  const [query, setQuery] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [selected, setSelected] = useState<Player | null>(null);
  const [total, setTotal] = useState(0);

  // Fetch players from the backend API
  async function loadPlayers(search = "") {
    setSearching(true);
    setLoading(true);
    try {
      const url = search
        ? `/api/player?search=${encodeURIComponent(search)}`
        : `/api/leaderboard?type=kills&limit=50`;
      const res = await fetch(url);
      const data = await res.json();
      // Normalize for compatibility with UI
      if (Array.isArray(data)) {
        setPlayers(
          search
            ? data.map((p: any) => ({ ...p }))
            : data.map((p: any) => ({ username: p.username || p.playername, kills: p.score, ...p }))
        );
        setTotal(data.length);
      } else {
        setPlayers([]);
        setTotal(0);
      }
    } catch (err) {
      setPlayers([]);
      setTotal(0);
    }
    setLoading(false);
    setSearching(false);
  }

  // On mount, fetch the default leaderboard list
  useEffect(() => { loadPlayers(); }, []);

  // Debounced search logic
  useEffect(() => {
    if (query === "") {
      loadPlayers();
      return;
    }
    const t = setTimeout(() => loadPlayers(query), 300);
    return () => clearTimeout(t);
  }, [query]);

  return (
    <PageLayout>
      <PageHero
        badge="Community"
        title="Player Directory"
        subtitle="Search AstraMC players, view rankings and stats from the server leaderboards."
      />

      <section className="py-8 px-6 pb-24">
        <div className="mx-auto max-w-3xl">
          {/* Search bar */}
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by player name…"
                className="w-full glass-strong border-gradient rounded-2xl pl-11 pr-11 py-4 text-sm text-foreground outline-none transition focus:ring-2 focus:ring-[oklch(0.62_0.22_300/0.5)]"
              />
              <AnimatePresence>
                {searching && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="absolute right-4 top-1/2 -translate-y-1/2">
                    <Loader2 className="h-4 w-4 text-muted-foreground animate-spin" />
                  </motion.div>
                )}
                {query && !searching && (
                  <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    onClick={() => setQuery("")}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors">
                    <X className="h-4 w-4" />
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Stats row */}
          {!loading && (
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Users className="h-3.5 w-3.5" />
                {query
                  ? `${players.length} result${players.length !== 1 ? "s" : ""} for "${query}"`
                  : `${total} ranked players`}
              </div>
            </div>
          )}

          {/* Results */}
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 8 }).map((_, i) => <SkeletonPlayerCard key={i} />)}
            </div>
          ) : players.length === 0 ? (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="glass-strong border-gradient rounded-3xl p-16 text-center">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-30" />
              <h3 className="font-display text-xl text-foreground mb-2">
                {query ? "No players found" : "No players yet"}
              </h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                {query
                  ? `No player matching "${query}" found in the database.`
                  : "Leaderboard rankings haven't been posted yet. Join the server and start competing!"}
              </p>
            </motion.div>
          ) : (
            <div className="space-y-2">
              {players.map((player, i) => (
                <PlayerCard key={player.username} player={player} onClick={() => setSelected(player)} />
              ))}
              {players.length === 50 && (
                <p className="text-center text-xs text-muted-foreground pt-4">
                  Showing top 50 results. Search by name to find specific players.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      {/* Player modal */}
      <AnimatePresence>
        {selected && <PlayerModal player={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </PageLayout>
  );
}
