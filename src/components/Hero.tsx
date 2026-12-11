"use client";

import dynamic from "next/dynamic";
import { useMemo } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ChevronDown, FileText, FolderGit2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { socials } from "@/data/content";
import { scrollToId } from "./SmoothScroll";
import MagneticButton from "./MagneticButton";
import useTypewriter from "@/hooks/useTypewriter";

const Scene3D = dynamic(() => import("./Scene3D"), { ssr: false });

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 30, filter: "blur(8px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function Hero({ ready }: { ready: boolean }) {
  const { t, lang } = useI18n();
  const roles = useMemo<string[]>(() => [...t.hero.roles], [lang]);
  const typed = useTypewriter(roles, 70, 38, 1500);

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">
      {/* backdrop layers */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.05)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_65%_60%_at_50%_45%,black,transparent)]" />
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <Scene3D />
      </div>
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-void to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-void/80 to-transparent" />

      {/* ghost word */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 select-none overflow-hidden">
        <div className="translate-y-[30%] text-center font-display text-[19vw] font-bold leading-none tracking-tight text-white/[0.025]">
          PORTFOLIO
        </div>
      </div>

      {/* content */}
      <motion.div
        variants={container}
        initial="hidden"
        animate={ready ? "show" : "hidden"}
        className="relative z-10 mx-auto w-full max-w-6xl px-6 pt-28"
      >
        <motion.div variants={item} className="mb-8 flex items-center gap-3">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon opacity-60" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon" />
          </span>
          <span className="rounded-full border border-neon/30 bg-neon/5 px-4 py-1.5 font-mono text-[11px] tracking-wide text-neon">
            {t.hero.badge}
          </span>
        </motion.div>

        <motion.p variants={item} className="font-mono text-sm text-mute">
          {t.hero.greeting}
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-4 font-display text-[clamp(3.2rem,11vw,8.5rem)] font-bold leading-[0.95] tracking-tight"
        >
          <span className="block text-ink">{t.hero.nameA}</span>
          <span className="text-gradient block">{t.hero.nameB}</span>
        </motion.h1>

        <motion.div
          variants={item}
          className="mt-6 flex h-8 items-center font-mono text-lg text-ink sm:text-xl"
        >
          <span className="mr-2 text-neon">&gt;</span>
          <span>{typed}</span>
          <span className="ml-1 inline-block h-5 w-[9px] animate-blink bg-neon" />
        </motion.div>

        <motion.p
          variants={item}
          className="mt-6 max-w-xl text-base leading-relaxed text-mute sm:text-lg"
        >
          {t.hero.subtitle}
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-5">
          <MagneticButton
            className="rounded-full bg-neon px-7 py-3.5 font-semibold text-void shadow-[0_0_36px_rgba(34,211,238,0.25)] transition-shadow hover:shadow-[0_0_54px_rgba(34,211,238,0.45)]"
            onClick={() => scrollToId("projects")}
          >
            <span className="flex items-center gap-2">
              <FolderGit2 className="h-4 w-4" />
              {t.hero.cta1}
            </span>
          </MagneticButton>

          <MagneticButton
            className="rounded-full border border-line px-7 py-3.5 font-mono text-sm text-ink transition-colors hover:border-iris/50 hover:text-iris"
            href="/cv"
          >
            <span className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              {t.hero.cta2}
            </span>
          </MagneticButton>

          <div className="flex items-center gap-2">
            {[
              { icon: Github, href: socials.github, label: "GitHub" },
              { icon: Linkedin, href: socials.linkedin, label: "LinkedIn" },
              { icon: Mail, href: `mailto:${socials.email}`, label: "Email" },
            ].map(({ icon: Icon, href, label }) => (
              <MagneticButton key={label} href={href} external>
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-mute transition-colors hover:border-neon/50 hover:text-neon">
                  <Icon className="h-4.5 w-4.5" />
                </span>
              </MagneticButton>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: ready ? 1 : 0 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute inset-x-0 bottom-7 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-mute">
          {t.hero.scroll}
        </span>
        <ChevronDown className="h-4 w-4 animate-bounce text-neon" />
      </motion.div>
    </section>
  );
}
