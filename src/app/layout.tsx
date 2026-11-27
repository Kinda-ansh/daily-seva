import type { Metadata } from "next";
import { Poppins, Nunito } from "next/font/google";
import "./globals.css";


const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const nunito = Nunito({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://dailyseva.in"
  ),
  title: "Daily Sewa — Guided Daily Sadhana, Rituals & Seva",
  description:
    "Bring calm, consistency, and devotion into your everyday routine with 150+ guided Vedic kriyas, interactive evening diya lighting, seva services, and AI Pujari guidance.",
  keywords: [
    "Daily Sewa",
    "Daily Sadhana",
    "Evening Diya",
    "Vedic Rituals",
    "Go Seva",
    "Spiritual Wellness App",
  ],
  icons: {
    icon: "/images/logo.jpg",
    apple: "/images/logo.jpg",
  },
  openGraph: {
    title: "Daily Sewa — Guided Daily Sadhana, Rituals & Seva",
    description:
      "150+ guided kriyas, interactive evening diya lighting, daily routine planner, and AI Pujari guidance on iOS and Android.",
    type: "website",
    images: ["/images/logo.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${poppins.variable} ${nunito.variable}`}>
      <body className="min-h-screen bg-[#FFF8EC] text-[#171827] antialiased selection:bg-[#A78BFA]/25 selection:text-[#171827]">
        {children}
      </body>
    </html>
  );
}

