/**
 * Shared motion constants for the Oryxen Studios website.
 * All animation values derive from here so tweaks stay in one place.
 */

export { useReducedMotion } from "motion/react";

/** The common cubic-bezier used across reveals and transitions. */
export const EASE = [0.22, 1, 0.36, 1] as const;

export const duration = {
  /** Fast UI feedback: button press, tooltip, micro-interaction */
  ui: 0.3,
  /** Mid-range: card hovers, state transitions */
  mid: 0.5,
  /** Section entrance reveals */
  reveal: 0.75,
  /** Slower, more cinematic reveals */
  revealSlow: 0.9,
  /** Long ambient / continuous loops */
  ambient: 18,
} as const;

export const stagger = {
  /** Default card/column stagger */
  default: 0.12,
  /** Tighter stagger for many small items */
  tight: 0.08,
  /** Nav / mobile menu cascade */
  nav: 0.06,
} as const;

/** Spring preset for the navbar scroll progress bar */
export const progressSpring = {
  stiffness: 120,
  damping: 24,
  mass: 0.3,
} as const;

/** Spring preset for the nav active-section pill */
export const pillSpring = {
  stiffness: 380,
  damping: 32,
} as const;

/** Spring preset for card hovers and 3D tilt */
export const cardSpring = {
  stiffness: 300,
  damping: 24,
} as const;

/** Spring preset for magnetic buttons */
export const magneticSpring = {
  duration: 0.9,
  ease: "elastic.out(1, 0.4)",
} as const;
