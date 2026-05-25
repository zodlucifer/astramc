import { motion } from "framer-motion";
import { Particles } from "./Particles";
import logo from "@/assets/astramc-logo.jpeg";

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-hero pt-28"
    >
      <Particles density={90} />

      {/* Glowing orbs */}
      <div className="pointer-events-none absolute -left-40 top-20 h-[28rem] w-[28rem] rounded-full bg-[oklch(0.5_0.24_300/0.35)] blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-[32rem] w-[32rem] rounded-full bg-[oklch(0.55_0.24_22/0.3)] blur-[140px]" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative mx-auto mb-10 h-40 w-40 sm:h-48 sm:w-48"
        >
          <div className="absolute inset-0 animate-pulse-glow rounded-3xl" />
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-[oklch(0.6_0.22_300/0.4)] to-[oklch(0.55_0.24_22/0.35)] blur-2xl" />
          <img
            src={logo}
            alt="AstraMC logo"
            className="animate-float relative h-full w-full rounded-3xl object-cover ring-1 ring-white/15 shadow-[0_30px_80px_-20px_oklch(0.1_0.05_290/0.9)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.9 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground"
        >
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
          Season 1 · Live Now
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="font-display text-6xl font-bold leading-none tracking-tight sm:text-7xl md:text-8xl"
        >
          <span className="text-shimmer">AstraMC</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.9 }}
          className="mx-auto mt-6 max-w-xl text-lg uppercase tracking-[0.5em] text-muted-foreground sm:text-xl"
        >
          Rule · Survive · Conquer
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#connect"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-astral px-8 py-4 text-base font-medium text-primary-foreground shadow-[0_0_60px_-15px_oklch(0.62_0.22_300/0.9)] transition-transform hover:scale-[1.04]"
          >
            <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
            Join Server
          </a>
          <a
            href="https://discord.gg/Z95yKT7AXD"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-2xl glass-strong border-gradient px-8 py-4 text-base font-medium text-foreground transition-transform hover:scale-[1.04]"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
              <path d="M20.317 4.369A19.79 19.79 0 0 0 16.558 3a13.36 13.36 0 0 0-.617 1.265 18.27 18.27 0 0 0-5.882 0A12.6 12.6 0 0 0 9.442 3a19.74 19.74 0 0 0-3.76 1.37C2.07 9.708 1.085 14.91 1.578 20.04a19.95 19.95 0 0 0 6.073 3.07 14.74 14.74 0 0 0 1.302-2.108 12.94 12.94 0 0 1-2.05-.984c.172-.126.34-.258.502-.394a14.28 14.28 0 0 0 12.19 0c.164.137.332.27.504.395-.654.39-1.34.72-2.052.985a14.7 14.7 0 0 0 1.303 2.108 19.93 19.93 0 0 0 6.072-3.071c.578-5.954-.91-11.108-3.105-15.671ZM9.34 16.93c-1.183 0-2.157-1.087-2.157-2.421s.954-2.422 2.157-2.422c1.21 0 2.176 1.094 2.157 2.422 0 1.334-.954 2.421-2.157 2.421Zm7.974 0c-1.183 0-2.157-1.087-2.157-2.421s.955-2.422 2.157-2.422c1.211 0 2.176 1.094 2.157 2.422 0 1.334-.946 2.421-2.157 2.421Z" />
            </svg>
            Join Discord
          </a>
        </motion.div>

        {/* Platform support */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.9 }}
          className="mx-auto mt-14 grid max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2"
        >
          <div className="glass border-gradient relative rounded-2xl p-5 text-left">
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Java Edition</div>
            <div className="mt-1 font-display text-lg text-foreground">astramc.playwithbao.com</div>
          </div>
          <div className="glass border-gradient relative rounded-2xl p-5 text-left">
            <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Bedrock · Port</div>
            <div className="mt-1 font-display text-lg text-foreground">59701</div>
          </div>
        </motion.div>
      </div>

      {/* fade out bottom */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-background" />
    </section>
  );
}
