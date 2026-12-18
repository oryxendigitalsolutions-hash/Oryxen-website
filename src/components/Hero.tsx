"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import gsap from "gsap";
import {
  Button,
  SectionLabel,
  Container,
  Glow,
  SectionStepBadge,
  scrollToSection,
} from "@/design-system";
import Typewriter from "./Typewriter";
import Magnetic from "./Magnetic";
import { useShineInView } from "@/hooks/useShineInView";

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const shineRef = useShineInView<HTMLSpanElement>();

  // Refs for the GSAP mount timeline
  const labelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const sublineRef = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const underlineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (shouldReduceMotion) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Eyebrow label + badge
      tl.fromTo(
        labelRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.7 },
        0.1
      );

      // Headline line 1 (italic)
      tl.fromTo(
        headlineRef.current?.querySelector(".line-1") ?? [],
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.85 },
        0.22
      );

      // Headline line 2 (bold primary — the "character")
      tl.fromTo(
        sublineRef.current,
        { opacity: 0, y: 40, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 1, ease: "expo.out" },
        0.35
      );

      // SVG underline draw
      if (underlineRef.current) {
        tl.fromTo(
          underlineRef.current,
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, duration: 1.1, ease: "power2.out" },
          0.9
        );
      }

      // Description paragraph
      tl.fromTo(
        descRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.75 },
        0.5
      );

      // CTA buttons
      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65, ease: "back.out(1.7)" },
        0.7
      );

      // Right logo
      tl.fromTo(
        logoRef.current,
        { opacity: 0, scale: 0.94 },
        { opacity: 1, scale: 1, duration: 0.9, ease: "expo.out" },
        0.25
      );

      // Bottom tagline
      tl.fromTo(
        taglineRef.current,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.6 },
        0.85
      );
    });

    return () => ctx.revert();
  }, [shouldReduceMotion]);

  const handleScrollTo = (id: string) => {
    scrollToSection(id, shouldReduceMotion);
  };

  // Initial hidden state for elements driven by GSAP (not Framer)
  const gsapInitial = shouldReduceMotion ? undefined : { opacity: 0 };

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-72px)] lg:min-h-screen flex items-center overflow-hidden bg-background"
    >
      {/* ── Background ─────────────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-bg.png"
          alt="Oryxen Studios cosmic landscape"
          fill
          priority
          className="object-cover object-right lg:object-center opacity-95 select-none pointer-events-none"
          sizes="100vw"
        />

        {/* Ambient blobs — split into static blur layer + animated opacity layer */}
        {/* Pattern: outer div holds the blur (static, no repainting); inner div animates only opacity */}
        <div className="absolute -top-32 right-1/4 w-[450px] h-[450px] pointer-events-none"
             style={{ transform: "translateZ(0)" }}>
          <div className="w-full h-full rounded-full bg-primary/20 blur-[80px]" />
          {!shouldReduceMotion && (
            <div className="blob-float absolute inset-0 rounded-full bg-primary/8" />
          )}
        </div>
        <div className="absolute top-1/3 -right-20 w-[520px] h-[520px] pointer-events-none"
             style={{ transform: "translateZ(0)" }}>
          <div className="w-full h-full rounded-full bg-accent/15 blur-[80px]" />
          {!shouldReduceMotion && (
            <div className="blob-float-slow absolute inset-0 rounded-full bg-accent/6" />
          )}
        </div>

        {/* Readability gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent lg:w-[58%] pointer-events-none" />
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background via-background/60 to-transparent pointer-events-none" />
        <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-background/80 to-transparent pointer-events-none" />
      </div>

      {/* ── Main Content ───────────────────────────────────────── */}
      <Container className="relative z-10 py-10 sm:py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center min-h-[calc(100dvh-120px)] lg:min-h-[calc(100vh-144px)]">

          {/* Left column */}
          <div className="lg:col-span-7 flex flex-col justify-center">

            {/* Eyebrow label */}
            <div
              ref={labelRef}
              className="mb-4 sm:mb-6 flex flex-wrap items-center gap-3"
              style={gsapInitial}
            >
              <SectionLabel items={["IDEAS", "CODE", "IMPACT"]} />
              <SectionStepBadge current={1} total={6} />
            </div>

            {/* Headline */}
            <h1
              ref={headlineRef}
              className="text-3xl sm:text-5xl lg:text-[3.75rem] xl:text-[4.25rem] font-bold font-display leading-[1.1] sm:leading-[1.08] tracking-tight mb-5 sm:mb-6"
            >
              <span className="line-1 text-white font-light italic block">
                Turning Ideas Into
              </span>
              {/* SVG underline sits beneath this line */}
              <span className="relative inline-block">
                <span
                  ref={(node) => {
                    (sublineRef as React.MutableRefObject<HTMLSpanElement | null>).current = node;
                    (shineRef as React.MutableRefObject<HTMLSpanElement | null>).current = node;
                  }}
                  className="text-shine font-bold block"
                  style={gsapInitial}
                >
                  Digital Reality.
                </span>
                {/* Decorative SVG underline draw */}
                <svg
                  aria-hidden="true"
                  className="absolute -bottom-2 left-0 w-full overflow-visible"
                  viewBox="0 0 320 12"
                  fill="none"
                  preserveAspectRatio="none"
                  height="12"
                >
                  <path
                    ref={underlineRef}
                    d="M2 8 C60 2, 180 2, 318 8"
                    stroke="url(#heroUnderlineGrad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    pathLength="1"
                    style={{
                      strokeDasharray: 1,
                      strokeDashoffset: shouldReduceMotion ? 0 : 1,
                    }}
                  />
                  <defs>
                    <linearGradient id="heroUnderlineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#168CFF" />
                      <stop offset="100%" stopColor="#00D2FF" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
            </h1>

            {/* Typewriter tagline */}
            <p
              ref={descRef}
              className="text-text-secondary text-sm sm:text-base lg:text-lg max-w-xl mb-8 sm:mb-10 leading-relaxed font-sans"
              style={gsapInitial}
            >
              <Typewriter
                strings={[
                  "Modern websites, apps & SaaS built to grow your business.",
                  "AI automation that lets you focus on what matters.",
                  "From concept to launch — end-to-end digital solutions.",
                ]}
                charSpeed={28}
                pauseMs={2000}
              />
            </p>

            {/* CTA Buttons */}
            <div
              ref={ctaRef}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:gap-4 w-full sm:w-auto"
              style={gsapInitial}
            >
              <Magnetic strength={0.25}>
                <Button
                  variant="primary"
                  size="lg"
                  iconRight={<ArrowRight className="w-4 h-4" />}
                  onClick={() => handleScrollTo("contact")}
                  className="w-full sm:w-auto min-h-[48px] justify-center"
                >
                  Start a Project
                </Button>
              </Magnetic>

              <Magnetic strength={0.2}>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => handleScrollTo("portfolio")}
                  className="w-full sm:w-auto min-h-[48px] justify-center"
                >
                  Explore Our Work
                </Button>
              </Magnetic>
            </div>
          </div>

          {/* Right column — logo */}
          <div
            ref={logoRef}
            className="lg:col-span-5 flex flex-col items-center justify-center relative mt-2 lg:mt-0"
            style={gsapInitial}
          >
            <div className="relative w-full max-w-[280px] sm:max-w-md lg:max-w-xl flex items-center justify-center">
              <Glow
                color="dual"
                size="lg"
                className="scale-90 opacity-60 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              />

              {/* Float animation — pure transform, single keyframe defined in globals.css */}
              <div
                className="relative z-10 w-full flex items-center justify-center"
                style={
                  shouldReduceMotion
                    ? undefined
                    : { animation: "heroLogoFloat 6s ease-in-out infinite", transform: "translateZ(0)" }
                }
              >
                <Image
                  src="/images/oryxen-logo-transparent.png"
                  alt="Oryxen Studios 3D Emblem"
                  width={592}
                  height={344}
                  priority
                  className="w-full h-auto object-contain select-none pointer-events-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom tagline */}
        <div
          ref={taglineRef}
          className="w-full flex items-center justify-center sm:justify-end pt-8 lg:pt-0"
          style={gsapInitial}
        >
          <div className="inline-flex items-center gap-3 sm:gap-4">
            <span className="w-12 sm:w-28 h-[1px] bg-gradient-to-r from-transparent via-primary/50 to-primary select-none hidden sm:inline-block" />
            <span className="text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.28em] uppercase text-text-secondary/90 font-display font-medium select-none text-center sm:text-right">
              INNOVATION &nbsp;|&nbsp; TECHNOLOGY &nbsp;|&nbsp; GROWTH
            </span>
          </div>
        </div>
      </Container>
    </section>
  );
}
