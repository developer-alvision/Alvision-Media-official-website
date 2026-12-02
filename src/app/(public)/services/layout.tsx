import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Digital Marketing Services in Madanapalle — Video Editing, Events & Ads',
  description:
    'Digital marketing services in Madanapalle, Andhra Pradesh: social media marketing, video editing & content production, camera & event promotion, influencer campaigns, Google Ads, web development and WhatsApp marketing for businesses across AP and India.',
  alternates: { canonical: '/services' },
  openGraph: {
    title: 'Digital Marketing Services in Madanapalle — Alvision Media',
    description:
      'Social media marketing, video editing, event promotion, influencer campaigns, Google Ads, web development and WhatsApp marketing.',
  },
};

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
