import type { Metadata } from 'next';
import React from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import LiquidCursor from '@/components/LiquidCursor';

// Group-level metadata doubles as the home page metadata; child route layouts
// override title/description/canonical per page.
export const metadata: Metadata = {
  title: {
    absolute: 'Digital Marketing Agency in Madanapalle | Alvision Media',
  },
  description:
    'Digital marketing agency in Madanapalle, Andhra Pradesh — video editing, content production, camera & event promotion, influencer campaigns, Google Ads, web development and YouTube creator network. Alvision Media grows brands locally and across India.',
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
