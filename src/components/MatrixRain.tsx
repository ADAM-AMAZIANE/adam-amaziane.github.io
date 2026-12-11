"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MATRIX_EVENT, triggerToast } from "@/lib/events";

const KONAMI = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const GLYPHS = "アイウエオカキクケコサシスセソ011001101010".split("");

export default function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [active, setActive] = useState(false);
  const rafRef = useRef(0);
  const timeoutRef = useRef(0);

  const startRain = useCallback(() => {
    window.clearTimeout(timeoutRef.current);
    setActive(true);
    timeoutRef.current = window.setTimeout(() => setActive(false), 9000);
  }, []);

  useEffect(() => {
    const onMatrix = () => startRain();

    let buffer: string[] = [];
    const onKonami = (e: KeyboardEvent) => {
      buffer = [...buffer, e.key].slice(-KONAMI.length);
      if (buffer.length === KONAMI.length && buffer.every((k, i) => k === KONAMI[i])) {
        triggerToast("HACKER MODE ACTIVATED");
        startRain();
        buffer = [];
      }
    };

    window.addEventListener(MATRIX_EVENT, onMatrix);
    window.addEventListener("keydown", onKonami);
    return () => {
      window.removeEventListener(MATRIX_EVENT, onMatrix);
      window.removeEventListener("keydown", onKonami);
    };
  }, [startRain]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const fontSize = 14;
    const cols = Math.floor(canvas.width / fontSize);
    const drops: number[] = Array.from({ length: cols }, () =>
      Math.floor((Math.random() * canvas.height) / fontSize)
    );

    const draw = () => {
      ctx.fillStyle = "rgba(5, 5, 8, 0.09)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${fontSize}px monospace`;
      for (let i = 0; i < cols; i++) {
        const glyph = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        const y = drops[i] * fontSize;
        ctx.fillStyle = Math.random() > 0.975 ? "#e6fff2" : "#00ff9c";
        ctx.fillText(glyph, i * fontSize, y);
        if (y > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
      rafRef.current = requestAnimationFrame(draw);
    };
    rafRef.current = requestAnimationFrame(draw);

    return () => cancelAnimationFrame(rafRef.current);
  }, [active]);

  return (
    <canvas
      ref={canvasRef}
      className={`pointer-events-none fixed inset-0 z-[75] transition-opacity duration-1000 ${
        active ? "opacity-90" : "opacity-0"
      }`}
      aria-hidden
    />
  );
}
