import { Sparkles, Flame, BookOpen, Users } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { StoreButtons } from "@/components/StoreButtons";
import { HeroPhoneShowcase } from "@/components/HeroPhoneShowcase";
import { FeaturesSection } from "@/components/FeaturesSection";
import { RitualShowcase } from "@/components/RitualShowcase";
import { DownloadBanner } from "@/components/DownloadBanner";
import { Footer } from "@/components/Footer";
import { BlurText } from "@/components/reactbits/BlurText";
import { CountUp } from "@/components/reactbits/CountUp";

// Server-side render on every request so today's date & sandhya window stay fresh.
export const dynamic = "force-dynamic";

function getServerDevotionalContext() {
  const now = new Date();
  const istFormatter = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "numeric",
    month: "short",
  });
  const hourFormatter = new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    hour: "numeric",
    hour12: false,
  });

  const todayLabel = istFormatter.format(now);
  const hour = Number(hourFormatter.format(now));

  let sandhyaWindow = "Evening Sandhya";
  if (hour >= 4 && hour < 11) {
    sandhyaWindow = "Pratah Sadhana";
  } else if (hour >= 11 && hour < 16) {
    sandhyaWindow = "Madhyahna Pause";
  }

  return { todayLabel, sandhyaWindow };
}

export default function HomePage() {
  const { todayLabel, sandhyaWindow } = getServerDevotionalContext();

  return (
    <div className="min-h-screen bg-[#FFF8EC] text-[#171827]">
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-[#EFE5D3]/70">
          {/* Subtle pastel ambient washes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#A78BFA]/12 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 right-0 h-[340px] w-[480px] rounded-full bg-[#F5B99F]/18 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-12 lg:gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E2D7FE] bg-[#F3EEFF] px-3.5 py-1.5 text-xs font-medium text-[#6D4CC9]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{todayLabel} &middot; {sandhyaWindow}</span>
              </span>

              <h1 className="mt-5 text-4xl font-bold leading-[1.14] tracking-tight text-[#171827] sm:text-5xl">
                <BlurText
                  text="Make everyday devotion calm, steady, and meaningful."
                  delay={55}
                />
              </h1>

              <p className="font-secondary mt-5 max-w-xl text-base leading-relaxed text-[#58566B] sm:text-lg">
                Daily Sewa brings together 150+ guided Vedic kriyas, an
                interactive evening diya ritual, Go Seva &amp; temple offerings,
                and AI Pujari guidance in one serene mobile app.
              </p>

              <StoreButtons className="mt-8" />

              {/* Compact Trust Metrics */}
              <div className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-[#EFE5D3] pt-6">
                <div>
                  <div className="flex items-center gap-1.5 text-xl font-bold text-[#171827] sm:text-2xl">
                    <BookOpen className="h-4 w-4 text-[#6D4CC9]" />
                    <CountUp to={150} suffix="+" />
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#58566B]">
                    Guided Kriyas
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xl font-bold text-[#171827] sm:text-2xl">
                    <Users className="h-4 w-4 text-[#C96A42]" />
                    <CountUp to={248} suffix="+" />
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#58566B]">
                    Daily Diyas Lit
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 text-xl font-bold text-[#171827] sm:text-2xl">
                    <Flame className="h-4 w-4 text-[#B7790A]" />
                    <span>3 Steps</span>
                  </div>
                  <p className="mt-0.5 text-xs font-medium text-[#58566B]">
                    To Begin Daily
                  </p>
                </div>
              </div>
            </div>

            {/* Right Visual: Fanned 3-Screen App Showcase */}
            <div className="relative lg:col-span-6">
              <HeroPhoneShowcase />
            </div>
          </div>

          {/* Anchor that marks the START of the matchstick's scroll journey */}
          <div id="hero-anchor" aria-hidden="true" />
        </section>

        {/* Scroll-driven matchstick + Diya lighting section (client island) */}
        {/* <DiyaScrollExperience /> */}

        <FeaturesSection />
        <RitualShowcase />
        <DownloadBanner />
      </main>

      <Footer />
    </div>
  );
}
