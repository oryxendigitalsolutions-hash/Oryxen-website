"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useInView } from "motion/react";
import { ArrowRight } from "lucide-react";
import { scrollToSection } from "@/design-system";
import { EASE } from "@/lib/motion";
import Magnetic from "./Magnetic";
import { useShineInView } from "@/hooks/useShineInView";

/** Splits a string into word-reveal spans */
function WordReveal({
  text,
  stagger = 0.1,
  delay = 0,
  shine = false,
  className = "",
}: {
  text: string;
  stagger?: number;
  delay?: number;
  shine?: boolean;
  className?: string;
}) {
  const ref  = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduced = useReducedMotion();

  const words = text.split(" ");

  return (
    <span ref={ref} className={`inline-flex flex-wrap gap-x-[0.3em] ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="overflow-hidden inline-block">
          <motion.span
            className={`inline-block ${shine ? "text-shine" : ""}`}
            initial={reduced ? false : { y: "100%" }}
            animate={inView || reduced ? { y: "0%" } : { y: "100%" }}
            transition={{
              duration: 0.7,
              delay: delay + i * stagger,
              ease: EASE,
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function CtaScene() {
  const reduced = useReducedMotion() ?? false;
  const shineRef = useShineInView<HTMLHeadingElement>();

  return (
    <section
      id="cta"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden border-t border-white/[0.06]"
    >
      {/* Gradient background */}
      <div className="absolute inset-0 bg-background pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-background to-[#060b14] pointer-events-none" />

      {/* Ambient glows — static blur, no blob animation */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[400px] rounded-full bg-primary/15 blur-[80px] pointer-events-none"
           style={{ transform: "translateZ(0)" }} />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[350px] rounded-full bg-accent/10 blur-[80px] pointer-events-none"
           style={{ transform: "translateZ(0)" }} />

      {/* Decorative grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(rgba(22,140,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(22,140,255,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <motion.span
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="text-[11px] font-mono uppercase tracking-[0.25em] text-primary/70 block mb-8"
        >
          Ready to Build Something Great?
        </motion.span>

        {/* Line 1 — word reveal */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-display leading-[1.05] tracking-tight text-white mb-3">
          <WordReveal text="LET'S ELEVATE" stagger={0.08} delay={0.1} />
        </h2>

        {/* Line 2 — word reveal + gradient shine */}
        <h2
          ref={shineRef}
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold font-display leading-[1.05] tracking-tight mb-10"
        >
          <WordReveal
            text="YOUR BRAND."
            stagger={0.08}
            delay={0.3}
            shine
            className="text-shine"
          />
        </h2>

        {/* Supporting copy */}
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.55, ease: EASE }}
          className="text-text-secondary text-base sm:text-lg max-w-xl mx-auto mb-12 leading-relaxed"
        >
          Partner with Oryxen Studios to design, build, and launch your next
          digital product — from concept through execution.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.7, ease: EASE }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Magnetic strength={0.25}>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-primary text-white font-medium text-base shadow-[0_0_30px_rgba(22,140,255,0.4)] hover:bg-primary-hover transition-colors duration-200"
            >
              Start a Project
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          </Magnetic>

          <Magnetic strength={0.15}>
            <a
              href="mailto:contact@oryxenstudios.com"
              className="inline-flex items-center gap-2 text-sm font-medium text-white/50 hover:text-white border border-white/15 hover:border-white/35 rounded-full px-6 py-3.5 transition-all duration-200"
            >
              contact@oryxenstudios.com
            </a>
          </Magnetic>
        </motion.div>
      </div>

      {/* Bottom mark */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-center z-10">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-white/20 select-none">
          Oryxen Studios — Innovation · Technology · Growth
        </span>
      </div>
    </section>
  );
}
