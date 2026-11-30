import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { pageMetadata } from "@/lib/seo"
import { Footer } from "@/components/footer"
import { GlassSolutionsPage } from "@/components/glass-solutions-page"
import { Header } from "@/components/header"
import { SmoothScroll } from "@/components/smooth-scroll"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Metadata" })
  return pageMetadata(locale, "/glass-solutions/exterior", t("exterior.title"), t("exterior.description"))
}

export default async function ExteriorGlassSolutions({ params }: Props) {
  setRequestLocale((await params).locale)
  return (
    <SmoothScroll>
      <Header />
      <GlassSolutionsPage type="exterior" />
      <Footer />
    </SmoothScroll>
  )
}
