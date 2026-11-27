import { ShieldCheck, Smartphone, Sparkles } from "lucide-react";
import { StoreButtons } from "@/components/StoreButtons";
import { FadeContent } from "@/components/reactbits/FadeContent";

export function DownloadBanner() {
  return (
    <section id="download" className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20">
      <FadeContent>
        <div className="relative overflow-hidden rounded-[22px] border border-[#EFE5D3] bg-gradient-to-br from-[#F3EEFF] via-[#FFF8EC] to-[#FFF0E8] p-8 shadow-[0_14px_38px_-12px_rgba(23,24,39,0.08)] sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE29B] bg-[#FEF5DA] px-3.5 py-1 text-xs font-medium text-[#B7790A]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Start Your Sadhana Today</span>
            </span>

            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#171827] sm:text-4xl">
              Bring Daily Sewa to your pocket
            </h2>
            <p className="font-secondary mt-3 text-base leading-relaxed text-[#58566B] sm:text-lg">
              Download Daily Sewa on Android or iOS to light your first evening
              diya, track your streaks, and explore 150+ guided kriyas.
            </p>

            <StoreButtons className="mt-8 justify-center" />

            <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-[#58566B]">
              <span className="inline-flex items-center gap-1.5">
                <Smartphone className="h-4 w-4 text-[#6D4CC9]" />
                <span>Built for iOS &amp; Android</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-[#C96A42]" />
                <span>Calm, ad-free ritual screens</span>
              </span>
            </div>
          </div>
        </div>
      </FadeContent>
    </section>
  );
}

