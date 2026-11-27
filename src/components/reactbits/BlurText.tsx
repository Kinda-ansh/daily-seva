"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type Transition } from "motion/react";

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  animateBy?: "words" | "letters";
  direction?: "top" | "bottom";
}

/**
 * React Bits inspired BlurText component (TS-TW).
 * Smoothly animates words from a soft blur into crisp focus.
 */
export function BlurText({
  text,
  delay = 70,
  className = "",
  animateBy = "words",
  direction = "top",
}: BlurTextProps) {
  const elements = animateBy === "words" ? text.split(" ") : text.split("");
  const [inView, setInView] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.unobserve(node);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const initialY = direction === "top" ? -14 : 14;

  return (
    <p ref={ref} className={`flex flex-wrap ${className}`}>
      {elements.map((segment, index) => {
        const transition: Transition = {
          duration: 0.45,
          delay: (index * delay) / 1000,
          ease: [0.22, 1, 0.36, 1],
        };

        return (
          <motion.span
            key={`${segment}-${index}`}
            initial={{ filter: "blur(8px)", opacity: 0, y: initialY }}
            animate={
              inView
                ? { filter: "blur(0px)", opacity: 1, y: 0 }
                : { filter: "blur(8px)", opacity: 0, y: initialY }
            }
            transition={transition}
            className="inline-block will-change-[transform,filter,opacity]"
          >
            {segment === " " ? "\u00A0" : segment}
            {animateBy === "words" && index < elements.length - 1 ? "\u00A0" : ""}
          </motion.span>
        );
      })}
    </p>
  );
}

