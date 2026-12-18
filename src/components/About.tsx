"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { Lightbulb, Code2, User, Handshake } from "lucide-react";
import {
  Container,
  Section,
  Heading,
  Text,
  SectionLabel,
  SectionStepBadge,
  Reveal,
} from "@/design-system";
import Marquee from "./Marquee";

const coreValues = [
  {
    icon: Lightbulb,
    line1: "Creative",
    line2: "Thinking",
  },
  {
    icon: Code2,
    line1: "Technical",
    line2: "Excellence",
  },
  {
    icon: User,
    line1: "Client",
    line2: "Focused",
  },
  {
    icon: Handshake,
    line1: "Long Term",
    line2: "Partnerships",
  },
];

export default function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section
      id="about"
      spacing="default"
      withDivider
      className="bg-background relative overflow-hidden"
    >
      {/* Ambient background lighting — static blur, no animation */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[550px] h-[350px] pointer-events-none select-none"
           style={{ transform: "translateZ(0) translateY(-50%)" }}>
        <div className="w-full h-full rounded-full bg-primary/10 blur-[80px]" />
      </div>

      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-stretch">
          {/* Part 1: Left - Workspace Laptop Image with Glowing Logo (4 cols) */}
          <Reveal y={20} duration={0.55} className="lg:col-span-4 flex flex-col">
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="relative aspect-[16/10] sm:aspect-[4/3] lg:aspect-auto w-full h-full min-h-[260px] lg:min-h-[360px] rounded-2xl overflow-hidden border border-border hover:border-primary/45 hover:shadow-[0_0_30px_rgba(22,140,255,0.16)] transition-colors transition-shadow duration-300 group bg-surface"
            >
              <Image
                src="/images/about-laptop.png"
                alt="Oryxen Studios custom laptop setup with glowing metallic logo on back lid"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-center transform group-hover:scale-103 transition-transform duration-700 ease-out"
              />
              {/* Subtle dark gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent pointer-events-none" />
            </motion.div>
          </Reveal>

          {/* Part 2: Center - Company Introduction & 4 Core Values (5 cols) */}
          <Reveal
            y={20}
            duration={0.55}
            delay={0.08}
            className="lg:col-span-5 flex flex-col justify-between py-1 lg:py-2"
          >
            <div>
              {/* Eyebrow */}
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <SectionLabel>ABOUT US</SectionLabel>
                <SectionStepBadge current={3} total={6} />
              </div>

              {/* Main Heading */}
              <Heading
                level={2}
                className="text-2xl sm:text-3xl lg:text-[2.25rem] font-bold font-display text-white mb-4 leading-tight tracking-tight"
              >
                We Are Oryxen Studios
              </Heading>

              {/* Introduction Paragraph */}
              <Text
                variant="secondary"
                className="text-xs sm:text-sm text-text-secondary leading-relaxed mb-6 font-sans max-w-xl"
              >
                We&apos;re a passionate team of developers, designers and creators
                focused on building digital products that make an impact. From
                websites and mobile apps to AI automation and digital marketing,
                we combine technology and creativity to turn ideas into real solutions.
              </Text>
            </div>

            {/* 4 Core Values in a Horizontal Row matching reference */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-5 border-t border-border/40">
              {coreValues.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <motion.div
                    key={val.line1}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: "some" }}
                    whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.03 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.45,
                      delay: shouldReduceMotion ? 0 : 0.14 + idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="flex flex-col items-center text-center group cursor-default"
                  >
                    {/* Glowing Circular Icon Badge */}
                    <div className="w-11 h-11 rounded-full bg-surface-elevated/70 border border-primary/25 flex items-center justify-center text-accent shadow-[0_0_14px_rgba(22,140,255,0.22)] group-hover:border-accent/45 group-hover:bg-accent/15 group-hover:scale-105 group-hover:shadow-[0_0_22px_rgba(0,210,255,0.38)] transition-all duration-300 mb-2.5">
                      <Icon className="w-4 h-4 stroke-[1.8]" />
                    </div>

                    {/* Stacked 2-Word Label */}
                    <span className="text-[11px] sm:text-xs font-medium font-sans text-white leading-tight block">
                      {val.line1}
                    </span>
                    <span className="text-[11px] sm:text-xs font-medium font-sans text-white leading-tight block">
                      {val.line2}
                    </span>
                  </motion.div>
                );
              })}
            </div>
          </Reveal>

          {/* Part 3: Right - Bordered Brand Statement Card (3 cols) */}
          <Reveal y={20} duration={0.55} delay={0.16} className="lg:col-span-3 flex flex-col">
            <motion.div
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              transition={{ type: "spring", stiffness: 340, damping: 28 }}
              className="group relative rounded-2xl p-6 sm:p-7 bg-surface/75 backdrop-blur-xl border border-border hover:border-primary/45 hover:shadow-[0_0_32px_rgba(22,140,255,0.16)] transition-colors transition-shadow duration-300 flex flex-col justify-between h-full"
            >
              {/* Subtle top-right ambient corner light */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-radial from-primary/15 via-transparent to-transparent pointer-events-none rounded-tr-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                {/* 3D OX Emblem at the top */}
                <div className="w-11 h-6 relative mb-5">
                  <Image
                    src="/images/oryxen-emblem-transparent.png"
                    alt="Oryxen Emblem"
                    width={70}
                    height={35}
                    className="w-auto h-full object-contain filter drop-shadow-[0_0_12px_rgba(22,140,255,0.35)]"
                  />
                </div>

                {/* Card Heading */}
                <Heading
                  level={3}
                  className="text-lg sm:text-xl font-bold font-display text-white leading-snug mb-3.5"
                >
                  Your Vision. <br />
                  Our Technology.
                </Heading>

                {/* Thin horizontal accent divider */}
                <div className="w-7 h-[1.5px] bg-primary/50 mb-4" />

                {/* Supporting Text */}
                <Text
                  variant="secondary"
                  className="text-xs sm:text-[13px] text-text-secondary leading-relaxed mb-6 font-sans"
                >
                  We don&apos;t just build products, we build solutions that work
                  for your business.
                </Text>
              </div>

              {/* Bottom Signature Line */}
              <div className="pt-4 border-t border-border/40 flex items-center gap-3">
                <span className="w-7 h-[1px] bg-border/80 inline-block flex-shrink-0" />
                <span
                  className="font-signature text-2xl sm:text-[28px] text-[#00D2FF] tracking-wide leading-none select-none drop-shadow-[0_0_10px_rgba(0,210,255,0.65)] hover:drop-shadow-[0_0_16px_rgba(0,210,255,0.95)] transition-all duration-300"
                  aria-label="Oryxen Studios"
                >
                  Oryxen Studios
                </span>
              </div>
            </motion.div>
          </Reveal>
        </div>

        {/* Values ticker marquee */}
        <div className="mt-10 relative overflow-hidden">
          <div className="absolute left-0 top-0 h-full w-16 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 h-full w-16 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          <Marquee duration={32} direction="right" className="py-2">
            {["Creative Thinking", "Technical Excellence", "Client Focused", "Long Term Partnerships", "Innovation", "Technology", "Growth"].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-3 px-5 text-[11px] font-mono uppercase tracking-widest text-text-muted select-none"
              >
                <span className="w-1 h-1 rounded-full bg-accent/50 inline-block" />
                {item}
              </span>
            ))}
          </Marquee>
        </div>
      </Container>
    </Section>
  );
}
