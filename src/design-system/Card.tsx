"use client";

import React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

export interface CardProps
  extends Omit<HTMLMotionProps<"div">, "children"> {
  children: React.ReactNode;
  className?: string;
  variant?: "glass" | "solid" | "bordered" | "interactive";
  glow?: boolean;
}

export function Card({
  children,
  className = "",
  variant = "glass",
  glow = false,
  ...props
}: CardProps) {
  const shouldReduceMotion = useReducedMotion();

  const variantClasses = {
    glass:
      "bg-surface/65 backdrop-blur-xl border border-border hover:border-border-hover transition-colors duration-300",
    solid:
      "bg-surface border border-border hover:border-border-hover transition-colors duration-300",
    bordered:
      "bg-transparent border border-border/70 hover:border-border-hover transition-colors duration-300",
    interactive:
      "bg-surface/60 backdrop-blur-xl border border-border hover:border-primary/50 hover:bg-surface-hover/80 hover:shadow-[0_0_35px_rgba(22,140,255,0.16)] transition-colors transition-shadow duration-300 cursor-pointer group",
  }[variant];

  const interactiveMotion =
    variant === "interactive" && !shouldReduceMotion
      ? {
          whileHover: { y: -5 },
          whileTap: { scale: 0.99 },
          transition: { type: "spring" as const, stiffness: 360, damping: 28 },
        }
      : {};

  return (
    <motion.div
      {...interactiveMotion}
      className={`relative rounded-2xl overflow-hidden p-6 sm:p-8 ${variantClasses} ${
        glow ? "shadow-[0_0_30px_rgba(22,140,255,0.12)]" : ""
      } ${className}`}
      {...props}
    >
      {/* Subtle corner light reflection */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-radial from-primary/12 via-transparent to-transparent pointer-events-none rounded-tr-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
      {children}
    </motion.div>
  );
}
