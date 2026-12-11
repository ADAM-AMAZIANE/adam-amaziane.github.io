"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Check, Copy, Github, Linkedin } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { socials } from "@/data/content";
import MagneticButton from "./MagneticButton";

export default function Contact() {
  const { t } = useI18n();
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(socials.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${socials.email}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-iris/[0.06] blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,black,transparent)]" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-mono text-sm text-neon"
        >
          <span className="text-mute">{"//"}</span> 05. contact
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
          className="mt-6 font-display text-5xl font-bold leading-tight tracking-tight text-ink sm:text-7xl"
        >
          {t.contact.title1}
          <br />
          <span className="text-gradient">{t.contact.title2}</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-mute"
        >
          {t.contact.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            className="rounded-full bg-neon px-8 py-3.5 font-semibold text-void shadow-[0_0_40px_rgba(34,211,238,0.3)] transition-shadow hover:shadow-[0_0_60px_rgba(34,211,238,0.5)]"
            href={`mailto:${socials.email}`}
          >
            <span className="flex items-center gap-2">
              <Mail className="h-4 w-4" />
              {t.contact.emailCta}
            </span>
          </MagneticButton>

          <button
            onClick={copyEmail}
            className="flex items-center gap-2 rounded-full border border-line px-6 py-3.5 font-mono text-sm text-mute transition-colors hover:border-neon/50 hover:text-ink"
            data-cursor
          >
            {copied ? <Check className="h-4 w-4 text-neon" /> : <Copy className="h-4 w-4" />}
            {socials.email}
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="mt-10 flex items-center justify-center gap-3"
        >
          <a
            href={socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-mute transition-colors hover:border-neon/50 hover:text-neon"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-mute transition-colors hover:border-iris/50 hover:text-iris"
            aria-label="LinkedIn"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.55 }}
          className="mt-12 space-y-3"
        >
          <div className="flex items-center justify-center gap-2.5 font-mono text-xs text-mute">
            <span className="h-1.5 w-1.5 animate-pulse-slow rounded-full bg-neon" />
            {t.contact.availability}
          </div>
          <div className="font-mono text-[10px] text-mute/60">{t.contact.hint}</div>
        </motion.div>
      </div>
    </section>
  );
}
