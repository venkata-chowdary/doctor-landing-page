import { DM_Sans } from "next/font/google";

import Footer from "@/components/footer";
import FloatingActions from "@/components/floating-actions";
import Header from "@/components/header";
import RevealObserver from "@/components/reveal-observer";
import { siteUrl } from "@/data/site";

import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: "Dr. Phani Vardhan Ch | Endocrinologist & Diabetologist, Hyderabad",
  description: "Endocrinologist and diabetologist in Hyderabad for adults and children. Care for diabetes, thyroid, PCOS and other hormone conditions. Book an appointment.",
  openGraph: { type: "website", locale: "en_IN", siteName: "Dr. Phani Vardhan Ch" },
};

export const viewport = {
  themeColor: "#ffffff",
};

const revealGate = `if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("reveal-on");
  setTimeout(function () {
    if (!document.documentElement.hasAttribute("data-reveal-ready")) document.documentElement.classList.remove("reveal-on");
  }, 5000);
}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={dmSans.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: revealGate }} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
        <FloatingActions />
        <RevealObserver />
      </body>
    </html>
  );
}
