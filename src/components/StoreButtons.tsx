import Link from "next/link";

interface StoreButtonsProps {
  variant?: "default" | "compact";
  className?: string;
}

function GooglePlayIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
      fill="none"
    >
      <path
        d="M3.609 1.814L13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.334V3.148c0-.517.224-.998.609-1.334z"
        fill="#34A853"
      />
      <path
        d="M17.206 8.586L13.792 12l3.414 3.414 3.854-2.186c.71-.403.71-1.453 0-1.856l-3.854-2.786z"
        fill="#FBBC04"
      />
      <path
        d="M13.792 12L3.61 22.186c.357.305.854.404 1.334.132l12.262-6.904L13.792 12z"
        fill="#EA4335"
      />
      <path
        d="M13.792 12l3.414-3.414L4.944 1.682c-.48-.272-.977-.173-1.335.132L13.792 12z"
        fill="#4285F4"
      />
    </svg>
  );
}

function AppleStoreIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0 fill-current"
      aria-hidden="true"
    >
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94.99-3.07-.96.04-2.12.64-2.81 1.45-.61.71-1.15 1.86-1.01 2.97 1.07.08 2.16-.54 2.83-1.35z" />
    </svg>
  );
}

export function StoreButtons({
  variant = "default",
  className = "",
}: StoreButtonsProps) {
  const padding = variant === "compact" ? "px-5 py-2.5" : "px-6 py-3.5";

  return (
    <div className={`flex flex-wrap items-center gap-3.5 ${className}`}>
      <Link
        href="#download-android"
        aria-label="Get Daily Sewa on Google Play"
        className={`inline-flex items-center gap-3 rounded-full bg-[#171827] ${padding} text-white shadow-[0_8px_20px_-6px_rgba(23,24,39,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#27283D]`}
      >
        <GooglePlayIcon />
        <span className="flex flex-col text-left leading-tight">
          <span className="font-secondary text-[10px] font-semibold uppercase tracking-wider text-white/75">
            Get it on
          </span>
          <span className="text-sm font-semibold tracking-tight">
            Google Play
          </span>
        </span>
      </Link>

      <Link
        href="#download-ios"
        aria-label="Download Daily Sewa on the App Store"
        className={`inline-flex items-center gap-3 rounded-full border border-[#EFE5D3] bg-white ${padding} text-[#171827] shadow-[0_8px_20px_-6px_rgba(23,24,39,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#A78BFA]/60 hover:bg-[#FFFDF8]`}
      >
        <AppleStoreIcon />
        <span className="flex flex-col text-left leading-tight">
          <span className="font-secondary text-[10px] font-semibold uppercase tracking-wider text-[#58566B]">
            Download on the
          </span>
          <span className="text-sm font-semibold tracking-tight">
            App Store
          </span>
        </span>
      </Link>
    </div>
  );
}

