import type { Metadata } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import type { ReactNode } from "react";
import { Contact } from "@/components/Contact";
import { Header } from "@/components/Header";
import { SECTION_ID } from "@/constants/routes";
import { NAV, SITE } from "@/constants/text";
import "@/styles/tokens.css";
import "@/styles/global.css";

// Downloaded at build time and served from our own site.
const heading = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-heading",
});
const body = Instrument_Sans({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: { default: SITE.title, template: `%s | ${SITE.title}` },
  description: SITE.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${heading.variable} ${body.variable}`}>
      <body>
        <a href={`#${SECTION_ID.main}`} className="skip-link">
          {NAV.skipLink}
        </a>
        <Header />
        <main id={SECTION_ID.main} tabIndex={-1}>
          {children}
        </main>
        <Contact />
      </body>
    </html>
  );
}
