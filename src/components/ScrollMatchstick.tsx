"use client";

/**
 * ScrollMatchstick
 *
 * A fixed-position matchstick that tracks page scrollY from the moment the
 * hero section bottom enters view (#hero-anchor) until it reaches the diya wick
 * target (#diya-wick-anchor). Plays a "touch and ignite" animation, fades away,
 * then fires onLit() so the diya flame appears.
 */

import {
  useEffect,
  useRef,
  useCallback,
} from "react";
import { motion, animate, useMotionValue } from "motion/react";

interface Props {
  onLit: () => void;
}

export function ScrollMatchstick({ onLit }: Props) {
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const opacity = useMotionValue(0);
  const rotate = useMotionValue(-38);

  const firedRef = useRef(false);
  const rafRef = useRef<number | null>(null);
  const onLitRef = useRef(onLit);

  useEffect(() => {
    onLitRef.current = onLit;
  }, [onLit]);

  // Declare triggerIgnition FIRST so computeFrame can reference it
  const triggerIgnition = useCallback(
    async (endX: number, endY: number) => {
      // Dip down to touch the wick
      await animate(py, endY + 55, {
        duration: 0.28,
        ease: [0.22, 1, 0.36, 1],
      });
      // Pause on wick
      await new Promise<void>((r) => setTimeout(r, 160));
      // Fire onLit
      onLitRef.current();
      // Pull back up slightly
      await animate(py, endY + 20, { duration: 0.22, ease: "easeOut" });
      // Fade out and drift away
      animate(opacity, 0, { duration: 0.55, ease: "easeIn" });
      animate(px, endX + 90, { duration: 0.55, ease: "easeIn" });
      animate(py, endY - 60, { duration: 0.55, ease: "easeIn" });
    },
    [opacity, px, py]
  );

  const computeFrame = useCallback(() => {
    const heroEl = document.getElementById("hero-anchor");
    const wickEl = document.getElementById("diya-wick-anchor");
    if (!heroEl || !wickEl) return;

    const heroRect = heroEl.getBoundingClientRect();
    const wickRect = wickEl.getBoundingClientRect();

    // scrolled = how many px the hero-anchor has gone above the fold
    const scrolled = window.scrollY + window.innerHeight - (heroRect.top + window.scrollY);
    const totalRange =
      wickRect.top + window.scrollY - (heroRect.top + window.scrollY);
    const progress = Math.max(0, Math.min(1, scrolled / totalRange));

    if (progress <= 0) {
      opacity.set(0);
      return;
    }

    opacity.set(Math.min(1, progress * 6));

    const startX = window.innerWidth * 0.72;
    const startY = window.innerHeight * 0.14;
    const endX = wickRect.left + wickRect.width / 2 - 12;
    const endY = wickRect.top - 70;

    px.set(startX + (endX - startX) * progress);
    py.set(startY + (endY - startY) * progress);
    rotate.set(-42 + 24 * progress);

    if (progress >= 0.96 && !firedRef.current) {
      firedRef.current = true;
      triggerIgnition(endX, endY);
    }
  }, [opacity, px, py, rotate, triggerIgnition]);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(computeFrame);
    };

    computeFrame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [computeFrame]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50"
      style={{ x: px, y: py, opacity, rotate }}
    >
      {/* Matchstick SVG — flame at top, head/tip at bottom touching the wick */}
      <svg
        width="100"
        height="96"
        viewBox="0 0 100 96"
        fill="none"
        className="drop-shadow-md"
      >
        {/* Wooden stick */}
        <rect x="45" y="0" width="10" height="72" rx="5" fill="#C9A96E" />
        {/* Match head */}
        <ellipse cx="50" cy="78" rx="10" ry="8" fill="#8B2500" />
        <ellipse cx="50" cy="76" rx="7" ry="5" fill="#B03A1A" />
        {/* Flame on match head */}
        <path
          d="M50 55C44 62 43 70 47 76C49 70 52 66 55 70C55 63 52 58 50 55Z"
          fill="#F9B928"
          opacity="0.95"
        />
        <path
          d="M50 60C47 65 46.5 71 48.5 75C49.5 70 51 67.5 53 70.5C52.5 65 51 61 50 60Z"
          fill="#FFF5C0"
          opacity="0.9"
        />
      </svg>
    </motion.div>
  );
}
