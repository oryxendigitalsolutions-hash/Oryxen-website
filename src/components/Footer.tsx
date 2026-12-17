"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import OryxenLogo from "./OryxenLogo";
import { Container, Text, scrollToSection } from "@/design-system";

// SVG Brand Icons
function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function XTwitterIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function YouTubeIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>
  );
}

// Configurable social links
const socialLinks = [
  { icon: LinkedInIcon, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: InstagramIcon, href: "https://instagram.com", label: "Instagram" },
  { icon: XTwitterIcon, href: "https://x.com", label: "X (Twitter)" },
  { icon: YouTubeIcon, href: "https://youtube.com", label: "YouTube" },
];

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process", href: "#process" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = 2026;
  const shouldReduceMotion = useReducedMotion();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollToSection(href.slice(1), shouldReduceMotion);
  };

  return (
    <footer className="border-t border-border bg-[#03060B] py-14 lg:py-16 relative overflow-hidden">
      {/* Restrained animated wireframe wave in footer */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none opacity-20">
        <svg
          className="w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          viewBox="0 0 1200 240"
        >
          <defs>
            <linearGradient id="footer-wave-grad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#168CFF" stopOpacity="0.05" />
              <stop offset="50%" stopColor="#00D2FF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#168CFF" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <motion.path
            d="M0,80 Q300,50 600,80 T1200,80"
            fill="none"
            stroke="url(#footer-wave-grad)"
            strokeWidth="1.2"
            animate={
              shouldReduceMotion
                ? undefined
                : {
                    d: [
                      "M0,80 Q300,50 600,80 T1200,80",
                      "M0,90 Q300,110 600,70 T1200,90",
                      "M0,80 Q300,50 600,80 T1200,80",
                    ],
                  }
            }
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
          <path
            d="M0,130 Q300,110 600,130 T1200,130"
            fill="none"
            stroke="url(#footer-wave-grad)"
            strokeWidth="0.8"
            strokeDasharray="4 4"
            opacity="0.5"
          />
        </svg>
      </div>

      <Container className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-border/50">
          {/* Col 1: Logo & Company Description (5 cols) */}
          <div className="md:col-span-5 flex flex-col items-start gap-4">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, "#home")}
              className="inline-block outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
              aria-label="Oryxen Studios - Home"
            >
              <OryxenLogo className="h-9 w-auto" />
            </a>

            <Text variant="secondary" className="text-xs sm:text-sm max-w-sm leading-relaxed">
              Oryxen Studios builds high-performance websites, custom apps, SaaS products,
              and AI automation systems tailored for modern digital businesses.
            </Text>

            <span className="text-xs font-mono text-accent/80 block mt-1">
              contact@oryxenstudios.com
            </span>
          </div>

          {/* Col 2: Navigation Links (4 cols) */}
          <div className="md:col-span-4 flex flex-col gap-3">
            <span className="text-xs font-mono uppercase tracking-widest text-text-primary">
              Navigation
            </span>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-xs sm:text-sm text-text-secondary hover:text-accent transition-colors duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary rounded py-0.5"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 3: Configurable Social Links (3 cols) */}
          <div className="md:col-span-3 flex flex-col md:items-end gap-3">
            <span className="text-xs font-mono uppercase tracking-widest text-text-primary">
              Connect
            </span>
            <div className="flex items-center gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Follow Oryxen Studios on ${social.label}`}
                    className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-text-muted hover:text-white hover:border-primary/60 hover:bg-primary/15 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Sub-footer */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted text-center sm:text-left">
          <p>© {year} Oryxen Studios. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-4 sm:gap-6">
            <a href="#home" onClick={(e) => handleNavClick(e, "#home")} className="hover:text-text-secondary transition-colors py-1">
              Privacy &amp; Terms
            </a>
            <span className="font-mono text-[11px] text-primary/80">INNOVATION // TECHNOLOGY</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}
