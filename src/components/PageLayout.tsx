import { type ReactNode } from "react";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";

interface PageLayoutProps {
  children: ReactNode;
  className?: string;
}

export function PageLayout({ children, className = "" }: PageLayoutProps) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-background text-foreground">
      <Navbar />
      <main className={`pt-20 ${className}`}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

export function PageHero({
  badge,
  title,
  subtitle,
  children,
}: {
  badge?: string;
  title: string;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[40rem] w-[60rem] -translate-x-1/2 rounded-full bg-[oklch(0.42_0.2_300/0.18)] blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[25rem] w-[35rem] rounded-full bg-[oklch(0.5_0.22_22/0.12)] blur-[100px]" />
      </div>
      <div className="relative mx-auto max-w-4xl px-6 text-center">
        {badge && (
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground mb-6">
            {badge}
          </div>
        )}
        <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-gradient leading-tight">{title}</h1>
        {subtitle && (
          <p className="mt-4 text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">{subtitle}</p>
        )}
        {children}
      </div>
    </section>
  );
}
