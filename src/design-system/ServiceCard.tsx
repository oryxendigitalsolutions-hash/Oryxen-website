"use client";

import React from "react";
import { ArrowRight } from "lucide-react";
import { Card } from "./Card";
import { Heading, Text } from "./Heading";

export interface ServiceCardProps {
  number?: string;
  icon?: React.ReactNode;
  title: string;
  description: string;
  features?: string[];
  href?: string;
  className?: string;
}

export function ServiceCard({
  number,
  icon,
  title,
  description,
  features,
  href,
  className = "",
}: ServiceCardProps) {
  const content = (
    <Card variant="interactive" className={`flex flex-col h-full ${className}`}>
      {/* Top Header: Icon / Number */}
      <div className="flex items-center justify-between mb-6">
        {icon ? (
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center text-primary group-hover:text-accent group-hover:border-accent/45 group-hover:bg-accent/10 group-hover:scale-105 group-hover:shadow-[0_0_22px_rgba(0,210,255,0.3)] transition-all duration-300">
            {icon}
          </div>
        ) : (
          number && (
            <span className="font-display text-sm font-semibold tracking-widest text-primary/70 group-hover:text-accent transition-colors">
              {number}
            </span>
          )
        )}
        <div className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-text-muted group-hover:text-white group-hover:border-primary/50 group-hover:bg-primary/20 transition-all duration-300">
          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform duration-200" />
        </div>
      </div>

      {/* Title */}
      <Heading level={3} className="text-xl sm:text-2xl font-bold mb-3 group-hover:text-white transition-colors">
        {title}
      </Heading>

      {/* Description */}
      <Text variant="secondary" className="mb-6 flex-grow">
        {description}
      </Text>

      {/* Feature tags */}
      {features && features.length > 0 && (
        <div className="flex flex-wrap gap-2 pt-4 border-t border-border/50">
          {features.map((feature) => (
            <span
              key={feature}
              className="text-xs px-2.5 py-1 rounded-full bg-surface-elevated/70 border border-border text-text-muted group-hover:border-border-hover group-hover:text-text-secondary transition-colors"
            >
              {feature}
            </span>
          ))}
        </div>
      )}
    </Card>
  );

  if (href) {
    return (
      <a href={href} className="block h-full outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-2xl">
        {content}
      </a>
    );
  }

  return content;
}
