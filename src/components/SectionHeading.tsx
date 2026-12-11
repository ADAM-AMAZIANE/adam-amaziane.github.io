"use client";

import { motion } from "framer-motion";

export default function SectionHeading({
  index,
  title,
  note,
}: {
  index: string;
  title: string;
  note?: string;
}) {
  return (
    <div className="mb-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="flex items-end justify-between gap-6"
      >
        <div>
          <div className="font-mono text-sm text-neon">
            <span className="text-mute">{"//"}</span> {index}.
          </div>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-ink sm:text-5xl">
            {title}
          </h2>
        </div>
        {note && (
          <p className="hidden max-w-xs pb-2 text-right font-mono text-xs leading-relaxed text-mute md:block">
            {note}
          </p>
        )}
      </motion.div>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        className="mt-8 h-px origin-left bg-gradient-to-r from-neon via-iris to-transparent"
      />
    </div>
  );
}
