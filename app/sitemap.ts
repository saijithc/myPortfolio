import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: site.url, lastModified: new Date() },
    ...projects.map((project) => ({
      url: `${site.url}/work/${project.slug}/`,
      lastModified: new Date(),
    })),
  ];
}
