"use client";

import { useState } from "react";
import {
  Flame,
  Award,
  Coins,
  CheckCircle2,
  Sun,
  BookOpen,
  Sparkles,
  Clock,
  Users,
} from "lucide-react";

interface InteractivePhonePreviewProps {
  todayLabel: string;
  sandhyaWindow: string;
}

export function InteractivePhonePreview({
  todayLabel,
  sandhyaWindow,
}: InteractivePhonePreviewProps) {
  const [diyaLit, setDiyaLit] = useState(false);

  return (
    <div className="mx-auto w-full max-w-[360px] rounded-[28px] border border-[#EFE5D3] bg-white p-4 shadow-[0_20px_50px_-15px_rgba(23,24,39,0.12)]">
      {/* Inner mobile screen */}
      <div className="rounded-[22px] border border-[#F3EAD8] bg-[#FFF8EC] p-4">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <div>
            <p className="font-secondary text-[11px] font-semibold uppercase tracking-wider text-[#848196]">
              {todayLabel}
            </p>
            <p className="text-sm font-semibold text-[#171827]">
              Namaste, Sadhak
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2D7FE] bg-[#F3EEFF] px-2.5 py-1 text-[11px] font-medium text-[#6D4CC9]">
            <Sparkles className="h-3 w-3" />
            <span>{sandhyaWindow}</span>
          </span>
        </div>

        {/* Stat pills */}
        <div className="mt-3.5 grid grid-cols-3 gap-1.5">
          <div className="flex items-center justify-center gap-1 rounded-full border border-[#F5D0BD] bg-[#FFF0E8] px-2 py-1.5">
            <Flame className="h-3.5 w-3.5 shrink-0 text-[#C96A42]" />
            <span className="whitespace-nowrap text-[11px] font-medium text-[#171827]">
              12d Streak
            </span>
          </div>
          <div className="flex items-center justify-center gap-1 rounded-full border border-[#E2D7FE] bg-[#F3EEFF] px-2 py-1.5">
            <Award className="h-3.5 w-3.5 shrink-0 text-[#6D4CC9]" />
            <span className="whitespace-nowrap text-[11px] font-medium text-[#171827]">
              Level 4
            </span>
          </div>
          <div className="flex items-center justify-center gap-1 rounded-full border border-[#FDE29B] bg-[#FEF5DA] px-2 py-1.5">
            <Coins className="h-3.5 w-3.5 shrink-0 text-[#B7790A]" />
            <span className="whitespace-nowrap text-[11px] font-medium text-[#171827]">
              {diyaLit ? "133" : "128"}
            </span>
          </div>
        </div>

        {/* Evening Diya Hero Card */}
        <div className="mt-4 rounded-[18px] border border-[#EFE5D3] bg-white p-4 shadow-xs">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FEF5DA] px-2.5 py-0.5 text-[11px] font-medium text-[#B7790A]">
                <Clock className="h-3 w-3" />
                <span>2h 13m left</span>
              </span>
              <h4 className="mt-2 text-[15px] font-medium text-[#171827]">
                Today&apos;s Evening Diya
              </h4>
              <p className="mt-0.5 text-xs text-[#58566B]">
                Light a sacred lamp for peace and clarity.
              </p>
            </div>
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl transition-colors ${
                diyaLit
                  ? "bg-[#F9B928]/20 text-[#B7790A]"
                  : "bg-[#FFF0E8] text-[#C96A42]"
              }`}
            >
              <Flame
                className={`h-5 w-5 transition-transform duration-300 ${
                  diyaLit ? "scale-110 fill-[#F9B928] text-[#B7790A]" : ""
                }`}
              />
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] font-medium text-[#58566B]">
            <span className="inline-flex items-center gap-1">
              <Users className="h-3.5 w-3.5 text-[#A78BFA]" />
              <span>{diyaLit ? "249" : "248"} devotees today</span>
            </span>
            <span className="text-[#6D4CC9]">+20 XP / +5 tokens</span>
          </div>

          <button
            type="button"
            onClick={() => setDiyaLit((prev) => !prev)}
            className={`mt-3.5 flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-medium transition-all ${
              diyaLit
                ? "border border-[#E2D7FE] bg-[#F3EEFF] text-[#6D4CC9]"
                : "bg-[#171827] text-white hover:bg-[#27283D]"
            }`}
          >
            {diyaLit ? (
              <>
                <CheckCircle2 className="h-4 w-4" />
                <span>Diya Lit (+5 Tokens Earned)</span>
              </>
            ) : (
              <>
                <Flame className="h-4 w-4" />
                <span>Tap to Light Evening Diya</span>
              </>
            )}
          </button>
        </div>

        {/* Daily Checklist Preview */}
        <div className="mt-3.5 space-y-2">
          <div className="flex items-center justify-between rounded-2xl border border-[#EFE5D3] bg-white px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FEF5DA] text-[#B7790A]">
                <Sun className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-xs font-medium text-[#171827]">
                  Morning Surya Arghya
                </p>
                <p className="text-[11px] text-[#848196]">Completed at 6:45 AM</p>
              </div>
            </div>
            <CheckCircle2 className="h-4 w-4 text-[#6D4CC9]" />
          </div>

          <div className="flex items-center justify-between rounded-2xl border border-[#EFE5D3] bg-white px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3EEFF] text-[#6D4CC9]">
                <BookOpen className="h-3.5 w-3.5" />
              </span>
              <div>
                <p className="text-xs font-medium text-[#171827]">
                  Today&apos;s Mantra &amp; Reflection
                </p>
                <p className="text-[11px] text-[#848196]">5 min guided audio</p>
              </div>
            </div>
            <span className="rounded-full bg-[#FFF0E8] px-2.5 py-0.5 text-[10px] font-medium text-[#C96A42]">
              Next
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

