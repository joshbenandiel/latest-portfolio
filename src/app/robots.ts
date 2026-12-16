import type { MetadataRoute } from "next";
import { ROUTE, SITE_URL } from "@/constants/routes";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: ROUTE.home },
    sitemap: new URL(ROUTE.sitemap, SITE_URL).href,
  };
}
