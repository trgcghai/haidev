import { CONFIG, ROUTES } from "@/constants/config";
import { locales } from "@/constants/dictionary";
import { getAllDocs } from "@/lib/documents";
import { getAllTools } from "@/lib/tools";
import type { MetadataRoute } from "next";

export const revalidate = false;
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const docs = await getAllDocs();
  const entries = [
    ...CONFIG.SITE.routes.map((route) => ({
      path: route.url,
      lastModified: new Date(),
    })),
    ...docs.map(({ slug, metadata }) => ({
      path: `/${metadata.category}/${slug}`,
      lastModified: new Date(metadata.updatedAt ?? metadata.createdAt),
    })),
    ...getAllTools().map((tool) => ({
      path: `/${ROUTES.TOOLS.slug}/${tool.slug}`,
      lastModified: new Date(tool.updatedAt),
    })),
  ];
  return locales.flatMap((locale) =>
    entries.map(({ path, lastModified }) => ({
      url: `${CONFIG.SITE.url}/${locale}${path}`,
      lastModified,
    })),
  );
}
