"use client";

import { useState } from "react";
import { ScrollMatchstick } from "@/components/ScrollMatchstick";
import { DiyaLightingSection } from "@/components/DiyaLightingSection";

export function DiyaScrollExperience() {
  const [diyaLit, setDiyaLit] = useState(false);

  return (
    <>
      {/* Fixed matchstick that follows page scroll from hero to diya wick */}
      <ScrollMatchstick onLit={() => setDiyaLit(true)} />

      {/* The hero-anchor div marks where the matchstick STARTS tracking.
          It must be placed at the bottom of the hero section in page.tsx */}

      {/* Diya lighting section receives the lit state */}
      <DiyaLightingSection lit={diyaLit} />
    </>
  );
}
