"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useReducedMotion } from "motion/react";

interface TypewriterProps {
  strings: string[];
  /** Characters per second (default 25) */
  charSpeed?: number;
  /** Pause between strings in ms (default 1200) */
  pauseMs?: number;
  className?: string;
  caretClassName?: string;
}

/**
 * Cycles through an array of strings with a GSAP-powered typewriter effect
 * and a blinking caret. Falls back to static first string on reduced-motion.
 */
export default function Typewriter({
  strings,
  charSpeed = 25,
  pauseMs = 1200,
  className = "",
  caretClassName = "",
}: TypewriterProps) {
  const shouldReduceMotion = useReducedMotion();
  const textRef = useRef<HTMLSpanElement>(null);
  const caretRef = useRef<HTMLSpanElement>(null);
  const [displayText, setDisplayText] = useState(strings[0] ?? "");

  useEffect(() => {
    if (shouldReduceMotion) return;
    if (!textRef.current || !caretRef.current) return;
    if (strings.length === 0) return;

    const msPerChar = 1000 / charSpeed;
    let tl: gsap.core.Timeline | null = null;
    let destroyed = false;

    const run = async () => {
      let i = 0;
      while (!destroyed) {
        const str = strings[i % strings.length];

        // Type forward
        for (let c = 0; c <= str.length && !destroyed; c++) {
          setDisplayText(str.slice(0, c));
          await delay(msPerChar);
        }

        // Pause at full string — caret blinks 5× with yoyo
        if (!destroyed) {
          if (caretRef.current) {
            tl = gsap.timeline();
            tl.to(caretRef.current, {
              opacity: 0,
              duration: 0.3,
              yoyo: true,
              repeat: 5,
              ease: "steps(1)",
            });
          }
          await delay(pauseMs);
        }

        // Erase
        for (let c = str.length - 1; c >= 0 && !destroyed; c--) {
          setDisplayText(str.slice(0, c));
          await delay(msPerChar * 0.6);
        }

        await delay(msPerChar * 4);
        i++;
      }
    };

    run();

    return () => {
      destroyed = true;
      tl?.kill();
    };
  }, [strings, charSpeed, pauseMs, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return <span className={className}>{strings[0]}</span>;
  }

  return (
    <span className={className}>
      <span ref={textRef}>{displayText}</span>
      <span
        ref={caretRef}
        aria-hidden="true"
        className={`inline-block w-[2px] h-[1em] bg-accent ml-0.5 align-middle ${caretClassName}`}
      />
    </span>
  );
}

function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}
