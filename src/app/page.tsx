"use client";

import { useState } from "react";
import { I18nProvider } from "@/lib/i18n";
import SmoothScroll from "@/components/SmoothScroll";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Terminal from "@/components/Terminal";
import MatrixRain from "@/components/MatrixRain";
import Toasts from "@/components/Toasts";

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  return (
    <I18nProvider>
      <SmoothScroll>
        <Preloader onDone={() => setLoaded(true)} />
        <CustomCursor />
        <Navbar ready={loaded} />
        <main>
          <Hero ready={loaded} />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <Terminal />
        <MatrixRain />
        <Toasts />
      </SmoothScroll>
    </I18nProvider>
  );
}
