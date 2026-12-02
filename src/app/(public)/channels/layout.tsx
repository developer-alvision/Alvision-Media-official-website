import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our YouTube Creator Network',
  description:
    'Discover the Alvision Media creator network: Tamil entertainment, tech education, business and infotainment channels with millions of subscribers and views.',
  alternates: { canonical: '/channels' },
  openGraph: {
    title: 'Our YouTube Creator Network — Alvision Media',
    description:
      'Tamil entertainment, tech education, business and infotainment channels with millions of subscribers.',
  },
};

export default function ChannelsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
