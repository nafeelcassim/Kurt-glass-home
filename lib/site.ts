// Central place for external destinations.
// Production origin: used for canonical URLs, hreflang, sitemap, robots and JSON-LD.
export const SITE_URL = "https://www.kurth-glas.ch"
export const SITE_NAME = "KURTH Glas"
export const COMPANY_NAME = "KURTH Glas und Spiegel AG"
export const LOGO_URL = "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/logo-W72cJvxeS1BY9zkwZEVHeJ5empcchu.png"
export const INSTAGRAM_URL = "https://www.instagram.com/kurthglas"
export const LINKEDIN_URL = "https://www.linkedin.com/company/kurthglas"
// TODO: replace with the real shop URL.
export const SHOP_URL = "https://shop.kurth-glas.ch"
export const BOOKING_URL = "https://outlook.office365.com/owa/calendar/KurthGlasSpiegelAG@kurth-glas.ch/bookings/"

// Shared by the location cards and the Organization JSON-LD, so contact data has one source.
export const LOCATIONS = [
  {
    location: "Zuchwil",
    street: "Grubenweg 2",
    postalCode: "4528",
    phone: "+41 32 685 55 75",
    email: "info@kurth-glas.ch",
    routeUrl: "https://maps.google.com/?q=Grubenweg+2+4528+Zuchwil",
    image: "/media/_DSC0869.jpg",
    imageAlt: "Factory and location in Zuchwil",
  },
  {
    location: "Faoug",
    street: "Route de Morat 6",
    postalCode: "1595",
    phone: "+41 26 670 41 80",
    email: "matthias.flach@kurth-glas.ch",
    routeUrl: "https://maps.google.com/?q=Route+de+Morat+6+1595+Faoug",
    image: "/media/_DSC0745.jpg",
    imageAlt: "Factory and location in Faoug",
  },
]
