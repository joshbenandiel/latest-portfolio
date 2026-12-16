import type { Metadata } from "next";
import { About } from "@/components/About";
import { Intro } from "@/components/Intro";
import { OwnerData } from "@/components/OwnerData";
import { Process } from "@/components/Process";
import { Projects } from "@/components/Projects";
import { ROUTE, SHARE_IMAGE } from "@/constants/routes";
import { SHARE, SITE } from "@/constants/text";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  description: SITE.description,
  path: ROUTE.home,
  image: { url: SHARE_IMAGE.home, alt: SHARE.home },
});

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
