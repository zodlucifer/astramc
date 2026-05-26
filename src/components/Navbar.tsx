import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LogOut, Shield, User as UserIcon } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import logo from "@/assets/astramc-logo.jpeg";

type Item = { label: string; href: string; desc?: string; external?: boolean };
type Group = { label: string; items?: Item[]; href?: string; external?: boolean };

const groups: Group[] = [
  { label: "Home", href: "#home" },
  {
    label: "Network",
    items: [
      { label: "Features", href: "#features-pro", desc: "Every system, engineered for endgame." },
      { label: "Lifesteal Showcase", href: "#showcase", desc: "PvP, crates, teams and more." },
      { label: "Leaderboards", href: "#leaderboards", desc: "Live rankings across the realm." },
      { label: "Ranks & Perks", href: "#ranks", desc: "Optional ranks supporting the network." },
    ],
  },
  {
    label: "Community",
    items: [
      { label: "Reviews", href: "#reviews", desc: "What players say about AstraMC." },
      { label: "Forum & News", href: "#community", desc: "Trending posts and announcements." },
      { label: "Staff & Ranks", href: "#staff", desc: "Media+, Helper, Booster and more." },
      { label: "Content SMP", href: "#content-smp", desc: "Invite-only creator realm." },
    ],
  },
  {
    label: "Support",
    items: [
      { label: "Report a Player", href: "#report", desc: "Submit evidence in seconds." },
      { label: "FAQ", href: "#faq", desc: "Common server questions." },
      { label: "Vote", href: "#vote", desc: "Earn crate keys daily." },
    ],
  },
  { label: "Discord", href: "https://discord.gg/Z95yKT7AXD", external: true },
  { label: "Connect", href: "#connect" },
];

export function Navbar() {
  const { user, isAdmin, signOut } = useAuth();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "py-3" : "py-5"}`}
    >
      <div className="mx-auto max-w-7xl px-4">
        <div
          className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all ${
            scrolled ? "glass-strong" : "glass"
          }`}
        >
          <a href="#home" className="flex items-center gap-3">
            <img src={logo} alt="AstraMC" className="h-9 w-9 rounded-lg ring-1 ring-white/10" />
            <span className="font-display text-lg tracking-widest text-gradient">ASTRAMC</span>
          </a>

          <nav
            className="relative hidden items-center gap-1 md:flex"
            onMouseLeave={() => setActive(null)}
          >
            {groups.map((g) => {
              const hasMenu = !!g.items;
              return (
                <div
                  key={g.label}
                  className="relative"
                  onMouseEnter={() => setActive(hasMenu ? g.label : null)}
                >
                  {hasMenu ? (
                    <button
                      className="group inline-flex items-center gap-1 px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {g.label}
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform ${
                          active === g.label ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  ) : (
                    <a
                      href={g.href}
                      target={g.external ? "_blank" : undefined}
                      rel={g.external ? "noreferrer" : undefined}
                      className="group relative px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {g.label}
                      <span className="absolute inset-x-3 -bottom-0.5 h-px scale-x-0 bg-astral transition-transform duration-300 group-hover:scale-x-100" />
                    </a>
                  )}

                  <AnimatePresence>
                    {hasMenu && active === g.label && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.18 }}
                        className="absolute left-1/2 top-full z-50 mt-3 w-80 -translate-x-1/2"
                      >
                        <div className="glass-strong border-gradient relative rounded-2xl p-2 shadow-[0_30px_80px_-30px_oklch(0.5_0.22_300/0.5)]">
                          <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.05)] to-[oklch(0.55_0.24_22/0.05)]" />
                          <ul className="relative space-y-1">
                            {g.items!.map((it) => (
                              <li key={it.label}>
                                <a
                                  href={it.href}
                                  className="group block rounded-xl p-3 transition hover:bg-white/[0.05]"
                                >
                                  <div className="font-display text-sm text-foreground">{it.label}</div>
                                  {it.desc && (
                                    <div className="mt-0.5 text-xs text-muted-foreground">{it.desc}</div>
                                  )}
                                </a>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {user ? (
            <div className="relative hidden md:block">
              <button
                onClick={() => setProfileOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-xl glass px-3 py-2 text-sm text-foreground"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.5_0.22_300/0.5)] to-[oklch(0.55_0.24_22/0.4)] text-xs font-display ring-1 ring-white/10">
                  {(user.email ?? "A")[0].toUpperCase()}
                </span>
                <ChevronDown className="h-3.5 w-3.5" />
              </button>
              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 top-full z-50 mt-2 w-56 glass-strong border-gradient rounded-xl p-2"
                  >
                    <div className="px-3 py-2 text-xs text-muted-foreground truncate">{user.email}</div>
                    {isAdmin && (
                      <Link
                        to="/admin"
                        onClick={() => setProfileOpen(false)}
                        className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground hover:bg-white/5"
                      >
                        <Shield className="h-4 w-4" /> Admin Panel
                      </Link>
                    )}
                    <button
                      onClick={async () => { await signOut(); setProfileOpen(false); }}
                      className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground hover:bg-white/5"
                    >
                      <LogOut className="h-4 w-4" /> Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              to="/login"
              className="hidden md:inline-flex items-center gap-2 rounded-xl bg-astral px-4 py-2 text-sm font-medium text-primary-foreground shadow-[0_0_30px_-10px_oklch(0.62_0.22_300/0.9)] transition-transform hover:scale-[1.03]"
            >
              <UserIcon className="h-3.5 w-3.5" /> Sign In
            </Link>
          )}

          <button
            onClick={() => setOpen(!open)}
            className="md:hidden rounded-lg p-2 text-foreground"
            aria-label="Menu"
          >
            <div className="space-y-1.5">
              <span className={`block h-0.5 w-5 bg-current transition ${open ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`} />
              <span className={`block h-0.5 w-5 bg-current transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
            </div>
          </button>
        </div>

        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-strong mt-2 max-h-[70vh] overflow-y-auto rounded-2xl p-3 md:hidden"
          >
            {groups.map((g) => (
              <div key={g.label} className="py-1">
                {g.items ? (
                  <>
                    <div className="px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                      {g.label}
                    </div>
                    {g.items.map((it) => (
                      <a
                        key={it.label}
                        href={it.href}
                        onClick={() => setOpen(false)}
                        className="block rounded-lg px-4 py-2.5 text-sm text-foreground/85 hover:bg-white/5"
                      >
                        {it.label}
                      </a>
                    ))}
                  </>
                ) : (
                  <a
                    href={g.href}
                    target={g.external ? "_blank" : undefined}
                    rel={g.external ? "noreferrer" : undefined}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground"
                  >
                    {g.label}
                  </a>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </div>
    </motion.header>
  );
}
