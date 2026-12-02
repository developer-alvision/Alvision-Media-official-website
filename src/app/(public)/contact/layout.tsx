import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us — Start a Project',
  description:
    'Get in touch with Alvision Media for projects, sponsorships and creator partnerships. WhatsApp, email or phone — we reply within 24 hours.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: 'Contact Alvision Media — Start a Project',
    description:
      'Projects, sponsorships and creator partnerships — reach us on WhatsApp, email or phone.',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
