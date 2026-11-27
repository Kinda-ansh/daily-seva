"use client";


import { motion } from "motion/react";
import { Flame, Sparkles, Clock, Users, CheckCircle2 } from "lucide-react";

const LIGHTING_STEPS = [
  {
    step: "01",
    title: "Pause for Evening Sandhya",
    desc: "Receive a calm reminder before dusk with the remaining auspicious window shown live.",
  },
  {
    step: "02",
    title: "Matchstick Follows Your Scroll",
    desc: "As you scroll down the page a lit matchstick travels from the hero to the diya wick.",
  },
  {
    step: "03",
    title: "Diya Ignites and Earns Rewards",
    desc: "The wick catches the flame, your sadhana streak grows, and +20 XP & +5 tokens are credited.",
  },
];

interface Props {
  lit: boolean;
}

export function DiyaLightingSection({ lit }: Props) {
  return (
    <section
      id="diya-lighting"
      className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20"
    >
      <div className="grid items-center gap-10 rounded-[22px] border border-[#EFE5D3] bg-white p-6 shadow-[0_12px_36px_-12px_rgba(23,24,39,0.06)] sm:p-10 lg:grid-cols-12 lg:gap-14">
        {/* Left Side: Scroll-Animated Diya Scene */}
        <div className="lg:col-span-6">
          <div className="relative flex min-h-[400px] flex-col items-center justify-between overflow-visible rounded-[20px] border border-[#EFE5D3] bg-gradient-to-b from-[#FFF8EC] via-[#FFFDF8] to-[#FFF0E8]/70 p-6">
            {/* Top Status Pill */}
            <div className="relative z-10 flex w-full items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#EFE5D3] bg-white px-3 py-1 text-xs font-medium text-[#58566B]">
                <Clock className="h-3.5 w-3.5 text-[#C96A42]" />
                <span>Scroll to light the diya</span>
              </span>

              <motion.span
                animate={
                  lit
                    ? { backgroundColor: "#FEF5DA", borderColor: "#FDE29B", color: "#B7790A" }
                    : { backgroundColor: "#F3EEFF", borderColor: "#E2D7FE", color: "#6D4CC9" }
                }
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium"
              >
                {lit ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Diya Lit
                  </>
                ) : (
                  <>
                    <Flame className="h-3.5 w-3.5" />
                    Evening Sandhya
                  </>
                )}
              </motion.span>
            </div>

            {/* Diya SVG Scene */}
            <div className="relative my-6 flex h-[260px] w-full max-w-[320px] items-end justify-center">
              {/* Warm Aura — expands on ignition */}
              <motion.div
                aria-hidden="true"
                animate={lit
                  ? { opacity: 0.75, scale: 1 }
                  : { opacity: 0, scale: 0.4 }
                }
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute top-6 h-56 w-56 rounded-full bg-[#F9B928]/30 blur-2xl"
              />

              {/* Wick anchor: the scroll matchstick aims here */}
              <div
                id="diya-wick-anchor"
                className="pointer-events-none absolute left-1/2 top-[30%] h-1 w-1 -translate-x-1/2"
              />

              <svg
                width="280"
                height="200"
                viewBox="0 0 280 200"
                fill="none"
                aria-label="Sacred brass diya lamp"
                className="relative z-10"
              >
                {/* Pedestal shadow */}
                <ellipse cx="140" cy="176" rx="82" ry="11" fill="#E8DBC5" opacity="0.6" />

                {/* Animated Flame — ignites when lit=true */}
                <motion.g
                  animate={lit
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.1 }
                  }
                  initial={{ opacity: 0, scale: 0.1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  style={{ transformOrigin: "140px 100px" }}
                >
                  {/* Outer flame */}
                  <path
                    d="M140 36C122 58 120 84 140 100C160 84 158 58 140 36Z"
                    fill="#F9B928"
                  />
                  {/* Mid flame */}
                  <path
                    d="M140 54C130 68 129 83 140 97C151 83 150 68 140 54Z"
                    fill="#F5B99F"
                  />
                  {/* Inner flame core */}
                  <path
                    d="M140 68C135 76 134.5 86 140 94C145.5 86 145 76 140 68Z"
                    fill="#FFFDF8"
                  />
                  {/* Shimmer twinkles */}
                  <motion.circle
                    cx="128" cy="58" r="3"
                    fill="#FEF5DA"
                    animate={{ opacity: [0.4, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                    transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
                  />
                  <motion.circle
                    cx="154" cy="62" r="2"
                    fill="#FEF5DA"
                    animate={{ opacity: [0.3, 0.9, 0.3], scale: [0.7, 1.1, 0.7] }}
                    transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
                  />
                </motion.g>

                {/* Cotton Wick */}
                <path
                  d="M136 112C136 104 138 100 140 98C142 100 144 104 144 112H136Z"
                  fill="#F3EAD8"
                  stroke="#C9B99B"
                  strokeWidth="1.5"
                />

                {/* Diya bowl */}
                <path
                  d="M68 120C82 116 110 114 140 114C170 114 198 116 212 120C205 148 179 162 140 162C101 162 75 148 68 120Z"
                  fill="#D49B38"
                />
                {/* Oil surface */}
                <ellipse cx="140" cy="120" rx="70" ry="13" fill="#E8B954" />
                <ellipse cx="140" cy="122" rx="56" ry="9" fill="#B7790A" opacity="0.4" />

                {/* Diya base */}
                <path
                  d="M114 160H166L174 174C160 177 120 177 106 174L114 160Z"
                  fill="#B98225"
                />

                {/* Warm light cast on oil when lit */}
                <motion.ellipse
                  cx="140" cy="122" rx="38" ry="6"
                  fill="#F9B928"
                  animate={lit ? { opacity: 0.35 } : { opacity: 0 }}
                  transition={{ duration: 0.7, delay: 0.3 }}
                />
              </svg>
            </div>

            {/* Bottom Caption Bar */}
            <div className="relative z-10 flex w-full items-center justify-between rounded-2xl border border-[#EFE5D3] bg-white/90 px-4 py-3 backdrop-blur-sm">
              <div className="flex items-center gap-2 text-xs font-medium text-[#171827]">
                <Users className="h-4 w-4 text-[#A78BFA]" />
                <span>{lit ? "249" : "248"} devotees lit today</span>
              </div>
              <span className="text-xs font-semibold text-[#6D4CC9]">
                +20 XP / +5 tokens
              </span>
            </div>
          </div>
        </div>

        {/* Right Side: Content */}
        <div className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE29B] bg-[#FEF5DA] px-3.5 py-1 text-xs font-medium text-[#B7790A]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Interactive Diya Lighting</span>
          </span>

          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#171827] sm:text-3xl">
            Light your evening diya by simply scrolling down
          </h2>

          <p className="font-secondary mt-3 text-base leading-relaxed text-[#58566B]">
            Watch a lit matchstick journey from the hero section all the way to
            the sacred diya wick as you scroll. The moment it touches the wick,
            the flame springs to life — a small act of devotion woven into the
            very feel of the page.
          </p>

          <div className="mt-7 space-y-3.5">
            {LIGHTING_STEPS.map((item) => (
              <div
                key={item.step}
                className="flex items-start gap-4 rounded-2xl border border-[#EFE5D3] bg-[#FFFDF8] p-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3EEFF] text-xs font-semibold text-[#6D4CC9]">
                  {item.step}
                </span>
                <div>
                  <h3 className="text-sm font-medium text-[#171827]">
                    {item.title}
                  </h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-[#58566B]">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
