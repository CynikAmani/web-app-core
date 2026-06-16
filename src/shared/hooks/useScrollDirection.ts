"use client";

import { useEffect, useRef, useState } from "react";
import { useScrollRegion } from "@/shared/context/ScrollRegionContext";

export type ScrollDirection = "up" | "down" | "idle";

export interface UseScrollDirectionOptions {
  /** Minimum scroll delta (px) before direction changes — dampens jitter. */
  threshold?: number;
  /** Always reveal the chrome when scroll position is at or above this offset. */
  topOffset?: number;
  /** Pause scroll-driven visibility (e.g. while a sheet is open). */
  disabled?: boolean;
}

export interface UseScrollDirectionResult {
  direction: ScrollDirection;
  /** LinkedIn-style: false when scrolling down, true when scrolling up or near top. */
  isNavVisible: boolean;
  scrollY: number;
}

function readScrollTop(target: HTMLElement | Window): number {
  if (target instanceof Window) return target.scrollY;
  return target.scrollTop;
}

/**
 * Tracks scroll direction on the app main region (falls back to `window`).
 * Hides bottom chrome on downward scroll, reveals on upward scroll or near top.
 */
export function useScrollDirection(
  options: UseScrollDirectionOptions = {},
): UseScrollDirectionResult {
  const { threshold = 10, topOffset = 24, disabled = false } = options;
  const scrollRef = useScrollRegion();

  const [direction, setDirection] = useState<ScrollDirection>("idle");
  const [isNavVisible, setIsNavVisible] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  const lastScrollY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const element = scrollRef?.current ?? null;
    const target: HTMLElement | Window = element ?? window;

    lastScrollY.current = readScrollTop(target);
    setScrollY(lastScrollY.current);

    const update = () => {
      const currentY = readScrollTop(target);
      const delta = currentY - lastScrollY.current;

      setScrollY(currentY);

      if (disabled) {
        setIsNavVisible(true);
        setDirection("idle");
        lastScrollY.current = currentY;
        ticking.current = false;
        return;
      }

      if (currentY <= topOffset) {
        setIsNavVisible(true);
        setDirection("idle");
      } else if (Math.abs(delta) >= threshold) {
        if (delta > 0) {
          setDirection("down");
          setIsNavVisible(false);
        } else {
          setDirection("up");
          setIsNavVisible(true);
        }
      }

      lastScrollY.current = currentY;
      ticking.current = false;
    };

    const onScroll = () => {
      if (ticking.current) return;
      ticking.current = true;
      requestAnimationFrame(update);
    };

    target.addEventListener("scroll", onScroll, { passive: true });
    return () => target.removeEventListener("scroll", onScroll);
  }, [scrollRef, threshold, topOffset, disabled]);

  return { direction, isNavVisible, scrollY };
}
