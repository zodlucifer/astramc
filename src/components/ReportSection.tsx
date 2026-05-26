import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { Link } from "@tanstack/react-router";
import { AlertTriangle, Image as ImageIcon, Send, ShieldAlert } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";

const categories = [
  "Cheating / Hacks",
  "Griefing",
  "Chat Abuse",
  "Exploiting",
  "Team Toxicity",
  "Other",
];

export function ReportSection() {
  const { user } = useAuth();
  const [player, setPlayer] = useState("");
  const [category, setCategory] = useState(categories[0]);
  const [description, setDescription] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!user) return;
    if (description.trim().length < 20) {
      toast.error("Please provide more detail (min 20 chars).");
      return;
    }
    setBusy(true);
    try {
      let evidence_url: string | null = null;
      if (file) {
        const path = `${user.id}/${Date.now()}-${file.name.replace(/[^\w.-]/g, "_")}`;
        const { error: upErr } = await supabase.storage
          .from("report-evidence")
          .upload(path, file, { upsert: false });
        if (upErr) throw upErr;
        const { data } = supabase.storage.from("report-evidence").getPublicUrl(path);
        evidence_url = data.publicUrl;
      }
      const { error } = await supabase.from("reports").insert({
        user_id: user.id,
        reported_player: player.trim(),
        category,
        description: description.trim(),
        evidence_url,
      });
      if (error) throw error;
      toast.success("Report submitted. Staff will review it shortly.");
      setPlayer("");
      setDescription("");
      setFile(null);
    } catch (err: any) {
      toast.error(err.message ?? "Failed to submit report.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section id="report" className="relative py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-10 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-[oklch(0.55_0.24_22/0.18)] blur-[140px]" />
      </div>
      <div className="mx-auto max-w-4xl px-6">
        <div className="mb-10 text-center">
          <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Player Safety
          </div>
          <h2 className="text-4xl font-bold sm:text-5xl">
            <span className="text-gradient">Report a Player</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Submit evidence-backed reports. Staff reviews every submission within 24 hours.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-strong border-gradient rounded-3xl p-8"
        >
          {!user ? (
            <div className="flex flex-col items-center gap-4 py-8 text-center">
              <ShieldAlert className="h-10 w-10 text-[oklch(0.62_0.22_300)]" />
              <p className="text-muted-foreground">You must be signed in to submit a report.</p>
              <Link
                to="/login"
                className="inline-flex items-center rounded-xl bg-astral px-5 py-2.5 text-sm font-medium text-primary-foreground"
              >
                Sign In
              </Link>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                    Reported Player
                  </label>
                  <input
                    required
                    value={player}
                    onChange={(e) => setPlayer(e.target.value)}
                    maxLength={50}
                    placeholder="Minecraft username"
                    className="mt-1 w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-foreground ring-1 ring-white/10 outline-none focus:ring-[oklch(0.62_0.22_300/0.6)]"
                  />
                </div>
                <div>
                  <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="mt-1 w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-foreground ring-1 ring-white/10 outline-none focus:ring-[oklch(0.62_0.22_300/0.6)]"
                  >
                    {categories.map((c) => (
                      <option key={c} value={c} className="bg-background">
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  Description
                </label>
                <textarea
                  required
                  rows={5}
                  minLength={20}
                  maxLength={2000}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe what happened, when, and any witnesses…"
                  className="mt-1 w-full resize-none rounded-xl bg-white/5 p-3 text-sm text-foreground ring-1 ring-white/10 outline-none focus:ring-[oklch(0.62_0.22_300/0.6)]"
                />
                <div className="mt-1 text-right text-xs text-muted-foreground">
                  {description.length}/2000
                </div>
              </div>

              <div>
                <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground">
                  Evidence (optional image)
                </label>
                <label className="mt-1 flex cursor-pointer items-center justify-between rounded-xl bg-white/5 px-4 py-3 ring-1 ring-white/10 hover:bg-white/[0.07]">
                  <span className="inline-flex items-center gap-2 text-sm text-foreground/85">
                    <ImageIcon className="h-4 w-4" />
                    {file ? file.name : "Upload screenshot"}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/5 pt-5">
                <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  False reports may result in punishment.
                </div>
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center gap-2 rounded-xl bg-astral px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-[0_0_30px_-10px_oklch(0.62_0.22_300/0.9)] transition hover:scale-[1.03] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {busy ? "Submitting…" : "Submit Report"}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
