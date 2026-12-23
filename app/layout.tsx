import type { Metadata } from "next";
import { Hanken_Grotesk } from "next/font/google";
import Nav from "@/components/Nav";
import "./globals.css";

const hanken = Hanken_Grotesk({ variable: "--font-hanken", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: "Keanan Wongso", template: "%s · Keanan Wongso" },
  description:
    "Keanan Wongso’s projects and experience. Computer science at the University of British Columbia, Vancouver.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={hanken.variable}>
      <body id="top">
        <a className="skip" href="#content">
          Skip to content
        </a>
        <div className="page-frame">
          <Nav />
          <main id="content">{children}</main>
        </div>
      </body>
    </html>
  );
}
