"use client";

import React from "react";
import { motion, useReducedMotion, type HTMLMotionProps } from "motion/react";

export interface ButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline" | "ghost" | "glow";
  size?: "sm" | "md" | "lg";
  iconLeft?: React.ReactNode;
  iconRight?: React.ReactNode;
  href?: string;
  target?: string;
  rel?: string;
  disabled?: boolean;
  className?: string;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  iconLeft,
  iconRight,
  href,
  target,
  rel,
  disabled = false,
  className = "",
  onClick,
  ...props
}: ButtonProps) {
  const shouldReduceMotion = useReducedMotion();

  const baseClasses =
    "group inline-flex items-center justify-center font-medium font-sans rounded-full transition-colors transition-shadow duration-200 select-none outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer";

  const sizeClasses = {
    sm: "text-xs px-4 py-2 gap-1.5",
    md: "text-sm px-6 py-3 gap-2",
    lg: "text-base px-8 py-4 gap-2.5",
  }[size];

  const variantClasses = {
    primary:
      "bg-primary hover:bg-primary-hover active:bg-primary-active text-white shadow-[0_0_24px_rgba(22,140,255,0.28)] hover:shadow-[0_0_32px_rgba(22,140,255,0.45)] border border-primary/40",
    secondary:
      "bg-surface/80 hover:bg-surface-hover active:bg-surface-elevated text-text-primary border border-border hover:border-border-hover",
    outline:
      "bg-transparent hover:bg-primary/10 active:bg-primary/20 text-white border border-primary/60 hover:border-primary",
    ghost:
      "bg-transparent hover:bg-white/5 active:bg-white/10 text-text-secondary hover:text-text-primary border border-transparent",
    glow:
      "bg-gradient-to-r from-primary to-accent hover:from-primary-hover hover:to-accent-hover text-white shadow-[0_0_30px_rgba(0,210,255,0.35)] hover:shadow-[0_0_45px_rgba(0,210,255,0.5)] border border-accent/40",
  }[variant];

  const disabledClasses = disabled
    ? "opacity-45 cursor-not-allowed pointer-events-none shadow-none"
    : "";

  const motionProps =
    disabled || shouldReduceMotion
      ? {}
      : {
          whileHover: { scale: 1.02, y: -1 },
          whileTap: { scale: 0.98, y: 0 },
          transition: { type: "spring" as const, stiffness: 420, damping: 28 },
        };

  const content = (
    <>
      {iconLeft && (
        <span className="flex-shrink-0 transition-transform duration-200 group-hover:-translate-x-0.5">
          {iconLeft}
        </span>
      )}
      <span>{children}</span>
      {iconRight && (
        <span className="flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          {iconRight}
        </span>
      )}
    </>
  );

  if (href && !disabled) {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        {...motionProps}
        className={`${baseClasses} ${sizeClasses} ${variantClasses} ${disabledClasses} ${className}`}
        onClick={onClick as unknown as React.MouseEventHandler<HTMLAnchorElement>}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      type="button"
      disabled={disabled}
      {...motionProps}
      className={`${baseClasses} ${sizeClasses} ${variantClasses} ${disabledClasses} ${className}`}
      onClick={onClick}
      {...props}
    >
      {content}
    </motion.button>
  );
}
