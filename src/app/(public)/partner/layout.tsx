import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Partner With Us',
  description:
    'Partner with Alvision Media for creator collaborations, brand campaigns and distribution. Tell us about your goals and we will map the right growth plan.',
  alternates: { canonical: '/partner' },
  openGraph: {
    title: 'Partner With Alvision Media',
    description:
      'Creator collaborations, brand campaigns and distribution — tell us your goals and we will map the plan.',
  },
};

export default function PartnerLayout({ children }: { children: React.ReactNode }) {
  return children;
}
