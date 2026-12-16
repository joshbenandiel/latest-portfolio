import type { Metadata } from "next";
import { SITE } from "@/constants/text";

type Page = {
  /** Without a title, the page uses the name of the site. */
  title?: string;
  description: string;
  path: string;
  image: { url: string; alt: string };
};

/** Everything search engines and link previews need to show a page with its picture. */
export function pageMetadata({ title, description, path, image }: Page): Metadata {
  const shared = { title: title ?? SITE.title, description, images: [{ ...image, width: 1200, height: 630 }] };
  return {
    // An undefined title would remove the one from the layout.
    ...(title && { title }),
    description,
    alternates: { canonical: path },
    openGraph: { ...shared, type: "website", url: path, siteName: SITE.ownerName, locale: SITE.locale },
    twitter: { ...shared, card: "summary_large_image" },
  };
}
