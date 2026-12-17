"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { useState } from "react";
import {
  Globe,
  Smartphone,
  LayoutDashboard,
  Bot,
  TrendingUp,
  Palette,
  Video,
  Camera,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import { scrollToSection } from "@/design-system";
import { EASE } from "@/lib/motion";
import Magnetic from "./Magnetic";

// ─── Data ──────────────────────────────────────────────────────────────────────

const CARDS = [
  {
    icon: Globe,
    title: "Web Development",
    sub: "Modern, fast & scalable websites.",
    bullets: [
      "Next.js, React & full-stack builds",
      "Performance-first architecture",
      "SEO & Core Web Vitals optimised",
      "Custom CMS & headless solutions",
    ],
    accent: "#168CFF",
    bg: "from-[#0a1628] to-[#03060B]",
  },
  {
    icon: Bot,
    title: "AI & Automation",
    sub: "Intelligent systems that work for you.",
    bullets: [
      "AI agents & workflow automation",
      "CRM & SaaS dashboard builds",
      "API integrations & data pipelines",
      "LLM-powered product features",
    ],
    accent: "#00D2FF",
    bg: "from-[#06161f] to-[#03060B]",
  },
  {
    icon: Smartphone,
    title: "App Development",
    sub: "Cross-platform mobile & web apps.",
    bullets: [
      "React Native iOS & Android",
      "Progressive Web Apps (PWA)",
      "Real-time features & cloud sync",
      "App Store deployment support",
    ],
    accent: "#168CFF",
    bg: "from-[#0a1628] to-[#03060B]",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing",
    sub: "Data-driven campaigns that convert.",
    bullets: [
      "Paid social & Google Ads",
      "Content strategy & SEO",
      "Email & retention marketing",
      "Analytics & conversion tracking",
    ],
    accent: "#00D2FF",
    bg: "from-[#06161f] to-[#03060B]",
  },
  {
    icon: Palette,
    title: "Design & Branding",
    sub: "Brand identities built to be remembered.",
    bullets: [
      "Logo & visual identity design",
      "UI/UX & product design",
      "Video editing & reels",
      "Product photography direction",
    ],
    accent: "#168CFF",
    bg: "from-[#0a1628] to-[#03060B]",
  },
];

const N = CARDS.length;

// ─── Individual stacked card ───────────────────────────────────────────────────

function StackCard({
  i,
  p,
  reduced,
}: {
  i: number;
  p: ReturnType<typeof useSpring>;
  reduced: boolean;
}) {
  const card = CARDS[i];
  const Icon = card.icon;

  // This card enters from below: [i/N - 0.08, i/N]
  const enterStart = i / N - 0.08;
  const enterEnd   = i / N;

  // Previous card exits as this one enters: scale down and fade
  const exitStart  = i / N;
  const exitEnd    = i / N + 0.08;

  const y = useTransform(
    p,
    [enterStart, enterEnd],
    i === 0 ? ["0%", "0%"] : ["100%", "0%"]
  );

  const opacity = useTransform(
    p,
    i === 0
      ? [0, 0.01, exitStart, exitEnd]
      : [enterStart - 0.04, enterStart, exitStart, exitEnd],
    i === 0
      ? [1, 1, 1, i < N - 1 ? 0 : 1]
      : [0, 1, 1, i < N - 1 ? 0 : 1]
  );

  const scale = useTransform(
    p,
    [exitStart, exitEnd],
    [1, i < N - 1 ? 0.92 : 1]
  );

  const rotateX = useTransform(
    p,
    [enterStart, enterEnd],
    i === 0 ? ["0deg", "0deg"] : ["6deg", "0deg"]
  );

  return (
    <motion.div
      className={`absolute inset-0 bg-gradient-to-br ${card.bg} rounded-2xl border border-white/8 overflow-hidden`}
      style={
        reduced
          ? { opacity: 0, zIndex: i }
          : { y, opacity, scale, rotateX, zIndex: i, transformPerspective: 1300 }
      }
    >
      {/* Glow */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] opacity-20 pointer-events-none"
        style={{ background: card.accent }}
      />

      {/* Icon badge */}
      <div className="absolute top-6 right-6 md:top-8 md:right-8">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center border border-white/10"
          style={{ background: `${card.accent}22` }}
        >
          <Icon className="w-5 h-5" style={{ color: card.accent }} />
        </div>
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-end p-6 md:p-10">
        <div className="text-white/80 text-sm font-mono tracking-widest uppercase">
          {card.sub}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

export default function Services() {
  const ref  = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const p = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 24,
    mass: 0.4,
  });

  const [active, setActive] = useState(0);
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(N - 1, Math.max(0, Math.floor(v * N))));
  });

  // Progress bar scale
  const barScale = useTransform(p, [0, 1], [0, 1]);

  return (
    <section
      ref={ref}
      id="services"
      style={{ height: `${N * 100 + 100}svh` }}
      className="relative"
    >
      <div className="sticky top-0 h-svh overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-background" />

        {/* Layout */}
        <div className="relative h-full flex items-stretch">

          {/* ── Left column ── */}
          <div className="hidden lg:flex flex-col justify-center w-[42%] px-12 xl:px-20 py-16 relative z-10">
            {/* Section label */}
            <div className="mb-10">
              <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-primary mb-3 block">
                Our Services
              </span>
              <h2 className="text-3xl xl:text-4xl font-bold font-display text-white leading-[1.1] mb-3">
                Everything your<br />
                <span className="text-shine">digital brand needs.</span>
              </h2>
            </div>

            {/* Active card detail — AnimatePresence swap */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={reduced ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.28, ease: EASE }}
                className="flex-1"
              >
                {(() => {
                  const card = CARDS[active];
                  const Icon = card.icon;
                  return (
                    <>
                      <div className="flex items-center gap-3 mb-5">
                        <div
                          className="w-9 h-9 rounded-lg flex items-center justify-center border border-white/10 shrink-0"
                          style={{ background: `${card.accent}22` }}
                        >
                          <Icon className="w-4 h-4" style={{ color: card.accent }} />
                        </div>
                        <span className="text-lg font-bold font-display text-white">
                          {card.title}
                        </span>
                      </div>
                      <ul className="space-y-3 mb-8">
                        {card.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2.5 text-sm text-white/60">
                            <CheckCircle2
                              className="w-4 h-4 mt-0.5 shrink-0"
                              style={{ color: card.accent }}
                            />
                            {b}
                          </li>
                        ))}
                      </ul>
                    </>
                  );
                })()}
              </motion.div>
            </AnimatePresence>

            {/* Progress counter */}
            <div className="mt-auto">
              <div className="flex items-center justify-between mb-2">
                <span className="font-mono text-xs text-white/35 tracking-widest">
                  {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                </span>
                <span className="font-mono text-[11px] text-white/30 uppercase tracking-widest">
                  {CARDS[active].title}
                </span>
              </div>
              <div className="h-[2px] w-full bg-white/8 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    scaleX: barScale,
                    transformOrigin: "left",
                    background: CARDS[active]?.accent ?? "#168CFF",
                  }}
                />
              </div>
            </div>
          </div>

          {/* ── Right column — stacked cards ── */}
          <div className="relative flex-1 lg:w-[58%] p-4 sm:p-6 lg:p-10 xl:p-14">
            <div className="relative w-full h-full" style={{ perspective: "1300px" }}>
              {/* Mobile heading */}
              <div className="lg:hidden absolute top-6 left-4 right-4 z-20">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary block mb-1">
                  Our Services
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold font-display text-white leading-tight">
                  Everything your digital brand needs.
                </h2>
              </div>

              {CARDS.map((_, i) => (
                <StackCard key={i} i={i} p={p} reduced={reduced} />
              ))}

              {/* Mobile active label */}
              <div className="lg:hidden absolute bottom-6 left-4 right-4 z-20">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm font-bold text-white">
                      {CARDS[active].title}
                    </span>
                    <span className="font-mono text-xs text-white/40">
                      {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* CTA bar at the bottom */}
        <div className="absolute bottom-6 left-0 right-0 flex justify-center z-20">
          <Magnetic strength={0.2}>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-2 text-sm font-medium text-white border border-white/15 hover:border-white/40 rounded-full px-5 py-2.5 transition-all duration-200 bg-white/5 hover:bg-white/10 backdrop-blur-md"
            >
              Work with us
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
