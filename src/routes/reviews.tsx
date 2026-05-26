import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Star, Send, AlertCircle } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import { Link } from "@tanstack/react-router";
import { PageLayout, PageHero } from "@/components/PageLayout";

export const Route = createFileRoute("/reviews")({
  head: () => ({ meta: [{ title: "Reviews — AstraMC" }, { name: "description", content: "Read and post reviews for AstraMC Lifesteal SMP." }] }),
  component: ReviewsPage,
});

function StarRating({ value, onChange, readonly = false }: { value: number; onChange?: (v: number) => void; readonly?: boolean }) {
  const [hover, setHover] = useState(0);
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button key={star} type="button" disabled={readonly}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => !readonly && setHover(star)}
          onMouseLeave={() => !readonly && setHover(0)}
          className={`transition-transform ${!readonly ? "hover:scale-110 cursor-pointer" : "cursor-default"}`}>
          <Star className={`h-5 w-5 transition-colors ${star <= (hover || value) ? "text-yellow-400 fill-yellow-400" : "text-muted-foreground"}`} />
        </button>
      ))}
    </div>
  );
}

function ReviewsPage() {
  const { user } = useAuth();
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [profiles, setProfiles] = useState<Record<string, any>>({});
  const [rating, setRating] = useState(5);
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [userReview, setUserReview] = useState<any>(null);

  async function loadReviews() {
    const { data } = await supabase
      .from("reviews")
      .select("*")
      .eq("approved", true)
      .order("created_at", { ascending: false });
    setReviews(data ?? []);
    if (data?.length) {
      const ids = [...new Set(data.map((r) => r.user_id))];
      const { data: profs } = await supabase.from("profiles").select("id,username,avatar_url").in("id", ids);
      const map: Record<string, any> = {};
      profs?.forEach((p) => { map[p.id] = p; });
      setProfiles(map);
    }
    setLoading(false);
  }

  useEffect(() => {
    loadReviews();
  }, []);

  useEffect(() => {
    if (user) {
      supabase.from("reviews").select("*").eq("user_id", user.id).maybeSingle().then(({ data }) => setUserReview(data));
    }
  }, [user]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    if (content.trim().length < 10) { toast.error("Review must be at least 10 characters."); return; }
    setSubmitting(true);
    const { error } = await supabase.from("reviews").insert({ user_id: user.id, rating, content: content.trim() });
    if (error) { toast.error(error.message); }
    else {
      toast.success("Review submitted! Thank you.");
      setContent(""); setRating(5);
      loadReviews();
      setUserReview({ content, rating });
    }
    setSubmitting(false);
  }

  const avgRating = reviews.length ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1) : null;
  const ratingCounts = [5, 4, 3, 2, 1].map((star) => ({ star, count: reviews.filter((r) => r.rating === star).length }));

  return (
    <PageLayout>
      <PageHero badge="Community" title="Player Reviews" subtitle="Real reviews from real players. No fake testimonials — only genuine community feedback." />

      <section className="py-8 px-6 pb-24">
        <div className="mx-auto max-w-4xl">
          {/* Stats */}
          {reviews.length > 0 && (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              className="glass-strong border-gradient rounded-2xl p-6 mb-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="text-center md:text-left">
                  <div className="font-display text-6xl text-gradient mb-1">{avgRating}</div>
                  <StarRating value={Math.round(Number(avgRating))} readonly />
                  <div className="mt-2 text-sm text-muted-foreground">{reviews.length} {reviews.length === 1 ? "review" : "reviews"}</div>
                </div>
                <div className="space-y-2">
                  {ratingCounts.map(({ star, count }) => (
                    <div key={star} className="flex items-center gap-3">
                      <span className="text-xs text-muted-foreground w-4 text-right">{star}</span>
                      <Star className="h-3.5 w-3.5 text-yellow-400 fill-yellow-400 shrink-0" />
                      <div className="flex-1 h-2 rounded-full bg-white/5 overflow-hidden">
                        <div className="h-full rounded-full bg-gradient-to-r from-yellow-400/60 to-yellow-400/40 transition-all duration-500"
                          style={{ width: reviews.length ? `${(count / reviews.length) * 100}%` : "0%" }} />
                      </div>
                      <span className="text-xs text-muted-foreground w-6">{count}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Write Review */}
          {user ? (
            userReview ? (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="glass border-gradient rounded-2xl p-5 mb-8 flex items-start gap-3">
                <AlertCircle className="h-5 w-5 text-muted-foreground shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm text-foreground font-medium mb-1">You've already submitted a review</div>
                  <div className="text-xs text-muted-foreground">Your review is live and visible to everyone. Thank you for sharing your experience!</div>
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                className="glass-strong border-gradient rounded-2xl p-6 mb-8">
                <h2 className="font-display text-lg text-foreground mb-5">Write a Review</h2>
                <form onSubmit={submit} className="space-y-4">
                  <div>
                    <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground block mb-2">Your Rating</label>
                    <StarRating value={rating} onChange={setRating} />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground block mb-2">Your Review</label>
                    <textarea value={content} onChange={(e) => setContent(e.target.value)} maxLength={1000} rows={4}
                      placeholder="Share your experience on AstraMC…"
                      className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-foreground ring-1 ring-white/10 outline-none transition focus:ring-[oklch(0.62_0.22_300/0.6)] resize-none" />
                    <div className="text-right text-xs text-muted-foreground mt-1">{content.length}/1000</div>
                  </div>
                  <button type="submit" disabled={submitting || content.trim().length < 10}
                    className="inline-flex items-center gap-2 rounded-xl bg-astral px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[0_0_30px_-10px_oklch(0.62_0.22_300/0.8)] hover:scale-[1.02] transition-all disabled:opacity-50 disabled:cursor-not-allowed">
                    <Send className="h-4 w-4" /> {submitting ? "Submitting…" : "Submit Review"}
                  </button>
                </form>
              </motion.div>
            )
          ) : (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className="glass border-gradient rounded-2xl p-6 mb-8 text-center">
              <p className="text-muted-foreground text-sm mb-4">Sign in to share your experience with the community.</p>
              <Link to="/login" className="inline-flex items-center gap-2 rounded-xl bg-astral px-5 py-2.5 text-sm font-medium text-primary-foreground hover:scale-[1.02] transition-transform shadow-[0_0_25px_-10px_oklch(0.62_0.22_300/0.8)]">
                Sign In to Review
              </Link>
            </motion.div>
          )}

          {/* Reviews List */}
          {loading ? (
            <div className="space-y-3">
              {Array.from({ length: 4 }).map((_, i) => <div key={i} className="glass rounded-2xl p-5 animate-pulse h-24" />)}
            </div>
          ) : reviews.length === 0 ? (
            <div className="text-center py-16 text-muted-foreground">
              <Star className="h-10 w-10 mx-auto mb-3 opacity-30" />
              <p>No reviews yet. Be the first to share your experience!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {reviews.map((review, i) => {
                const profile = profiles[review.user_id];
                const username = profile?.username ?? "Anonymous Player";
                const initial = username[0]?.toUpperCase() ?? "A";
                return (
                  <motion.div key={review.id} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                    className="glass border-gradient rounded-2xl p-5">
                    <div className="flex items-start gap-4">
                      <div className="shrink-0 h-10 w-10 rounded-xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.4)] to-[oklch(0.55_0.24_22/0.3)] flex items-center justify-center ring-1 ring-white/10">
                        {profile?.avatar_url ? (
                          <img src={profile.avatar_url} alt={username} className="h-full w-full rounded-xl object-cover" />
                        ) : (
                          <span className="font-display text-sm text-foreground">{initial}</span>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 flex-wrap mb-2">
                          <div>
                            <span className="font-display text-sm text-foreground">{username}</span>
                            <span className="ml-2 text-xs text-muted-foreground">{new Date(review.created_at).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</span>
                          </div>
                          <StarRating value={review.rating} readonly />
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">{review.content}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </PageLayout>
  );
}
