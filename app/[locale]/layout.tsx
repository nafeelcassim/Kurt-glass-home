import type { Metadata, Viewport } from 'next'
import { League_Spartan } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import '../globals.css'
import { routing } from '@/i18n/routing'
import { notFound } from 'next/navigation'
import { pageMetadata } from '@/lib/seo'
import { COMPANY_NAME, INSTAGRAM_URL, LINKEDIN_URL, LOCATIONS, LOGO_URL, SHOP_URL, SITE_NAME, SITE_URL } from '@/lib/site'

const leagueSpartan = League_Spartan({ 
  subsets: ['latin'],
  variable: '--font-league-spartan',
  display: 'swap'
})

// Prerender every locale at build time (static HTML for crawlers, fast TTFB).
export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'Metadata' })
  const home = pageMetadata(locale, '', t('title'), t('description'))
  return {
    metadataBase: new URL(SITE_URL),
    // Child pages set their own title; the template appends the brand.
    ...home,
    // Home leads with the brand; child pages use the template.
    title: { default: `${SITE_NAME} – ${t('title')}`, template: `%s | ${SITE_NAME}` },
    openGraph: { ...home.openGraph, title: SITE_NAME },
    applicationName: SITE_NAME,
    authors: [{ name: COMPANY_NAME, url: SITE_URL }],
    creator: COMPANY_NAME,
    publisher: COMPANY_NAME,
    robots: { index: true, follow: true, googleBot: { 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
    twitter: { card: 'summary_large_image' },
  }
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
  width: 'device-width',
  initialScale: 1,
}



export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode
  params: Promise<{ locale: string }>
}>) {

    // Ensure that the incoming `locale` is valid
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'Metadata' });

  // Organization + both locations: lets search engines and AI assistants identify the company, its sites and contacts.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: COMPANY_NAME,
    alternateName: SITE_NAME,
    url: SITE_URL,
    logo: LOGO_URL,
    description: t('description'),
    email: LOCATIONS[0].email,
    telephone: LOCATIONS[0].phone,
    sameAs: [INSTAGRAM_URL, LINKEDIN_URL, SHOP_URL],
    areaServed: 'CH',
    knowsLanguage: routing.locales,
    location: LOCATIONS.map((l, i) => ({
      '@type': 'LocalBusiness',
      name: `${COMPANY_NAME} – ${l.location}`,
      image: SITE_URL + l.image,
      telephone: l.phone,
      email: l.email,
      hasMap: l.routeUrl,
      address: { '@type': 'PostalAddress', streetAddress: l.street, postalCode: l.postalCode, addressLocality: l.location, addressCountry: 'CH' },
      parentOrganization: { '@id': `${SITE_URL}/#organization` },
      // Opening hours shown in the footer apply to the Zuchwil head office.
      ...(i === 0 && {
        openingHoursSpecification: [
          { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '07:10', closes: '12:00' },
          { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday'], opens: '13:30', closes: '17:30' },
          { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '07:10', closes: '12:00' },
          { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Friday', opens: '13:30', closes: '16:30' },
        ],
      }),
    })),
  };

  return (
    <html lang={locale} data-scroll-behavior="smooth" className={`${leagueSpartan.variable} bg-background`}>
      <body className="bg-background text-foreground font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
