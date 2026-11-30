import type { Metadata } from "next"
import { routing } from "@/i18n/routing"
import { SITE_NAME } from "@/lib/site"

type Locale = (typeof routing.locales)[number]

const OG_LOCALE: Record<Locale, string> = { de: "de_CH", en: "en_GB", fr: "fr_CH" }

/** Every locale's URL for one locale-less path ("" for home, "/faq", ...). Relative: resolved against metadataBase. */
export function localizedPaths(path: string) {
  return Object.fromEntries(routing.locales.map((l) => [l, `/${l}${path}`])) as Record<Locale, string>
}

/** Title, description, canonical, hreflang alternates and Open Graph for one page in one locale. */
export function pageMetadata(locale: string, path: string, title: string, description: string): Metadata {
  const l = locale as Locale
  const url = `/${l}${path}`
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...localizedPaths(path), "x-default": `/${routing.defaultLocale}${path}` },
    },
    // Page-level openGraph replaces the layout's, so it carries every field. Image is rendered by app/[locale]/opengraph-image.tsx.
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: `${title} | ${SITE_NAME}`, // previews (WhatsApp…) show og:title only, so it carries the brand
      description,
      url,
      locale: OG_LOCALE[l],
      alternateLocale: routing.locales.filter((x) => x !== l).map((x) => OG_LOCALE[x]),
      images: [{ url: `/${l}/opengraph-image`, width: 1200, height: 630, alt: SITE_NAME }],
    },
  }
}
