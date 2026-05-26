import { useEffect, useMemo, useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Star, Quote, Send } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

type Review = {
  id: string;
  user_id: string;
  rating: number;
  content: string;
  created_at: string;
  profiles?: { username: string | null } | null;
};

function Stars({ value, onChange }: { value: number; onChange?: (n: number) => void }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => {
        const filled = i < value;
        const Cmp = onChange ? "button" : "div";
        return (
          <Cmp
            key={i}
            type={onChange ? "button" : undefined}
            onClick={onChange ? () => onChange(i + 1) : undefined}
            className={onChange ? "transition hover:scale-110" : ""}
          >
            <Star
              className={`h-4 w-4 ${
                filled ? "fill-[oklch(0.78_0.16_70)] text-[oklch(0.78_0.16_70)]" : "text-white/20"
              }`}
            />
          </Cmp>
        );
      })}
    </div>
  );
}

export function ReviewsSection() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState("");
  const [busy, setBusy] = useState(false);

  async function load() {
    setLoading(true);
    const { data } = await supabase
      .from("reviews")
      .select("id, user_id, rating, content, created_at")
      .eq("approved", true)
      .order("created_at", { ascending: false })
      .limit(30);
    const rows = (data as any[]) ?? [];
    const ids = Array.from(new Set(rows.map((r) => r.user_id)));
    let profileMap: Record<string, { username: string | null }> = {};
    if (ids.length) {
      const { data: profs } = await supabase
        .from("profiles")
        .select("id, username")
        .in("id", ids);
      profileMap = Object.fromEntries(
        (profs ?? []).map((p: any) => [p.id, { username: p.username }]),
      );
    }
    setReviews(rows.map((r) => ({ ...r, profiles: profileMap[r.user_id] ?? null })));
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  const avg = useMemo(
    () =>
      reviews.length
        ? (reviews.reduce((a, b) => a + b.rating, 0) / reviews.length).toFixed(1)
        : "—",
    [reviews],
  );

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    if (content.trim().length < 10) {
      toast.error("Review must be at least 10 characters.");
      return;
    }
    setBusy(true);
    const { error } = await supabase
      .from("reviews")
      .insert({ user_id: user.id, rating, content: content.trim() });
    setBusy(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Review posted.");
    setContent("");
    setRating(5);
    load();
  }

  return (
    <section id="reviews" className="relative py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-10 h-96 w-[60rem] -translate-x-1/2 rounded-full bg-[oklch(0.55_0.24_22/0.15)] blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Community Voice
            </div>
            <h2 className="text-4xl font-bold sm:text-5xl">
              <span className="text-gradient">Reviews from the Astra</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Real reviews from real players. Sign in to post your own.
            </p>
          </div>
          <div className="glass-strong border-gradient rounded-2xl px-5 py-3">
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Average</div>
            <div className="flex items-center gap-2">
              <span className="font-display text-2xl text-foreground">{avg}</span>
              <Stars value={Math.round(Number(avg) || 0)} />
              <span className="ml-2 text-xs text-muted-foreground">({reviews.length})</span>
            </div>
          </div>
        </div>

        {/* Submit */}
        <div className="mb-10 glass-strong border-gradient rounded-2xl p-6">
          {user ? (
            <form onSubmit={submit} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-sm text-muted-foreground">Your rating</div>
                <Stars value={rating} onChange={setRating} />
              </div>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                rows={3}
                maxLength={1000}
                placeholder="Share your experience on AstraMC…"
                className="w-full resize-none rounded-xl bg-white/5 p-3 text-sm text-foreground ring-1 ring-white/10 outline-none focus:ring-[oklch(0.62_0.22_300/0.6)]"
              />
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{content.length}/1000</span>
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-2 rounded-xl bg-astral px-4 py-2 text-sm font-medium text-primary-foreground shadow-[0_0_30px_-10px_oklch(0.62_0.22_300/0.9)] transition hover:scale-[1.03] disabled:opacity-60"
                >
                  <Send className="h-3.5 w-3.5" />
                  {busy ? "Posting…" : "Post Review"}
                </button>
              </div>
            </form>
          ) : (
            <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
              <p className="text-sm text-muted-foreground">
                Sign in to post a review and join the conversation.
              </p>
              <Link
                to="/login"
                className="inline-flex items-center rounded-xl bg-astral px-4 py-2 text-sm font-medium text-primary-foreground shadow-[0_0_30px_-10px_oklch(0.62_0.22_300/0.9)]"
              >
                Sign In
              </Link>
            </div>
          )}
        </div>

        {loading ? (
          <div className="text-center text-sm text-muted-foreground">Loading reviews…</div>
        ) : reviews.length === 0 ? (
          <div className="glass border-gradient rounded-2xl p-10 text-center text-sm text-muted-foreground">
            No reviews yet. Be the first to write one.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <motion.article
                key={r.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: Math.min(i * 0.04, 0.4) }}
                className="group glass-strong border-gradient relative overflow-hidden rounded-2xl p-6"
              >
                <Quote className="absolute -right-2 -top-2 h-20 w-20 text-white/[0.04]" />
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.5)] to-[oklch(0.55_0.24_22/0.4)] font-display text-sm text-foreground ring-1 ring-white/10">
                    {(r.profiles?.username ?? "A")[0].toUpperCase()}
                  </div>
                  <div>
                    <div className="font-display text-sm text-foreground">
                      {r.profiles?.username ?? "Astra Player"}
                    </div>
                    <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                      {new Date(r.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>
                <div className="mt-3">
                  <Stars value={r.rating} />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85">{r.content}</p>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
