"use client";

import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";

interface StatCounterProps {
  value: number;
  decimals?: number;
  /** Rendered smaller after the number, e.g. "+" or " / 4.0". */
  suffix?: string;
}

/**
 * Counts up to `value` once scrolled into view. The final value is rendered on the
 * server, so it is correct without JavaScript and for reduced-motion users.
 */
export function StatCounter({ value, decimals = 0, suffix = "" }: StatCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const element = ref.current;
    if (!element || !inView || reduceMotion) return;
    // Small requestAnimationFrame loop with ease-out-cubic, instead of a full animation library.
    const duration = 1400;
    const start = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      element.textContent = (value * (1 - (1 - progress) ** 3)).toFixed(decimals);
      if (progress < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [inView, reduceMotion, value, decimals]);

  const finalText = value.toFixed(decimals);
  return (
    <>
      <span aria-hidden="true" className="tabular-nums">
        <span ref={ref}>{finalText}</span>
        {suffix && <span className="text-[0.55em] font-medium text-muted">{suffix}</span>}
      </span>
      <span className="sr-only">
        {finalText}
        {suffix}
      </span>
    </>
  );
}
