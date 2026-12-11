"use client";

import { useI18n } from "@/lib/i18n";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 md:flex-row">
        <div className="font-mono text-xs text-mute">
          © {new Date().getFullYear()} — {t.footer.rights}
        </div>
        <div className="font-mono text-[10px] text-mute/60">{t.footer.stack}</div>
        <div className="flex gap-5 font-mono text-[10px] text-mute/60">
          <span className="hidden sm:inline">{t.footer.hint1}</span>
          <span>{t.footer.hint2}</span>
        </div>
      </div>
    </footer>
  );
}
