"use client";

import Image from "next/image";
import { motion } from "motion/react";

// Adjust these values to fine-tune the fan angle and horizontal spread
const TILT_DEG = 20;
const SPREAD_X = 115;

/**
 * HeroPhoneShowcase
 *
 * Renders the three app screenshots from /images/hero-images/:
 * - center.png in the foreground (upright, z-20)
 * - left-tilt.png and right-tilt.png fanning out behind the center image
 *   on initial page load.
 */
export function HeroPhoneShowcase() {
  return (
    <div className="relative mx-auto flex min-h-[440px] w-full max-w-[540px] items-center justify-center py-6 sm:min-h-[520px]">
      {/* Soft pastel halo behind the fanned showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-72 w-72 rounded-full bg-[#A78BFA]/18 blur-3xl sm:h-80 sm:w-80"
      />

      {/* Left tilted screen (opens behind center at -TILT_DEG) */}
      <motion.div
        initial={{ opacity: 0, x: 0, y: 14, rotate: 0, scale: 0.88 }}
        animate={{ opacity: 1, x: -SPREAD_X, y: 12, rotate: -TILT_DEG, scale: 0.9 }}
        transition={{
          duration: 0.85,
          delay: 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{ y: 4, scale: 0.93 }}
        style={{ transformOrigin: "center center" }}
        className="absolute z-10 w-[165px] overflow-hidden rounded-[26px] border border-[#EFE5D3] bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(23,24,39,0.18)] sm:w-[205px]"
      >
        <Image
          src="/images/hero-images/left-tilt.png"
          alt="Daily Sewa app rituals screen"
          width={420}
          height={860}
          priority
          className="h-auto w-full rounded-[20px] object-cover"
        />
      </motion.div>

      {/* Right tilted screen (opens behind center at +TILT_DEG) */}
      <motion.div
        initial={{ opacity: 0, x: 0, y: 14, rotate: 0, scale: 0.88 }}
        animate={{ opacity: 1, x: SPREAD_X, y: 12, rotate: TILT_DEG, scale: 0.9 }}
        transition={{
          duration: 0.85,
          delay: 0.18,
          ease: [0.22, 1, 0.36, 1],
        }}
        whileHover={{ y: 4, scale: 0.93 }}
        style={{ transformOrigin: "center center" }}
        className="absolute z-10 w-[165px] overflow-hidden rounded-[26px] border border-[#EFE5D3] bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(23,24,39,0.18)] sm:w-[205px]"
      >
        <Image
          src="/images/hero-images/right-tilt.png"
          alt="Daily Sewa app guidance and seva screen"
          width={420}
          height={860}
          priority
          className="h-auto w-full rounded-[20px] object-cover"
        />
      </motion.div>

      {/* Center foreground screen */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{
          duration: 0.7,
          ease: [0.22, 1, 0.36, 1],
        }}
        className="relative z-20 w-[210px] overflow-hidden rounded-[30px] border border-[#EFE5D3] bg-white p-2 shadow-[0_24px_54px_-14px_rgba(23,24,39,0.22)] sm:w-[250px]"
      >
        <Image
          src="/images/hero-images/center.png"
          alt="Daily Sewa home screen"
          width={500}
          height={1020}
          priority
          className="h-auto w-full rounded-[22px] object-cover"
        />
      </motion.div>
    </div>
  );
}
