"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { fallbackRepos, socials } from "@/data/content";

type Repo = {
  name: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  html_url: string;
  stargazers_count: number;
};

const LANG_COLORS: Record<string, string> = {
  Java: "#b07219",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  PHP: "#4f5d95",
  HTML: "#e34c26",
  CSS: "#563d7c",
  Python: "#3572a5",
};

function RepoCard({ repo, index }: { repo: Repo; index: number }) {
  const { lang } = useI18n();
  const color = LANG_COLORS[repo.language ?? ""] ?? "#22d3ee";
  const date = new Date(repo.pushed_at).toLocaleDateString(lang, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col rounded-xl border border-line bg-panel/50 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-neon/40"
      style={{ transitionDelay: `${index * 20}ms` }}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="truncate font-mono text-sm font-bold text-ink transition-colors group-hover:text-neon">
          {repo.name}
        </span>
        <Star className="h-3.5 w-3.5 shrink-0 text-mute/60 transition-colors group-hover:text-neon" />
      </div>
      <p className="mt-2 line-clamp-2 flex-1 text-xs leading-relaxed text-mute">
        {repo.description || "-"}
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-line pt-3 font-mono text-[10px] text-mute/70">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
          {repo.language ?? "code"}
        </span>
        <span>pushed {date}</span>
      </div>
    </a>
  );
}

export default function GithubLive() {
  const { t } = useI18n();
  const [repos, setRepos] = useState<Repo[] | null>(null);

  useEffect(() => {
    let alive = true;
    fetch("https://api.github.com/users/ADAM-AMAZIANE/repos?sort=pushed&per_page=100")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error("api"))))
      .then((data) => {
        if (!alive) return;
        const list = (Array.isArray(data) ? data : [])
          .filter(
            (r: Repo & { fork: boolean }) =>
              !r.fork && !["ADAM-AMAZIANE", "adam-amaziane.github.io"].includes(r.name)
          )
          .slice(0, 4);
        setRepos(list);
      })
      .catch(() => {
        if (alive) setRepos([]);
      });
    return () => {
      alive = false;
    };
  }, []);

  const display: Repo[] =
    repos && repos.length > 0
      ? repos
      : fallbackRepos.map((r) => ({
          name: r.name,
          description: r.description,
          language: r.language,
          pushed_at: new Date().toISOString(),
          html_url: `${socials.github}/${r.name}`,
          stargazers_count: 0,
        }));

  return (
    <div className="mx-auto mt-20 max-w-6xl px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="relative flex h-2 w-2">
            <span className="absolute h-full w-full animate-ping rounded-full bg-neon opacity-60" />
            <span className="relative h-2 w-2 rounded-full bg-neon" />
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.3em] text-ink">
            {t.projects.liveTitle}
          </span>
        </div>
        <span className="font-mono text-[10px] text-mute">{t.projects.liveNote}</span>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {repos === null
          ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="h-40 animate-pulse rounded-xl border border-line bg-panel/40"
              />
            ))
          : display.map((r, i) => <RepoCard key={r.name} repo={r} index={i} />)}
      </div>
    </div>
  );
}
