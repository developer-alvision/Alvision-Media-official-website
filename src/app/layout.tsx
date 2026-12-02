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
    default: "Alvision Media | Digital Marketing & Creator Network in India",
    template: "%s | Alvision Media",
  },
  description:
    "Digital marketing agency & YouTube creator network in India — influencer campaigns, social media, Google Ads, web development & WhatsApp marketing that grow brands.",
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
    title: "Alvision Media | Digital Marketing & Creator Network in India",
    description:
      "Stories that travel beyond screens. Content, campaigns and experiences that help ambitious brands grow.",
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
    title: "Alvision Media | Digital Marketing & Creator Network in India",
    description:
      "Stories that travel beyond screens. Content, campaigns and experiences that help ambitious brands grow.",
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
  "@type": "Organization",
  name: "Alvision Media",
  url: SITE_URL,
  logo: `${SITE_URL}/images/alvision-media-hd-logo.png`,
  email: "hello@alvisionmedia.com",
  telephone: "+91 62629 49423",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Revenue Ward, 17/91-4-9, Rajeev Nagar Rd, New Eastpeta, Nemali Nagar",
    addressLocality: "Madanapalle",
    addressRegion: "Andhra Pradesh",
    postalCode: "517325",
    addressCountry: "IN",
  },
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
