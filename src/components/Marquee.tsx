"use client";

import { useRef, useEffect, type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

interface MarqueeProps {
  children: ReactNode;
  duration?: number;
  direction?: "left" | "right";
  className?: string;
}

/**
 * Infinite CSS-keyframe marquee.
 * - Content duplicated twice for a seamless loop.
 * - Edge fade via mask-image gradient.
 * - Paused via IntersectionObserver when scrolled offscreen.
 * - Completely still under prefers-reduced-motion.
 */
export default function Marquee({
  children,
  duration = 30,
  direction = "left",
  className = "",
}: MarqueeProps) {
  const reduced = useReducedMotion();
  const name = direction === "left" ? "marqueeLeft" : "marqueeRight";
  const trackRef = useRef<HTMLDivElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  // Pause when offscreen to avoid compositing cost on invisible elements
  useEffect(() => {
    if (reduced) return;
    const track = trackRef.current;
    if (!track) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        track.style.animationPlayState = entry.isIntersecting ? "running" : "paused";
      },
      { threshold: 0 }
    );

    // Observe the wrapper so the threshold fires as soon as any part is visible
    const wrapper = wrapperRef.current;
    if (wrapper) observer.observe(wrapper);

    return () => observer.disconnect();
  }, [reduced]);

  const trackStyle: React.CSSProperties = reduced
    ? { display: "flex" }
    : {
        display: "flex",
        width: "max-content",
        animation: `${name} ${duration}s linear infinite`,
        // Start paused; IntersectionObserver sets it to running when visible
        animationPlayState: "paused",
        willChange: "transform",
      };

  return (
    <>
      <style>{`
        @keyframes marqueeLeft  { from { transform: translateX(0); }    to { transform: translateX(-50%); } }
        @keyframes marqueeRight { from { transform: translateX(-50%); } to { transform: translateX(0); }    }
      `}</style>

      <div
        ref={wrapperRef}
        className={`overflow-hidden ${className}`}
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <div ref={trackRef} style={trackStyle}>
          <div className="flex items-center shrink-0">{children}</div>
          {!reduced && (
            <div className="flex items-center shrink-0" aria-hidden="true">
              {children}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
