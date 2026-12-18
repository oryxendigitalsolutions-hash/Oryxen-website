"use client";

import { useEffect, useRef } from "react";

/**
 * Adds `text-shine--active` to the referenced element when it enters the
 * viewport and removes it when it leaves, so the background-position animation
 * only runs while visible. Returns the ref to attach to the element.
 */
export function useShineInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Respect prefers-reduced-motion — shine is already disabled via CSS,
    // but skip the observer entirely to avoid any JS overhead.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("text-shine--active");
        } else {
          el.classList.remove("text-shine--active");
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return ref;
}
