import React from "react";

export interface GlowProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: "primary" | "accent" | "dual";
  size?: "sm" | "md" | "lg" | "xl";
  pulse?: boolean;
  className?: string;
}

export function Glow({
  color = "primary",
  size = "md",
  pulse = false,
  className = "",
  ...props
}: GlowProps) {
  const sizeClasses = {
    sm: "w-48 h-48",
    md: "w-80 h-80",
    lg: "w-[480px] h-[480px]",
    xl: "w-[640px] h-[640px]",
  }[size];

  const colorClasses = {
    primary: "from-primary/15 via-primary/5 to-transparent",
    accent: "from-accent/15 via-accent/5 to-transparent",
    dual: "from-primary/15 via-accent/10 to-transparent",
  }[color];

  return (
    <div
      className={`pointer-events-none absolute rounded-full bg-gradient-radial blur-3xl ${sizeClasses} ${colorClasses} ${
        pulse ? "animate-pulse" : ""
      } ${className}`}
      aria-hidden="true"
      {...props}
    />
  );
}
