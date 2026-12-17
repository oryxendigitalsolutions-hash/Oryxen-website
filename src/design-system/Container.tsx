import React from "react";

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  size?: "default" | "narrow" | "wide" | "full";
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
  function Container(
    { children, className = "", size = "default", ...props },
    ref
  ) {
    const sizeClass = {
      default: "max-w-[1320px]",
      narrow: "max-w-[960px]",
      wide: "max-w-[1440px]",
      full: "max-w-full",
    }[size];

    return (
      <div
        ref={ref}
        className={`mx-auto px-4 sm:px-6 lg:px-8 w-full ${sizeClass} ${className}`}
        {...props}
      >
        {children}
      </div>
    );
  }
);

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
  spacing?: "default" | "tight" | "spacious" | "hero";
  withDivider?: boolean;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(
  function Section(
    {
      children,
      className = "",
      spacing = "default",
      withDivider = false,
      id,
      ...props
    },
    ref
  ) {
    const spacingClass = {
      default: "py-20 lg:py-28",
      tight: "py-12 lg:py-16",
      spacious: "py-28 lg:py-36",
      hero: "pt-[72px] pb-16 lg:pb-24 min-h-screen",
    }[spacing];

    return (
      <section
        ref={ref}
        id={id}
        className={`relative w-full ${spacingClass} ${
          withDivider ? "border-t border-border" : ""
        } ${className}`}
        {...props}
      >
        {children}
      </section>
    );
  }
);
