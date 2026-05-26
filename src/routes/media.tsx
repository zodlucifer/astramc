import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Video, Star, Tv, Mic, Users, ChevronRight, CheckCircle, Send } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { toast } from "sonner";
import { PageLayout, PageHero } from "@/components/PageLayout";

export const Route = createFileRoute("/media")({
  head: () => ({ meta: [{ title: "Media Program — AstraMC" }, { name: "description", content: "Apply for AstraMC Media or Media+ rank as a content creator." }] }),
  component: MediaPage,
});

const mediaPerks = [
  "Exclusive Media rank in-game and on Discord",
  "Access to the Content SMP (invite-only creator realm)",
  "Early access to new features and updates",
  "Custom creator prefix in-game chat",
  "Dedicated creator support channel",
  "Monthly creator event invitations",
];

const mediaPlusPerks = [
  "Everything in Media rank",
  "Permanent Media+ tag across all platforms",
  "Priority support and dedicated account manager",
  "Exclusive Media+ realm access",
  "Custom in-game cosmetics for your audience",
  "Direct partnership discussions with the team",
  "Revenue share on content promotion",
];

const requirements = [
  { rank: "Media", platform: "YouTube", req: "500+ subscribers, regular Minecraft content" },
  { rank: "Media", platform: "Twitch", req: "Average 10+ concurrent viewers, regular streams" },
  { rank: "Media", platform: "TikTok", req: "2,000+ followers, Minecraft gaming content" },
  { rank: "Media+", platform: "YouTube", req: "5,000+ subscribers, AstraMC-focused content" },
  { rank: "Media+", platform: "Twitch", req: "Average 50+ concurrent viewers" },
];

function MediaPage() {
  const { user } = useAuth();
  const [creators, setCreators] = useState<any[]>([]);
  const [applicationType, setApplicationType] = useState<"media" | "media_plus">("media");
  const [platform, setPlatform] = useState("");
  const [channelUrl, setChannelUrl] = useState("");
  const [followers, setFollowers] = useState("");
  const [experience, setExperience] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [myApp, setMyApp] = useState<any | null>(null);

  useEffect(() => {
    supabase.from("featured_creators").select("*").eq("published", true).order("display_order").then(({ data }) => setCreators(data ?? []));
    if (user) {
      supabase.from("applications").select("*").eq("user_id", user.id).in("application_type", ["media", "media_plus"]).order("created_at", { ascending: false }).maybeSingle().then(({ data }) => setMyApp(data));
    }
  }, [user]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!user) return;
    if (!platform) { toast.error("Please select a platform."); return; }
    if (experience.trim().length < 20) { toast.error("Please provide more detail about your channel/experience."); return; }
    setSubmitting(true);
    const { error } = await supabase.from("applications").insert({
      user_id: user.id,
      application_type: applicationType,
      platform,
      channel_url: channelUrl.trim() || null,
      followers: parseInt(followers) || null,
      experience: experience.trim(),
    });
    if (error) { toast.error(error.message); }
    else {
      toast.success("Application submitted! We'll review it within 7 days.");
      const { data } = await supabase.from("applications").select("*").eq("user_id", user.id).in("application_type", ["media", "media_plus"]).order("created_at", { ascending: false }).maybeSingle();
      setMyApp(data);
    }
    setSubmitting(false);
  }

  return (
    <PageLayout>
      <PageHero badge="Creator Program" title="Media & Creator Ranks" subtitle="AstraMC supports content creators with exclusive ranks, resources, and a dedicated creator SMP." />

      <section className="py-8 px-6 pb-24">
        <div className="mx-auto max-w-5xl">
          {/* Rank Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14">
            {/* Media */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="glass-strong border-gradient rounded-3xl p-7">
              <div className="flex items-center gap-3 mb-5">
                <div className="h-12 w-12 rounded-xl bg-[oklch(0.62_0.22_300/0.2)] flex items-center justify-center ring-1 ring-[oklch(0.62_0.22_300/0.4)]">
                  <Video className="h-6 w-6 text-foreground/80" />
                </div>
                <div>
                  <h2 className="font-display text-xl text-foreground">Media Rank</h2>
                  <div className="text-xs text-muted-foreground">For emerging creators</div>
                </div>
              </div>
              <ul className="space-y-2.5 mb-6">
                {mediaPerks.map((perk) => (
                  <li key={perk} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-green-400 shrink-0 mt-0.5" /> {perk}
                  </li>
                ))}
              </ul>
              <div className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/5">
                <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">Requirements</div>
                <ul className="space-y-1">
                  {requirements.filter(r => r.rank === "Media").map((r) => (
                    <li key={r.platform} className="text-xs text-foreground/70">
                      <span className="text-foreground/90">{r.platform}:</span> {r.req}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>

            {/* Media+ */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="glass-strong border-gradient rounded-3xl p-7 relative overflow-hidden">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[oklch(0.58_0.24_22/0.08)] to-transparent" />
              <div className="pointer-events-none absolute top-0 right-0 px-3 py-1 rounded-bl-xl rounded-tr-2xl text-[10px] uppercase tracking-[0.2em] bg-ember text-primary-foreground">
                Partner
              </div>
              <div className="relative">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-12 w-12 rounded-xl bg-[oklch(0.58_0.24_22/0.2)] flex items-center justify-center ring-1 ring-[oklch(0.58_0.24_22/0.4)]">
                    <Star className="h-6 w-6 text-foreground/80" />
                  </div>
                  <div>
                    <h2 className="font-display text-xl text-foreground">Media+ Rank</h2>
                    <div className="text-xs text-muted-foreground">For established creators</div>
                  </div>
                </div>
                <ul className="space-y-2.5 mb-6">
                  {mediaPlusPerks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle className="h-4 w-4 text-yellow-400 shrink-0 mt-0.5" /> {perk}
                    </li>
                  ))}
                </ul>
                <div className="rounded-xl bg-white/[0.03] p-4 ring-1 ring-white/5">
                  <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-2">Requirements</div>
                  <ul className="space-y-1">
                    {requirements.filter(r => r.rank === "Media+").map((r) => (
                      <li key={r.platform} className="text-xs text-foreground/70">
                        <span className="text-foreground/90">{r.platform}:</span> {r.req}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Content SMP */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="glass-strong border-gradient rounded-3xl p-8 mb-14 relative overflow-hidden">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[oklch(0.5_0.22_300/0.06)] to-[oklch(0.55_0.24_22/0.04)]" />
            <div className="relative flex flex-col md:flex-row items-center md:items-start gap-6">
              <div className="shrink-0 h-16 w-16 rounded-2xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.4)] to-[oklch(0.55_0.24_22/0.3)] flex items-center justify-center ring-1 ring-white/15">
                <Tv className="h-8 w-8 text-foreground" />
              </div>
              <div className="text-center md:text-left">
                <h2 className="font-display text-2xl text-foreground mb-3">Content SMP</h2>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4 max-w-lg">
                  An exclusive, invite-only Lifesteal realm for AstraMC content creators. Collaborate, compete, and create unforgettable content with the best creators on the network. Access is granted after receiving Media rank.
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                  {["Private Realm", "Creator-Only PvP", "Collaboration Events", "Content Tools", "Recording Assistance"].map((tag) => (
                    <span key={tag} className="rounded-lg bg-white/5 px-3 py-1.5 text-xs text-foreground/70 ring-1 ring-white/10">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Featured Creators */}
          {creators.length > 0 && (
            <div className="mb-14">
              <h2 className="font-display text-2xl text-foreground mb-6 text-center">Featured Creators</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {creators.map((c, i) => (
                  <motion.a key={c.id} href={c.url ?? "#"} target={c.url ? "_blank" : undefined} rel="noreferrer"
                    initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }}
                    className="glass border-gradient rounded-2xl p-4 text-center hover:bg-white/[0.04] transition-colors group">
                    <div className="h-14 w-14 rounded-xl mx-auto mb-3 bg-gradient-to-br from-[oklch(0.5_0.22_300/0.3)] to-[oklch(0.55_0.24_22/0.2)] ring-1 ring-white/10 overflow-hidden">
                      {c.avatar_url ? (
                        <img src={c.avatar_url} alt={c.name} className="h-full w-full object-cover" />
                      ) : (
                        <div className="h-full w-full flex items-center justify-center font-display text-lg text-foreground">{c.name[0]}</div>
                      )}
                    </div>
                    <div className="font-display text-sm text-foreground mb-0.5">{c.name}</div>
                    {c.platform && <div className="text-xs text-muted-foreground">{c.platform}</div>}
                    {c.followers && <div className="text-xs text-muted-foreground">{c.followers} followers</div>}
                    {c.rank && <div className="mt-2 inline-flex rounded-full bg-astral/20 px-2 py-0.5 text-[10px] text-foreground/70 ring-1 ring-white/10">{c.rank}</div>}
                  </motion.a>
                ))}
              </div>
            </div>
          )}

          {/* Application Form */}
          <div id="apply">
            <h2 className="font-display text-2xl text-foreground mb-6 text-center">Apply for Media Rank</h2>
            {!user ? (
              <div className="glass-strong border-gradient rounded-2xl p-8 text-center">
                <Users className="h-10 w-10 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-muted-foreground text-sm mb-5">You must be signed in to apply for a media rank.</p>
                <Link to="/login" className="inline-flex items-center gap-2 rounded-xl bg-astral px-5 py-3 text-sm font-medium text-primary-foreground hover:scale-[1.02] transition-transform shadow-[0_0_25px_-10px_oklch(0.62_0.22_300/0.8)]">
                  Sign In to Apply
                </Link>
              </div>
            ) : myApp ? (
              <div className="glass-strong border-gradient rounded-2xl p-8 text-center">
                <CheckCircle className="h-10 w-10 text-green-400 mx-auto mb-4" />
                <h3 className="font-display text-lg text-foreground mb-2">Application Submitted</h3>
                <p className="text-muted-foreground text-sm mb-2">Your {myApp.application_type.replace("_", "+")} application is currently: <span className="text-foreground font-medium">{myApp.status}</span></p>
                <p className="text-xs text-muted-foreground">We review applications within 7 days. Join our Discord for updates.</p>
              </div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                className="glass-strong border-gradient rounded-2xl p-6">
                <form onSubmit={submit} className="space-y-5">
                  <div>
                    <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground block mb-2">Rank Applying For</label>
                    <div className="flex gap-3">
                      {(["media", "media_plus"] as const).map((type) => (
                        <button key={type} type="button" onClick={() => setApplicationType(type)}
                          className={`flex-1 rounded-xl px-4 py-3 text-sm transition-all ${applicationType === type ? "bg-astral text-primary-foreground shadow-[0_0_20px_-8px_oklch(0.62_0.22_300/0.8)]" : "glass text-muted-foreground hover:text-foreground"}`}>
                          {type === "media" ? "Media" : "Media+"}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground block mb-2">Platform *</label>
                      <select value={platform} onChange={(e) => setPlatform(e.target.value)} required
                        className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-foreground ring-1 ring-white/10 outline-none transition focus:ring-[oklch(0.62_0.22_300/0.6)] bg-background">
                        <option value="">Select platform…</option>
                        {["YouTube", "Twitch", "TikTok", "Other"].map((p) => <option key={p} value={p} className="bg-background">{p}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground block mb-2">Followers / Subscribers</label>
                      <input type="number" value={followers} onChange={(e) => setFollowers(e.target.value)} min={0} placeholder="e.g. 1500"
                        className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-foreground ring-1 ring-white/10 outline-none transition focus:ring-[oklch(0.62_0.22_300/0.6)]" />
                    </div>
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground block mb-2">Channel / Profile URL</label>
                    <input type="url" value={channelUrl} onChange={(e) => setChannelUrl(e.target.value)} placeholder="https://youtube.com/@yourchannel"
                      className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-foreground ring-1 ring-white/10 outline-none transition focus:ring-[oklch(0.62_0.22_300/0.6)]" />
                  </div>
                  <div>
                    <label className="text-xs uppercase tracking-[0.25em] text-muted-foreground block mb-2">Tell Us About Your Content *</label>
                    <textarea value={experience} onChange={(e) => setExperience(e.target.value)} required rows={4} minLength={20} maxLength={1000}
                      placeholder="Describe your channel, content style, posting frequency, and why you'd like to partner with AstraMC…"
                      className="w-full rounded-xl bg-white/5 px-4 py-3 text-sm text-foreground ring-1 ring-white/10 outline-none transition focus:ring-[oklch(0.62_0.22_300/0.6)] resize-none" />
                  </div>
                  <button type="submit" disabled={submitting}
                    className="inline-flex items-center gap-2 rounded-xl bg-astral px-5 py-3 text-sm font-medium text-primary-foreground shadow-[0_0_30px_-10px_oklch(0.62_0.22_300/0.8)] hover:scale-[1.02] transition-all disabled:opacity-50">
                    <Send className="h-4 w-4" /> {submitting ? "Submitting…" : "Submit Application"}
                  </button>
                </form>
              </motion.div>
            )}
          </div>
        </div>
      </section>
    </PageLayout>
  );
}
