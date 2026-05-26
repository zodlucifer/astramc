import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Flag, AlertCircle, Send, Clock, CheckCircle, XCircle, Eye } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import { PageLayout, PageHero } from "@/components/PageLayout";

export const Route = createFileRoute("/report")({
  head: () => ({ meta: [{ title: "Report a Player — AstraMC" }, { name: "description", content: "Report rule-breaking players on AstraMC." }] }),
  component: ReportPage,
});

const CATEGORIES = ["Hacking / Cheating", "Combat Logging", "Bug Exploitation", "Harassment / Hate Speech", "Spam", "Scamming", "Griefing", "Other"];

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  pending: { label: "Pending Review", color: "text-yellow-300 bg-yellow-500/10 ring-yellow-400/20", icon: Clock },
  reviewing: { label: "Under Review", color: "text-blue-300 bg-blue-500/10 ring-blue-400/20", icon: Eye },
  resolved: { label: "Resolved", color: "text-green-300 bg-green-500/10 ring-green-400/20", icon: CheckCircle },
  rejected: { label: "Rejected", color: "text-red-300 bg-red-500/10 ring-red-400/20", icon: XCircle },
};

function ReportPage() {
  const { user } = useAuth();
  const [reportedPlayer, setReportedPlayer] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [evidenceUrl, setEvidenceUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [recentReports, setRecentReports] = useState<any[]>([]);
  const [myReports, setMyReports] = useState<any[]>([]);
  const [loadingReports, setLoadingReports] = useState(true);

  useEffect(() => {
    // Load recent reports (public: show reported player name, category, status, date — no private details)
    supabase
      .from("reports")
      .select("id,reported_player,category,status,created_at")
      .in("status", ["resolved"])
      .order("created_at", { ascending: false })
      .limit(10)
      .then(({ data }) => {
        setRecentReports(data ?? []);
        setLoadingReports(false);
      });
  }, []);

  useEffect(() => {
    if (user) {
      supabase.from("reports").select("*").eq("user_id", user.id).order("created_at", { ascending: false }).then(({ data }) => setMyReports(data ?? []));
    }
  }, [user]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    if (!category) { toast.error("Please select a category."); return; }
    if (description.trim().length < 20) { toast.error("Description must be at least 20 characters."); return; }
    setSubmitting(true);
    const { error } = await supabase.from("reports").insert({
      user_id: user.id,
      reported_player: reportedPlayer.trim(),
      category,
      description: description.trim(),
      evidence_url: evidenceUrl.trim() || null,
    });
    if (error) { toast.error(error.message); }
    else {
      toast.success("Report submitted. Our staff will review it within 48 hours.");
      setReportedPlayer(""); setCategory(""); setDescription(""); setEvidenceUrl("");
      if (user) {
        const { data } = await supabase.from("reports").select("*").eq("user_id", user.id).order("created_at", { ascending: false });
        setMyReports(data ?? []);
      }
    }
    setSubmitting(false);
  }

  return (
    <PageLayout>
      <PageHero badge="Support" title="Report a Player" subtitle="Help keep AstraMC fair. Submit a report with evidence and our staff will review it within 48 hours." />

      <section className="py-8 px-6 pb-24">
        <div className="mx-auto max-w-4xl">
          {!user ? (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              className="glass-strong border-gradient rounded-2xl p-8 text-center mb-10">
              <Flag className="h-10 w-10 text-muted-foreground mx-auto mb-4 opacity-50" />
              <h2 className="font-display text-xl text-foreground mb-3">Sign In Required</h2>
              <p className="text-muted-foreground text-sm mb-5">You must be signed in to submit a report. This helps us track and follow up on reports.</p>
              <Link to="/login" className="inline-flex items-center gap-2 rounded-xl bg-astral px-5 py-3 text-sm font-medium text-primary-foreground hover:scale-[1.02] transition-transform shadow-[0_0_25px_-10px_oklch(0.62_0.22_300/0.8)]">
                Sign In to Report
              </Link>
            </motion.div>
          ) : (
            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              className="glass-strong border-gradient rounded-2xl p-6 mb-10">
              <h2 className="font-display text-lg text-foreground mb-5 flex items-center gap-2">
                <Flag className="h-5 w-5" /> Submit a Report
              </h2>
              <form onSubmit={submit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground block mb-2">Player's In-Game Name *</label>
                    <input value={reportedPlayer} onChange={(e) => setReportedPlayer(e.target.value)} required minLength={2} maxLength={50}
                      placeholder="ExactPlayerName" className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-foreground ring-1 ring-white/10 outline-none transition focus:ring-[oklch(0.62_0.22_300/0.6)]" />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground block mb-2">Report Category *</label>
                    <select value={category} onChange={(e) => setCategory(e.target.value)} required
                      className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-foreground ring-1 ring-white/10 outline-none transition focus:ring-[oklch(0.62_0.22_300/0.6)] bg-background">
                      <option value="">Select category…</option>
                      {CATEGORIES.map((c) => <option key={c} value={c} className="bg-background">{c}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground block mb-2">Description *</label>
                  <textarea value={description} onChange={(e) => setDescription(e.target.value)} required minLength={20} maxLength={2000} rows={5}
                    placeholder="Describe exactly what happened, when it occurred, and any witnesses. The more detail you provide, the faster we can act."
                    className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-foreground ring-1 ring-white/10 outline-none transition focus:ring-[oklch(0.62_0.22_300/0.6)] resize-none" />
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Min. 20 characters</span>
                    <span>{description.length}/2000</span>
                  </div>
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground block mb-2">Evidence URL (optional)</label>
                  <input value={evidenceUrl} onChange={(e) => setEvidenceUrl(e.target.value)} type="url"
                    placeholder="https://imgur.com/... or YouTube link"
                    className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-foreground ring-1 ring-white/10 outline-none transition focus:ring-[oklch(0.62_0.22_300/0.6)]" />
                  <p className="text-xs text-muted-foreground mt-1">Link to a screenshot, video, or other evidence. Imgur, YouTube, and Discord links are accepted.</p>
                </div>
                <div className="flex items-center gap-3 rounded-xl bg-yellow-500/5 px-4 py-3 ring-1 ring-yellow-400/10">
                  <AlertCircle className="h-4 w-4 text-yellow-400 shrink-0" />
                  <p className="text-xs text-muted-foreground">False reports may result in your account being penalized. Only submit reports for genuine rule violations.</p>
                </div>
                <button type="submit" disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-astral px-5 py-3 text-sm font-medium text-primary-foreground shadow-[0_0_30px_-10px_oklch(0.62_0.22_300/0.8)] hover:scale-[1.02] transition-all disabled:opacity-50">
                  <Send className="h-4 w-4" /> {submitting ? "Submitting…" : "Submit Report"}
                </button>
              </form>
            </motion.div>
          )}

          {/* My Reports */}
          {user && myReports.length > 0 && (
            <div className="mb-10">
              <h2 className="font-display text-lg text-foreground mb-4">My Reports</h2>
              <div className="space-y-2">
                {myReports.map((r) => {
                  const cfg = statusConfig[r.status] ?? statusConfig.pending;
                  const Icon = cfg.icon;
                  return (
                    <motion.div key={r.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                      className="glass rounded-xl px-5 py-4 flex items-center gap-4">
                      <div className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs ring-1 ${cfg.color}`}>
                        <Icon className="h-3 w-3" /> {cfg.label}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="font-display text-sm text-foreground">{r.reported_player}</span>
                        <span className="ml-2 text-xs text-muted-foreground">· {r.category}</span>
                      </div>
                      <span className="text-xs text-muted-foreground shrink-0">{new Date(r.created_at).toLocaleDateString()}</span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Recently Resolved Reports */}
          <div>
            <h2 className="font-display text-lg text-foreground mb-2">Recently Resolved Reports</h2>
            <p className="text-xs text-muted-foreground mb-5">Showing publicly resolved reports as evidence of active moderation.</p>
            {loadingReports ? (
              <div className="space-y-2">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="glass rounded-xl p-4 animate-pulse h-12" />)}</div>
            ) : recentReports.length === 0 ? (
              <div className="glass rounded-2xl p-8 text-center text-muted-foreground text-sm">No resolved reports to display yet.</div>
            ) : (
              <div className="space-y-2">
                {recentReports.map((r, i) => {
                  const cfg = statusConfig[r.status] ?? statusConfig.resolved;
                  const Icon = cfg.icon;
                  return (
                    <motion.div key={r.id} initial={{ opacity: 0, y: 5 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }}
                      className="glass rounded-xl px-5 py-3.5 flex items-center gap-4">
                      <div className={`shrink-0 inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs ring-1 ${cfg.color}`}>
                        <Icon className="h-3 w-3" /> {cfg.label}
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="font-display text-sm text-foreground">{r.reported_player}</span>
                        <span className="ml-2 text-xs text-muted-foreground">· {r.category}</span>
                      </div>
                      <span className="text-xs text-muted-foreground shrink-0">{new Date(r.created_at).toLocaleDateString()}</span>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
