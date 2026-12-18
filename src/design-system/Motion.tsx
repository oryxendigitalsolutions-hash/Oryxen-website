"use client";

import React from "react";
import {
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from "motion/react";
import { EASE } from "@/lib/motion";

/**
 * Global MotionConfig wrapper respecting OS reduced-motion preferences.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/**
 * Scrolls to a section by ID.
 * Uses Lenis when available (smooth wheel active), falls back to scrollIntoView.
 * scroll-padding-top: 110px in globals.css handles the sticky navbar offset.
 */
export function scrollToSection(id: string, shouldReduceMotion?: boolean | null) {
  if (typeof window === "undefined") return;
  const el = document.getElementById(id);
  if (!el) return;

  const prefersReduced =
    shouldReduceMotion ??
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const lenis = (window as unknown as Record<string, unknown>).__lenis as
    | { scrollTo: (target: HTMLElement, opts: { offset: number; duration: number }) => void }
    | undefined;

  if (lenis && !prefersReduced) {
    lenis.scrollTo(el, { offset: -110, duration: 1.1 });
  } else {
    el.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth" });
  }
}

export interface RevealProps extends Omit<HTMLMotionProps<"div">, "children"> {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  y?: number;
  className?: string;
}

/**
 * Scroll-triggered reveal wrapper using `amount: "some"` so tall sections
 * on short viewports or mobile never stay stuck at opacity: 0.
 */
export function Reveal({
  children,
  delay = 0,
  duration = 0.8,
  y = 40,
  className = "",
  ...props
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return (
      <div className={className} {...(props as React.HTMLAttributes<HTMLDivElement>)}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration, delay, ease: EASE }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  );
}

/**
 * Slim electric-blue-to-cyan page scroll progress bar.
 */
export function ScrollProgressBar({ className = "" }: { className?: string }) {
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.3,
    restDelta: 0.001,
  });

  const scaleX = shouldReduceMotion ? scrollYProgress : smoothProgress;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none h-[2px] w-full overflow-hidden bg-white/[0.04] ${className}`}
    >
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-full w-full bg-gradient-to-r from-primary via-primary-hover to-accent shadow-[0_0_10px_rgba(0,210,255,0.55)]"
      />
    </div>
  );
}

export interface SectionStepBadgeProps {
  current: number;
  total: number;
  label?: string;
  className?: string;
}

/**
 * Numbered section/step indicator (e.g., 01 / 06) in the dark navy aesthetic.
 */
export function SectionStepBadge({
  current,
  total,
  label,
  className = "",
}: SectionStepBadgeProps) {
  const fmt = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3 py-1 rounded-full bg-surface-elevated/80 border border-primary/25 text-[11px] font-mono tracking-wider text-text-secondary select-none ${className}`}
    >
      <span className="text-accent font-semibold">{fmt(current)}</span>
      <span className="text-text-muted">/</span>
      <span className="text-text-muted">{fmt(total)}</span>
      {label && (
        <>
          <span className="w-1 h-1 rounded-full bg-primary/50" aria-hidden="true" />
          <span className="uppercase text-text-secondary/90">{label}</span>
        </>
      )}
    </div>
  );
}
