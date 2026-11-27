import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine } from "lucide-react";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#EFE5D3]/80 bg-[#FFF8EC]/88 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-[#171827] transition-opacity hover:opacity-85"
        >
          <span className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-[#E2D7FE] bg-[#F3EEFF] shadow-xs">
            <Image
              src="/images/logo.jpg"
              alt="Daily Sewa logo"
              fill
              sizes="36px"
              className="object-cover"
              priority
            />
          </span>
          <span className="text-lg font-semibold tracking-tight">
            Daily Sewa
          </span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 text-sm font-medium text-[#58566B] md:flex"
        >
          <Link
            href="#features"
            className="transition-colors hover:text-[#171827]"
          >
            Features
          </Link>
          <Link
            href="#rituals"
            className="transition-colors hover:text-[#171827]"
          >
            Daily Rituals
          </Link>
          <Link
            href="#pujari"
            className="transition-colors hover:text-[#171827]"
          >
            AI Pujari
          </Link>
          <Link
            href="#download"
            className="transition-colors hover:text-[#171827]"
          >
            Get App
          </Link>
        </nav>

        <Link
          href="#download"
          className="inline-flex items-center gap-2 rounded-full bg-[#171827] px-4 py-2 text-xs font-medium text-white shadow-xs transition-all hover:bg-[#27283D] sm:px-5 sm:py-2.5 sm:text-sm"
        >
          <ArrowDownToLine className="h-4 w-4" strokeWidth={2} />
          <span>Download</span>
        </Link>
      </div>
    </header>
  );
}

