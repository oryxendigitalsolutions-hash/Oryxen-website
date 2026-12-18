"use client";

import { useRef, useState, useEffect } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { scrollToSection } from "@/design-system";
import { useReducedMotion } from "@/lib/motion";

// ─── Scene data ────────────────────────────────────────────────────────────────

const SCENES = [
  {
    tag: "Ideas → Code → Impact",
    title: "Turning Ideas Into Digital Reality.",
    body: "We build modern websites, apps, SaaS products, and AI-powered systems to help businesses grow, scale and stay ahead.",
    accent: "#168CFF",
    cta: { label: "Start a Project", target: "contact" },
  },
  {
    tag: "Web & App Development",
    title: "Websites That Work as Hard as You Do.",
    body: "From landing pages to full-stack SaaS platforms — fast, scalable and built to convert.",
    accent: "#00D2FF",
    cta: { label: "See Our Work", target: "portfolio" },
  },
  {
    tag: "AI & Automation",
    title: "Automate the Work. Focus on the Growth.",
    body: "Intelligent agents, workflow automation, and AI-integrated systems that save time and multiply output.",
    accent: "#168CFF",
    cta: { label: "Explore Services", target: "services" },
  },
  {
    tag: "Design & Digital Marketing",
    title: "Brand Identities Built to Be Remembered.",
    body: "Creative direction, graphic design, video editing, and data-driven marketing campaigns that elevate your presence.",
    accent: "#00D2FF",
    cta: { label: "Let's Talk", target: "contact" },
  },
];

// ─── Typewriter ────────────────────────────────────────────────────────────────

function Typewriter({ text, speed = 38 }: { text: string; speed?: number }) {
  const [n, setN] = useState(0);

  useEffect(() => {
    setN(0);
    const id = setInterval(
      () =>
        setN((v) => {
          if (v >= text.length) {
            clearInterval(id);
            return v;
          }
          return v + 1;
        }),
      speed
    );
    return () => clearInterval(id);
  }, [text, speed]);

  return (
    <>
      {text.slice(0, n)}
      <span className="inline-block w-[2px] h-[0.85em] bg-current ml-1 animate-pulse align-middle opacity-80" />
    </>
  );
}

// ─── Single scene ──────────────────────────────────────────────────────────────

function Scene({
  i,
  n,
  p,
  active,
  scene,
  reduced,
}: {
  i: number;
  n: number;
  p: MotionValue<number>;
  active: boolean;
  scene: (typeof SCENES)[number];
  reduced: boolean;
}) {
  const a = i / n;
  const b = (i + 1) / n;
  const e = 0.05;
  const first = i === 0;
  const last = i === n - 1;

  const range = [a - e, a + e, b - e, b + e];

  const opacity = useTransform(p, range, [
    first ? 1 : 0,
    1,
    1,
    last ? 1 : 0,
  ]);
  const y = useTransform(p, range, [
    first ? 0 : 60,
    0,
    0,
    last ? 0 : -60,
  ]);
  const scale = useTransform(p, range, [
    first ? 1 : 0.95,
    1,
    1,
    last ? 1 : 1.03,
  ]);
  const clip = useTransform(
    p,
    [a - e, a + e],
    [
      first ? "inset(0% round 0px)" : "inset(8% 5% 8% 5% round 32px)",
      "inset(0% round 0px)",
    ]
  );

  return (
    <motion.div
      style={
        reduced
          ? { opacity: active ? 1 : 0, pointerEvents: active ? "auto" : "none" }
          : { opacity, y, scale, clipPath: clip, pointerEvents: active ? "auto" : "none" }
      }
      className="absolute inset-0 flex items-center"
    >
      {/* Scene background tint */}
      <div
        className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-background/80 pointer-events-none"
        style={{ background: `radial-gradient(ellipse 60% 70% at 65% 50%, ${scene.accent}18 0%, transparent 70%)` }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1320px] mx-auto px-6 md:px-12 lg:px-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

        {/* Left — text */}
        <div className="flex flex-col justify-center">
          <span
            className="text-[11px] font-mono uppercase tracking-[0.22em] mb-5 opacity-60"
            style={{ color: scene.accent }}
          >
            {scene.tag}
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-[3.25rem] font-bold font-display leading-[1.1] tracking-tight text-white mb-6">
            {active && !reduced ? (
              <Typewriter text={scene.title} />
            ) : (
              scene.title
            )}
          </h2>

          <p className="text-text-secondary text-sm sm:text-base lg:text-lg leading-relaxed max-w-lg mb-8">
            {scene.body}
          </p>

          <button
            type="button"
            onClick={() => scrollToSection(scene.cta.target)}
            className="inline-flex items-center gap-2 text-sm font-medium text-white border border-white/20 hover:border-white/50 rounded-full px-5 py-2.5 w-fit transition-all duration-200 hover:bg-white/8"
            style={{ borderColor: `${scene.accent}60` }}
          >
            {scene.cta.label}
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right — logo / emblem: only render image for the active scene to avoid 4 composited layers */}
        <div className="hidden lg:flex items-center justify-center relative">
          <div
            className="absolute w-[320px] h-[320px] rounded-full blur-[60px] pointer-events-none opacity-25"
            style={{ background: scene.accent, transform: "translateZ(0)" }}
          />
          {active && (
            <Image
              src="/images/oryxen-logo-transparent.png"
              alt="Oryxen Studios"
              width={520}
              height={300}
              priority={i === 0}
              className="relative z-10 w-full max-w-[420px] h-auto object-contain drop-shadow-[0_0_40px_rgba(22,140,255,0.3)] select-none pointer-events-none"
            />
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

export default function ScrollScenes() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const p = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.3,
  });

  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(SCENES.length - 1, Math.max(0, Math.floor(v * SCENES.length)));
    if (next !== activeRef.current) {
      activeRef.current = next;
      setActive(next);
    }
  });

  const n = SCENES.length;

  return (
    <section
      ref={ref}
      id="home"
      style={{ height: `${n * 100 + 100}svh` }}
      className="relative"
    >
      {/* Background — always visible under scenes */}
      <div className="sticky top-0 h-svh overflow-hidden bg-background">
        {/* Shared background image */}
        <Image
          src="/images/hero-bg.png"
          alt=""
          fill
          priority
          aria-hidden="true"
          className="object-cover object-center opacity-60 select-none pointer-events-none"
          sizes="100vw"
        />
        {/* Dark overlay so text is always readable */}
        <div className="absolute inset-0 bg-background/60 pointer-events-none" />

        {/* Scenes */}
        {SCENES.map((s, i) => (
          <Scene
            key={i}
            i={i}
            n={n}
            p={p}
            active={active === i}
            scene={s}
            reduced={reduced}
          />
        ))}

        {/* Progress rail — right edge */}
        <div className="absolute right-5 md:right-8 top-1/2 -translate-y-1/2 flex flex-col gap-2.5 z-20">
          {SCENES.map((_, i) => (
            <span
              key={i}
              className="block w-[3px] rounded-full transition-all duration-300"
              style={{
                height: active === i ? "28px" : "14px",
                background:
                  active === i
                    ? SCENES[i].accent
                    : "rgba(255,255,255,0.2)",
              }}
            />
          ))}
        </div>

        {/* Scene counter — bottom left */}
        <div className="absolute bottom-8 left-6 md:left-12 lg:left-20 z-20 flex items-center gap-3">
          <span className="font-mono text-xs text-white/40 tracking-widest">
            {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
          </span>
          {/* Thin progress bar */}
          <div className="w-24 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                scaleX: useTransform(p, [0, 1], [0, 1]),
                transformOrigin: "left",
                background: SCENES[active]?.accent ?? "#168CFF",
              }}
            />
          </div>
        </div>

        {/* Scroll hint — only visible at the very top */}
        <motion.div
          className="absolute bottom-8 right-6 md:right-16 z-20 flex flex-col items-center gap-2"
          style={{
            opacity: useTransform(scrollYProgress, [0, 0.08], [1, 0]),
          }}
        >
          <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/30">
            Scroll
          </span>
          <div className="w-[1px] h-8 bg-gradient-to-b from-white/30 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
