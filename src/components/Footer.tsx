import Image from "next/image";
import Link from "next/link";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#EFE5D3] bg-[#FFFDF8]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-10 sm:flex-row sm:items-center sm:px-8">
        <div>
          <Link href="/" className="inline-flex items-center gap-2.5 text-[#171827]">
            <span className="relative flex h-8 w-8 shrink-0 overflow-hidden rounded-xl border border-[#E2D7FE] bg-[#F3EEFF]">
              <Image
                src="/images/logo.jpg"
                alt="Daily Sewa logo"
                fill
                sizes="32px"
                className="object-cover"
              />
            </span>
            <span className="text-base font-semibold tracking-tight">
              Daily Sewa
            </span>
          </Link>
          <p className="mt-2 text-xs text-[#58566B]">
            Guided daily rituals, seva services, and mindful sadhana.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#58566B]">
          <Link href="#features" className="hover:text-[#171827]">
            Features
          </Link>
          <Link href="#rituals" className="hover:text-[#171827]">
            Daily Rituals
          </Link>
          <Link href="#pujari" className="hover:text-[#171827]">
            AI Pujari
          </Link>
          <Link href="#download" className="hover:text-[#171827]">
            Download App
          </Link>
        </div>

        <p className="text-xs text-[#848196]">
          &copy; {year} Daily Sewa. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

