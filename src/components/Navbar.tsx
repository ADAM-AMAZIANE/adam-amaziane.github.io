"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, Menu, X } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { NAV_IDS, socials } from "@/data/content";
import { scrollToId } from "./SmoothScroll";

export default function Navbar({ ready }: { ready: boolean }) {
  const { t, lang, setLang } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollToId(id), open ? 300 : 0);
  };

  return (
    <>
      <motion.header
        initial={{ y: -90, opacity: 0 }}
        animate={ready ? { y: 0, opacity: 1 } : { y: -90, opacity: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-[60] transition-colors duration-300 ${
          scrolled ? "border-b border-line bg-void/70 backdrop-blur-xl" : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-mono text-sm font-bold tracking-tight text-ink"
            data-cursor
          >
            adam<span className="text-neon">.</span>amaziane
            <span className="text-iris">()</span>
          </button>

          <div className="hidden items-center gap-7 lg:flex">
            {NAV_IDS.map((id) => (
              <button
                key={id}
                onClick={() => go(id)}
                className="group font-mono text-xs text-mute transition-colors hover:text-ink"
                data-cursor
              >
                <span className="mr-1 text-neon transition-transform group-hover:mr-2">/</span>
                {t.nav[id]}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden items-center rounded-full border border-line p-1 font-mono text-[10px] sm:flex">
              <button
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === "en" ? "bg-neon/15 text-neon" : "text-mute hover:text-ink"
                }`}
                data-cursor
              >
                EN
              </button>
              <button
                onClick={() => setLang("fr")}
                className={`rounded-full px-2.5 py-1 transition-colors ${
                  lang === "fr" ? "bg-iris/15 text-iris" : "text-mute hover:text-ink"
                }`}
                data-cursor
              >
                FR
              </button>
            </div>

            <a
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden h-9 w-9 items-center justify-center rounded-full border border-line text-mute transition-colors hover:border-neon/50 hover:text-neon sm:flex"
              aria-label="GitHub"
            >
              <Github className="h-4 w-4" />
            </a>

            <button
              onClick={() => go("contact")}
              className="hidden rounded-full border border-neon/40 px-4 py-1.5 font-mono text-xs text-neon transition-colors hover:bg-neon/10 md:block"
              data-cursor
            >
              {t.nav.hire}
            </button>

            <button
              onClick={() => setOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink lg:hidden"
              aria-label="Menu"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[70] flex flex-col bg-void/95 backdrop-blur-xl"
          >
            <div className="flex h-16 items-center justify-between px-6">
              <span className="font-mono text-sm font-bold text-ink">
                adam<span className="text-neon">.</span>amaziane
                <span className="text-iris">()</span>
              </span>
              <button
                onClick={() => setOpen(false)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex flex-1 flex-col items-center justify-center gap-7">
              {NAV_IDS.map((id, i) => (
                <motion.button
                  key={id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i + 0.1, duration: 0.5 }}
                  onClick={() => go(id)}
                  className="font-display text-3xl font-bold text-ink transition-colors hover:text-neon"
                >
                  <span className="mr-3 font-mono text-sm text-neon">0{i + 1}</span>
                  {t.nav[id]}
                </motion.button>
              ))}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="mt-4 flex items-center gap-3 font-mono text-xs"
              >
                <button
                  onClick={() => setLang("en")}
                  className={`rounded-full border border-line px-3 py-1.5 ${
                    lang === "en" ? "text-neon" : "text-mute"
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => setLang("fr")}
                  className={`rounded-full border border-line px-3 py-1.5 ${
                    lang === "fr" ? "text-iris" : "text-mute"
                  }`}
                >
                  FR
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
