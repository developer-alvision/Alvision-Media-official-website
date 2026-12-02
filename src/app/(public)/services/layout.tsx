import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Digital Marketing Services — Social, Influencer, Ads & Web',
  description:
    'Explore Alvision Media services: social media marketing, influencer campaigns, Google Ads, web development, content production and WhatsApp marketing for growing brands.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Digital Marketing Services — Alvision Media',
    description:
      'Social media marketing, influencer campaigns, Google Ads, web development, content production and WhatsApp marketing.',
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
