"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";

export interface NavLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: React.ReactNode;
  active?: boolean;
  layoutId?: string;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}

export function NavLink({
  href,
  children,
  active = false,
  layoutId = "nav-active-indicator",
  className = "",
  onClick,
  ...props
}: NavLinkProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <a
      href={href}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 outline-none rounded-md focus-visible:ring-2 focus-visible:ring-primary ${
        active
          ? "text-accent font-semibold"
          : "text-text-secondary hover:text-white"
      } ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {/* Animated active underline indicator */}
      {active && (
        <motion.span
          layoutId={shouldReduceMotion ? undefined : layoutId}
          transition={{
            type: "spring",
            stiffness: 380,
            damping: 32,
          }}
          className="absolute bottom-0 left-3.5 right-3.5 h-[2px] bg-gradient-to-r from-primary to-accent rounded-full shadow-[0_0_8px_rgba(0,210,255,0.6)]"
        />
      )}
    </a>
  );
}
