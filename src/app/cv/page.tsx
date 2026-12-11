"use client";

import Link from "next/link";
import { ArrowLeft, Printer } from "lucide-react";
import { I18nProvider, useI18n } from "@/lib/i18n";
import { socials, NAV_IDS } from "@/data/content";

function CvContent() {
  const { t, lang, setLang } = useI18n();

  return (
    <div className="print-light min-h-screen bg-void py-10 text-ink">
      <div className="mx-auto max-w-3xl px-6">
        {/* toolbar */}
        <div className="no-print mb-10 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-2 font-mono text-xs text-mute transition-colors hover:text-neon"
          >
            <ArrowLeft className="h-4 w-4" />
            {t.cv.back}
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex items-center rounded-full border border-line p-1 font-mono text-[10px]">
              <button
                onClick={() => setLang("en")}
                className={`rounded-full px-2.5 py-1 ${lang === "en" ? "text-neon" : "text-mute"}`}
              >
                EN
              </button>
              <button
                onClick={() => setLang("fr")}
                className={`rounded-full px-2.5 py-1 ${lang === "fr" ? "text-iris" : "text-mute"}`}
              >
                FR
              </button>
            </div>
            <button
              onClick={() => window.print()}
              className="flex items-center gap-2 rounded-full bg-neon px-5 py-2.5 text-sm font-semibold text-void shadow-[0_0_30px_rgba(34,211,238,0.25)]"
            >
              <Printer className="h-4 w-4" />
              {t.cv.print}
            </button>
          </div>
        </div>

        {/* sheet */}
        <div className="rounded-2xl border border-line bg-panel p-10 print:rounded-none print:border-0">
          <header className="border-b border-line pb-6">
            <h1 className="font-display text-4xl font-bold tracking-tight">
              Adam <span className="text-gradient print-accent">Amaziane</span>
            </h1>
            <p className="mt-2 font-mono text-sm text-mute">
              AI Engineer | Full-Stack Developer — 5th-year State Engineering student (MIAGE)
            </p>
            <p className="mt-3 font-mono text-xs leading-relaxed text-mute">
              {socials.email} · {socials.location} · github.com/ADAM-AMAZIANE ·
              linkedin.com/in/adam-amaziane-850521269
            </p>
          </header>

          <section className="mt-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-neon print-accent">
              {t.cv.sections.profile}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/85">{t.cv.profile}</p>
          </section>

          <section className="mt-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-neon print-accent">
              {t.cv.sections.experience}
            </h2>
            <div className="mt-4 space-y-5">
              {t.experience.entries.map((e) => (
                <div key={e.period}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-semibold text-ink">{e.role}</div>
                    <div className="font-mono text-xs text-mute">{e.period}</div>
                  </div>
                  <div className="text-sm italic text-mute">{e.org}</div>
                  <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-ink/80">
                    {e.bullets.map((b) => (
                      <li key={b.slice(0, 24)}>{b}</li>
                    ))}
                  </ul>
                  <div className="mt-1.5 font-mono text-[11px] text-mute">
                    {e.tech.join(" · ")}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-neon print-accent">
              {t.cv.sections.projects}
            </h2>
            <div className="mt-4 space-y-5">
              {t.projects.items.map((p) => (
                <div key={p.id}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-semibold text-ink">
                      {p.title} — <span className="font-normal text-mute">{p.subtitle}</span>
                    </div>
                    <div className="font-mono text-xs text-mute">{p.period}</div>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/80">{p.desc}</p>
                  <div className="mt-1.5 font-mono text-[11px] text-mute">
                    {p.tech.join(" · ")}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-neon print-accent">
              {t.cv.sections.education}
            </h2>
            <div className="mt-4 space-y-4">
              {t.experience.education.map((ed) => (
                <div key={ed.period}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="font-semibold text-ink">
                      {ed.degree} — <span className="font-normal text-mute">{ed.school}</span>
                    </div>
                    <div className="font-mono text-xs text-mute">{ed.period}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-neon print-accent">
              {t.cv.sections.skills}
            </h2>
            <div className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {t.skills.categories.map((c) => (
                <div key={c.title} className="text-sm">
                  <span className="font-semibold text-ink">{c.title}:</span>{" "}
                  <span className="text-ink/75">{c.items.map((i) => i.name).join(", ")}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8 border-t border-line pt-6">
            <h2 className="font-mono text-xs uppercase tracking-[0.3em] text-neon print-accent">
              {t.cv.sections.languages}
            </h2>
            <p className="mt-3 text-sm text-ink/85">{t.cv.languages}</p>
            <p className="mt-1 text-sm text-ink/75">{t.cv.interests}</p>
          </section>
        </div>

        <p className="no-print mt-6 text-center font-mono text-[11px] text-mute/60">{t.cv.tip}</p>
      </div>
    </div>
  );
}

export default function CvPage() {
  return (
    <I18nProvider>
      <CvContent />
    </I18nProvider>
  );
}
