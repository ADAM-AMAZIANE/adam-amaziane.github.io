import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://adam-amaziane.github.io"),
  title: "Adam Amaziane — AI Engineer & Full-Stack Developer",
  description:
    "Portfolio of Adam Amaziane, 5th-year software engineering student at EMSI Tangier. AI-augmented products: LLM agents, RAG pipelines and full-stack platforms. Built with Next.js, TypeScript, Three.js and GSAP.",
  keywords: [
    "Adam Amaziane",
    "AI Engineer",
    "Full-Stack Developer",
    "LLM",
    "RAG",
    "Ollama",
    "Next.js",
    "Portfolio",
    "EMSI",
    "Tangier",
  ],
  authors: [{ name: "Adam Amaziane" }],
  openGraph: {
    title: "Adam Amaziane — AI Engineer & Full-Stack Developer",
    description:
      "AI-augmented products: LLM agents, RAG pipelines and full-stack platforms. 3D, motion design and easter eggs inside.",
    url: "https://adam-amaziane.github.io",
    siteName: "Adam Amaziane Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Adam Amaziane — AI Engineer & Full-Stack Developer",
    description:
      "AI-augmented products: LLM agents, RAG pipelines and full-stack platforms.",
  },
  robots: "index, follow",
};

export const viewport: Viewport = {
  themeColor: "#050508",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-void font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
