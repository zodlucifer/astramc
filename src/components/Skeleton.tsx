import { cn } from "@/lib/utils";

function Shimmer({ className }: { className?: string }) {
  return (
    <div className={cn("animate-pulse rounded-xl bg-white/[0.05]", className)} />
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div className={cn("glass rounded-2xl p-5 space-y-3", className)}>
      <Shimmer className="h-4 w-2/3" />
      <Shimmer className="h-3 w-full" />
      <Shimmer className="h-3 w-4/5" />
    </div>
  );
}

export function SkeletonPlayerCard() {
  return (
    <div className="glass rounded-2xl p-5 flex items-center gap-4">
      <Shimmer className="h-12 w-12 rounded-xl shrink-0" />
      <div className="flex-1 space-y-2">
        <Shimmer className="h-4 w-1/3" />
        <Shimmer className="h-3 w-1/2" />
      </div>
      <Shimmer className="h-8 w-16 shrink-0" />
    </div>
  );
}

export function SkeletonText({ lines = 3, className }: { lines?: number; className?: string }) {
  return (
    <div className={cn("space-y-2", className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Shimmer key={i} className={`h-3 ${i === lines - 1 ? "w-3/4" : "w-full"}`} />
      ))}
    </div>
  );
}

export function SkeletonStat() {
  return (
    <div className="glass-strong border-gradient rounded-2xl p-5 space-y-2">
      <Shimmer className="h-3 w-1/2" />
      <Shimmer className="h-8 w-2/3" />
    </div>
  );
}

export function SkeletonAvatar({ size = 12 }: { size?: number }) {
  return <Shimmer className={`h-${size} w-${size} rounded-xl shrink-0`} />;
}

export function SkeletonGrid({ count = 6, cols = 3 }: { count?: number; cols?: number }) {
  return (
    <div className={`grid grid-cols-1 md:grid-cols-${cols} gap-4`}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function SkeletonTable({ rows = 5 }: { rows?: number }) {
  return (
    <div className="space-y-2">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="glass rounded-xl px-5 py-4 flex items-center gap-4">
          <Shimmer className="h-4 w-4 shrink-0" />
          <Shimmer className="h-4 flex-1" />
          <Shimmer className="h-4 w-24 shrink-0" />
          <Shimmer className="h-8 w-20 shrink-0" />
        </div>
      ))}
    </div>
  );
}
