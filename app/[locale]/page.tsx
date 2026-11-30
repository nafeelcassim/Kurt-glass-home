import { setRequestLocale } from "next-intl/server"
import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Products } from "@/components/products"
import { Manufacturing } from "@/components/manufacturing"
import { InteriorExterior } from "@/components/interior-exterior"
import { About } from "@/components/about"
import { Services } from "@/components/categories"
import { Showrooms } from "@/components/showrooms"
import { Footer } from "@/components/footer"
import { SmoothScroll } from "@/components/smooth-scroll"

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  setRequestLocale((await params).locale)
  return (
    <SmoothScroll>
      <Header />
      <main>
        <Hero />
        <Products />
        <Manufacturing />
        <Services />
        <InteriorExterior />
        <About />
        <Showrooms />
      </main>
      <Footer />
    </SmoothScroll>
  )
}
