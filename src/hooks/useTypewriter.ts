"use client";

import { useEffect, useRef, useState } from "react";

export default function useTypewriter(
  words: string[],
  typeSpeed = 75,
  deleteSpeed = 40,
  holdTime = 1600
) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    const word = words[wordIndex % words.length];

    let delay = deleting ? deleteSpeed : typeSpeed;
    if (!deleting && text === word) {
      delay = holdTime;
    } else if (deleting && text === "") {
      delay = 300;
    }

    timer.current = window.setTimeout(() => {
      if (!deleting) {
        if (text === word) {
          setDeleting(true);
        } else {
          setText(word.slice(0, text.length + 1));
        }
      } else {
        if (text === "") {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        } else {
          setText(word.slice(0, text.length - 1));
        }
      }
    }, delay);

    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [text, deleting, wordIndex, words, typeSpeed, deleteSpeed, holdTime]);

  return text;
}
