"use client";

import { motion } from "framer-motion";
import { BrainCircuit, Code2, Layers, ServerCog, type LucideIcon } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { marqueeChips } from "@/data/content";
import SectionHeading from "./SectionHeading";

const CATEGORY_ICONS: LucideIcon[] = [BrainCircuit, Code2, Layers, ServerCog];

function MarqueeRow({ chips, reverse = false }: { chips: string[]; reverse?: boolean }) {
  const doubled = [...chips, ...chips];
  return (
    <div className="group relative flex overflow-hidden border-y border-line py-4">
      <div
        className={`flex w-max shrink-0 items-center gap-4 pr-4 ${
          reverse ? "animate-marquee-rev" : "animate-marquee"
        } group-hover:[animation-play-state:paused]`}
      >
        {doubled.map((chip, i) => (
          <span
            key={`${chip}-${i}`}
            className="flex items-center gap-2 whitespace-nowrap rounded-full border border-line bg-panel/60 px-4 py-1.5 font-mono text-xs text-mute transition-colors hover:border-neon/40 hover:text-ink"
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${reverse ? "bg-iris/70" : "bg-neon/70"}`}
            />
            {chip}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const { t } = useI18n();
  const half = Math.ceil(marqueeChips.length / 2);

  return (
    <section id="skills" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="02" title={t.skills.title} note={t.skills.note} />
      </div>

      <div className="my-14 space-y-[-1px]">
        <MarqueeRow chips={marqueeChips.slice(0, half)} />
        <MarqueeRow chips={marqueeChips.slice(half)} reverse />
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-2 xl:grid-cols-4">
        {t.skills.categories.map((cat, ci) => {
          const Icon = CATEGORY_ICONS[ci % CATEGORY_ICONS.length];
          return (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: ci * 0.09, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl border border-line bg-panel/50 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-neon/40"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-void text-neon transition-colors group-hover:border-neon/40">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-lg font-bold text-ink">{cat.title}</h3>
              </div>
              <div className="mt-6 space-y-4">
                {cat.items.map((s) => (
                  <div key={s.name}>
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-[13px] text-ink/85">{s.name}</span>
                      <span className="font-mono text-[10px] text-mute">{s.level}%</span>
                    </div>
                    <div className="h-1 w-full overflow-hidden rounded-full bg-line">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${s.level}%` }}
                        viewport={{ once: true, margin: "-40px" }}
                        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
                        className="h-full rounded-full bg-gradient-to-r from-neon to-iris"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
