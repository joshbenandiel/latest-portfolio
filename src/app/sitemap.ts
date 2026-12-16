import type { MetadataRoute } from "next";
import { ROUTE, SHARE_IMAGE, SITE_URL } from "@/constants/routes";
import { projects } from "@/content/projects";

export const dynamic = "force-static";

const absolute = (path: string) => new URL(path, SITE_URL).href;

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: absolute(ROUTE.home), images: [absolute(SHARE_IMAGE.home)] },
    ...projects.map(({ slug, cover }) => ({ url: absolute(ROUTE.project(slug)), images: [absolute(cover)] })),
  ];
}
