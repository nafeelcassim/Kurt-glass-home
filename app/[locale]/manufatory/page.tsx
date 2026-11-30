import type { Metadata } from "next"
import { getTranslations, setRequestLocale } from "next-intl/server"
import { pageMetadata } from "@/lib/seo"
import { Header } from "@/components/header"
import { ManufactoryPage } from "@/components/manufactory-page"
import { Footer } from "@/components/footer"
import { SmoothScroll } from "@/components/smooth-scroll"

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: "Metadata" })
  return pageMetadata(locale, "/manufatory", t("manufactory.title"), t("manufactory.description"))
}

export default async function Manufatory({ params }: Props) {
  setRequestLocale((await params).locale)
  return (
    <SmoothScroll>
      <Header />
      <main>
        <ManufactoryPage />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
