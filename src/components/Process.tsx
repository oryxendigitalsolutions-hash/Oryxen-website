"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import {
  Container,
  Section,
  Heading,
  Text,
  SectionLabel,
  SectionStepBadge,
  Reveal,
  Carousel,
} from "@/design-system";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

const steps: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    description: "Understand goals and requirements.",
  },
  {
    number: "02",
    title: "Design",
    description: "Create the visual and user experience.",
  },
  {
    number: "03",
    title: "Build",
    description: "Develop with clean code and best practices.",
  },
  {
    number: "04",
    title: "Launch",
    description: "Deploy and verify performance.",
  },
  {
    number: "05",
    title: "Scale",
    description: "Improve and grow over time.",
  },
];

export default function Process() {
  const shouldReduceMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  const progressPercent = ((activeStep + 1) / steps.length) * 100;

  return (
    <Section
      id="process"
      spacing="default"
      withDivider
      className="bg-background relative overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[350px] bg-primary/10 rounded-full blur-[140px] pointer-events-none" />

      <Container>
        {/* Header */}
        <div className="text-center max-w-xl mx-auto mb-12 lg:mb-16">
          <Reveal
            y={14}
            duration={0.5}
            className="mb-3 flex flex-wrap items-center justify-center gap-3"
          >
            <SectionLabel>OUR PROCESS</SectionLabel>
            <SectionStepBadge current={5} total={6} />
          </Reveal>

          <Reveal y={18} duration={0.55} delay={0.08}>
            <Heading level={2} size="h2" className="text-white">
              From Idea to Impact.
            </Heading>
          </Reveal>
        </div>

        {/* Interactive Step Progress Bar (Desktop & Tablet) */}
        <div className="hidden md:block mb-8 max-w-3xl mx-auto">
          <div className="flex items-center justify-between text-[11px] font-mono tracking-wider text-text-muted mb-2">
            <span>
              STAGE {steps[activeStep].number} — {steps[activeStep].title.toUpperCase()}
            </span>
            <span className="text-accent">
              {steps[activeStep].number} / 0{steps.length}
            </span>
          </div>
          <div className="h-1 w-full rounded-full bg-surface-elevated overflow-hidden border border-border/40">
            <motion.div
              animate={{ width: `${progressPercent}%` }}
              transition={
                shouldReduceMotion
                  ? { duration: 0.01 }
                  : { type: "spring", stiffness: 280, damping: 30 }
              }
              className="h-full bg-gradient-to-r from-primary to-accent rounded-full shadow-[0_0_10px_rgba(0,210,255,0.45)]"
            />
          </div>
        </div>

        {/* Mobile Carousel View (< md) */}
        <div className="md:hidden">
          <Carousel
            items={steps}
            activeIndex={activeStep}
            onIndexChange={setActiveStep}
            getKey={(step) => step.number}
            ariaLabel="Our process steps"
            renderSlide={(step) => (
              <div className="relative flex flex-col items-start text-left p-6 rounded-2xl bg-surface/65 backdrop-blur-xl border border-primary/40 shadow-[0_0_28px_rgba(22,140,255,0.14)]">
                <div className="w-12 h-12 rounded-xl bg-surface-elevated border border-accent/40 flex items-center justify-center text-accent font-display font-bold text-sm shadow-[0_0_18px_rgba(0,210,255,0.28)] mb-5">
                  {step.number}
                </div>
                <Heading level={3} className="text-lg font-bold font-display text-white mb-2">
                  {step.title}
                </Heading>
                <Text variant="secondary" className="text-sm text-text-secondary leading-relaxed font-sans">
                  {step.description}
                </Text>
              </div>
            )}
          />
        </div>

        {/* 5-Step Process Grid (md+) */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-4 relative">
          {steps.map((step, index) => {
            const isActive = index === activeStep;
            return (
              <motion.div
                key={step.number}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.7,
                  delay: shouldReduceMotion ? 0 : index * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`relative ${
                  index === 4
                    ? "md:col-span-2 lg:col-span-1 md:max-w-md md:mx-auto lg:max-w-none w-full"
                    : ""
                }`}
              >
                {/* Desktop Connecting Arrow between steps */}
                {index < steps.length - 1 && (
                  <div
                    className="hidden lg:flex items-center justify-center absolute -right-3.5 top-1/2 -translate-y-1/2 z-20 pointer-events-none text-primary/40"
                    aria-hidden="true"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </div>
                )}

                <motion.button
                  type="button"
                  onClick={() => setActiveStep(index)}
                  onMouseEnter={() => setActiveStep(index)}
                  whileHover={shouldReduceMotion ? undefined : { y: -5 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                  transition={{ type: "spring", stiffness: 360, damping: 26 }}
                  aria-pressed={isActive}
                  className={`w-full h-full relative flex flex-col items-start lg:items-center text-left lg:text-center p-6 rounded-2xl border transition-colors transition-shadow duration-300 group cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                    isActive
                      ? "bg-surface/85 border-primary/50 shadow-[0_0_28px_rgba(22,140,255,0.16)]"
                      : "bg-surface/50 border-border hover:border-primary/40 hover:bg-surface/80"
                  }`}
                >
                  {/* Number Badge with subtle glow */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-surface-elevated border flex items-center justify-center text-accent font-display font-bold text-sm transition-all duration-300 mb-5 ${
                      isActive
                        ? "border-accent/50 shadow-[0_0_22px_rgba(0,210,255,0.38)] scale-105"
                        : "border-primary/25 shadow-[0_0_15px_rgba(22,140,255,0.2)] group-hover:border-accent/40 group-hover:shadow-[0_0_20px_rgba(0,210,255,0.35)]"
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Title */}
                  <Heading
                    level={3}
                    className="text-lg font-bold font-display text-white group-hover:text-white transition-colors mb-2"
                  >
                    {step.title}
                  </Heading>

                  {/* Description */}
                  <Text
                    variant="secondary"
                    className="text-xs sm:text-sm text-text-secondary leading-relaxed font-sans"
                  >
                    {step.description}
                  </Text>
                </motion.button>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
