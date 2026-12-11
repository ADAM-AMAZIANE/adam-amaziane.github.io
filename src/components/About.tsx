"use client";

import { motion } from "framer-motion";
import { MapPin, GraduationCap, Languages, Crosshair } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";
import CountUp from "./CountUp";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const FACT_ICONS = [MapPin, GraduationCap, Languages, Crosshair];

export default function About() {
  const { t } = useI18n();

  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" title={t.about.title} />

        <div className="grid items-start gap-14 lg:grid-cols-[1.25fr_1fr]">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={{ show: { transition: { staggerChildren: 0.12 } } }}
          >
            <motion.p variants={fadeUp} className="text-lg leading-relaxed text-ink/90">
              {t.about.p1}
            </motion.p>
            <motion.p variants={fadeUp} className="mt-5 text-base leading-relaxed text-mute">
              {t.about.p2}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-10">
              <div className="mb-5 font-mono text-xs uppercase tracking-[0.3em] text-neon">
                {t.about.factsTitle}
              </div>
              <div className="space-y-4">
                {t.about.facts.map((f, i) => {
                  const Icon = FACT_ICONS[i % FACT_ICONS.length];
                  return (
                    <div key={f.label} className="flex items-start gap-4 border-l border-line pl-5">
                      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-iris" />
                      <div>
                        <div className="font-mono text-[10px] uppercase tracking-widest text-mute">
                          {f.label}
                        </div>
                        <div className="mt-0.5 text-sm text-ink/90">{f.value}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.div>

          {/* holo card */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotateY: -8 }}
            whileInView={{ opacity: 1, y: 0, rotateY: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="holo relative overflow-hidden rounded-2xl bg-panel p-8"
            data-cursor
          >
            <div className="scanlines pointer-events-none absolute inset-0" />
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-iris/10 blur-3xl" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">
                  ID CARD // EMSI-TNG-2026
                </span>
                <span className="flex items-center gap-1.5 font-mono text-[10px] text-neon">
                  <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-neon" />
                  online
                </span>
              </div>
              <div className="text-gradient mt-10 font-display text-7xl font-bold tracking-tight">
                AA
              </div>
              <div className="mt-6 font-display text-2xl font-bold text-ink">Adam Amaziane</div>
              <div className="mt-1 font-mono text-xs text-mute">
                AI Engineer &amp; Full-Stack Developer
              </div>
              <div className="mt-8 grid grid-cols-2 gap-4 border-t border-line pt-6 font-mono text-[11px]">
                <div>
                  <div className="text-mute">role</div>
                  <div className="mt-1 text-ink/90">engineer_student(5)</div>
                </div>
                <div>
                  <div className="text-mute">stack</div>
                  <div className="mt-1 text-ink/90">llm / fullstack</div>
                </div>
                <div>
                  <div className="text-mute">base</div>
                  <div className="mt-1 text-ink/90">tangier, ma</div>
                </div>
                <div>
                  <div className="text-mute">mode</div>
                  <div className="mt-1 text-neon">open_to_work</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* stats */}
        <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
          {t.about.stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-xl border border-line bg-panel/60 p-5 text-center transition-colors hover:border-neon/40"
            >
              <div className="font-display text-3xl font-bold text-ink">
                <CountUp end={s.value} suffix={s.suffix} />
              </div>
              <div className="mt-2 font-mono text-[10px] uppercase tracking-widest text-mute">
                {s.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
