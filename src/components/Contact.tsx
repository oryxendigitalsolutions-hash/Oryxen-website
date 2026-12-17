"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Mail } from "lucide-react";
import {
  Container,
  Section,
  Heading,
  Text,
  SectionLabel,
  SectionStepBadge,
  Reveal,
  Button,
} from "@/design-system";
import Magnetic from "./Magnetic";

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section
      id="contact"
      spacing="spacious"
      withDivider
      className="bg-background relative overflow-hidden flex items-center justify-center min-h-[560px]"
    >
      {/* Restrained Animated Blue Wireframe / Wave Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0">
        {/* Ambient Glows — CSS blobs */}
        <div className="blob-float absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[450px] bg-primary/12 rounded-full blur-[140px]" />
        <div className="blob-float-slow absolute top-1/4 right-1/4 w-72 h-72 bg-accent/10 rounded-full blur-[100px]" />

        {/* Animated Perspective Wireframe Lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-20"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 600"
        >
          <defs>
            <linearGradient id="wireframe-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#168CFF" stopOpacity="0.05" />
              <stop offset="50%" stopColor="#00D2FF" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#168CFF" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="wave-grad-vertical" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#168CFF" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#03060B" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Undulating Horizon Waves */}
          <motion.path
            d="M0,350 Q300,320 600,350 T1200,350 L1200,600 L0,600 Z"
            fill="url(#wave-grad-vertical)"
            opacity="0.3"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    d: [
                      "M0,350 Q300,320 600,350 T1200,350 L1200,600 L0,600 Z",
                      "M0,360 Q300,380 600,340 T1200,360 L1200,600 L0,600 Z",
                      "M0,350 Q300,320 600,350 T1200,350 L1200,600 L0,600 Z",
                    ],
                  }
            }
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Wireframe Mesh Grid Lines */}
          <path
            d="M0,300 C300,260 900,340 1200,300 M0,340 C300,300 900,380 1200,340 M0,380 C300,340 900,420 1200,380 M0,420 C300,380 900,460 1200,420 M0,460 C300,420 900,500 1200,460"
            stroke="url(#wireframe-grad)"
            strokeWidth="1.2"
            fill="none"
          />

          {/* Perspective Cross Lines */}
          <path
            d="M100,600 L300,250 M300,600 L450,250 M500,600 L550,250 M700,600 L650,250 M900,600 L750,250 M1100,600 L900,250"
            stroke="url(#wireframe-grad)"
            strokeWidth="0.8"
            strokeDasharray="4 4"
            fill="none"
            opacity="0.4"
          />
        </svg>
      </div>

      <Container className="relative z-10 text-center">
        <div className="max-w-3xl mx-auto">
          {/* Eyebrow */}
          <Reveal
            y={14}
            duration={0.5}
            className="mb-4 flex flex-wrap items-center justify-center gap-3"
          >
            <SectionLabel items={["CONNECT", "COLLABORATE", "BUILD"]} />
            <SectionStepBadge current={6} total={6} />
          </Reveal>

          {/* Heading */}
          <Reveal y={18} duration={0.55} delay={0.08}>
            <Heading
              level={2}
              className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold font-display text-white tracking-tight mb-6 leading-[1.1]"
            >
              Ready to Turn Your Idea Into Reality?
            </Heading>
          </Reveal>

          {/* Concise Supporting Sentence */}
          <Reveal y={15} duration={0.55} delay={0.16}>
            <Text
              variant="lead"
              className="text-text-secondary text-base sm:text-lg max-w-xl mx-auto mb-10 leading-relaxed"
            >
              Partner with Oryxen Studios to architect, design, and engineer your next
              digital product from concept through execution.
            </Text>
          </Reveal>

          {/* Action Buttons */}
          <Reveal
            y={18}
            duration={0.55}
            delay={0.24}
            className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 sm:gap-5 w-full sm:w-auto max-w-xs sm:max-w-none mx-auto"
          >
            <Magnetic strength={0.2}>
              <Button
                variant="primary"
                size="lg"
                href="mailto:contact@oryxenstudios.com?subject=Project%20Inquiry%20-%20Oryxen%20Studios"
                iconRight={<ArrowRight className="w-4 h-4" />}
                className="w-full sm:w-auto min-h-[48px] justify-center"
              >
                Start a Project
              </Button>
            </Magnetic>

            <Magnetic strength={0.15}>
              <Button
                variant="secondary"
                size="lg"
                href="mailto:contact@oryxenstudios.com?subject=General%20Contact%20-%20Oryxen%20Studios"
                iconLeft={<Mail className="w-4 h-4" />}
                className="w-full sm:w-auto min-h-[48px] justify-center"
              >
                Contact Us
              </Button>
            </Magnetic>
          </Reveal>

          {/* Direct contact note without fake forms */}
          <Reveal y={10} duration={0.5} delay={0.32}>
            <p className="text-xs text-text-muted mt-8 font-mono">
              Direct inquiries: contact@oryxenstudios.com
            </p>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
