"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import {
  Container,
  Section,
  Heading,
  Text,
  SectionLabel,
  SectionStepBadge,
  Reveal,
} from "@/design-system";
import { EASE } from "@/lib/motion";

// ─── Data ──────────────────────────────────────────────────────────────────────

const STEPS = [
  { number: "01", title: "Discover", description: "We listen deeply to understand your goals, audience, and constraints before writing a single line of code." },
  { number: "02", title: "Design",   description: "Wireframes and high-fidelity designs are crafted and iterated until every interaction feels right." },
  { number: "03", title: "Build",    description: "Clean, tested code with a modern stack. We build fast, review often, and ship incrementally." },
  { number: "04", title: "Launch",   description: "Deployment, performance checks, and go-live support — we stay hands-on through every step." },
  { number: "05", title: "Scale",    description: "Post-launch growth: optimising, extending features, and evolving the product as your business grows." },
];

const N = STEPS.length;

// ─── Individual step card ──────────────────────────────────────────────────────

function StepCard({
  step,
  index,
  reached,
  reduced,
}: {
  step: (typeof STEPS)[number];
  index: number;
  reached: boolean;
  reduced: boolean;
}) {
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: EASE }}
      whileHover={reduced ? undefined : { y: -6 }}
      className={`relative flex flex-col p-6 rounded-2xl border transition-colors duration-300 cursor-default
        ${reached
          ? "bg-surface/85 border-primary/50 shadow-[0_0_28px_rgba(22,140,255,0.14)]"
          : "bg-surface/40 border-white/8"
        }`}
    >
      {/* Number badge */}
      <motion.div
        className={`w-12 h-12 rounded-xl flex items-center justify-center font-display font-bold text-sm mb-5 border transition-colors duration-300
          ${reached
            ? "bg-primary/20 border-primary/60 text-accent shadow-[0_0_18px_rgba(0,210,255,0.3)]"
            : "bg-surface-elevated border-white/10 text-white/30"
          }`}
        animate={
          reached && !reduced
            ? { scale: [1, 1.15, 1] }
            : { scale: 1 }
        }
        transition={{ duration: 0.35, ease: "backOut" }}
      >
        {step.number}
      </motion.div>

      <Heading
        level={3}
        className={`text-lg font-bold font-display mb-2 transition-colors duration-300 ${reached ? "text-white" : "text-white/35"}`}
      >
        {step.title}
      </Heading>

      <Text
        variant="secondary"
        className={`text-xs sm:text-sm leading-relaxed font-sans transition-opacity duration-300 ${reached ? "opacity-100" : "opacity-30"}`}
      >
        {step.description}
      </Text>
    </motion.div>
  );
}

// ─── Main ──────────────────────────────────────────────────────────────────────

export default function Process() {
  const reduced = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 75%", "end 60%"],
  });

  const p = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  // Track how many steps have been "reached"
  const [reached, setReached] = useState(0);
  const reachedRef = useRef(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    // Step i is reached when progress >= i / (N - 1)
    let count = 0;
    for (let i = 0; i < N; i++) {
      if (v >= i / (N - 1)) count = i + 1;
    }
    if (count !== reachedRef.current) {
      reachedRef.current = count;
      setReached(count);
    }
  });

  // Show all as reached immediately if reduced motion
  const effectiveReached = reduced ? N : reached;

  // Active step label (last reached)
  const activeLabel = STEPS[Math.max(0, effectiveReached - 1)];

  // Connector line fill (desktop horizontal, mobile vertical)
  const lineScaleX = useTransform(p, [0, 1], [0, 1]);
  const lineScaleY = useTransform(p, [0, 1], [0, 1]);

  // Glowing dot position along the line
  const dotX = useTransform(p, [0, 1], ["0%", "100%"]);
  const dotY = useTransform(p, [0, 1], ["0%", "100%"]);

  return (
    <Section
      id="process"
      spacing="default"
      withDivider
      className="bg-background relative overflow-hidden"
    >
      {/* Ambient */}
      <div
        className="absolute top-1/2 left-1/2 w-[500px] h-[280px] bg-primary/10 rounded-full blur-[80px] pointer-events-none"
        style={{ transform: "translateZ(0) translate(-50%, -50%)" }}
      />

      <Container>
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-14">
          <Reveal y={14} duration={0.5} className="mb-3 flex flex-wrap items-center justify-center gap-3">
            <SectionLabel>OUR PROCESS</SectionLabel>
            <SectionStepBadge current={5} total={5} />
          </Reveal>
          <Reveal y={18} duration={0.55} delay={0.08}>
            <Heading level={2} size="h2" className="text-white">
              From Idea to Impact.
            </Heading>
          </Reveal>

          {/* Stage label */}
          <Reveal y={10} duration={0.5} delay={0.14} className="mt-4">
            <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-white/40">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeLabel.title}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2, ease: EASE }}
                >
                  Stage {activeLabel.number} — {activeLabel.title}
                </motion.span>
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        {/* Timeline wrapper — observed for scroll progress */}
        <div ref={sectionRef}>

          {/* ── Desktop: 5-column row ── */}
          <div className="hidden md:block relative">
            {/* Connector track (behind badges) */}
            <div className="absolute top-6 left-[calc(10%)] right-[calc(10%)] h-[2px] bg-white/8 rounded-full overflow-visible">
              {/* Fill */}
              <motion.div
                className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-primary to-accent rounded-full origin-left"
                style={{ scaleX: reduced ? 1 : lineScaleX }}
              />
              {/* Glowing dot at leading edge */}
              {!reduced && (
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent shadow-[0_0_10px_4px_rgba(0,210,255,0.5)]"
                  style={{ left: dotX, translateX: "-50%" }}
                />
              )}
            </div>

            {/* Cards */}
            <div className="grid grid-cols-5 gap-4">
              {STEPS.map((step, i) => (
                <StepCard
                  key={step.number}
                  step={step}
                  index={i}
                  reached={i < effectiveReached}
                  reduced={reduced}
                />
              ))}
            </div>
          </div>

          {/* ── Mobile: vertical timeline ── */}
          <div className="md:hidden relative pl-10">
            {/* Vertical track */}
            <div className="absolute left-4 top-6 bottom-6 w-[2px] bg-white/8 rounded-full overflow-visible">
              <motion.div
                className="absolute inset-x-0 top-0 h-full bg-gradient-to-b from-primary to-accent rounded-full origin-top"
                style={{ scaleY: reduced ? 1 : lineScaleY }}
              />
              {!reduced && (
                <motion.div
                  className="absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-accent shadow-[0_0_10px_4px_rgba(0,210,255,0.5)]"
                  style={{ top: dotY, translateY: "-50%" }}
                />
              )}
            </div>

            <div className="flex flex-col gap-6">
              {STEPS.map((step, i) => (
                <StepCard
                  key={step.number}
                  step={step}
                  index={i}
                  reached={i < effectiveReached}
                  reduced={reduced}
                />
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
