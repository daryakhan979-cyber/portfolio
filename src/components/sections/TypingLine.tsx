"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

const TYPE_MS = 70;
const DELETE_MS = 35;
const HOLD_MS = 2200;

/** Types and deletes each word in turn. Shows the first word statically for reduced-motion users. */
export function TypingLine({ words }: { words: string[] }) {
  const reduceMotion = useReducedMotion();
  const [text, setText] = useState(words[0] ?? "");

  useEffect(() => {
    if (reduceMotion || words.length < 2) return;
    let wordIndex = 0;
    let charIndex = words[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (deleting) {
        charIndex -= 1;
        if (charIndex <= 0) {
          deleting = false;
          wordIndex = (wordIndex + 1) % words.length;
        }
      } else {
        charIndex += 1;
      }
      const word = words[wordIndex];
      setText(word.slice(0, charIndex));

      let delay = deleting ? DELETE_MS : TYPE_MS;
      if (!deleting && charIndex >= word.length) {
        deleting = true;
        delay = HOLD_MS;
      }
      timer = setTimeout(tick, delay);
    };

    timer = setTimeout(tick, HOLD_MS);
    return () => clearTimeout(timer);
  }, [reduceMotion, words]);

  return (
    <>
      <span aria-hidden="true" className="font-medium text-accent">
        {text}
        <span className="caret" />
      </span>
      <span className="sr-only">{words.join(", ")}</span>
    </>
  );
}
