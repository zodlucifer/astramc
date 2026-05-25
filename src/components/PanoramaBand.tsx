import { motion } from "framer-motion";
import bg from "@/assets/bg-panorama.jpg";

export function PanoramaBand() {
  return (
    <section className="relative h-[60vh] min-h-[420px] overflow-hidden">
      <motion.img
        src={bg}
        alt="AstraMC realm"
        loading="lazy"
        width={1920}
        height={900}
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1 }}
        transition={{ duration: 2.5, ease: "easeOut" }}
        viewport={{ once: true }}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/30 to-background" />
      <div className="relative z-10 flex h-full items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="max-w-3xl text-center"
        >
          <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            The Realm Awaits
          </div>
          <h2 className="font-display text-4xl font-bold leading-tight sm:text-6xl">
            <span className="text-gradient">Step beyond the portal.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            A persistent world shaped by every player. Forge alliances, betray rivals, and rewrite the season.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
