"use client"

import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import Image from "next/image"
import { ArrowRight, Play } from "lucide-react"
import { useTranslations } from "next-intl"
import { fonts, fontHeading } from "@/lib/fonts"

// Register both plugins
gsap.registerPlugin(useGSAP, ScrollTrigger)

export function About() {
  const t = useTranslations("About")
  const sectionRef = useRef<HTMLDivElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const textRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    // Heading animation - split into lines
    const headingLines = headingRef.current?.querySelectorAll(".line")
    if (headingLines) {
      gsap.fromTo(
        headingLines,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          stagger: 0.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: headingRef.current,
            start: "top 80%",
          },
        }
      )
    }

    // Text fade in
    gsap.fromTo(
      textRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 85%",
        },
      }
    )

    // Image reveal
    gsap.fromTo(
      imageRef.current,
      { clipPath: "inset(100% 0 0 0)" },
      {
        clipPath: "inset(0% 0 0 0)",
        duration: 1.5,
        ease: "power4.inOut",
        scrollTrigger: {
          trigger: imageRef.current,
          start: "top 75%",
        },
      }
    )
  }, { scope: sectionRef })

  return (
    <section ref={sectionRef} id="about" className="py-24 md:py-32 bg-[#001800] relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          {/* Content */}
          <div>
            <h2
              ref={headingRef}
              className={`${fontHeading.lg} font-bold mb-10 leading-[0.95]`}
            >
              <span className="line block overflow-hidden">
                <span className="inline-block">{t("heading.line1")}</span>
              </span>
              <span className="line block overflow-hidden">
                <span className="inline-block">{t("heading.line2")}</span>
              </span>
              <span className="line block overflow-hidden">
                <span className="inline-block">{t("heading.line3")}</span>
              </span>
            </h2>

            <div ref={textRef} className="space-y-5">
              <p className={`${fonts["2xl"]} text-muted-foreground`}>
                {t("description.paragraph1")}
              </p>
              <p className={`${fonts["2xl"]} text-muted-foreground`}>
                {t("description.paragraph2")}
              </p>

              <div className={`${fonts.lg} mt-8 flex flex-col items-start gap-4 sm:flex-row`}>
                <button
                  type="button"
                  className="group inline-flex cursor-pointer items-center gap-3 text-foreground transition-colors animated-underline focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  {t("cta.ourStory")}
                  <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-2 group-focus-visible:translate-x-2 group-active:translate-x-1" />
                </button>
                <button
                  type="button"
                  className="group inline-flex cursor-pointer items-center gap-3 text-muted-foreground transition-colors hover:text-foreground focus-visible:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4"
                >
                  <Play aria-hidden="true" className="h-4 w-4 transition-transform group-active:scale-90" />
                  {t("cta.watchVideos")}
                </button>
              </div>
            </div>
          </div>

          {/* Image */}
          <div ref={imageRef} className="relative aspect-4/5">
            <Image
              src="/media/web_round-mirror.jpg"
              alt="Made-to-measure round mirror in a designed interior"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute -bottom-6 -left-6 bg-red-600 text-primary-foreground p-8 hidden md:block">
              <span className={fonts['5xl']}>70+</span>
              <p className={`${fonts.sm} tracking-wider mt-2`}>
                {t("stats.years")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
