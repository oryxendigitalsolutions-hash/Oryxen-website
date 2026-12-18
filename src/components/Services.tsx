"use client";

import { useRef, useState, useCallback } from "react";
import Image from "next/image";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
  useMotionValueEvent,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { SERVICES } from "@/data/services";
import { scrollToSection } from "@/design-system";
import { EASE } from "@/lib/motion";
import { useShineInView } from "@/hooks/useShineInView";
import { useCoarsePointer } from "@/hooks/useCoarsePointer";

const N = SERVICES.length;
const fmt = (n: number) => String(n + 1).padStart(2, "0");
const isSvg = (src: string) => src.endsWith(".svg");

// ─── Single service image layer (desktop stacked) ─────────────────────────────

function ServiceImage({
  svc,
  style,
}: {
  svc: (typeof SERVICES)[number];
  // Accept both plain CSSProperties (for reduced) and motion value objects
  style: React.CSSProperties | Record<string, unknown>;
}) {
  const [errored, setErrored] = useState(false);
  const Icon = svc.Icon;

  return (
    <motion.div className="absolute inset-0" style={style}>
      {/* Gradient placeholder — always rendered under the image */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          background: `radial-gradient(ellipse 70% 70% at 60% 40%, ${svc.accent}30 0%, #03060B 100%)`,
        }}
      >
        <Icon className="w-24 h-24 opacity-10" style={{ color: svc.accent }} />
      </div>
      {/* Actual image — hidden on error so gradient shows through */}
      {!errored && (
        <Image
          src={svc.img}
          alt={`${svc.title} service illustration`}
          fill
          unoptimized={isSvg(svc.img)}
          className="object-cover"
          sizes="(min-width: 768px) 50vw, 100vw"
          priority={svc === SERVICES[0]}
          onError={() => setErrored(true)}
        />
      )}
    </motion.div>
  );
}

// ─── Mobile image (crossfade, parent controls animation) ─────────────────────

function MobileServiceImage({ svc }: { svc: (typeof SERVICES)[number] }) {
  const [errored, setErrored] = useState(false);
  if (errored) return null;
  return (
    <Image
      src={svc.img}
      alt={`${svc.title} service illustration`}
      fill
      unoptimized={isSvg(svc.img)}
      className="object-cover"
      sizes="100vw"
      onError={() => setErrored(true)}
    />
  );
}

// ─── Desktop image stage with 3-D tilt ───────────────────────────────────────

function ImageStage({
  active,
  p,
  reduced,
}: {
  active: number;
  p: ReturnType<typeof useSpring>;
  reduced: boolean;
}) {
  const isCoarse = useCoarsePointer();
  const stageRef = useRef<HTMLDivElement>(null);

  const rawRX = useMotionValue(0);
  const rawRY = useMotionValue(0);
  const tiltX = useSpring(rawRX, { stiffness: 180, damping: 22 });
  const tiltY = useSpring(rawRY, { stiffness: 180, damping: 22 });

  const onMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (reduced || isCoarse || !stageRef.current) return;
      const rect = stageRef.current.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rawRY.set(nx * 6);
      rawRX.set(-ny * 6);
    },
    [reduced, isCoarse, rawRX, rawRY]
  );
  const onMouseLeave = useCallback(() => {
    rawRX.set(0);
    rawRY.set(0);
  }, [rawRX, rawRY]);

  return (
    <motion.div
      ref={stageRef}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={
        reduced
          ? undefined
          : { rotateX: tiltX, rotateY: tiltY, transformPerspective: 1300 }
      }
      className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden border border-white/10"
    >
      {/* Static glow */}
      <div
        className="absolute -inset-8 rounded-full blur-[80px] opacity-20 pointer-events-none"
        style={{
          background: SERVICES[active]?.accent ?? "#168CFF",
          transform: "translateZ(0)",
        }}
      />

      {/* Stacked images, animated by scroll progress */}
      {SERVICES.map((svc, i) => {
        const a = i / N;
        const b = (i + 1) / N;
        const e = 0.05;
        const range = [a - e, a + e, b - e, b + e];
        const first = i === 0;
        const last = i === N - 1;

        // Rules of hooks called at top level of this map callback — consistent order
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const opacity = useTransform(p, range, [first ? 1 : 0, 1, 1, last ? 1 : 0]);
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const x = useTransform(p, range, [first ? 0 : 60, 0, 0, last ? 0 : -60]);
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const rotateY = useTransform(p, range, [first ? 0 : 14, 0, 0, last ? 0 : -14]);
        // eslint-disable-next-line react-hooks/rules-of-hooks
        const scale = useTransform(p, range, [first ? 1 : 0.94, 1, 1, last ? 1 : 1.04]);

        const layerStyle = reduced
          ? { opacity: i === active ? 1 : 0 }
          : { opacity, x, rotateY, scale, transformPerspective: 1300 };

        return <ServiceImage key={svc.id} svc={svc} style={layerStyle} />;
      })}

      {/* Label chip — bottom-left */}
      <div className="absolute bottom-4 left-4 z-10">
        <div
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 border border-white/10 text-xs font-mono uppercase tracking-widest text-white/80"
          style={{
            backdropFilter: "blur(8px)",
            WebkitBackdropFilter: "blur(8px)",
          }}
        >
          <span
            className="w-1.5 h-1.5 rounded-full"
            style={{ background: SERVICES[active]?.accent ?? "#168CFF" }}
          />
          <AnimatePresence mode="wait">
            <motion.span
              key={active}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: EASE }}
            >
              {SERVICES[active]?.label}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

// ─── Main component ────────────────────────────────────────────────────────────

export default function Services() {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;
  const shineRef = useShineInView<HTMLSpanElement>();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 28, mass: 0.3 });

  const [active, setActive] = useState(0);
  const activeRef = useRef(0);

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    if (next !== activeRef.current) {
      activeRef.current = next;
      setActive(next);
    }
  });

  const svc = SERVICES[active];

  return (
    <section
      ref={ref}
      id="services"
      style={{ height: `${N * 90 + 100}svh` }}
      className="relative"
    >
      {/* dvh so the mobile browser chrome doesn't cause jumps */}
      <div className="sticky top-0 h-[100dvh] bg-background overflow-hidden">

        {/* ── Desktop layout (md+) ──────────────────────────────────────── */}
        <div className="hidden md:grid h-full grid-cols-2 gap-10 items-center px-10 lg:px-20 py-20">

          {/* Left: heading + detail panel + progress */}
          <div className="flex flex-col h-full justify-center gap-5">
            <p className="text-[11px] font-mono uppercase tracking-[0.22em] text-primary">
              Our Services
            </p>

            <h2
              className="font-bold font-display text-white leading-[1.1]"
              style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)" }}
            >
              Everything your<br />
              <span ref={shineRef} className="text-shine">
                digital brand needs.
              </span>
            </h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="flex flex-col gap-4"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <div className="flex items-baseline gap-3">
                  <motion.span
                    className="font-mono text-4xl font-bold tabular-nums"
                    style={{ color: svc.accent }}
                    initial={reduced ? false : { opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.2, delay: 0.06 }}
                  >
                    {fmt(active)}
                  </motion.span>
                  <motion.h3
                    className="text-2xl font-bold font-display text-white"
                    initial={reduced ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: 0.06, ease: EASE }}
                  >
                    {svc.title}
                  </motion.h3>
                </div>

                <motion.p
                  className="text-text-secondary text-sm leading-relaxed max-w-sm"
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.12, ease: EASE }}
                >
                  {svc.desc}
                </motion.p>

                <motion.div
                  className="flex flex-wrap gap-2"
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.18, ease: EASE }}
                >
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-full border"
                      style={{
                        borderColor: `${svc.accent}40`,
                        color: svc.accent,
                        background: `${svc.accent}10`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </motion.div>

                <motion.button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white/60 hover:text-white transition-colors duration-200 w-fit group min-h-[44px]"
                  initial={reduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.24, ease: EASE }}
                >
                  Talk to us about this
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </motion.button>
              </motion.div>
            </AnimatePresence>

            {/* Segmented progress bar */}
            <div className="mt-auto space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-white/35 tracking-widest">
                  {fmt(active)} / {String(N).padStart(2, "0")}
                </span>
                <span className="font-mono text-[11px] text-white/30 uppercase tracking-widest">
                  {svc.title}
                </span>
              </div>
              <div className="flex gap-1.5">
                {SERVICES.map((_, i) => {
                  // eslint-disable-next-line react-hooks/rules-of-hooks
                  const seg = useTransform(p, [i / N, (i + 1) / N], [0, 1]);
                  return (
                    <div
                      key={i}
                      className="flex-1 h-[3px] rounded-full bg-white/10 overflow-hidden"
                    >
                      <motion.div
                        className="h-full rounded-full"
                        style={{
                          scaleX: seg,
                          transformOrigin: "left",
                          background: SERVICES[i].accent,
                        }}
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: image stage */}
          <div className="flex items-center justify-center">
            <div className="w-full max-w-[520px]">
              <ImageStage active={active} p={p} reduced={reduced} />
            </div>
          </div>
        </div>

        {/* ── Mobile layout (< md): image top, text below ───────────────── */}
        <div className="md:hidden flex flex-col h-full">
          {/* Image — top 42% */}
          <div className="relative flex-shrink-0 h-[42%] mx-4 mt-20 rounded-2xl overflow-hidden border border-white/10">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    background: `radial-gradient(ellipse 70% 70% at 60% 40%, ${svc.accent}30 0%, #03060B 100%)`,
                  }}
                >
                  <svc.Icon
                    className="w-16 h-16 opacity-10"
                    style={{ color: svc.accent }}
                  />
                </div>
                <MobileServiceImage svc={svc} />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Text below */}
          <div className="flex-1 overflow-y-auto px-5 pt-4 pb-6 flex flex-col gap-3 min-h-0">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-primary flex-shrink-0">
              Our Services
            </p>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                className="flex flex-col gap-3"
                initial={reduced ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <div className="flex items-baseline gap-2">
                  <span
                    className="font-mono text-2xl font-bold tabular-nums"
                    style={{ color: svc.accent }}
                  >
                    {fmt(active)}
                  </span>
                  <h3 className="text-lg font-bold font-display text-white">
                    {svc.title}
                  </h3>
                </div>

                <p className="text-text-secondary text-sm leading-relaxed">
                  {svc.desc}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {svc.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-full border"
                      style={{
                        borderColor: `${svc.accent}40`,
                        color: svc.accent,
                        background: `${svc.accent}10`,
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white/60 w-fit min-h-[44px]"
                >
                  Talk to us
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </motion.div>
            </AnimatePresence>

            {/* Mobile progress dots */}
            <div className="mt-auto flex-shrink-0 space-y-1.5 pb-1">
              <span className="font-mono text-[11px] text-white/35 tracking-widest">
                {fmt(active)} / {String(N).padStart(2, "0")}
              </span>
              <div className="flex gap-1">
                {SERVICES.map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 h-[3px] rounded-full transition-colors duration-300"
                    style={{
                      background:
                        i <= active
                          ? SERVICES[i].accent
                          : "rgba(255,255,255,0.1)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
