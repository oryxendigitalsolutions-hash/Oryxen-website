import React from "react";

export interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  children: React.ReactNode;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  size?: "display" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  className?: string;
  gradient?: boolean;
  italic?: boolean;
}

export function Heading({
  children,
  level = 2,
  size,
  className = "",
  gradient = false,
  italic = false,
  ...props
}: HeadingProps) {
  const Tag = (`h${level}` as unknown) as React.ElementType;

  const defaultSizeByLevel: Record<number, string> = {
    1: "text-4xl sm:text-5xl lg:text-[3.5rem] xl:text-6xl font-bold tracking-tight leading-[1.1]",
    2: "text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15]",
    3: "text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-tight leading-snug",
    4: "text-xl sm:text-2xl font-semibold tracking-tight leading-snug",
    5: "text-lg sm:text-xl font-medium tracking-normal leading-normal",
    6: "text-base sm:text-lg font-medium tracking-normal leading-normal",
  };

  const explicitSizes: Record<string, string> = {
    display: "text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.05]",
    h1: defaultSizeByLevel[1],
    h2: defaultSizeByLevel[2],
    h3: defaultSizeByLevel[3],
    h4: defaultSizeByLevel[4],
    h5: defaultSizeByLevel[5],
    h6: defaultSizeByLevel[6],
  };

  const sizeClass = size ? explicitSizes[size] : defaultSizeByLevel[level];

  return (
    <Tag
      className={`font-display ${sizeClass} ${
        italic ? "italic" : ""
      } ${
        gradient
          ? "bg-gradient-to-r from-primary via-primary-hover to-accent bg-clip-text text-transparent"
          : "text-text-primary"
      } ${className}`}
      {...props}
    >
      {children}
    </Tag>
  );
}

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  variant?: "body" | "lead" | "secondary" | "muted" | "caption" | "code";
  className?: string;
  as?: "p" | "span" | "div" | "label";
}

export function Text({
  children,
  variant = "body",
  className = "",
  as = "p",
  ...props
}: TextProps) {
  const Component = as;

  const variantClass = {
    body: "text-text-secondary text-base leading-relaxed font-sans",
    lead: "text-text-secondary text-lg sm:text-xl leading-relaxed font-sans max-w-2xl",
    secondary: "text-text-secondary text-sm leading-relaxed font-sans",
    muted: "text-text-muted text-xs leading-normal font-sans",
    caption: "text-xs tracking-wider uppercase text-text-muted font-sans font-medium",
    code: "font-mono text-xs text-accent/90 bg-surface px-2 py-1 rounded border border-border",
  }[variant];

  return (
    <Component className={`${variantClass} ${className}`} {...props}>
      {children}
    </Component>
  );
}
