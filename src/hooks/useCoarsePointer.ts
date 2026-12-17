"use client";

import { useState, useEffect } from "react";

/**
 * Returns true when the primary pointing device is coarse (touch / stylus).
 * Defaults to false on SSR so desktop features start enabled on first render.
 */
export function useCoarsePointer(): boolean {
  const [coarse, setCoarse] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: coarse)");
    setCoarse(mq.matches);

    const handler = (e: MediaQueryListEvent) => setCoarse(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return coarse;
}
