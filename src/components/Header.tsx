"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import OryxenLogo from "./OryxenLogo";
import { scrollToSection } from "@/design-system";
import Magnetic from "./Magnetic";

const navLinks = [
  { label: "Home",      href: "#home" },
  { label: "Services",  href: "#services" },
  { label: "About",     href: "#about" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Process",   href: "#process" },
  { label: "Contact",   href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled]       = useState(false);
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const shouldReduceMotion = useReducedMotion();

  // ── Scroll progress bar ─────────────────────────────────────────────────
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    mass: 0.3,
  });

  // ── Scrolled state (stronger glass once past 12 px) ─────────────────────
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // ── Active section via IntersectionObserver ──────────────────────────────
  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        // The entry with the smallest positive top (closest to entering from below)
        // that is currently intersecting wins.
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => Math.abs(a.boundingClientRect.top) - Math.abs(b.boundingClientRect.top));
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // ── Body scroll lock when mobile menu is open ───────────────────────────
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // ── ESC closes mobile menu ───────────────────────────────────────────────
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => { if (e.key === "Escape" && mobileOpen) setMobileOpen(false); },
    [mobileOpen]
  );
  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.slice(1);
    setActiveSection(id);
    scrollToSection(id, shouldReduceMotion);
  };

  return (
    <>
      {/* ── Floating pill navbar ─────────────────────────────────────────── */}
      <header className="fixed top-4 inset-x-0 z-50 flex justify-center pointer-events-none px-4">
        <div
          className={`pointer-events-auto w-full max-w-[1100px] rounded-full transition-all duration-300 overflow-hidden ${
            scrolled
              ? "bg-[#03060B]/90 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.5)]"
              : "bg-[#03060B]/60 backdrop-blur-xl border border-white/[0.07]"
          }`}
        >
          <nav
            className="relative flex items-center justify-between h-[60px] px-4 sm:px-6"
            aria-label="Main Navigation"
          >
            {/* Logo */}
            <div className="flex-shrink-0 z-10">
              <a
                href="#home"
                onClick={(e) => { e.preventDefault(); handleNavClick("#home"); }}
                className="inline-flex items-center outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg"
                aria-label="Oryxen Studios — Home"
              >
                <OryxenLogo className="h-7 md:h-8 w-auto" priority />
              </a>
            </div>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-1 absolute left-1/2 -translate-x-1/2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.slice(1);
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    aria-current={isActive ? "page" : undefined}
                    className="relative px-3.5 py-1.5 text-sm font-medium rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-200"
                    style={{ color: isActive ? "#fff" : "rgba(240,244,248,0.55)" }}
                  >
                    {/* Active pill — shared layout animation */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center justify-end z-10">
              <Magnetic strength={0.2}>
                <motion.a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
                  whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                  className="inline-flex items-center gap-2 px-4 py-1.5 text-sm font-medium border border-primary/70 rounded-full text-white bg-transparent hover:bg-primary/15 hover:border-primary hover:shadow-[0_0_18px_rgba(22,140,255,0.3)] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
                </motion.a>
              </Magnetic>
            </div>

            {/* Mobile menu button */}
            <div className="flex items-center lg:hidden z-10">
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="min-w-[40px] min-h-[40px] p-2 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors focus-visible:ring-2 focus-visible:ring-primary flex items-center justify-center"
                aria-label={mobileOpen ? "Close menu" : "Open navigation menu"}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </nav>

          {/* Scroll progress bar along the bottom edge of the pill */}
          <div className="h-[2px] w-full bg-white/[0.04] overflow-hidden">
            <motion.div
              style={{
                scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress,
                transformOrigin: "0% 50%",
              }}
              className="h-full w-full bg-gradient-to-r from-primary via-primary-hover to-accent"
            />
          </div>
        </div>
      </header>

      {/* ── Mobile full-screen drawer ────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.2 }}
            className="fixed inset-0 z-40 bg-[#03060B]/98 backdrop-blur-3xl flex flex-col items-center justify-center gap-3 px-6"
          >
            {/* Close */}
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-full text-white/50 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close menu"
            >
              <X className="w-5 h-5" />
            </button>

            {navLinks.map((link, i) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                  onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                  className={`text-lg font-medium py-3 px-8 rounded-full transition-all w-full max-w-xs text-center ${
                    isActive
                      ? "text-accent bg-accent/10 border border-accent/25"
                      : "text-white/60 hover:text-white hover:bg-white/8"
                  }`}
                >
                  {link.label}
                </motion.a>
              );
            })}

            <motion.a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleNavClick("#contact"); }}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: navLinks.length * 0.05 + 0.04, duration: 0.2 }}
              className="mt-4 w-full max-w-xs inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white rounded-full font-medium text-base shadow-[0_0_25px_rgba(22,140,255,0.4)]"
            >
              Start a Project
              <ArrowRight className="w-4 h-4" />
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
