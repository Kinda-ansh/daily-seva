import {
  Flame,
  BookOpen,
  CalendarCheck,
  MessageSquareHeart,
  HeartHandshake,
  Coins,
} from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { FadeContent } from "@/components/reactbits/FadeContent";

const FEATURES = [
  {
    title: "Interactive Evening Diya",
    description:
      "Light your evening lamp with a mindful tap-and-hold ritual, live sandhya countdowns, and a calm reflection quote.",
    tag: "Daily Ritual",
    icon: Flame,
    accentBg: "bg-[#FFF0E8]",
    accentText: "text-[#C96A42]",
    spotlight: "rgba(245, 185, 159, 0.28)",
  },
  {
    title: "150+ Guided Vedic Kriyas",
    description:
      "Explore Morning Jal, Surya Arghya, Gayatri Japa, and self-care practices with clear traditional steps and significance.",
    tag: "Catalogue",
    icon: BookOpen,
    accentBg: "bg-[#F3EEFF]",
    accentText: "text-[#6D4CC9]",
    spotlight: "rgba(167, 139, 250, 0.22)",
  },
  {
    title: "Morning & Evening Planner",
    description:
      "Build a steady sadhana rhythm with an organized daily checklist, gentle temple bell reminders, and 30-day streak calendars.",
    tag: "Consistency",
    icon: CalendarCheck,
    accentBg: "bg-[#FEF5DA]",
    accentText: "text-[#B7790A]",
    spotlight: "rgba(249, 185, 40, 0.22)",
  },
  {
    title: "AI Pujari Guidance",
    description:
      "Ask thoughtful questions about doshas, auspicious muhurat timings, mantra pronunciation, or everyday spiritual clarity.",
    tag: "Vedic Guide",
    icon: MessageSquareHeart,
    accentBg: "bg-[#F3EEFF]",
    accentText: "text-[#6D4CC9]",
    spotlight: "rgba(167, 139, 250, 0.22)",
  },
  {
    title: "Seva & Care Services",
    description:
      "Participate in meaningful seva including Go Seva, Havan, Shivling Jal, Shraddha, and Pitra Daan directly from your phone.",
    tag: "Sacred Seva",
    icon: HeartHandshake,
    accentBg: "bg-[#FFF0E8]",
    accentText: "text-[#C96A42]",
    spotlight: "rgba(245, 185, 159, 0.28)",
  },
  {
    title: "Seva Token Wallet",
    description:
      "Earn tokens through daily practice streaks and manage seva bookings with a transparent transaction ledger.",
    tag: "Rewards",
    icon: Coins,
    accentBg: "bg-[#FEF5DA]",
    accentText: "text-[#B7790A]",
    spotlight: "rgba(249, 185, 40, 0.22)",
  },
];

export function FeaturesSection() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
      <FadeContent>
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full border border-[#E2D7FE] bg-[#F3EEFF] px-3.5 py-1 text-xs font-medium text-[#6D4CC9]">
            Designed for Everyday Devotion
          </span>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[#171827] sm:text-4xl">
            Everything you need for a peaceful daily sadhana
          </h2>
          <p className="font-secondary mt-3 text-base leading-relaxed text-[#58566B] sm:text-lg">
            Thoughtfully structured rituals, gentle reminders, and authentic
            seva — crafted to fit naturally into modern mornings and evenings.
          </p>
        </div>
      </FadeContent>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <FadeContent key={feature.title} delay={idx * 0.05}>
              <SpotlightCard
                spotlightColor={feature.spotlight}
                className="h-full p-6 sm:p-7"
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${feature.accentBg} ${feature.accentText}`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </span>
                  <span className="rounded-full border border-[#EFE5D3] bg-[#FFF8EC] px-3 py-1 text-[11px] font-medium text-[#58566B]">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-medium text-[#171827]">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#58566B]">
                  {feature.description}
                </p>
              </SpotlightCard>
            </FadeContent>
          );
        })}
      </div>
    </section>
  );
}

