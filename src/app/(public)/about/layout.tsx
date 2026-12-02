import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us — Story, Mission & Team',
  description:
    'Meet Alvision Media: the team behind India-based creator channels and growth campaigns. Our story, mission, values and the people driving results for brands.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Alvision Media — Story, Mission & Team',
    description:
      'Meet the team behind Alvision Media: our story, mission and the people driving creator growth and brand results.',
  },
};

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
