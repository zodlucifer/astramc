import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import { Shield, Star, Flag, FileText, Trash2 } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — AstraMC" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

function AdminPage() {
  const { user, isAdmin, loading } = useAuth();
  const navigate = useNavigate();
  const [tab, setTab] = useState<"reviews" | "reports" | "applications">("reviews");
  const [reviews, setReviews] = useState<any[]>([]);
  const [reports, setReports] = useState<any[]>([]);
  const [apps, setApps] = useState<any[]>([]);

  useEffect(() => {
    if (!loading && (!user || !isAdmin)) navigate({ to: "/" });
  }, [loading, user, isAdmin, navigate]);

  async function loadAll() {
    const [{ data: r }, { data: rp }, { data: a }] = await Promise.all([
      supabase.from("reviews").select("*").order("created_at", { ascending: false }),
      supabase.from("reports").select("*").order("created_at", { ascending: false }),
      supabase.from("applications").select("*").order("created_at", { ascending: false }),
    ]);
    setReviews(r ?? []);
    setReports(rp ?? []);
    setApps(a ?? []);
  }

  useEffect(() => {
    if (isAdmin) loadAll();
  }, [isAdmin]);

  if (loading || !isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center text-muted-foreground">
        Checking access…
      </div>
    );
  }

  async function deleteReview(id: string) {
    const { error } = await supabase.from("reviews").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Review deleted.");
    loadAll();
  }
  async function setReportStatus(id: string, status: string) {
    const { error } = await supabase.from("reports").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Report updated.");
    loadAll();
  }
  async function setAppStatus(id: string, status: string) {
    const { error } = await supabase.from("applications").update({ status }).eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Application updated.");
    loadAll();
  }

  const tabs = [
    { id: "reviews", label: `Reviews (${reviews.length})`, icon: Star },
    { id: "reports", label: `Reports (${reports.length})`, icon: Flag },
    { id: "applications", label: `Applications (${apps.length})`, icon: FileText },
  ] as const;

  return (
    <div className="min-h-screen bg-background p-6 text-foreground">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-6 w-6 text-[oklch(0.62_0.22_300)]" />
            <h1 className="font-display text-2xl text-gradient">AstraMC Admin</h1>
          </div>
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">
            ← Back to site
          </Link>
        </header>

        <div className="mb-6 flex flex-wrap gap-2">
          {tabs.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm transition ${
                  tab === t.id
                    ? "bg-astral text-primary-foreground"
                    : "glass text-muted-foreground hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {t.label}
              </button>
            );
          })}
        </div>

        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong border-gradient rounded-2xl p-6"
        >
          {tab === "reviews" && (
            <div className="space-y-3">
              {reviews.length === 0 && <p className="text-sm text-muted-foreground">No reviews.</p>}
              {reviews.map((r) => (
                <div key={r.id} className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/5">
                  <div className="flex items-center justify-between">
                    <div className="text-sm text-foreground">
                      ★ {r.rating} · {new Date(r.created_at).toLocaleString()}
                    </div>
                    <button
                      onClick={() => deleteReview(r.id)}
                      className="inline-flex items-center gap-1 rounded-lg bg-red-500/10 px-3 py-1 text-xs text-red-300 ring-1 ring-red-400/20 hover:bg-red-500/20"
                    >
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                  <p className="mt-2 text-sm text-foreground/85">{r.content}</p>
                </div>
              ))}
            </div>
          )}

          {tab === "reports" && (
            <div className="space-y-3">
              {reports.length === 0 && <p className="text-sm text-muted-foreground">No reports.</p>}
              {reports.map((r) => (
                <div key={r.id} className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm">
                      <span className="font-display text-foreground">{r.reported_player}</span>{" "}
                      <span className="text-muted-foreground">· {r.category}</span>
                    </div>
                    <select
                      value={r.status}
                      onChange={(e) => setReportStatus(r.id, e.target.value)}
                      className="rounded-lg bg-white/5 px-3 py-1 text-xs text-foreground ring-1 ring-white/10"
                    >
                      {["pending", "reviewing", "resolved", "rejected"].map((s) => (
                        <option key={s} className="bg-background">{s}</option>
                      ))}
                    </select>
                  </div>
                  <p className="mt-2 text-sm text-foreground/85">{r.description}</p>
                  {r.evidence_url && (
                    <a href={r.evidence_url} target="_blank" rel="noreferrer" className="mt-2 inline-block text-xs text-[oklch(0.62_0.22_300)] underline">
                      View evidence
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {tab === "applications" && (
            <div className="space-y-3">
              {apps.length === 0 && <p className="text-sm text-muted-foreground">No applications.</p>}
              {apps.map((a) => (
                <div key={a.id} className="rounded-xl bg-white/[0.04] p-4 ring-1 ring-white/5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm text-foreground">
                      {a.application_type} · {a.platform ?? "—"} · {a.followers ?? 0} followers
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setAppStatus(a.id, "approved")} className="rounded-lg bg-green-500/10 px-3 py-1 text-xs text-green-300 ring-1 ring-green-400/20">Approve</button>
                      <button onClick={() => setAppStatus(a.id, "rejected")} className="rounded-lg bg-red-500/10 px-3 py-1 text-xs text-red-300 ring-1 ring-red-400/20">Reject</button>
                    </div>
                  </div>
                  {a.channel_url && (
                    <a href={a.channel_url} target="_blank" rel="noreferrer" className="mt-1 block text-xs text-[oklch(0.62_0.22_300)] underline">
                      {a.channel_url}
                    </a>
                  )}
                  <p className="mt-2 text-sm text-foreground/85">{a.experience}</p>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Status: {a.status}</div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
