"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LETTERS = "ADAM.AMAZIANE".split("");

export default function Preloader({ onDone }: { onDone: () => void }) {
  const [count, setCount] = useState(0);
  const [gone, setGone] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    let v = 0;
    const id = window.setInterval(() => {
      v += Math.floor(Math.random() * 11) + 5;
      if (v >= 100) {
        v = 100;
        window.clearInterval(id);
        window.setTimeout(() => {
          setGone(true);
          doneRef.current();
        }, 400);
      }
      setCount(v);
    }, 80);
    return () => window.clearInterval(id);
  }, []);

  return (
    <AnimatePresence>
      {!gone && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-void"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="font-mono text-xs tracking-[0.4em] text-mute">
            initializing portfolio
          </div>
          <div className="mt-6 flex gap-[2px] font-mono text-sm text-mute">
            {LETTERS.map((l, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 + i * 0.05, duration: 0.4 }}
                className={i < 4 ? "text-ink" : "text-neon"}
              >
                {l}
              </motion.span>
            ))}
          </div>
          <div className="mt-10 w-56">
            <div className="h-px w-full bg-line">
              <div
                className="h-px bg-gradient-to-r from-neon to-iris transition-all duration-150"
                style={{ width: `${count}%` }}
              />
            </div>
            <div className="mt-3 flex justify-between font-mono text-[10px] text-mute">
              <span>loading assets</span>
              <span className="text-neon">{count}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
