import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — Digital Marketing Agency in Madanapalle',
  description:
    'Meet Alvision Media, a digital marketing agency and YouTube creator network based in Madanapalle, Andhra Pradesh. Our story, mission, values and the team driving video editing, event promotion and growth campaigns for brands.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Alvision Media — Digital Marketing Agency in Madanapalle',
    description:
      'A digital marketing agency and YouTube creator network in Madanapalle, Andhra Pradesh — our story, mission and team.',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
