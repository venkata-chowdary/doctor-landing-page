import { DM_Sans } from "next/font/google";

import Footer from "@/components/footer";
import FloatingActions from "@/components/floating-actions";
import Header from "@/components/header";

import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });

export const metadata = {
  title: "Dr. Phani Vardhan Ch | Endocrinologist in Hyderabad",
  description: "Dr. Phani Vardhan Ch, endocrinologist in Hyderabad.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={dmSans.variable}>
      <body>
        <Header />
        {children}
        <Footer />
        <FloatingActions />
      </body>
    </html>
  );
}
