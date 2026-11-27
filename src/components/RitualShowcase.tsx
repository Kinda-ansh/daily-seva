import Image from "next/image";
import {
  Check,
  BellRing,
  Sparkles,
  Sun,
  Compass,
  Clock,
} from "lucide-react";
import { FadeContent } from "@/components/reactbits/FadeContent";

const RITUAL_STEPS = [
  {
    title: "Morning Surya Arghya & Sankalpa",
    detail:
      "Begin at sunrise with a 3-minute water offering and guided intention.",
    icon: Sun,
  },
  {
    title: "Midday Mantra & Mindful Pause",
    detail:
      "Short audio chants and breathing cues to recenter between work.",
    icon: Compass,
  },
  {
    title: "Evening Diya & Gratitude",
    detail:
      "Light your virtual or home diya alongside hundreds of devotees at dusk.",
    icon: BellRing,
  },
];

const PUJARI_PROMPTS = [
  "What is the auspicious muhurat for evening diya today?",
  "Which simple kriya helps build focus and calm?",
  "How do I perform Pitra Daan or Go Seva respectfully?",
];

export function RitualShowcase() {
  return (
    <section className="mx-auto max-w-6xl space-y-20 px-5 py-10 sm:px-8 sm:py-16">
      {/* Daily Rituals Split */}
      <div
        id="rituals"
        className="grid items-center gap-10 rounded-[22px] border border-[#EFE5D3] bg-white p-6 shadow-[0_10px_32px_-10px_rgba(23,24,39,0.06)] sm:p-10 lg:grid-cols-12 lg:gap-12"
      >
        <FadeContent className="lg:col-span-6">
          <div className="relative overflow-hidden rounded-[18px] border border-[#EFE5D3] bg-[#FFF8EC]">
            <Image
              src="/images/seva-kalash.jpg"
              alt="Traditional copper Surya Arghya lota, brass temple bell, and tulsi leaves in soft morning light"
              width={900}
              height={700}
              className="h-[320px] w-full object-cover sm:h-[400px]"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between rounded-2xl border border-white/60 bg-white/90 px-4 py-3 backdrop-blur-md">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#FEF5DA] text-[#B7790A]">
                  <Clock className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-medium text-[#171827]">
                    3-Step Guided Flow
                  </p>
                  <p className="text-[11px] text-[#58566B]">
                    Clear instructions &amp; audio bell cues
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-[#F3EEFF] px-3 py-1 text-[11px] font-medium text-[#6D4CC9]">
                5–10 mins
              </span>
            </div>
          </div>
        </FadeContent>

        <FadeContent delay={0.1} className="lg:col-span-6">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5D0BD] bg-[#FFF0E8] px-3.5 py-1 text-xs font-medium text-[#C96A42]">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Morning to Evening Rhythm</span>
          </span>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#171827] sm:text-3xl">
            Small, sincere rituals that stay with you every day
          </h2>
          <p className="font-secondary mt-3 text-base leading-relaxed text-[#58566B]">
            Instead of overwhelming schedules, Daily Sewa breaks each kriya into
            calm, approachable steps so you can stay consistent without stress.
          </p>

          <div className="mt-7 space-y-4">
            {RITUAL_STEPS.map((step) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.title}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#EFE5D3] bg-[#FFFDF8] p-4"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3EEFF] text-[#6D4CC9]">
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-sm font-medium text-[#171827]">
                      {step.title}
                    </h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-[#58566B]">
                      {step.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </FadeContent>
      </div>

      {/* AI Pujari Section */}
      <div
        id="pujari"
        className="grid items-center gap-10 rounded-[22px] border border-[#E2D7FE] bg-[#F3EEFF]/55 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12"
      >
        <FadeContent className="lg:col-span-6">
          <span className="inline-flex items-center rounded-full border border-[#E2D7FE] bg-white px-3.5 py-1 text-xs font-medium text-[#6D4CC9]">
            AI Pujari Companion
          </span>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#171827] sm:text-3xl">
            Respectful Vedic guidance whenever questions arise
          </h2>
          <p className="font-secondary mt-3 text-base leading-relaxed text-[#58566B]">
            Whether you are checking auspicious muhurat windows, understanding a
            festive vidhi, or seeking a calmer daily practice, AI Pujari gives
            grounded, clear answers in seconds.
          </p>

          <ul className="mt-6 space-y-2.5 text-sm text-[#171827]">
            {[
              "Auspicious timings and sankalpa guidance",
              "Step-by-step puja preparation checklists",
              "Simple explanations of mantras and seva traditions",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2.5">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#A78BFA]/25 text-[#6D4CC9]">
                  <Check className="h-3.5 w-3.5" strokeWidth={2.4} />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </FadeContent>

        <FadeContent delay={0.1} className="lg:col-span-6">
          <div className="rounded-[20px] border border-[#EFE5D3] bg-white p-5 shadow-[0_12px_32px_-12px_rgba(23,24,39,0.08)] sm:p-6">
            <div className="flex items-center justify-between border-b border-[#EFE5D3] pb-3.5">
              <div>
                <p className="text-sm font-medium text-[#171827]">
                  Ask AI Pujari
                </p>
                <p className="text-xs text-[#848196]">
                  Available 24/7 inside the Daily Sewa app
                </p>
              </div>
              <span className="rounded-full bg-[#FEF5DA] px-3 py-1 text-[11px] font-medium text-[#B7790A]">
                Vedic Assistant
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {PUJARI_PROMPTS.map((prompt) => (
                <div
                  key={prompt}
                  className="rounded-2xl border border-[#EFE5D3] bg-[#FFF8EC] px-4 py-3 text-xs font-medium text-[#171827]"
                >
                  {prompt}
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-2xl border border-[#E2D7FE] bg-[#F3EEFF]/60 p-4 text-xs leading-relaxed text-[#171827]">
              <p className="font-medium text-[#6D4CC9]">Pujari Guidance</p>
              <p className="mt-1 text-[#58566B]">
                Evening Sandhya begins around sunset. Wash your hands, light a
                ghee or sesame oil diya facing east or north, and chant your
                chosen mantra peacefully for two minutes.
              </p>
            </div>
          </div>
        </FadeContent>
      </div>
    </section>
  );
}

