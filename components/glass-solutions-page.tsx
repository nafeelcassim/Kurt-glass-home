"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { useTranslations } from "next-intl"
import Image from "next/image"
import { Link } from "@/i18n/navigation"
import { fonts, fontHeading, FONT_SPACING } from "@/lib/fonts"
import { BOOKING_URL } from "@/lib/site"

gsap.registerPlugin(useGSAP, ScrollTrigger)

type SolutionType = "interior" | "exterior"

const catalogues: Record<SolutionType, Array<{ id: string; href?: string; image: string }>> = {
  interior: [
    { id: "wallCladding", href: "https://murale.glaszentrum.ch", image: "/media/web_murale-marble-backwall.jpg" },
    { id: "switchableGlass", image: "/media/web_switchable-glass.jpg" },
    { id: "allGlassSystems", href: "https://murus.glaszentrum.ch", image: "/media/web_all-glass-room.jpg" },
    { id: "mirrors", href: "https://speculum.glaszentrum.ch", image: "/media/web_round-mirror.jpg" },
    { id: "twoWayMirrors", image: "/media/web_two-way-mirror-tv.jpg" },
    { id: "antiReflectiveGlass", image: "/media/web_anti-reflective-vitrine.jpg" },
    { id: "curvedGlass", href: "/manufatory#curvedGlass", image: "/media/web_bogenglas-staircase.jpg" },
    { id: "glassFloors", image: "/media/web_glass-stairs.jpg" },
  ],
  exterior: [
    { id: "facadeGlazing", image: "/media/web_printed-glass-terrace-wall.jpg" },
    { id: "safetyGlass", href: "/manufatory#tempering", image: "/media/APJ_1535.jpg" },
    { id: "balustrades", image: "/media/web_entrance-windbreak-black.jpg" },
    { id: "outdoorKitchen", image: "/media/web_outdoor-kitchen.jpg" },
    { id: "curvedArchitecture", href: "/manufatory#curvedGlass", image: "/media/web_curved-glass-staircase.jpg" },
    { id: "glassFloors", image: "/media/web_glass-floor.jpg" },
  ],
}

export function GlassSolutionsPage({ type }: { type: SolutionType }) {
  const pageRef = useRef<HTMLElement>(null)
  const t = useTranslations("GlassSolutionsPage")
  const products = catalogues[type]

  useGSAP(() => {
    const timeline = gsap.timeline({ delay: 0.15 })
    timeline
      .fromTo(".solution-hero-reveal", { y: 70, opacity: 0 }, { y: 0, opacity: 1, duration: 0.95, stagger: 0.12, ease: "power4.out" })
      .fromTo(".solution-hero-line", { scaleX: 0 }, { scaleX: 1, duration: 1.1, ease: "power3.inOut" }, "-=0.45")

    gsap.fromTo(
      ".solution-product-card",
      { y: 70, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.85,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".solution-catalogue", start: "top 78%" },
      }
    )
  }, { scope: pageRef })

  return (
    <main ref={pageRef} className="bg-neutral-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10 px-6 pb-20 pt-36 md:pb-28 md:pt-44">
        <div className="pointer-events-none absolute -left-36 top-10 h-112 w-md rounded-full bg-sky-200/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-36 bottom-0 h-112 w-md rounded-full bg-amber-100/10 blur-3xl" />
        <div className="container relative mx-auto">
          <div className="mt-16 grid items-end gap-10 lg:grid-cols-12">
            <div className="@container min-w-0 lg:col-span-8">
              <p className={`solution-hero-reveal ${fonts.lg} tracking-[0.2em] text-white/50`}>{t(`types.${type}.eyebrow`)}</p>
              <h1 className={`solution-hero-reveal ${FONT_SPACING} mt-6 max-w-5xl wrap-anywhere text-[clamp(2.5rem,16.5cqi,11rem)] font-bold text-white`}>
                {t(`types.${type}.title`)}
              </h1>
            </div>
            <p className={`solution-hero-reveal ${fonts.xl} max-w-md leading-relaxed text-white/60 lg:col-span-4 lg:pb-3`}>
              {t(`types.${type}.description`)}
            </p>
          </div>
          <div className="solution-hero-line mt-16 h-px origin-left bg-white/20" />
          <div className="solution-hero-reveal mt-6 flex items-center justify-between">
            <span className={`${fonts.sm} tracking-[0.16em] text-white/40`}>{t("catalogueLabel")}</span>
            <span className={`${fonts.sm} text-white/40`}>{String(products.length).padStart(2, "0")}</span>
          </div>
        </div>
      </section>

      <section className="solution-catalogue px-6 py-16 md:py-24">
        <div className="container mx-auto grid gap-x-7 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => {
            const title = t(`products.${product.id}.title`)
            const external = product.href?.startsWith("https://")
            const Arrow = external ? ArrowUpRight : ArrowRight

            return (
              <article
                key={product.id}
                id={product.id}
                className={`solution-product-card relative scroll-mt-28${product.href ? " group" : ""}`}
              >
                <div className="relative aspect-4/5 overflow-hidden bg-neutral-900">
                  <Image
                    src={product.image}
                    alt={title}
                    fill
                    sizes="(max-width: 640px) 188vw, (max-width: 1024px) 94vw, 63vw" // 3:2 photo covering a 4:5 card
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/75 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 top-0 flex items-center justify-between border-b border-white/20 px-5 py-4 text-white/65">
                    <span className={`${fonts.sm}`}>{String(index + 1).padStart(2, "0")}</span>
                    {product.href && <Arrow aria-hidden="true" className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className={`${fonts["2xl"]} tracking-[0.16em] text-white/60`}>{t(`products.${product.id}.category`)}</p>
                    <h2 className={`${fontHeading.sm} mt-3 font-bold text-white`}>{title}</h2>
                  </div>
                </div>
                <p className={`${fonts["2xl"]} mt-5 max-w-md leading-relaxed text-white/55 transition-colors duration-300 group-hover:text-white/75`}>
                  {t(`products.${product.id}.description`)}
                </p>
                {product.href && (
                  <Link
                    href={product.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noreferrer" : undefined}
                    aria-label={title}
                    className="absolute inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  />
                )}
              </article>
            )
          })}
        </div>
      </section>

      <section className="border-t border-white/10 px-6 py-16 md:py-20">
        <div className="container mx-auto flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className={`${fonts.lg} tracking-[0.18em] text-white/45`}>{t("consultation.eyebrow")}</p>
            <h2 className={`${fontHeading.md} mt-4 max-w-2xl font-bold`}>{t("consultation.title")}</h2>
          </div>
          <a href={BOOKING_URL} target="_blank" rel="noreferrer" className={`${fonts.lg} group inline-flex items-center gap-4 font-semibold text-white animated-underline`}>
            {t("consultation.cta")}
            <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </div>
      </section>
    </main>
  )
}
