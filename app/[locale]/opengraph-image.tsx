import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { getTranslations } from "next-intl/server"
import { routing } from "@/i18n/routing"
import { COMPANY_NAME, SITE_NAME } from "@/lib/site"

// Link preview (WhatsApp, LinkedIn, Slack, iMessage…) for every page in this locale, prerendered per language.
// Typography only: keeps the PNG small (WhatsApp drops large preview images).
export const alt = SITE_NAME
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const COUNTRY: Record<string, string> = { de: "Schweiz", en: "Switzerland", fr: "Suisse" }

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Metadata" })
  const font = await readFile(join(process.cwd(), "assets/LeagueSpartan-Bold.ttf"))

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0a0a0a",
          color: "#fff",
          fontFamily: "League Spartan",
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(255,255,255,0.55)" }}>
          {COMPANY_NAME}
        </div>
        <div style={{ fontSize: 132, lineHeight: 0.9, letterSpacing: "-0.04em", maxWidth: 1000 }}>{t("tagline")}</div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "rgba(255,255,255,0.55)" }}>
          <span>Zuchwil · Faoug · {COUNTRY[locale]}</span>
          <span>kurth-glas.ch</span>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "League Spartan", data: font, weight: 700 }] }
  )
}
