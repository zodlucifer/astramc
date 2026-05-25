import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Bookmark, BookmarkCheck, Star, Quote } from "lucide-react";

type Review = {
  id: string;
  name: string;
  tag: string;
  rating: number;
  text: string;
  date: string;
};

const initial: Review[] = [
  {
    id: "1",
    name: "ObsidianWarden",
    tag: "Nebula · 312d",
    rating: 5,
    text:
      "Best Lifesteal SMP I've played. Combat feels weighty, the economy is real, and staff actually respond. Crates feel fair and events are cinematic.",
    date: "May 18, 2026",
  },
  {
    id: "2",
    name: "EmberlyneVT",
    tag: "Media · 188d",
    rating: 5,
    text:
      "Streamed AstraMC for two months — community is mature, no toxicity in chat, and the spawn build is unreal. Highly recommend for content.",
    date: "Apr 02, 2026",
  },
  {
    id: "3",
    name: "VoidRunner_77",
    tag: "Astral · 96d",
    rating: 4,
    text:
      "Hardcore enough to keep me hooked. Jobs and milestones give long-term goals beyond just PvP. Wish the queue was a bit faster at peak.",
    date: "Mar 27, 2026",
  },
  {
    id: "4",
    name: "PixelMage",
    tag: "Ember · 240d",
    rating: 5,
    text:
      "Smart spawners and AFK rewards mean grinding never feels wasted. The team system makes alliances meaningful — wars get personal fast.",
    date: "Feb 14, 2026",
  },
];

function Stars({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < value ? "fill-[oklch(0.78_0.16_70)] text-[oklch(0.78_0.16_70)]" : "text-white/20"
          }`}
        />
      ))}
    </div>
  );
}

export function ReviewsSection() {
  const [saved, setSaved] = useState<Set<string>>(new Set());
  const [filter, setFilter] = useState<"all" | "saved">("all");

  const list = useMemo(
    () => (filter === "saved" ? initial.filter((r) => saved.has(r.id)) : initial),
    [filter, saved],
  );

  const toggleSave = (id: string) =>
    setSaved((s) => {
      const next = new Set(s);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const avg = (initial.reduce((a, b) => a + b.rating, 0) / initial.length).toFixed(1);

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
              Unfiltered feedback from players, creators, and long-time members.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="glass-strong border-gradient rounded-2xl px-5 py-3">
              <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Average</div>
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl text-foreground">{avg}</span>
                <Stars value={5} />
              </div>
            </div>
            <div className="glass rounded-2xl p-1">
              <button
                onClick={() => setFilter("all")}
                className={`rounded-xl px-3 py-2 text-xs transition ${
                  filter === "all" ? "bg-white/10 text-foreground" : "text-muted-foreground"
                }`}
              >
                All
              </button>
              <button
                onClick={() => setFilter("saved")}
                className={`rounded-xl px-3 py-2 text-xs transition ${
                  filter === "saved" ? "bg-white/10 text-foreground" : "text-muted-foreground"
                }`}
              >
                Saved ({saved.size})
              </button>
            </div>
          </div>
        </div>

        {list.length === 0 ? (
          <div className="glass border-gradient rounded-2xl p-10 text-center text-sm text-muted-foreground">
            No saved reviews yet. Bookmark the ones that resonate.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map((r, i) => (
              <motion.article
                key={r.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.05 }}
                className="group glass-strong border-gradient relative overflow-hidden rounded-2xl p-6"
              >
                <Quote className="absolute -right-2 -top-2 h-20 w-20 text-white/[0.04]" />
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.5)] to-[oklch(0.55_0.24_22/0.4)] font-display text-sm text-foreground ring-1 ring-white/10">
                      {r.name[0]}
                    </div>
                    <div>
                      <div className="font-display text-sm text-foreground">{r.name}</div>
                      <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
                        {r.tag}
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleSave(r.id)}
                    aria-label="Save review"
                    className="rounded-lg p-2 text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
                  >
                    {saved.has(r.id) ? (
                      <BookmarkCheck className="h-4 w-4 text-[oklch(0.62_0.22_300)]" />
                    ) : (
                      <Bookmark className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="mt-4">
                  <Stars value={r.rating} />
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/85">{r.text}</p>
                <div className="mt-5 flex items-center justify-between border-t border-white/5 pt-4 text-[11px] text-muted-foreground">
                  <span>{r.date}</span>
                  <span className="opacity-70">Verified Player</span>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
