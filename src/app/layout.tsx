import type { Metadata } from "next";
import { Manrope, Inter } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const SITE_URL = "https://www.alvisionmedia.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Digital Marketing Agency in Madanapalle | Alvision Media",
    template: "%s | Alvision Media",
  },
  description:
    "Digital marketing agency in Madanapalle, Andhra Pradesh — video editing, content production, camera & event promotion, influencer campaigns, Google Ads, web development and YouTube creator network. Alvision Media grows brands locally and across India.",
  keywords: ["Digital Studio", "Media House", "Content Production", "Influencer Campaigns", "Social Media Strategy", "Performance Marketing"],
  authors: [{ name: "S Sanath" }, { name: "Alvision Media" }],
  creator: "S Sanath",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: "Alvision Media",
    title: "Digital Marketing Agency in Madanapalle | Alvision Media",
    description:
      "Video editing, content production, camera & event promotion, influencer campaigns and web development — Alvision Media, Madanapalle, Andhra Pradesh.",
    images: [
      {
        url: "/images/alvision-media-hd-logo.png",
        width: 1024,
        height: 1024,
        alt: "Alvision Media logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Marketing Agency in Madanapalle | Alvision Media",
    description:
      "Video editing, content production, camera & event promotion, influencer campaigns and web development — Alvision Media, Madanapalle, Andhra Pradesh.",
    images: ["/images/alvision-media-hd-logo.png"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${SITE_URL}/#organization`,
  name: "Alvision Media",
  url: SITE_URL,
  image: `${SITE_URL}/images/alvision-media-hd-logo.png`,
  logo: `${SITE_URL}/images/alvision-media-hd-logo.png`,
  description:
    "Digital marketing agency in Madanapalle offering video editing, content production, camera & event promotion, influencer campaigns, Google Ads, web development and YouTube creator network services.",
  email: "hello@alvisionmedia.com",
  telephone: "+91 62629 49423",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Revenue Ward, 17/91-4-9, Rajeev Nagar Rd, New Eastpeta, Nemali Nagar",
    addressLocality: "Madanapalle",
    addressRegion: "Andhra Pradesh",
    postalCode: "517325",
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 13.555824,
    longitude: 78.5014943,
  },
  areaServed: [
    { "@type": "City", name: "Madanapalle" },
    { "@type": "State", name: "Andhra Pradesh" },
    { "@type": "Country", name: "India" },
  ],
  knowsAbout: [
    "Digital Marketing",
    "Video Editing",
    "Content Production",
    "Event Promotion",
    "Event Coverage",
    "Influencer Marketing",
    "Social Media Marketing",
    "Google Ads",
    "Web Development",
    "YouTube Channel Growth",
  ],
  sameAs: [
    "https://www.instagram.com/alvisionmedia/",
    "https://www.facebook.com/profile.php?id=61555940187223",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+91-62629-49423",
    email: "hello@alvisionmedia.com",
    contactType: "sales",
    areaServed: "IN",
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Alvision Media",
  url: SITE_URL,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${manrope.variable} ${inter.variable} h-full antialiased light`}
    >
      <body className="min-h-full flex flex-col bg-studio-light text-studio-deep-dark">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
