"use client";

import { useRef, useCallback, type ReactNode } from "react";
import gsap from "gsap";
import { useReducedMotion } from "motion/react";
import { useCoarsePointer } from "@/hooks/useCoarsePointer";

interface MagneticProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Wraps a child element with a magnetic hover effect using GSAP quickTo.
 * Desktop only — disabled on coarse pointers and reduced-motion.
 */
export default function Magnetic({
  children,
  strength = 0.3,
  className = "",
}: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const isCoarse = useCoarsePointer();

  const xTo = useRef<gsap.QuickToFunc | null>(null);
  const yTo = useRef<gsap.QuickToFunc | null>(null);

  const enabled = !shouldReduceMotion && !isCoarse;

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!enabled || !ref.current) return;
      const el = ref.current;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;

      if (!xTo.current) {
        xTo.current = gsap.quickTo(el, "x", {
          duration: 0.9,
          ease: "elastic.out(1, 0.4)",
        });
      }
      if (!yTo.current) {
        yTo.current = gsap.quickTo(el, "y", {
          duration: 0.9,
          ease: "elastic.out(1, 0.4)",
        });
      }

      xTo.current((e.clientX - cx) * strength);
      yTo.current((e.clientY - cy) * strength);
    },
    [enabled, strength]
  );

  const onMouseLeave = useCallback(() => {
    if (!enabled || !ref.current) return;
    if (xTo.current) xTo.current(0);
    if (yTo.current) yTo.current(0);
  }, [enabled]);

  return (
    <div
      ref={ref}
      className={className}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
    >
      {children}
    </div>
  );
}
