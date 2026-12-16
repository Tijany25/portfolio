import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { caseStudies } from "@/lib/work";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/projects/", ...caseStudies.map(({ slug }) => `/projects/${slug}/`)]
    .map((path) => ({ url: `${siteUrl}${path}` }));
}
