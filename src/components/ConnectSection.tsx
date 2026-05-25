import { useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";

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

export function ConnectSection() {
  return (
    <section id="connect" className="relative py-32">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-10 h-96 w-[50rem] -translate-x-1/2 rounded-full bg-[oklch(0.5_0.22_300/0.2)] blur-[140px]" />
      </div>

      <div className="mx-auto max-w-4xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="glass-strong border-gradient relative overflow-hidden rounded-[2rem] p-10 sm:p-14"
        >
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[oklch(0.55_0.24_22/0.25)] blur-3xl" />
          <div className="pointer-events-none absolute -left-20 bottom-0 h-72 w-72 rounded-full bg-[oklch(0.5_0.22_300/0.3)] blur-3xl" />

          <div className="relative text-center">
            <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              Step Into The Astra
            </div>
            <h2 className="text-4xl font-bold sm:text-5xl">
              <span className="text-gradient">Connect &amp; Conquer</span>
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
              Java &amp; Bedrock supported. Copy the address, launch Minecraft, and your story begins.
            </p>
          </div>

          <div className="relative mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <CopyField label="Java IP" value="astramc.playwithbao.com" />
            <CopyField label="Bedrock Port" value="59701" />
          </div>

          <div className="relative mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://discord.gg/Z95yKT7AXD"
              target="_blank"
              rel="noreferrer"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-astral px-8 py-4 text-base font-medium text-primary-foreground shadow-[0_0_60px_-15px_oklch(0.62_0.22_300/0.9)] transition-transform hover:scale-[1.04]"
            >
              <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
              Join Our Discord
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
