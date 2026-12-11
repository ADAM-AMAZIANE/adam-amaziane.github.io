# Adam Amaziane — Portfolio v2

[![Next.js](https://img.shields.io/badge/Next.js-14-000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Three.js](https://img.shields.io/badge/Three.js-R3F-049ef4?logo=threedotjs&logoColor=white)](https://threejs.org)
[![GSAP](https://img.shields.io/badge/GSAP-3-88ce02)](https://gsap.com)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Deployed](https://img.shields.io/badge/live-adam--amaziane.github.io-22d3ee)](https://adam-amaziane.github.io)

This is not a static HTML/CSS/JS portfolio. It is a full **Next.js 14 + TypeScript** application.
On every push to `main`, a **GitHub Actions pipeline** builds the static export and publishes it to
the repository root, where GitHub Pages serves it automatically.

**Live site: [adam-amaziane.github.io](https://adam-amaziane.github.io)**

## Features

- **3D neural-core hero** — custom GLSL shader particles (React Three Fiber) reacting to the mouse
- **GSAP ScrollTrigger horizontal project track** — pinned section that scrolls sideways on desktop
- **Lenis smooth scrolling**, synced with GSAP's ticker
- **Preloader** with counter and curtain reveal
- **Custom cursor** (dot + magnetic ring) and **magnetic buttons** (Framer Motion springs)
- **Bilingual EN/FR** interface with persisted toggle
- **In-browser CV** at `/cv` with a print-ready stylesheet (Save as PDF from the browser)
- **Live GitHub feed** — latest pushed repos fetched in real time from the GitHub API
- **Interactive terminal** easter egg — press `` ` `` or `Ctrl+K`, try `help`, `neofetch`, `sudo hire-adam`
- **Konami code** easter egg (`↑ ↑ ↓ ↓ ← → ← → B A`) — hacker mode with matrix rain
- Fully responsive, `prefers-reduced-motion` aware, SEO metadata + Open Graph

## Stack

| Layer      | Tech                                                        |
| ---------- | ----------------------------------------------------------- |
| Framework  | Next.js 14 (App Router, static export)                       |
| Language   | TypeScript                                                   |
| Styling    | Tailwind CSS                                                 |
| Motion     | GSAP (ScrollTrigger), Framer Motion, Lenis                   |
| 3D         | Three.js via @react-three/fiber, custom GLSL shaders         |
| Icons      | lucide-react                                                 |
| CI/CD      | GitHub Actions: build → static export → auto-publish         |

## Getting started

```bash
npm install
npm run dev      # development at http://localhost:3000
npm run build    # static export into ./out
```

## Project structure

```
src/
├── app/            # layout, home page, /cv route, global styles
├── components/     # Hero, Scene3D, Projects (pinned track), Terminal, ...
├── hooks/          # useTypewriter
├── lib/            # i18n provider, event bus
└── data/           # bilingual content dictionary
```

## Deployment

`.github/workflows/deploy.yml` runs on every push to `main`:

1. `npm install` + `npm run build` → Next.js static export into `out/`
2. The workflow copies `out/` to the repository root and commits it
   (`deploy: rebuild static site from latest source [skip ci]`)
3. GitHub Pages serves the root of `main` — the live site updates in ~2 minutes

The static files at the root (`index.html`, `_next/`, `cv/`, `404.html`, ...) are generated —
edit `src/` and let CI rebuild; do not edit them by hand.

## Easter eggs (mild spoilers)

- `` ` `` or `Ctrl+K` — open a fake terminal with real commands
- Konami code — you will know it when you see it

---

Designed & built by **Adam Amaziane** · [LinkedIn](https://www.linkedin.com/in/adam-amaziane-850521269) · [GitHub](https://github.com/ADAM-AMAZIANE)

License: [MIT](./LICENSE)
