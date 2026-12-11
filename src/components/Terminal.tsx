"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { triggerMatrix } from "@/lib/events";
import { scrollToId } from "./SmoothScroll";

type Line = { id: number; kind: "in" | "out" | "err"; text: string };

const BANNER = [
  "Welcome to AdamOS v5.0 (MIAGE kernel)",
  "Last login: today from EMSI Tangier",
  "Type 'help' to list commands.",
];

const HELP = [
  "Available commands:",
  "  whoami          who is this guy",
  "  skills          tech stack summary",
  "  projects        featured projects",
  "  experience      internships",
  "  neofetch        system info",
  "  contact         how to reach me",
  "  socials         links",
  "  cv              open the in-browser CV",
  "  matrix          follow the white rabbit",
  "  sudo hire-adam  grant the internship",
  "  clear           wipe the screen",
  "  exit            close terminal",
];

const WHOAMI = [
  "adam amaziane - 5th-year software engineering student (MIAGE, EMSI Tangier)",
  "AI engineer in training: LLM agents, RAG pipelines, full-stack platforms.",
  "Status: hunting for a PFE internship.",
];

const SKILLS = [
  "ai      :: ollama - tool calling - rag - pgvector - power bi",
  "langs   :: python - java 21 - typescript - c++ - php - sql",
  "web     :: spring boot - react - angular - laravel - tailwind",
  "devops  :: docker - k8s - github actions - jenkins - azure - aws",
];

const PROJECTS = [
  "flowpilot-ai    :: AI-augmented project mgmt (agent + RAG, ollama, pgvector)",
  "smarter         :: synchronous quiz platform (react, laravel, firebase)",
  "emsi-clubs      :: clubs management (react, laravel, mysql)",
  "prod-dashboard  :: production analytics (python, sql, power bi)",
];

const EXPERIENCE = [
  "2026 :: TI Fluid Systems  - production dashboard (python, sql, power bi)",
  "2025 :: Noussamevent      - e-commerce store (wordpress)",
  "2024 :: LEAR Corporation  - VBA process automation",
];

const CONTACT = [
  "email    :: adam.amaziane@emsi-edu.ma",
  "github   :: github.com/ADAM-AMAZIANE",
  "linkedin :: linkedin.com/in/adam-amaziane-850521269",
  "location :: tangier, morocco",
];

const SOCIALS = [
  "github   :: https://github.com/ADAM-AMAZIANE",
  "linkedin :: https://www.linkedin.com/in/adam-amaziane-850521269",
];

const NEOFETCH = [
  "      _  _  _        adam@portfolio",
  "    | | | | |       -------------------",
  "    |  \\ /  |        OS     : AdamOS 5.0 (MIAGE kernel)",
  "    | |\\ /| |        Host   : adam-amaziane.github.io",
  "    |_|  |_|        Shell  : typescript + next.js 14",
  "                    CPU    : caffeine @ 4.2GHz",
  "                    Memory : llm / rag / agents",
  "                    Uptime : 5 years of engineering school",
];

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [histIdx, setHistIdx] = useState(-1);
  const idRef = useRef(0);
  const historyRef = useRef<string[]>([]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openRef = useRef(false);
  const router = useRouter();

  const push = (kind: Line["kind"], texts: string[]) =>
    setLines((prev) => [...prev, ...texts.map((text) => ({ id: idRef.current++, kind, text }))]);

  const openTerm = () => {
    setOpen(true);
    openRef.current = true;
    window.__lenis?.stop();
    window.setTimeout(() => inputRef.current?.focus(), 60);
    setLines((prev) => {
      if (prev.length === 0) {
        return BANNER.map((text) => ({ id: idRef.current++, kind: "out" as const, text }));
      }
      return prev;
    });
  };

  const closeTerm = () => {
    setOpen(false);
    openRef.current = false;
    window.__lenis?.start();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "`" || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k")) {
        e.preventDefault();
        if (openRef.current) closeTerm();
        else openTerm();
        return;
      }
      if (e.key === "Escape" && openRef.current) closeTerm();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines, open]);

  const exec = (raw: string) => {
    const cmd = raw.trim();
    push("in", [`$ ${cmd}`]);
    if (!cmd) return;
    historyRef.current.push(cmd);
    setHistIdx(-1);
    const parts = cmd.toLowerCase().split(/\s+/);
    const name = parts[0];
    const args = parts.slice(1);
    switch (name) {
      case "help":
        push("out", HELP);
        break;
      case "whoami":
        push("out", WHOAMI);
        break;
      case "skills":
        push("out", SKILLS);
        break;
      case "projects":
        push("out", PROJECTS);
        break;
      case "experience":
        push("out", EXPERIENCE);
        break;
      case "contact":
        push("out", CONTACT);
        break;
      case "socials":
        push("out", SOCIALS);
        break;
      case "cv":
        push("out", ["opening /cv ..."]);
        window.setTimeout(() => {
          closeTerm();
          router.push("/cv");
        }, 500);
        break;
      case "matrix":
        triggerMatrix();
        push("out", ["wake up... the portfolio has you..."]);
        break;
      case "neofetch":
        push("out", NEOFETCH);
        break;
      case "hire":
        push("out", ["smart move. opening contact channel..."]);
        window.setTimeout(() => {
          closeTerm();
          scrollToId("contact");
        }, 600);
        break;
      case "sudo":
        if (args[0] === "hire-adam") {
          push("out", [
            "[sudo] password for recruiter: ********",
            "Permission granted. Opening contact channel...",
          ]);
          window.setTimeout(() => {
            closeTerm();
            scrollToId("contact");
          }, 800);
        } else {
          push("err", ["sudo: only 'sudo hire-adam' is supported here"]);
        }
        break;
      case "clear":
        setLines([]);
        break;
      case "exit":
        closeTerm();
        break;
      default:
        push("err", [`command not found: ${name} - try 'help'`]);
    }
  };

  const onInputKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      exec(value);
      setValue("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const h = historyRef.current;
      if (h.length === 0) return;
      const idx = histIdx === -1 ? h.length - 1 : Math.max(0, histIdx - 1);
      setHistIdx(idx);
      setValue(h[idx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const h = historyRef.current;
      if (histIdx === -1) return;
      const idx = histIdx + 1;
      if (idx >= h.length) {
        setHistIdx(-1);
        setValue("");
      } else {
        setHistIdx(idx);
        setValue(h[idx]);
      }
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[80] bg-void/70 backdrop-blur-sm"
            onClick={closeTerm}
          />
          <motion.div
            initial={{ opacity: 0, y: 48, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 48, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed left-1/2 top-1/2 z-[81] w-[min(92vw,720px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-line bg-[#08080f] shadow-[0_24px_80px_rgba(0,0,0,0.7)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-line bg-panel/70 px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <span className="h-3 w-3 rounded-full bg-[#28c840]" />
                <span className="ml-3 font-mono text-xs text-mute">adam@portfolio: ~</span>
              </div>
              <button
                onClick={closeTerm}
                className="flex h-6 w-6 items-center justify-center rounded text-mute hover:text-ink"
                aria-label="Close terminal"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
            <div
              ref={bodyRef}
              className="h-[340px] overflow-y-auto p-4 font-mono text-[13px] leading-relaxed"
            >
              {lines.map((l) => (
                <div
                  key={l.id}
                  className={`whitespace-pre-wrap break-words ${
                    l.kind === "in"
                      ? "text-iris"
                      : l.kind === "err"
                        ? "text-red-400"
                        : "text-mute"
                  }`}
                >
                  {l.text}
                </div>
              ))}
              <div className="mt-1 flex items-center">
                <span className="text-neon">adam@emsi</span>
                <span className="text-mute">:~$&nbsp;</span>
                <input
                  ref={inputRef}
                  value={value}
                  onChange={(e) => setValue(e.target.value)}
                  onKeyDown={onInputKey}
                  className="flex-1 bg-transparent text-ink caret-neon outline-none"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  aria-label="Terminal input"
                />
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
