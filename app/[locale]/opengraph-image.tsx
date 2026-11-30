import { readFile } from "node:fs/promises"
import { join } from "node:path"
import { ImageResponse } from "next/og"
import { getTranslations } from "next-intl/server"
import { routing } from "@/i18n/routing"
import { SITE_NAME } from "@/lib/site"

// Link preview (WhatsApp, LinkedIn, Slack, iMessage…) for every page in this locale, prerendered per language.
// Content stays in the centre ~630px: WhatsApp crops the thumbnail to a near-square from the middle.
// Typography + vector logo only: keeps the PNG small (WhatsApp drops large preview images).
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
  const [font, iconSvg] = await Promise.all([
    readFile(join(process.cwd(), "assets/LeagueSpartan-Bold.ttf")),
    readFile(join(process.cwd(), "app/icon.svg"), "utf8"),
  ])
  // Favicon is black-on-white; the dark card needs the white outline version.
  const logo = iconSvg.replace(/<rect[^>]*\/>/, "").replace(/fill="#[0-9a-fA-F]{6}"/g, 'fill="#ffffff"')

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#fff",
          fontFamily: "League Spartan",
          textAlign: "center",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/svg+xml;base64,${Buffer.from(logo).toString("base64")}`} width={210} height={210} alt="" />
        <div style={{ marginTop: 44, fontSize: 64, lineHeight: 1, letterSpacing: "-0.03em", maxWidth: 620, textWrap: "balance" }}>
          {t("tagline")}
        </div>
        <div style={{ marginTop: 28, fontSize: 26, letterSpacing: "0.12em", color: "rgba(255,255,255,0.55)" }}>
          {`Zuchwil · Faoug · ${COUNTRY[locale]}`}
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "League Spartan", data: font, weight: 700 }] }
  )
}
