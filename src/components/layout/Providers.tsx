"use client";

import { LazyMotion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";
import { ToastProvider } from "../ui/Toast";

const loadMotionFeatures = () => import("./motionFeatures").then((mod) => mod.default);

/**
 * Client-side providers.
 * - LazyMotion downloads the animation features after first paint (components use `m.*`, not `motion.*`).
 * - `reducedMotion="user"` honours the OS reduced-motion setting.
 */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={loadMotionFeatures} strict>
      <MotionConfig reducedMotion="user">
        <ToastProvider>{children}</ToastProvider>
      </MotionConfig>
    </LazyMotion>
  );
}
