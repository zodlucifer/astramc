import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy, Download, Globe, Gamepad2 } from "lucide-react";
import spawn from "@/assets/showcase-spawn.jpg";

function CopyField({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);
  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {/* noop */}
  };
  return (
    <div className="glass-strong border-gradient relative rounded-2xl p-5">
      <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </div>
      <div className="mt-2 flex items-center justify-between gap-3">
        <code className="truncate font-display text-lg text-foreground">{value}</code>
        <button
          onClick={onCopy}
          className="inline-flex items-center gap-2 rounded-xl bg-white/5 px-3 py-2 text-xs font-medium text-foreground ring-1 ring-white/10 transition-all hover:bg-white/10 hover:ring-white/20"
        >
          {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}

const steps = [
  { icon: Download, title: "Launch Minecraft", desc: "Open Java 1.20+ or Bedrock on any platform." },
  { icon: Globe, title: "Add Server", desc: "Paste the IP into Multiplayer → Add Server." },
  { icon: Gamepad2, title: "Join the Astra", desc: "Connect, choose a kit and your story begins." },
];

export function ConnectSection() {
  return (
    <section id="connect" className="relative py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-10 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-[oklch(0.5_0.22_300/0.2)] blur-[140px]" />
      </div>

      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="glass-strong border-gradient relative overflow-hidden rounded-[2rem]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="relative hidden lg:block">
              <img
                src={spawn}
                alt="AstraMC spawn"
                loading="lazy"
                width={1280}
                height={768}
                className="absolute inset-0 h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/80" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="rounded-2xl glass-strong border-gradient p-5">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Live Status</div>
                  <div className="mt-2 flex items-center gap-3">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
                    <div className="font-display text-lg text-foreground">Online · 412 players</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative p-8 sm:p-12">
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[oklch(0.55_0.24_22/0.3)] blur-3xl" />
              <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-[oklch(0.5_0.22_300/0.3)] blur-3xl" />

              <div className="relative">
                <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  Step Into The Astra
                </div>
                <h2 className="text-4xl font-bold sm:text-5xl">
                  <span className="text-gradient">Connect &amp; Conquer</span>
                </h2>
                <p className="mt-4 max-w-md text-muted-foreground">
                  Java &amp; Bedrock supported. Copy the address, launch Minecraft, and your story begins.
                </p>

                <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <CopyField label="Java IP" value="astramc.playwithbao.com" />
                  <CopyField label="Bedrock Port" value="59701" />
                </div>

                <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {steps.map((s, i) => {
                    const Icon = s.icon;
                    return (
                      <div key={s.title} className="glass border-gradient rounded-2xl p-5">
                        <div className="mb-3 flex items-center justify-between">
                          <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.5_0.22_300/0.4)] to-[oklch(0.55_0.24_22/0.3)] ring-1 ring-white/10">
                            <Icon className="h-4 w-4 text-foreground" />
                          </div>
                          <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                            0{i + 1}
                          </span>
                        </div>
                        <div className="font-display text-sm text-foreground">{s.title}</div>
                        <div className="mt-1 text-xs text-muted-foreground">{s.desc}</div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="https://discord.gg/Z95yKT7AXD"
                    target="_blank"
                    rel="noreferrer"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-astral px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-[0_0_60px_-15px_oklch(0.62_0.22_300/0.9)] transition-transform hover:scale-[1.04]"
                  >
                    <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                    Join Our Discord
                  </a>
                  <div className="text-xs text-muted-foreground">
                    Version 1.20+ · Crossplay supported
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
