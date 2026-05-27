import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Star, Zap, Crown, Flame, Sparkles, Diamond, Shield, Check,
  Home, MessageSquare, Package, Palette, Wand2, Gift, ChevronDown,
  ChevronUp, Users, Heart, Info,
} from "lucide-react";
import { PageLayout, PageHero } from "@/components/PageLayout";

export const Route = createFileRoute("/crates")({
  head: () => ({
    meta: [
      { title: "Ranks & Crates — AstraMC" },
      { name: "description", content: "Fair, cosmetic-focused ranks and reward crates on AstraMC. No pay-to-win. Ever." },
    ],
  }),
  component: StorePage,
});

// ─── Rank Data ────────────────────────────────────────────────────────────────
const ranks = [
  {
    id: "star",
    emoji: "⭐",
    name: "Star",
    tagline: "The first step on your journey.",
    color: "from-[oklch(0.72_0.12_55/0.5)] to-[oklch(0.68_0.1_50/0.35)]",
    glow: "oklch(0.72_0.12_55/0.55)",
    ringColor: "ring-[oklch(0.72_0.12_55/0.45)]",
    badgeColor: "bg-[oklch(0.72_0.12_55/0.15)] text-[oklch(0.88_0.12_55)] ring-[oklch(0.72_0.12_55/0.4)]",
    accentColor: "oklch(0.88_0.12_55)",
    tier: 1,
    perks: [
      { icon: MessageSquare, label: "Chat Prefix", desc: "⭐ [Star] displayed before your name in chat" },
      { icon: Palette,       label: "Colored Name", desc: "Gold-colored username in chat and tab list" },
      { icon: Home,          label: "Extra Home", desc: "1 additional /sethome slot (2 total)" },
      { icon: Sparkles,      label: "Star Particle", desc: "Subtle golden sparkle trail cosmetic" },
      { icon: Users,         label: "Discord Role", desc: "Exclusive ⭐ Star role in the AstraMC Discord" },
    ],
    kit: {
      cooldown: "7 days",
      items: [
        { name: "Iron Sword", note: "Sharpness I" },
        { name: "Iron Armor Set", note: "Standard protection" },
        { name: "Stack of Cooked Beef", note: "×64" },
        { name: "Golden Apples", note: "×4" },
        { name: "Bread", note: "×32" },
        { name: "Arrows", note: "×64" },
        { name: "Star Cosmetic Tag", note: "Wearable in cosmetics slot" },
      ],
    },
    philosophy: "A warm welcome to dedicated community members. Purely cosmetic prestige — no gameplay edge.",
  },
  {
    id: "comet",
    emoji: "☄️",
    name: "Comet",
    tagline: "Speed and utility, earned with purpose.",
    color: "from-[oklch(0.65_0.18_190/0.5)] to-[oklch(0.6_0.16_200/0.35)]",
    glow: "oklch(0.65_0.18_190/0.55)",
    ringColor: "ring-[oklch(0.65_0.18_190/0.45)]",
    badgeColor: "bg-[oklch(0.65_0.18_190/0.15)] text-[oklch(0.82_0.18_190)] ring-[oklch(0.65_0.18_190/0.4)]",
    accentColor: "oklch(0.82_0.18_190)",
    tier: 2,
    perks: [
      { icon: MessageSquare, label: "Chat Prefix", desc: "☄️ [Comet] animated prefix in chat" },
      { icon: Palette,       label: "Colored Name", desc: "Cyan-colored username" },
      { icon: Home,          label: "Extra Homes", desc: "2 additional /sethome slots (3 total)" },
      { icon: Sparkles,      label: "Comet Trail", desc: "Blue-white comet trail particle effect" },
      { icon: Package,       label: "Nickname", desc: "/nick — set a custom display nickname" },
      { icon: Users,         label: "Discord Role", desc: "Exclusive ☄️ Comet role + channel access" },
    ],
    kit: {
      cooldown: "7 days",
      items: [
        { name: "Iron Sword", note: "Sharpness II, Fire Aspect I" },
        { name: "Iron Armor Set", note: "Protection II" },
        { name: "Stack of Cooked Beef", note: "×64" },
        { name: "Golden Apples", note: "×8" },
        { name: "Ender Pearls", note: "×8" },
        { name: "Arrows", note: "×128" },
        { name: "Comet Cosmetic Tag", note: "Animated blue particle badge" },
      ],
    },
    philosophy: "Quality-of-life improvements that respect every player's experience. Balanced for fair play.",
  },
  {
    id: "nebula",
    emoji: "🌌",
    name: "Nebula",
    tagline: "Prestige in the cosmos.",
    color: "from-[oklch(0.62_0.22_300/0.5)] to-[oklch(0.58_0.2_290/0.35)]",
    glow: "oklch(0.62_0.22_300/0.65)",
    ringColor: "ring-[oklch(0.62_0.22_300/0.5)]",
    badgeColor: "bg-[oklch(0.62_0.22_300/0.2)] text-[oklch(0.8_0.22_300)] ring-[oklch(0.62_0.22_300/0.4)]",
    accentColor: "oklch(0.8_0.22_300)",
    tier: 3,
    popular: true,
    perks: [
      { icon: MessageSquare, label: "Chat Prefix", desc: "🌌 [Nebula] gradient-colored prefix" },
      { icon: Palette,       label: "Colored Name", desc: "Purple gradient username in chat & tab" },
      { icon: Home,          label: "Extra Homes", desc: "3 additional /sethome slots (4 total)" },
      { icon: Sparkles,      label: "Nebula Aura", desc: "Violet nebula particle aura around player" },
      { icon: Package,       label: "Nickname + Colors", desc: "/nick with color code support" },
      { icon: Wand2,         label: "Chat Colors", desc: "Send colored messages in global chat" },
      { icon: Users,         label: "Discord Role", desc: "🌌 Nebula role + exclusive cosmetics channel" },
      { icon: Gift,          label: "Monthly Reward", desc: "One Vote Crate key gifted monthly" },
    ],
    kit: {
      cooldown: "7 days",
      items: [
        { name: "Diamond Sword", note: "Sharpness III" },
        { name: "Diamond Armor Set", note: "Protection II, Unbreaking II" },
        { name: "Stack of Cooked Beef", note: "×64" },
        { name: "Golden Apples", note: "×12" },
        { name: "Ender Pearls", note: "×16" },
        { name: "Arrows", note: "×128" },
        { name: "Nebula Cosmetic Helmet", note: "Visual-only cosmetic wearable" },
        { name: "Vote Crate Key", note: "×1" },
      ],
    },
    philosophy: "The sweet spot of prestige and community belonging. Cosmetics that turn heads, gameplay that stays fair.",
  },
  {
    id: "andromeda",
    emoji: "🪐",
    name: "Andromeda",
    tagline: "A galaxy apart. Visually stunning.",
    color: "from-[oklch(0.65_0.22_260/0.5)] to-[oklch(0.6_0.2_250/0.38)]",
    glow: "oklch(0.65_0.22_260/0.7)",
    ringColor: "ring-[oklch(0.65_0.22_260/0.5)]",
    badgeColor: "bg-[oklch(0.65_0.22_260/0.2)] text-[oklch(0.82_0.22_260)] ring-[oklch(0.65_0.22_260/0.4)]",
    accentColor: "oklch(0.82_0.22_260)",
    tier: 4,
    perks: [
      { icon: MessageSquare, label: "Chat Prefix", desc: "🪐 [Andromeda] animated gradient prefix" },
      { icon: Palette,       label: "Colored Name", desc: "Deep blue-violet animated gradient username" },
      { icon: Home,          label: "Extra Homes", desc: "5 additional /sethome slots (6 total)" },
      { icon: Sparkles,      label: "Ring of Saturn", desc: "Orbital ring particle effect — heads turn" },
      { icon: Package,       label: "Full Nick Control", desc: "/nick with color, bold, italic support" },
      { icon: Wand2,         label: "Chat Formatting", desc: "Colors, bold, and italics in global chat" },
      { icon: Shield,        label: "Queue Priority", desc: "Slightly higher join priority on peak hours" },
      { icon: Users,         label: "Discord Role", desc: "🪐 Andromeda role + priority support access" },
      { icon: Gift,          label: "Monthly Reward", desc: "One Party Crate key gifted monthly" },
    ],
    kit: {
      cooldown: "7 days",
      items: [
        { name: "Diamond Sword", note: "Sharpness III, Fire Aspect I" },
        { name: "Diamond Armor Set", note: "Protection III, Unbreaking II" },
        { name: "Stack of Cooked Beef", note: "×64" },
        { name: "Golden Apples", note: "×16" },
        { name: "Ender Pearls", note: "×16" },
        { name: "Arrows", note: "×128" },
        { name: "Andromeda Cosmetic Cape", note: "Animated visual-only cape" },
        { name: "Party Crate Key", note: "×1" },
      ],
    },
    philosophy: "Premium prestige without tipping the scales. Other players notice Andromeda — none are disadvantaged by it.",
  },
  {
    id: "astra",
    emoji: "👑",
    name: "Astra",
    tagline: "The pinnacle of cosmetic prestige.",
    color: "from-[oklch(0.58_0.24_22/0.6)] to-[oklch(0.62_0.22_300/0.5)]",
    glow: "oklch(0.58_0.24_22/0.85)",
    ringColor: "ring-[oklch(0.58_0.24_22/0.6)]",
    badgeColor: "bg-gradient-to-r from-[oklch(0.58_0.24_22/0.3)] to-[oklch(0.62_0.22_300/0.3)] text-foreground ring-white/20",
    accentColor: "oklch(0.88_0.24_22)",
    tier: 5,
    featured: true,
    perks: [
      { icon: MessageSquare, label: "Chat Prefix", desc: "👑 [Astra] shimmering animated gradient prefix" },
      { icon: Palette,       label: "Animated Name", desc: "Shifting red-to-purple animated gradient name" },
      { icon: Home,          label: "Max Homes", desc: "10 /sethome slots total" },
      { icon: Sparkles,      label: "Astra Aura", desc: "Spectacular custom aura — server-wide recognition" },
      { icon: Package,       label: "Full Nick Control", desc: "Full formatting including hex color codes" },
      { icon: Wand2,         label: "Chat Hex Colors", desc: "Full hex color support in global chat" },
      { icon: Shield,        label: "Queue Priority", desc: "Priority queue on peak hours" },
      { icon: Crown,         label: "Astra Tag", desc: "Exclusive [Astra] title in-game and on Discord" },
      { icon: Users,         label: "Discord Role", desc: "👑 Astra role + dedicated Astra lounge channel" },
      { icon: Gift,          label: "Monthly Reward", desc: "Two crate keys of choice gifted monthly" },
      { icon: Star,          label: "Hall of Fame", desc: "Featured on the AstraMC website Staff/Ranks page" },
    ],
    kit: {
      cooldown: "7 days",
      items: [
        { name: "Diamond Sword", note: "Sharpness III, Fire Aspect I, Looting II" },
        { name: "Diamond Armor Set", note: "Protection III, Unbreaking III" },
        { name: "Stack of Cooked Beef", note: "×64" },
        { name: "Notch Apples", note: "×4 — rare but not game-breaking" },
        { name: "Ender Pearls", note: "×24" },
        { name: "Arrows", note: "×128" },
        { name: "Astra Crown Cosmetic", note: "Animated particle crown — purely visual" },
        { name: "Astra Cape", note: "Exclusive animated visual-only cape" },
        { name: "Crate Key (Choice)", note: "×2" },
      ],
    },
    philosophy: "The ultimate AstraMC symbol. Every perk is cosmetic or quality-of-life. Astra players are prestigious — never pay-to-win.",
  },
];

// ─── Crate Data ───────────────────────────────────────────────────────────────
const crates = [
  {
    name: "Vote Crate",
    rarity: "common",
    icon: Star,
    color: "from-[oklch(0.6_0.15_220/0.4)] to-[oklch(0.55_0.12_210/0.3)]",
    glow: "oklch(0.6_0.15_220/0.5)",
    ringColor: "ring-[oklch(0.6_0.15_220/0.4)]",
    badgeColor: "bg-[oklch(0.6_0.15_220/0.15)] text-[oklch(0.8_0.15_220)] ring-[oklch(0.6_0.15_220/0.3)]",
    description: "Earned by voting daily on server listing sites. Free for every player — the foundation of AstraMC's reward loop.",
    items: ["In-game Currency", "Common Materials", "XP Bottles", "Food & Supplies", "Minor Enchanted Books", "Vote Tokens"],
    howToGet: "Vote on Minecraft Servers or Minecraft Buzz daily.",
  },
  {
    name: "Party Crate",
    rarity: "uncommon",
    icon: Sparkles,
    color: "from-[oklch(0.65_0.18_140/0.4)] to-[oklch(0.6_0.16_130/0.3)]",
    glow: "oklch(0.65_0.18_140/0.5)",
    ringColor: "ring-[oklch(0.65_0.18_140/0.4)]",
    badgeColor: "bg-[oklch(0.65_0.18_140/0.15)] text-[oklch(0.8_0.18_140)] ring-[oklch(0.65_0.18_140/0.3)]",
    description: "Awarded during server vote parties when the community hits milestones together. A celebration of collective effort.",
    items: ["Bonus Currency", "Quality Gear", "Uncommon Enchanted Books", "Event Cosmetic Items", "Extra Vote Tokens"],
    howToGet: "Participate in vote parties — the whole server unlocks these together.",
  },
  {
    name: "Hero Crate",
    rarity: "rare",
    icon: Crown,
    color: "from-[oklch(0.62_0.22_260/0.5)] to-[oklch(0.58_0.2_250/0.35)]",
    glow: "oklch(0.62_0.22_260/0.6)",
    ringColor: "ring-[oklch(0.62_0.22_260/0.5)]",
    badgeColor: "bg-[oklch(0.62_0.22_260/0.2)] text-[oklch(0.8_0.22_260)] ring-[oklch(0.62_0.22_260/0.4)]",
    description: "A step above the ordinary. Hero Crates contain rare cosmetics and resources earned through dedication.",
    items: ["Premium Currency", "Quality Resources", "Rare Cosmetic Banners", "Enchanted Books", "Hero Cosmetic Tag"],
    howToGet: "Rewarded through community events and achievement milestones.",
  },
  {
    name: "Elite Crate",
    rarity: "epic",
    icon: Zap,
    color: "from-[oklch(0.62_0.22_300/0.5)] to-[oklch(0.58_0.2_290/0.35)]",
    glow: "oklch(0.62_0.22_300/0.65)",
    ringColor: "ring-[oklch(0.62_0.22_300/0.5)]",
    badgeColor: "bg-[oklch(0.62_0.22_300/0.2)] text-[oklch(0.8_0.22_300)] ring-[oklch(0.62_0.22_300/0.4)]",
    description: "Purple-tier prestige. Elite Crates reward top contributors and long-standing community members with exclusive cosmetic loot.",
    items: ["Large Currency Rewards", "Elite Cosmetic Armor Skins", "Rare Enchanted Books", "Purple Particle Bundle", "Elite Cosmetic Tag"],
    howToGet: "Earned through top leaderboard performance and special seasonal milestones.",
  },
  {
    name: "Legendary Crate",
    rarity: "legendary",
    icon: Flame,
    color: "from-[oklch(0.65_0.24_50/0.5)] to-[oklch(0.6_0.24_35/0.4)]",
    glow: "oklch(0.65_0.24_50/0.7)",
    ringColor: "ring-[oklch(0.65_0.24_50/0.5)]",
    badgeColor: "bg-[oklch(0.65_0.24_50/0.2)] text-[oklch(0.85_0.24_50)] ring-[oklch(0.65_0.24_50/0.4)]",
    description: "Legendary status. Only the most dedicated players encounter this crate. Rare cosmetics that make your character truly one-of-a-kind.",
    items: ["Massive Currency Drop", "Legendary Cosmetic Weapon Skin", "Rare Enchanted Books", "Legendary Aura Effect", "Season Badge Reward"],
    howToGet: "Extremely rare drop from seasonal events and top achievement milestones.",
  },
  {
    name: "Insane Crate",
    rarity: "insane",
    icon: Diamond,
    color: "from-[oklch(0.58_0.24_22/0.6)] to-[oklch(0.62_0.22_300/0.5)]",
    glow: "oklch(0.58_0.24_22/0.8)",
    ringColor: "ring-[oklch(0.58_0.24_22/0.6)]",
    badgeColor: "bg-gradient-to-r from-[oklch(0.58_0.24_22/0.3)] to-[oklch(0.62_0.22_300/0.3)] text-foreground ring-white/20",
    description: "The pinnacle of AstraMC's reward system. Opening one is a server event. Cosmetics that define server legends — awarded once per season.",
    items: ["Season's Best Currency", "Insane-Only Cosmetic Set", "Custom Death Message", "Animated Wings Effect", "Insane Aura Bundle", "Hall of Fame Inclusion"],
    howToGet: "One key per season — awarded to the highest-performing player. Pure achievement, never purchasable.",
    featured: true,
  },
];

// ─── Shared components ─────────────────────────────────────────────────────────
function PerkRow({ icon: Icon, label, desc }: { icon: any; label: string; desc: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="h-7 w-7 shrink-0 rounded-lg bg-white/[0.06] flex items-center justify-center ring-1 ring-white/10">
        <Icon className="h-3.5 w-3.5 text-muted-foreground" />
      </div>
      <div>
        <div className="text-sm text-foreground font-medium leading-none mb-0.5">{label}</div>
        <div className="text-xs text-muted-foreground leading-relaxed">{desc}</div>
      </div>
    </div>
  );
}

function KitItem({ name, note }: { name: string; note: string }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg bg-white/[0.03] px-3 py-2">
      <div className="flex items-center gap-2">
        <div className="h-1.5 w-1.5 rounded-full bg-white/25 shrink-0" />
        <span className="text-sm text-foreground">{name}</span>
      </div>
      <span className="text-xs text-muted-foreground shrink-0">{note}</span>
    </div>
  );
}

function RankCard({ rank }: { rank: typeof ranks[0] }) {
  const [kitOpen, setKitOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`relative glass-strong border-gradient rounded-3xl overflow-hidden ${rank.featured ? "ring-1 ring-white/15" : ""}`}
    >
      {/* Featured glow */}
      {rank.featured && (
        <div className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 h-40 w-60 rounded-full blur-[60px]"
          style={{ background: `${rank.glow}` }} />
      )}

      {/* Popular badge */}
      {rank.popular && (
        <div className="absolute top-4 right-4 z-10">
          <div className="rounded-full bg-astral px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-primary-foreground shadow-[0_0_20px_-6px_oklch(0.62_0.22_300/0.9)]">
            Most Popular
          </div>
        </div>
      )}

      <div className="relative p-6 md:p-8">
        {/* Header */}
        <div className="flex items-start gap-4 mb-6">
          <div className={`h-16 w-16 shrink-0 rounded-2xl bg-gradient-to-br ${rank.color} flex items-center justify-center ring-1 ${rank.ringColor} text-3xl`}
            style={{ boxShadow: `0 0 40px -10px ${rank.glow}` }}>
            {rank.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-display text-2xl text-foreground">{rank.name}</h3>
              <span className="text-xs text-muted-foreground">Tier {rank.tier}</span>
            </div>
            <p className="text-sm text-muted-foreground">{rank.tagline}</p>
          </div>
        </div>

        {/* Philosophy callout */}
        <div className="mb-6 rounded-xl bg-white/[0.03] ring-1 ring-white/5 px-4 py-3">
          <div className="flex items-start gap-2">
            <Info className="h-3.5 w-3.5 text-muted-foreground shrink-0 mt-0.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">{rank.philosophy}</p>
          </div>
        </div>

        {/* Perks */}
        <div className="mb-6">
          <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-4">Perks & Benefits</div>
          <div className="space-y-3">
            {rank.perks.map((perk) => (
              <PerkRow key={perk.label} icon={perk.icon} label={perk.label} desc={perk.desc} />
            ))}
          </div>
        </div>

        {/* Kit section */}
        <div className="border-t border-white/5 pt-5">
          <button
            onClick={() => setKitOpen((v) => !v)}
            className="flex w-full items-center justify-between text-sm text-foreground hover:text-foreground/80 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Package className="h-4 w-4 text-muted-foreground" />
              <span className="font-medium">{rank.name} Kit</span>
              <span className="rounded-full bg-white/[0.06] px-2 py-0.5 text-[10px] text-muted-foreground ring-1 ring-white/5">
                Every {rank.kit.cooldown}
              </span>
            </div>
            {kitOpen ? <ChevronUp className="h-4 w-4 text-muted-foreground" /> : <ChevronDown className="h-4 w-4 text-muted-foreground" />}
          </button>

          <AnimatePresence initial={false}>
            {kitOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="space-y-1.5 mt-4">
                  {rank.kit.items.map((item) => (
                    <KitItem key={item.name} name={item.name} note={item.note} />
                  ))}
                </div>
                <div className="mt-3 flex items-center gap-1.5 text-[10px] text-muted-foreground">
                  <Shield className="h-3 w-3" />
                  <span>Kit items are balanced for fair play. No enchantment exceeds what a non-ranked player can obtain in-game.</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Crate Card ───────────────────────────────────────────────────────────────
function CrateCard({ crate }: { crate: typeof crates[0] }) {
  const [expanded, setExpanded] = useState(false);
  const Icon = crate.icon;
  const rarityLabels: Record<string, string> = {
    common: "Common", uncommon: "Uncommon", rare: "Rare", epic: "Epic", legendary: "Legendary", insane: "⚡ INSANE",
  };

  return (
    <motion.button
      onClick={() => setExpanded((v) => !v)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className={`glass border-gradient rounded-2xl p-6 text-left hover:bg-white/[0.04] transition-all hover:scale-[1.02] w-full ${crate.featured ? "ring-1 ring-white/15" : ""}`}
    >
      <div className={`mb-4 h-14 w-14 rounded-xl bg-gradient-to-br ${crate.color} flex items-center justify-center ring-1 ${crate.ringColor}`}
        style={{ boxShadow: `0 0 30px -8px ${crate.glow}` }}>
        <Icon className="h-7 w-7 text-foreground" />
      </div>
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-display text-lg text-foreground">{crate.name}</h3>
        <span className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] ring-1 ${crate.badgeColor}`}>
          {rarityLabels[crate.rarity] ?? crate.rarity}
        </span>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4">{crate.description}</p>
      <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-1.5">How to Get</div>
      <p className="text-xs text-foreground/70">{crate.howToGet}</p>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.18 }} className="overflow-hidden mt-5 border-t border-white/5 pt-4">
            <div className="text-[10px] uppercase tracking-[0.25em] text-muted-foreground mb-3">Possible Rewards</div>
            <ul className="space-y-1.5">
              {crate.items.map((item) => (
                <li key={item} className="flex items-center gap-2 text-xs text-foreground/80">
                  <span className="h-1 w-1 rounded-full bg-muted-foreground shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
function StorePage() {
  const [activeTab, setActiveTab] = useState<"ranks" | "crates">("ranks");

  return (
    <PageLayout>
      <PageHero
        badge="Ranks & Crates"
        title="Fair. Cosmetic. Prestigious."
        subtitle="AstraMC ranks are purely cosmetic and quality-of-life. No pay-to-win. No gameplay advantages. Just prestige."
      />

      {/* Anti P2W Banner */}
      <section className="px-6 pb-2">
        <div className="mx-auto max-w-5xl">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="rounded-2xl ring-1 ring-green-400/20 bg-green-500/5 px-5 py-4 flex items-start gap-3">
            <div className="h-8 w-8 shrink-0 rounded-xl bg-green-500/10 ring-1 ring-green-400/20 flex items-center justify-center">
              <Shield className="h-4 w-4 text-green-400" />
            </div>
            <div>
              <div className="text-sm font-medium text-green-300 mb-0.5">AstraMC is Anti Pay-to-Win</div>
              <p className="text-xs text-green-300/70 leading-relaxed">
                Ranks on AstraMC never grant combat advantages, admin permissions, or economy shortcuts. Every player — ranked or not — competes on equal footing. Ranks are about cosmetic prestige and community recognition.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Tab switcher */}
      <section className="px-6 py-6">
        <div className="mx-auto max-w-5xl">
          <div className="inline-flex glass rounded-2xl p-1 gap-1">
            {(["ranks", "crates"] as const).map((t) => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`rounded-xl px-6 py-2.5 text-sm font-medium transition-all capitalize ${activeTab === t ? "bg-astral text-primary-foreground shadow-[0_0_20px_-6px_oklch(0.62_0.22_300/0.8)]" : "text-muted-foreground hover:text-foreground"}`}>
                {t === "ranks" ? "🏆 Ranks" : "📦 Crates"}
              </button>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence mode="wait">
        {activeTab === "ranks" && (
          <motion.section key="ranks" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }} className="px-6 pb-24">
            <div className="mx-auto max-w-5xl">

              {/* What ranks are NOT */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
                <div className="glass-strong border-gradient rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-7 w-7 rounded-lg bg-green-500/10 ring-1 ring-green-400/20 flex items-center justify-center">
                      <Check className="h-4 w-4 text-green-400" />
                    </div>
                    <span className="font-display text-sm text-foreground">What Ranks Include</span>
                  </div>
                  <ul className="space-y-2">
                    {["Unique chat prefix & colored name", "Cosmetic particle effects & auras", "Extra /sethome slots", "Visual cosmetic items (cape, crown, trail)", "Discord role & community perks", "Balanced starter kits (7-day cooldown)", "Monthly crate key rewards", "Nickname support"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-foreground/80">
                        <Check className="h-3 w-3 text-green-400 shrink-0" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="glass-strong border-gradient rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <div className="h-7 w-7 rounded-lg bg-red-500/10 ring-1 ring-red-400/20 flex items-center justify-center">
                      <span className="text-red-400 text-sm font-bold">✕</span>
                    </div>
                    <span className="font-display text-sm text-foreground">What Ranks Never Include</span>
                  </div>
                  <ul className="space-y-2">
                    {["/fly access in combat or open world", "Overpowered enchantments or weapons", "Admin or moderation commands", "Unfair economy advantages", "Combat superiority over non-ranked players", "Game-breaking mechanics", "Pay-to-win progression shortcuts", "Anything unavailable in-game through effort"].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-foreground/80">
                        <span className="h-3 w-3 rounded-full bg-red-500/30 ring-1 ring-red-400/30 shrink-0 flex items-center justify-center text-[8px] text-red-300">✕</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Rank progression visual */}
              <div className="mb-10">
                <div className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground text-center mb-4">Rank Progression</div>
                <div className="flex items-center justify-center gap-0">
                  {ranks.map((r, i) => (
                    <div key={r.id} className="flex items-center">
                      <div className={`flex flex-col items-center gap-1.5 px-3 py-2 rounded-xl transition-colors`}>
                        <div className={`h-10 w-10 rounded-xl bg-gradient-to-br ${r.color} flex items-center justify-center ring-1 ${r.ringColor} text-lg`}
                          style={{ boxShadow: `0 0 20px -5px ${r.glow}` }}>
                          {r.emoji}
                        </div>
                        <span className="text-[10px] text-muted-foreground font-display">{r.name}</span>
                      </div>
                      {i < ranks.length - 1 && (
                        <div className="h-px w-6 bg-white/10 shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Rank cards */}
              <div className="space-y-5">
                {ranks.map((rank) => (
                  <RankCard key={rank.id} rank={rank} />
                ))}
              </div>

              <div className="mt-8 text-center">
                <p className="text-xs text-muted-foreground max-w-lg mx-auto leading-relaxed">
                  Ranks are purchasable through the AstraMC store (coming soon) or earned through special community events. Kit enchantments are carefully balanced — no rank kit exceeds what a dedicated vanilla player can achieve in-game.
                </p>
              </div>
            </div>
          </motion.section>
        )}

        {activeTab === "crates" && (
          <motion.section key="crates" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }} className="px-6 pb-24">
            <div className="mx-auto max-w-6xl">

              {/* Featured Insane */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="relative glass-strong border-gradient rounded-3xl p-8 mb-10 overflow-hidden">
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[oklch(0.58_0.24_22/0.1)] to-[oklch(0.62_0.22_300/0.08)]" />
                <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[oklch(0.58_0.24_22/0.12)] blur-[80px]" />
                <div className="relative flex flex-col md:flex-row items-center md:items-start gap-8">
                  <div className="shrink-0">
                    <div className="h-24 w-24 md:h-32 md:w-32 rounded-2xl bg-gradient-to-br from-[oklch(0.58_0.24_22/0.6)] to-[oklch(0.62_0.22_300/0.5)] flex items-center justify-center ring-2 ring-white/15 shadow-[0_0_60px_-10px_oklch(0.58_0.24_22/0.8)] animate-pulse-glow">
                      <Diamond className="h-12 w-12 md:h-16 md:w-16 text-foreground" />
                    </div>
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[oklch(0.58_0.24_22/0.3)] to-[oklch(0.62_0.22_300/0.3)] px-4 py-1.5 text-xs font-medium text-foreground ring-1 ring-white/20 mb-3">
                      ⚡ RAREST CRATE — NEVER PURCHASABLE
                    </div>
                    <h2 className="font-display text-3xl md:text-4xl text-gradient mb-3">Insane Crate</h2>
                    <p className="text-muted-foreground leading-relaxed mb-5 max-w-lg">
                      The pinnacle of AstraMC's reward system. Opening an Insane Crate is a server-wide event. One key awarded per season to the highest-performing player — it cannot be purchased, only earned.
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center md:justify-start">
                      {["Custom Death Message", "Animated Wings Effect", "Insane Aura Bundle", "Hall of Fame Entry", "Season Cosmetic Set"].map((item) => (
                        <span key={item} className="rounded-lg bg-white/[0.05] px-3 py-1.5 text-xs text-foreground/80 ring-1 ring-white/10">{item}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Crate grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {crates.map((crate) => (
                  <CrateCard key={crate.name} crate={crate} />
                ))}
              </div>

              <p className="text-center text-xs text-muted-foreground mt-8">
                Click any crate to view possible rewards. Crate contents may evolve seasonally. No crate item provides an unfair combat or economy advantage.
              </p>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </PageLayout>
  );
}
