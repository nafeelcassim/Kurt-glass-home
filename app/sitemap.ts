import type { MetadataRoute } from "next"
import { routing } from "@/i18n/routing"
import { localizedPaths } from "@/lib/seo"
import { SITE_URL } from "@/lib/site"

// Keep in sync with app/[locale]/**/page.tsx.
const PATHS = ["", "/glass-solutions/interior", "/glass-solutions/exterior", "/manufatory", "/faq"]

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) => {
    const languages = Object.fromEntries(
      Object.entries(localizedPaths(path)).map(([l, p]) => [l, SITE_URL + p])
    )
    return routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.8,
      alternates: { languages },
    }))
  })
}
