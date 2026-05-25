import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "What versions of Minecraft are supported?",
    a: "AstraMC supports Java Edition (latest stable release) and Bedrock Edition via the Geyser bridge on port 59701.",
  },
  {
    q: "Is the server pay-to-win?",
    a: "No. Ranks provide cosmetic and convenience perks only. The full gameplay loop — combat, economy, progression — is identical for every player.",
  },
  {
    q: "How does Lifesteal work?",
    a: "Killing another player transfers one heart from them to you, up to a maximum of 20 hearts. Lose all your hearts and you are temporarily banned until revived.",
  },
  {
    q: "Are there resets or seasons?",
    a: "AstraMC runs in long-form seasons with a fresh map, balanced economy and new themed content. Cosmetics and ranks persist between seasons.",
  },
  {
    q: "How do I report a bug or player?",
    a: "Open a ticket in our Discord. Our staff team reviews every report and responds within 24 hours.",
  },
];

export function FAQSection() {
  return (
    <section id="faq" className="relative py-32">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-12 text-center">
          <div className="mb-3 inline-block rounded-full glass px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Common Questions
          </div>
          <h2 className="text-4xl font-bold sm:text-5xl">
            <span className="text-gradient">Everything you need to know.</span>
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          className="glass-strong border-gradient rounded-3xl p-2 sm:p-4"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((f, i) => (
              <AccordionItem key={i} value={`item-${i}`} className="border-white/5 px-4">
                <AccordionTrigger className="text-left font-display text-base text-foreground hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
