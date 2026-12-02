import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact — Digital Marketing Agency in Madanapalle',
  description:
    'Contact Alvision Media, digital marketing agency in Madanapalle, Andhra Pradesh. Video editing, event promotion, influencer campaigns and web development projects — WhatsApp, email or phone; we reply within 24 hours.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Alvision Media — Digital Marketing Agency in Madanapalle',
    description:
      'Video editing, event promotion, influencer campaigns and web development — reach our Madanapalle studio on WhatsApp, email or phone.',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
