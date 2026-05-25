import { motion } from "framer-motion";

const stats = [
  { value: "12k+", label: "Players Joined" },
  { value: "98%", label: "Uptime" },
  { value: "120", label: "Custom Items" },
  { value: "24/7", label: "Live Support" },
];

export function StatsSection() {
  return (
    <section className="relative py-20">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="glass-strong border-gradient relative overflow-hidden rounded-3xl px-6 py-10 sm:px-10"
        >
          <div className="pointer-events-none absolute -left-20 top-0 h-64 w-64 rounded-full bg-[oklch(0.5_0.22_300/0.3)] blur-3xl" />
          <div className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-[oklch(0.55_0.24_22/0.3)] blur-3xl" />
          <div className="relative grid grid-cols-2 gap-y-8 md:grid-cols-4">
            {stats.map((s, i) => (
              <div key={s.label} className={`text-center ${i !== 0 ? "md:border-l md:border-white/5" : ""}`}>
                <div className="text-shimmer font-display text-4xl font-bold sm:text-5xl">{s.value}</div>
                <div className="mt-2 text-[11px] uppercase tracking-[0.3em] text-muted-foreground">{s.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
