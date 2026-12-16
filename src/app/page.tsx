import type { Metadata } from "next";
import { About } from "@/components/About";
import { Intro } from "@/components/Intro";
import { OwnerData } from "@/components/OwnerData";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { ROUTE, SHARE_IMAGE } from "@/constants/routes";
import { SHARE, SITE } from "@/constants/text";

/** What link previews show, with the picture. The title and description for search are in the layout. */
const shared = {
  title: SITE.title,
  description: SITE.description,
  images: [{ url: SHARE_IMAGE, alt: SHARE, width: 1200, height: 630 }],
};

export const metadata: Metadata = {
  alternates: { canonical: ROUTE.home },
  openGraph: { ...shared, type: "website", url: ROUTE.home, siteName: SITE.ownerName, locale: SITE.locale },
  twitter: { ...shared, card: "summary_large_image" },
};

export default function HomePage() {
  return (
    <>
      <OwnerData />
      <Intro />
      <Projects />
      <Process />
      <About />
    </>
  );
}
