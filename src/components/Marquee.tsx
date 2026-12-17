"use client";

import { type ReactNode } from "react";
import { useReducedMotion } from "motion/react";

interface MarqueeProps {
  children: ReactNode;
  /** Duration for one full pass in seconds (default 30) */
  duration?: number;
  direction?: "left" | "right";
  className?: string;
}

/**
 * Infinite CSS-keyframe marquee.
 * - Content duplicated twice for a seamless loop.
 * - Edge fade via mask-image gradient.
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

  const trackStyle: React.CSSProperties = reduced
    ? { display: "flex" }
    : {
        display: "flex",
        width: "max-content",
        animation: `${name} ${duration}s linear infinite`,
        willChange: "transform",
      };

  return (
    <>
      <style>{`
        @keyframes marqueeLeft  { from { transform: translateX(0); }    to { transform: translateX(-50%); } }
        @keyframes marqueeRight { from { transform: translateX(-50%); } to { transform: translateX(0); }    }
      `}</style>

      <div
        className={`overflow-hidden ${className}`}
        style={{
          maskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
        }}
      >
        <div style={trackStyle}>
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
