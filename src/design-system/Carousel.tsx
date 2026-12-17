"use client";

import React, { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface CarouselProps<T> {
  items: T[];
  activeIndex: number;
  onIndexChange: (index: number) => void;
  renderSlide: (item: T, index: number) => React.ReactNode;
  getKey?: (item: T, index: number) => string;
  enableKeyboard?: boolean;
  showCounter?: boolean;
  showDots?: boolean;
  showArrows?: boolean;
  ariaLabel?: string;
  className?: string;
  controlsClassName?: string;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 32 : -32,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -32 : 32,
    opacity: 0,
  }),
};

/**
 * Smooth direction-aware carousel built on motion/react with keyboard,
 * swipe/drag, dot pagination, and 01 / N counter controls.
 */
export function Carousel<T>({
  items,
  activeIndex,
  onIndexChange,
  renderSlide,
  getKey,
  enableKeyboard = false,
  showCounter = true,
  showDots = true,
  showArrows = true,
  ariaLabel = "Carousel",
  className = "",
  controlsClassName = "",
}: CarouselProps<T>) {
  const shouldReduceMotion = useReducedMotion();
  const [prevIndex, setPrevIndex] = useState(activeIndex);
  const [direction, setDirection] = useState(1);

  if (activeIndex !== prevIndex) {
    setDirection(activeIndex > prevIndex ? 1 : -1);
    setPrevIndex(activeIndex);
  }

  const total = items.length;

  const goPrev = useCallback(() => {
    if (total <= 1) return;
    setDirection(-1);
    onIndexChange((activeIndex - 1 + total) % total);
  }, [activeIndex, onIndexChange, total]);

  const goNext = useCallback(() => {
    if (total <= 1) return;
    setDirection(1);
    onIndexChange((activeIndex + 1) % total);
  }, [activeIndex, onIndexChange, total]);

  useEffect(() => {
    if (!enableKeyboard || total <= 1) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [enableKeyboard, goPrev, goNext, total]);

  if (total === 0) return null;

  const currentItem = items[activeIndex];
  const slideKey = getKey ? getKey(currentItem, activeIndex) : String(activeIndex);
  const fmt = (n: number) => String(n).padStart(2, "0");

  return (
    <div
      className={`relative ${className}`}
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
    >
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div
            key={slideKey}
            custom={direction}
            variants={shouldReduceMotion ? undefined : slideVariants}
            initial={shouldReduceMotion ? { opacity: 1 } : "enter"}
            animate={shouldReduceMotion ? { opacity: 1 } : "center"}
            exit={shouldReduceMotion ? { opacity: 0 } : "exit"}
            transition={{
              duration: shouldReduceMotion ? 0.01 : 0.24,
              ease: [0.16, 1, 0.3, 1],
            }}
            drag={shouldReduceMotion || total <= 1 ? false : "x"}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -50 || info.velocity.x < -300) {
                goNext();
              } else if (info.offset.x > 50 || info.velocity.x > 300) {
                goPrev();
              }
            }}
          >
            {renderSlide(currentItem, activeIndex)}
          </motion.div>
        </AnimatePresence>
      </div>

      {total > 1 && (showArrows || showDots || showCounter) && (
        <div
          className={`flex items-center justify-between gap-3 pt-4 ${controlsClassName}`}
        >
          <div className="flex items-center gap-2">
            {showArrows && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous slide"
                  className="w-9 h-9 rounded-full bg-surface-elevated/80 border border-border hover:border-primary/60 hover:bg-primary/15 text-text-secondary hover:text-white flex items-center justify-center transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next slide"
                  className="w-9 h-9 rounded-full bg-surface-elevated/80 border border-border hover:border-primary/60 hover:bg-primary/15 text-text-secondary hover:text-white flex items-center justify-center transition-colors outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}

            {showCounter && (
              <span className="ml-1 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-surface-elevated/70 border border-primary/20 text-[11px] font-mono tracking-wider text-text-muted select-none">
                <span className="text-accent font-semibold">{fmt(activeIndex + 1)}</span>
                <span>/</span>
                <span>{fmt(total)}</span>
              </span>
            )}
          </div>

          {showDots && (
            <div className="flex items-center gap-1.5" role="tablist" aria-label="Slide pagination">
              {items.map((item, idx) => {
                const isActive = idx === activeIndex;
                const dotKey = getKey ? getKey(item, idx) : String(idx);
                return (
                  <button
                    key={dotKey}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => {
                      setDirection(idx > activeIndex ? 1 : -1);
                      onIndexChange(idx);
                    }}
                    className={`h-1.5 rounded-full transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-primary cursor-pointer ${
                      isActive
                        ? "w-6 bg-gradient-to-r from-primary to-accent shadow-[0_0_8px_rgba(0,210,255,0.5)]"
                        : "w-1.5 bg-white/20 hover:bg-white/40"
                    }`}
                  />
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
