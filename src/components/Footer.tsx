import logo from "@/assets/astramc-logo.jpeg";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-14">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[oklch(0.62_0.22_300/0.6)] to-transparent" />
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img src={logo} alt="AstraMC" className="h-10 w-10 rounded-lg ring-1 ring-white/10" />
            <span className="font-display text-lg tracking-widest text-gradient">ASTRAMC</span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-muted-foreground">
            A cinematic Lifesteal SMP built for serious players. Rule. Survive. Conquer.
          </p>
        </div>

        <div>
          <div className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Navigate</div>
          <ul className="space-y-2 text-sm">
            <li><a href="#home" className="text-foreground/80 hover:text-foreground">Home</a></li>
            <li><a href="#info" className="text-foreground/80 hover:text-foreground">Info</a></li>
            <li><a href="#vote" className="text-foreground/80 hover:text-foreground">Vote</a></li>
            <li><a href="#connect" className="text-foreground/80 hover:text-foreground">Connect</a></li>
          </ul>
        </div>

        <div>
          <div className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Server</div>
          <ul className="space-y-2 text-sm">
            <li className="text-foreground/80">Java: <span className="text-foreground">astramc.playwithbao.com</span></li>
            <li className="text-foreground/80">Bedrock Port: <span className="text-foreground">59701</span></li>
            <li>
              <a
                href="https://discord.gg/Z95yKT7AXD"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-astral px-3 py-1.5 text-xs font-medium text-primary-foreground shadow-[0_0_30px_-12px_oklch(0.62_0.22_300/0.9)] hover:scale-[1.03] transition-transform"
              >
                Join Discord
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl px-6 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} AstraMC. Not affiliated with Mojang or Microsoft.
      </div>
    </footer>
  );
}
