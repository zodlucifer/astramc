import { Link } from "@tanstack/react-router";
import logo from "@/assets/astramc-logo.jpeg";

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-14 mt-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[oklch(0.62_0.22_300/0.5)] to-transparent" />
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link to="/home" className="flex items-center gap-3">
              <img src={logo} alt="AstraMC" className="h-10 w-10 rounded-lg ring-1 ring-white/10" />
              <span className="font-display text-lg tracking-widest text-gradient">ASTRAMC</span>
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed">
              A cinematic Lifesteal SMP built for serious players. Rule. Survive. Conquer.
            </p>
            <div className="mt-4 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-xs text-muted-foreground">astramc.playwithbao.com</span>
            </div>
          </div>

          <div>
            <div className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Network</div>
            <ul className="space-y-2 text-sm">
              <li><Link to="/home" className="text-foreground/70 hover:text-foreground transition-colors">Home</Link></li>
              <li><Link to="/news" className="text-foreground/70 hover:text-foreground transition-colors">News</Link></li>
              <li><Link to="/crates" className="text-foreground/70 hover:text-foreground transition-colors">Crates</Link></li>
              <li><Link to="/leaderboard" className="text-foreground/70 hover:text-foreground transition-colors">Leaderboard</Link></li>
              <li><Link to="/staff" className="text-foreground/70 hover:text-foreground transition-colors">Staff</Link></li>
            </ul>
          </div>

          <div>
            <div className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Community</div>
            <ul className="space-y-2 text-sm">
              <li><Link to="/discord" className="text-foreground/70 hover:text-foreground transition-colors">Discord</Link></li>
              <li><Link to="/reviews" className="text-foreground/70 hover:text-foreground transition-colors">Reviews</Link></li>
              <li><Link to="/vote" className="text-foreground/70 hover:text-foreground transition-colors">Vote</Link></li>
              <li><Link to="/media" className="text-foreground/70 hover:text-foreground transition-colors">Media Program</Link></li>
            </ul>
          </div>

          <div>
            <div className="mb-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">Support</div>
            <ul className="space-y-2 text-sm">
              <li><Link to="/report" className="text-foreground/70 hover:text-foreground transition-colors">Report Player</Link></li>
              <li><Link to="/rules" className="text-foreground/70 hover:text-foreground transition-colors">Rules</Link></li>
              <li><Link to="/faq" className="text-foreground/70 hover:text-foreground transition-colors">FAQ</Link></li>
              <li>
                <a href="https://discord.gg/Z95yKT7AXD" target="_blank" rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-astral px-3 py-1.5 text-xs font-medium text-primary-foreground shadow-[0_0_20px_-8px_oklch(0.62_0.22_300/0.8)] hover:scale-[1.03] transition-transform mt-1">
                  Join Discord
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 md:flex-row">
          <div className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} AstraMC · Not affiliated with Mojang or Microsoft.
          </div>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <span>Java &amp; Bedrock</span>
            <span>·</span>
            <span>astramc.playwithbao.com</span>
            <span>·</span>
            <span>Bedrock Port: 59701</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
