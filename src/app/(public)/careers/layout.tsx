import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers — Join Our Creative Team',
  description:
    'Open roles at Alvision Media: video editors, graphic designers, marketing managers and creator roles. Build content and campaigns for brands across India.',
  alternates: { canonical: '/careers' },
  openGraph: {
    title: 'Careers at Alvision Media',
    description:
      'Video editors, designers, marketing managers and creator roles — build content for brands across India.',
  },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
