"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "motion/react";

/**
 * Custom cursor — desktop only (pointer: fine).
 * - 8 px dot  follows mouse at 0.1 s
 * - 40 px ring follows mouse at 0.5 s
 * - Ring expands + shows "VIEW" text over [data-cursor] elements
 * - Disabled under prefers-reduced-motion or on touch devices
 */
export default function Cursor() {
  const shouldReduceMotion = useReducedMotion();
  const dotRef  = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    // Fine-pointer check — coarse = touch/stylus
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (shouldReduceMotion) return;

    const dot  = dotRef.current;
    const ring = ringRef.current;
    const text = textRef.current;
    if (!dot || !ring || !text) return;

    // Start invisible
    gsap.set([dot, ring], { opacity: 0 });

    const dotX  = gsap.quickTo(dot,  "x", { duration: 0.1, ease: "power3.out" });
    const dotY  = gsap.quickTo(dot,  "y", { duration: 0.1, ease: "power3.out" });
    const ringX = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3.out" });
    const ringY = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3.out" });

    let visible = false;

    const onMove = (e: MouseEvent) => {
      dotX(e.clientX);
      dotY(e.clientY);
      ringX(e.clientX);
      ringY(e.clientY);
      if (!visible) {
        visible = true;
        gsap.to([dot, ring], { opacity: 1, duration: 0.25 });
      }
    };

    const onLeave = () => {
      visible = false;
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
    };

    const onOver = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("[data-cursor]");
      if (el) {
        // Large ring with label
        gsap.to(ring, {
          scale: 2.2,
          borderColor: "rgba(0,210,255,0.9)",
          duration: 0.35,
          ease: "power2.out",
        });
        gsap.to(dot, { scale: 0, duration: 0.2 });
        gsap.to(text, { opacity: 1, duration: 0.2 });
      } else if ((e.target as HTMLElement).closest("a, button, [role=button]")) {
        // Moderate expand on other interactive elements
        gsap.to(ring, {
          scale: 1.5,
          borderColor: "rgba(22,140,255,0.8)",
          duration: 0.3,
        });
        gsap.to(dot, { scale: 0.6, duration: 0.2 });
      }
    };

    const onOut = (e: MouseEvent) => {
      const el = (e.target as HTMLElement).closest("[data-cursor], a, button, [role=button]");
      if (el) {
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(22,140,255,0.55)",
          duration: 0.35,
        });
        gsap.to(dot, { scale: 1, duration: 0.25 });
        gsap.to(text, { opacity: 0, duration: 0.15 });
      }
    };

    document.addEventListener("mousemove",  onMove);
    document.addEventListener("mouseleave", onLeave);
    document.addEventListener("mouseover",  onOver);
    document.addEventListener("mouseout",   onOut);
    document.documentElement.style.cursor = "none";

    return () => {
      document.removeEventListener("mousemove",  onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.removeEventListener("mouseover",  onOver);
      document.removeEventListener("mouseout",   onOut);
      document.documentElement.style.cursor = "";
    };
  }, [shouldReduceMotion]);

  // Render nothing on server or when disabled
  if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return null;

  return (
    <>
      {/* 8 px dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-[9999] top-0 left-0 w-2 h-2 rounded-full bg-accent"
        style={{ opacity: 0, transform: "translate(-50%, -50%)" }}
      />
      {/* 40 px ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed z-[9998] top-0 left-0 w-10 h-10 rounded-full border-2 border-primary/55 flex items-center justify-center"
        style={{ opacity: 0, transform: "translate(-50%, -50%)" }}
      >
        <span
          ref={textRef}
          className="text-[8px] font-mono uppercase tracking-widest text-white select-none"
          style={{ opacity: 0 }}
        >
          VIEW
        </span>
      </div>
    </>
  );
}
