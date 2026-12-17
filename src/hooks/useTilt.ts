"use client";

import { useRef, useCallback } from "react";
import { useSpring, useMotionValue, type MotionValue } from "motion/react";
import { useReducedMotion } from "motion/react";
import { useCoarsePointer } from "./useCoarsePointer";

interface TiltValues {
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  onMouseMove: (e: React.MouseEvent<HTMLElement>) => void;
  onMouseLeave: () => void;
  ref: React.RefObject<HTMLElement | null>;
}

/**
 * Returns spring-driven rotateX / rotateY motion values for a 3-D tilt effect.
 * Returns zero values and no-op handlers on coarse pointer or reduced motion.
 */
export function useTilt(maxAngle = 8): TiltValues {
  const shouldReduceMotion = useReducedMotion();
  const isCoarse = useCoarsePointer();
  const enabled = !shouldReduceMotion && !isCoarse;

  const ref = useRef<HTMLElement | null>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const rotateX = useSpring(rawX, { stiffness: 300, damping: 24 });
  const rotateY = useSpring(rawY, { stiffness: 300, damping: 24 });

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLElement>) => {
      if (!enabled || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = (e.clientX - cx) / (rect.width / 2);
      const ny = (e.clientY - cy) / (rect.height / 2);
      rawY.set(nx * maxAngle);
      rawX.set(-ny * maxAngle);
    },
    [enabled, maxAngle, rawX, rawY]
  );

  const onMouseLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return { rotateX, rotateY, onMouseMove, onMouseLeave, ref };
}
