import type { Metadata } from 'next';
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LiquidCursor from '@/components/LiquidCursor';

// Group-level metadata doubles as the home page metadata; child route layouts
// override title/description/canonical per page.
export const metadata: Metadata = {
  title: 'Alvision Media | Digital Marketing & Creator Network in India',
  description:
    'Digital marketing agency & YouTube creator network in India — influencer campaigns, social media, Google Ads, web development & WhatsApp marketing that grow brands.',
  alternates: { canonical: '/' },
};

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen bg-[#F0F9FF] text-slate-900">
      <LiquidCursor />
      <Navbar />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}
