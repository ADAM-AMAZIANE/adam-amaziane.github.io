"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import SectionHeading from "./SectionHeading";

export default function Experience() {
  const { t } = useI18n();

  return (
    <section id="experience" className="relative py-28">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="03" title={t.experience.title} />

        <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
          {/* timeline */}
          <div className="relative pl-10">
            <motion.div
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="absolute left-[7px] top-2 h-[calc(100%-16px)] w-px origin-top bg-gradient-to-b from-neon via-iris/60 to-transparent"
            />
            <div className="space-y-14">
              {t.experience.entries.map((e, i) => (
                <motion.div
                  key={e.period}
                  initial={{ opacity: 0, x: -32 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="relative"
                >
                  <span className="absolute -left-10 top-2 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 border-neon bg-void shadow-[0_0_14px_rgba(34,211,238,0.5)]">
                    <span className="h-1 w-1 rounded-full bg-neon" />
                  </span>
                  <div className="font-mono text-xs text-neon">{e.period}</div>
                  <h3 className="mt-2 font-display text-xl font-bold text-ink">{e.role}</h3>
                  <div className="mt-0.5 text-sm italic text-mute">{e.org}</div>
                  <ul className="mt-4 space-y-2">
                    {e.bullets.map((b) => (
                      <li key={b.slice(0, 24)} className="flex items-start gap-2 text-sm leading-relaxed text-mute">
                        <ChevronRight className="mt-1 h-3 w-3 shrink-0 text-iris" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {e.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-panel/60 px-2.5 py-1 font-mono text-[10px] text-mute"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* education */}
          <div>
            <div className="mb-8 font-mono text-xs uppercase tracking-[0.3em] text-iris">
              {t.experience.eduTitle}
            </div>
            <div className="space-y-6">
              {t.experience.education.map((ed, i) => (
                <motion.div
                  key={ed.period}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="rounded-xl border border-line bg-panel/50 p-6 transition-colors hover:border-iris/40"
                >
                  <div className="font-mono text-xs text-iris">{ed.period}</div>
                  <div className="mt-2 font-display text-lg font-bold text-ink">{ed.degree}</div>
                  <div className="mt-1 text-sm text-mute">{ed.school}</div>
                  <div className="mt-3 text-xs italic leading-relaxed text-mute/80">{ed.note}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
