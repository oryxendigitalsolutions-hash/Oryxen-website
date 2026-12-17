"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Heading, Text } from "./Heading";

export interface PortfolioCardProps {
  title: string;
  category: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  href?: string;
  metrics?: { label: string; value: string };
  className?: string;
}

export function PortfolioCard({
  title,
  category,
  description,
  imageSrc,
  imageAlt = "",
  href = "#",
  metrics,
  className = "",
}: PortfolioCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      whileHover={shouldReduceMotion ? undefined : { y: -5 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.99 }}
      transition={{ type: "spring", stiffness: 360, damping: 28 }}
      className={`group relative rounded-2xl overflow-hidden bg-surface/60 backdrop-blur-xl border border-border hover:border-primary/50 transition-colors transition-shadow duration-300 flex flex-col hover:shadow-[0_0_35px_rgba(22,140,255,0.16)] ${className}`}
    >
      {/* Image Container with subtle hover zoom */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-elevated">
        <Image
          src={imageSrc}
          alt={imageAlt || title}
          fill
          className="object-cover object-center transform group-hover:scale-105 transition-transform duration-500 ease-out"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {/* Dark image overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80 group-hover:opacity-55 transition-opacity duration-300" />

        {/* Category tag */}
        <div className="absolute top-4 left-4 z-10">
          <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium tracking-wide bg-surface/85 backdrop-blur-md border border-primary/30 text-accent shadow-sm">
            {category}
          </span>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col flex-grow">
        <Heading level={3} className="text-xl font-bold mb-2 group-hover:text-white transition-colors">
          {title}
        </Heading>

        <Text variant="secondary" className="text-sm mb-4 line-clamp-2 flex-grow">
          {description}
        </Text>

        {/* Metrics & Action Link */}
        <div className="flex items-center justify-between pt-4 border-t border-border/50 mt-auto">
          {metrics ? (
            <div>
              <span className="text-xs text-text-muted uppercase tracking-wider block">
                {metrics.label}
              </span>
              <span className="text-sm font-semibold font-display text-primary">
                {metrics.value}
              </span>
            </div>
          ) : (
            <span className="text-xs text-text-muted">Explore Case Study</span>
          )}

          <a
            href={href}
            className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-text-muted group-hover:text-white group-hover:border-primary group-hover:bg-primary transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-primary"
            aria-label={`View ${title} case study`}
          >
            <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
