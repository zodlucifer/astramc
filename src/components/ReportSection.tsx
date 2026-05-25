import { useState } from "react";
import { motion } from "framer-motion";
import { AlertTriangle, Upload, Send, Check, ImageIcon, ShieldAlert } from "lucide-react";
import reportBg from "@/assets/showcase-report.jpg";

const categories = ["Cheating / Hacks", "Chat Abuse", "Griefing", "Exploits", "Staff Issue", "Other"];

export function ReportSection() {
  const [category, setCategory] = useState(categories[0]);
  const [reported, setReported] = useState("");
  const [details, setDetails] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reported.trim() || details.trim().length < 10) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setReported("");
      setDetails("");
      setFile(null);
    }, 2800);
  };

  return (
    <section id="report" className="relative py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/3 top-20 h-96 w-[40rem] rounded-full bg-[oklch(0.55_0.24_22/0.2)] blur-[140px]" />
      </div>

      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <ShieldAlert className="h-3 w-3" /> Safety & Integrity
          </div>
          <h2 className="text-4xl font-bold sm:text-5xl">
            <span className="text-gradient">Submit a Report</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Help us keep AstraMC competitive and fair. Reports are reviewed within 24 hours by senior staff.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="glass-strong border-gradient relative overflow-hidden rounded-[2rem]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-5">
            <div className="relative hidden lg:col-span-2 lg:block">
              <img
                src={reportBg}
                alt="AstraMC report chamber"
                loading="lazy"
                width={1280}
                height={720}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-background/40 to-background/90" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="glass-strong border-gradient rounded-2xl p-5">
                  <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    <AlertTriangle className="h-3 w-3" /> Zero Tolerance
                  </div>
                  <div className="mt-2 font-display text-base text-foreground">
                    Cheaters, racists, and exploiters are removed permanently.
                  </div>
                </div>
              </div>
            </div>

            <form onSubmit={onSubmit} className="relative p-8 sm:p-10 lg:col-span-3">
              <div className="grid grid-cols-1 gap-5">
                <div>
                  <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Category
                  </label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {categories.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setCategory(c)}
                        className={`rounded-xl px-3 py-2 text-xs transition ${
                          category === c
                            ? "bg-astral text-primary-foreground shadow-[0_0_30px_-10px_oklch(0.62_0.22_300/0.9)]"
                            : "glass text-muted-foreground hover:text-foreground"
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="reported" className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Reported Player
                  </label>
                  <input
                    id="reported"
                    value={reported}
                    onChange={(e) => setReported(e.target.value.slice(0, 32))}
                    placeholder="Minecraft username"
                    className="mt-2 w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition focus:border-[oklch(0.62_0.22_300/0.6)] focus:ring-2 focus:ring-[oklch(0.62_0.22_300/0.25)]"
                  />
                </div>

                <div>
                  <label htmlFor="details" className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    What happened?
                  </label>
                  <textarea
                    id="details"
                    value={details}
                    onChange={(e) => setDetails(e.target.value.slice(0, 1000))}
                    rows={5}
                    placeholder="Describe the incident, time, and location in-game…"
                    className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-foreground outline-none transition focus:border-[oklch(0.62_0.22_300/0.6)] focus:ring-2 focus:ring-[oklch(0.62_0.22_300/0.25)]"
                  />
                  <div className="mt-1 text-right text-[10px] text-muted-foreground">
                    {details.length} / 1000
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                    Evidence (optional)
                  </label>
                  <label
                    htmlFor="evidence"
                    className="mt-2 flex cursor-pointer items-center justify-between rounded-xl border border-dashed border-white/15 bg-white/[0.02] px-4 py-4 text-sm text-muted-foreground transition hover:border-[oklch(0.62_0.22_300/0.5)] hover:text-foreground"
                  >
                    <div className="flex items-center gap-3">
                      {file ? <ImageIcon className="h-4 w-4" /> : <Upload className="h-4 w-4" />}
                      <span className="truncate">
                        {file ? file.name : "Click to upload screenshot or video (max 8MB)"}
                      </span>
                    </div>
                    <span className="rounded-lg bg-white/5 px-2 py-1 text-[10px] uppercase tracking-[0.2em]">
                      Browse
                    </span>
                  </label>
                  <input
                    id="evidence"
                    type="file"
                    accept="image/*,video/*"
                    className="hidden"
                    onChange={(e) => {
                      const f = e.target.files?.[0];
                      if (f && f.size <= 8 * 1024 * 1024) setFile(f);
                    }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitted}
                  className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-astral px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-[0_0_60px_-15px_oklch(0.62_0.22_300/0.9)] transition-transform hover:scale-[1.02] disabled:opacity-80"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  {submitted ? (
                    <>
                      <Check className="h-4 w-4" /> Report Submitted
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Report
                    </>
                  )}
                </button>
                <p className="text-center text-[11px] text-muted-foreground">
                  Submitting under category: <span className="text-foreground/80">{category}</span>
                </p>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
