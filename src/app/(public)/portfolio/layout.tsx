import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Case Studies & Client Results',
  description:
    'Real results from Alvision Media clients: healthcare lead growth, construction web platforms and D2C campaigns — with metrics on reach, leads and conversions.',
  alternates: { canonical: '/portfolio' },
  openGraph: {
    title: 'Case Studies & Client Results — Alvision Media',
    description:
      'Healthcare, construction and D2C growth stories with real metrics on reach, leads and conversions.',
  },
};

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children;
}
