import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, LogOut, Shield, User as UserIcon, X, Menu, Bell } from "lucide-react";
import { Link, useRouterState } from "@tanstack/react-router";
import { useAuth } from "@/hooks/use-auth";
import { useSiteSettings } from "@/hooks/use-site-settings";
import logo from "@/assets/astramc-logo.jpeg";

type NavItem = { label: string; to?: string; href?: string; desc?: string; external?: boolean };
type NavGroup = { label: string; items?: NavItem[]; to?: string; href?: string; external?: boolean };

const groups: NavGroup[] = [
  { label: "Home", to: "/home" },
  {
    label: "Network",
    items: [
      { label: "Leaderboards", to: "/leaderboard", desc: "Real-time player rankings." },
      { label: "Players", to: "/players", desc: "Search the player directory." },
      { label: "Crates", to: "/crates", desc: "All crate tiers and rewards." },
      { label: "News", to: "/news", desc: "Server updates and announcements." },
      { label: "Staff", to: "/staff", desc: "Meet the AstraMC team." },
    ],
  },
  {
    label: "Community",
    items: [
      { label: "Reviews", to: "/reviews", desc: "What players say about AstraMC." },
      { label: "Discord", to: "/discord", desc: "Join our community server." },
      { label: "Media", to: "/media", desc: "Creator program and applications." },
      { label: "Vote", to: "/vote", desc: "Vote daily for rewards." },
    ],
  },
  {
    label: "Support",
    items: [
      { label: "Report a Player", to: "/report", desc: "Submit evidence against rule-breakers." },
      { label: "Rules", to: "/rules", desc: "Server rules and punishments." },
      { label: "FAQ", to: "/faq", desc: "Common questions answered." },
    ],
  },
  { label: "Discord", href: "https://discord.gg/Z95yKT7AXD", external: true },
];

export function Navbar() {
  const { user, isAdmin, signOut } = useAuth();
  const { get, bool } = useSiteSettings();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [profileOpen, setProfileOpen] = useState(false);
  const routerState = useRouterState();
  const currentPath = routerState.location.pathname;

  const banner = get("announcement_banner");
  const bannerColor = get("announcement_banner_color") || "astral";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActive(null);
    setProfileOpen(false);
  }, [currentPath]);

  const bannerBg = {
    astral: "bg-[oklch(0.62_0.22_300/0.15)] border-[oklch(0.62_0.22_300/0.3)] text-[oklch(0.82_0.18_300)]",
    ember: "bg-[oklch(0.58_0.24_22/0.15)] border-[oklch(0.58_0.24_22/0.3)] text-[oklch(0.82_0.2_22)]",
    green: "bg-green-500/10 border-green-400/30 text-green-300",
    yellow: "bg-yellow-500/10 border-yellow-400/30 text-yellow-300",
  }[bannerColor] ?? "bg-[oklch(0.62_0.22_300/0.15)] border-[oklch(0.62_0.22_300/0.3)] text-[oklch(0.82_0.18_300)]";

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Announcement Banner */}
      <AnimatePresence>
        {banner && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className={`border-b text-center text-xs py-2 px-4 flex items-center justify-center gap-2 ${bannerBg}`}
          >
            <Bell className="h-3 w-3 shrink-0" />
            <span>{banner}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className={`transition-all duration-500 ${scrolled ? "py-2" : "py-4"}`}
      >
        <div className="mx-auto max-w-7xl px-4">
          <div className={`flex items-center justify-between rounded-2xl px-5 py-3 transition-all duration-300 ${scrolled ? "glass-strong" : "glass"}`}>
            <Link to="/home" className="flex items-center gap-3 shrink-0">
              <img src={logo} alt="AstraMC" className="h-8 w-8 rounded-lg ring-1 ring-white/10" />
              <span className="font-display text-base tracking-widest text-gradient hidden sm:block">ASTRAMC</span>
            </Link>

            <nav className="relative hidden items-center gap-0.5 lg:flex" onMouseLeave={() => setActive(null)}>
              {groups.map((g) => {
                const hasMenu = !!g.items;
                const isActive = g.to ? currentPath.startsWith(g.to) : false;
                return (
                  <div key={g.label} className="relative" onMouseEnter={() => setActive(hasMenu ? g.label : null)}>
                    {hasMenu ? (
                      <button className={`group inline-flex items-center gap-1 px-4 py-2 text-sm transition-colors rounded-lg ${active === g.label ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}>
                        {g.label}
                        <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${active === g.label ? "rotate-180" : ""}`} />
                      </button>
                    ) : g.to ? (
                      <Link
                        to={g.to}
                        className={`relative px-4 py-2 text-sm rounded-lg transition-colors block ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                      >
                        {g.label}
                        {isActive && <span className="absolute inset-x-3 -bottom-0.5 h-px bg-astral" />}
                      </Link>
                    ) : (
                      <a href={g.href} target={g.external ? "_blank" : undefined} rel={g.external ? "noreferrer" : undefined}
                        className="relative px-4 py-2 text-sm text-muted-foreground hover:text-foreground rounded-lg transition-colors block">
                        {g.label}
                      </a>
                    )}

                    <AnimatePresence>
                      {hasMenu && active === g.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.97 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.97 }}
                          transition={{ duration: 0.15 }}
                          className="absolute left-1/2 top-full z-50 mt-3 w-72 -translate-x-1/2"
                        >
                          <div className="glass-strong border-gradient relative rounded-2xl p-2 shadow-[0_20px_60px_-20px_oklch(0.5_0.22_300/0.5)]">
                            <div className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-br from-[oklch(0.5_0.22_300/0.04)] to-[oklch(0.55_0.24_22/0.04)]" />
                            <ul className="relative space-y-0.5">
                              {g.items!.map((it) => (
                                <li key={it.label}>
                                  {it.to ? (
                                    <Link to={it.to}
                                      className={`block rounded-xl p-3 transition-colors hover:bg-white/[0.05] ${currentPath.startsWith(it.to) ? "bg-white/[0.04]" : ""}`}>
                                      <div className={`font-display text-sm ${currentPath.startsWith(it.to) ? "text-foreground" : "text-foreground/90"}`}>{it.label}</div>
                                      {it.desc && <div className="mt-0.5 text-xs text-muted-foreground">{it.desc}</div>}
                                    </Link>
                                  ) : (
                                    <a href={it.href} target={it.external ? "_blank" : undefined} rel={it.external ? "noreferrer" : undefined}
                                      className="block rounded-xl p-3 transition-colors hover:bg-white/[0.05]">
                                      <div className="font-display text-sm text-foreground/90">{it.label}</div>
                                      {it.desc && <div className="mt-0.5 text-xs text-muted-foreground">{it.desc}</div>}
                                    </a>
                                  )}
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

            <div className="flex items-center gap-2">
              {user ? (
                <div className="relative hidden lg:block">
                  <button onClick={() => setProfileOpen((v) => !v)}
                    className="inline-flex items-center gap-2 rounded-xl glass px-3 py-2 text-sm text-foreground hover:bg-white/[0.06] transition-colors">
                    <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-[oklch(0.5_0.22_300/0.5)] to-[oklch(0.55_0.24_22/0.4)] text-xs font-display ring-1 ring-white/10">
                      {(user.email ?? "A")[0].toUpperCase()}
                    </span>
                    <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${profileOpen ? "rotate-180" : ""}`} />
                  </button>
                  <AnimatePresence>
                    {profileOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 6, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.97 }}
                        transition={{ duration: 0.15 }}
                        className="absolute right-0 top-full z-50 mt-2 w-56 glass-strong border-gradient rounded-xl p-2"
                      >
                        <div className="px-3 py-2 text-xs text-muted-foreground truncate border-b border-white/5 mb-1">{user.email}</div>
                        {isAdmin && (
                          <Link to="/admin" onClick={() => setProfileOpen(false)}
                            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground hover:bg-white/5 transition-colors">
                            <Shield className="h-4 w-4 text-astral" /> Admin Panel
                          </Link>
                        )}
                        <button onClick={async () => { await signOut(); setProfileOpen(false); }}
                          className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground hover:bg-white/5 transition-colors">
                          <LogOut className="h-4 w-4" /> Sign Out
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link to="/login"
                  className="hidden lg:inline-flex items-center gap-2 rounded-xl bg-astral px-4 py-2 text-sm font-medium text-primary-foreground shadow-[0_0_30px_-10px_oklch(0.62_0.22_300/0.9)] transition-transform hover:scale-[1.03] active:scale-[0.98]">
                  <UserIcon className="h-3.5 w-3.5" /> Sign In
                </Link>
              )}

              <button onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden rounded-xl glass p-2.5 text-foreground"
                aria-label="Menu">
                <AnimatePresence mode="wait">
                  {mobileOpen ? (
                    <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <X className="h-5 w-5" />
                    </motion.div>
                  ) : (
                    <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
                      <Menu className="h-5 w-5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {mobileOpen && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="glass-strong mt-2 max-h-[80vh] overflow-y-auto rounded-2xl p-3 lg:hidden"
              >
                {groups.map((g) => (
                  <div key={g.label} className="py-1">
                    {g.items ? (
                      <>
                        <div className="px-4 py-2 text-[10px] uppercase tracking-[0.3em] text-muted-foreground">{g.label}</div>
                        {g.items.map((it) => (
                          it.to ? (
                            <Link key={it.label} to={it.to} onClick={() => setMobileOpen(false)}
                              className={`block rounded-lg px-4 py-2.5 text-sm transition-colors ${currentPath.startsWith(it.to) ? "text-foreground bg-white/[0.04]" : "text-foreground/80 hover:bg-white/5 hover:text-foreground"}`}>
                              {it.label}
                            </Link>
                          ) : (
                            <a key={it.label} href={it.href} target={it.external ? "_blank" : undefined} rel={it.external ? "noreferrer" : undefined}
                              onClick={() => setMobileOpen(false)}
                              className="block rounded-lg px-4 py-2.5 text-sm text-foreground/80 hover:bg-white/5 hover:text-foreground transition-colors">
                              {it.label}
                            </a>
                          )
                        ))}
                      </>
                    ) : g.to ? (
                      <Link to={g.to} onClick={() => setMobileOpen(false)}
                        className={`block rounded-lg px-4 py-3 text-sm transition-colors ${currentPath.startsWith(g.to) ? "text-foreground bg-white/[0.04]" : "text-muted-foreground hover:bg-white/5 hover:text-foreground"}`}>
                        {g.label}
                      </Link>
                    ) : (
                      <a href={g.href} target={g.external ? "_blank" : undefined} rel={g.external ? "noreferrer" : undefined}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-4 py-3 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground transition-colors">
                        {g.label}
                      </a>
                    )}
                  </div>
                ))}
                <div className="border-t border-white/5 mt-2 pt-2">
                  {user ? (
                    <div className="space-y-1">
                      <div className="px-4 py-2 text-xs text-muted-foreground truncate">{user.email}</div>
                      {isAdmin && (
                        <Link to="/admin" onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm text-foreground hover:bg-white/5 transition-colors">
                          <Shield className="h-4 w-4 text-astral" /> Admin Panel
                        </Link>
                      )}
                      <button onClick={async () => { await signOut(); setMobileOpen(false); }}
                        className="flex w-full items-center gap-2 rounded-lg px-4 py-2.5 text-sm text-foreground hover:bg-white/5 transition-colors">
                        <LogOut className="h-4 w-4" /> Sign Out
                      </button>
                    </div>
                  ) : (
                    <Link to="/login" onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-center gap-2 mx-4 mt-1 rounded-xl bg-astral py-3 text-sm font-medium text-primary-foreground">
                      <UserIcon className="h-4 w-4" /> Sign In
                    </Link>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
    </div>
  );
}
