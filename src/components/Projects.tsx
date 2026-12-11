"use client";

import { useEffect, useRef, type MouseEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "framer-motion";
import { Github, ArrowUpRight, FolderGit2 } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { socials } from "@/data/content";
import SectionHeading from "./SectionHeading";
import GithubLive from "./GithubLive";

type Project = ReturnType<typeof useI18n>["t"]["projects"]["items"][number];

function TiltCard({ project, index }: { project: Project; index: number }) {
  const { t, lang } = useI18n();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const gx = useMotionValue(50);
  const gy = useMotionValue(50);
  const srx = useSpring(rx, { stiffness: 160, damping: 18 });
  const sry = useSpring(ry, { stiffness: 160, damping: 18 });
  const glare = useMotionTemplate`radial-gradient(340px circle at ${gx}% ${gy}%, rgba(34,211,238,0.09), transparent 70%)`;

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    ry.set((px - 0.5) * 7);
    rx.set((0.5 - py) * 7);
    gx.set(px * 100);
    gy.set(py * 100);
  };

  const onLeave = () => {
    rx.set(0);
    ry.set(0);
    gx.set(50);
    gy.set(50);
  };

  const featured = project.featured;

  return (
    <div style={{ perspective: 1200 }} className={featured ? "lg:w-[540px]" : "lg:w-[430px]"}>
      <motion.div
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
        className={`relative flex h-full flex-col overflow-hidden rounded-2xl border p-7 transition-colors sm:p-8 ${
          featured
            ? "border-neon/30 bg-gradient-to-br from-neon/[0.07] via-panel to-iris/[0.07] hover:border-neon/60"
            : "border-line bg-panel/60 hover:border-iris/40"
        }`}
        data-cursor
      >
        <motion.div style={{ background: glare }} className="pointer-events-none absolute inset-0" />

        <div className="flex items-start justify-between">
          <span className="font-mono text-5xl font-bold text-white/[0.06]">0{index + 1}</span>
          <span className="font-mono text-[10px] text-mute">{project.period}</span>
        </div>

        {project.badges.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {project.badges.map((b) => (
              <span
                key={b}
                className={`rounded-full border px-3 py-1 font-mono text-[10px] tracking-wider ${
                  featured
                    ? "border-neon/40 bg-neon/10 text-neon"
                    : "border-iris/40 bg-iris/10 text-iris"
                }`}
              >
                {b}
              </span>
            ))}
          </div>
        )}

        <h3 className="mt-4 font-display text-2xl font-bold text-ink sm:text-3xl">
          {project.title}
        </h3>
        <div className="mt-1 text-sm text-mute">{project.subtitle}</div>
        {project.team && (
          <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-iris/80">
            {project.team}
          </div>
        )}

        <p className="mt-5 text-sm leading-relaxed text-mute">{project.desc}</p>

        <div className="mt-auto pt-6">
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-line bg-void/60 px-2.5 py-1 font-mono text-[10px] text-mute"
              >
                {tech}
              </span>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-line pt-5">
            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 font-mono text-xs text-mute transition-colors hover:text-neon"
            >
              <Github className="h-4 w-4" />
              {lang === "fr" ? "voir le code" : "view code"}
            </a>
            <span className="flex items-center gap-1 font-mono text-[10px] text-mute/60">
              {featured ? "flagship" : "project"}
              <ArrowUpRight className="h-3 w-3" />
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function MoreCard() {
  const { t } = useI18n();
  return (
    <div className="lg:w-[360px]">
      <a
        href={socials.github}
        target="_blank"
        rel="noopener noreferrer"
        className="group flex h-full flex-col items-center justify-center gap-5 rounded-2xl border border-dashed border-line bg-panel/30 p-8 text-center transition-colors hover:border-neon/50 hover:bg-neon/5"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full border border-line text-neon transition-transform duration-300 group-hover:scale-110 group-hover:border-neon/50">
          <FolderGit2 className="h-7 w-7" />
        </span>
        <div>
          <div className="font-display text-xl font-bold text-ink">{t.projects.moreCard.title}</div>
          <p className="mt-2 text-xs leading-relaxed text-mute">{t.projects.moreCard.desc}</p>
        </div>
        <span className="flex items-center gap-1.5 font-mono text-xs text-neon">
          {t.projects.moreCard.cta}
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </a>
    </div>
  );
}

export default function Projects() {
  const { t } = useI18n();
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const trackEl = track.current;
      const wrapEl = wrap.current;
      if (!trackEl || !wrapEl) return;
      const getAmount = () => Math.max(trackEl.scrollWidth - window.innerWidth + 64, 0);
      const tween = gsap.to(trackEl, {
        x: () => -getAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: wrapEl,
          start: "top top",
          end: () => `+=${getAmount()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });
      return () => {
        tween.scrollTrigger?.kill();
        tween.kill();
        gsap.set(trackEl, { x: 0 });
      };
    });
    return () => mm.revert();
  }, []);

  return (
    <section id="projects" className="relative py-28 lg:py-0">
      <div ref={wrap} className="lg:flex lg:h-screen lg:flex-col lg:justify-center">
        <div className="mx-auto w-full max-w-6xl px-6 lg:pt-20">
          <SectionHeading index="04" title={t.projects.title} note={t.projects.note} />
        </div>
        <div className="mt-2">
          <div
            ref={track}
            className="flex flex-col gap-8 px-6 lg:w-max lg:flex-row lg:items-stretch lg:px-[8vw] lg:pb-10"
          >
            {t.projects.items.map((p, i) => (
              <TiltCard key={p.id} project={p} index={i} />
            ))}
            <MoreCard />
          </div>
        </div>
      </div>
      <GithubLive />
    </section>
  );
}
