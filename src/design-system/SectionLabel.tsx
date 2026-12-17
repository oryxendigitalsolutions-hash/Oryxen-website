import React from "react";

export interface SectionLabelProps {
  items?: string[];
  children?: React.ReactNode;
  divider?: string;
  className?: string;
}

export function SectionLabel({
  items,
  children,
  divider = "/",
  className = "",
}: SectionLabelProps) {
  if (items && items.length > 0) {
    return (
      <div className={`inline-flex items-center gap-3 select-none ${className}`}>
        {items.map((item, index) => (
          <React.Fragment key={item}>
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-accent/90 font-display">
              {item}
            </span>
            {index < items.length - 1 && (
              <span className="text-xs text-primary/40 font-mono select-none">
                {divider}
              </span>
            )}
          </React.Fragment>
        ))}
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2 select-none ${className}`}>
      <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
      <span className="text-xs font-semibold tracking-[0.22em] uppercase text-accent/90 font-display">
        {children}
      </span>
    </div>
  );
}
