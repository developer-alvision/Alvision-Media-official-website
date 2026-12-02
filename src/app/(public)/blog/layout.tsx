import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Growth Insights Blog',
  description:
    'Articles on YouTube algorithm growth, WhatsApp marketing for D2C brands, AI in creative workflows and the creator economy — from the Alvision Media team.',
  alternates: { canonical: '/blog' },
  openGraph: {
    title: 'Growth Insights Blog — Alvision Media',
    description:
      'YouTube growth, WhatsApp marketing, AI workflows and creator economy insights from the Alvision team.',
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
