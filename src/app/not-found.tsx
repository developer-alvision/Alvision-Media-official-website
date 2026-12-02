import Link from 'next/link';
import { LogoGlyph } from '@/components/Navbar';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0B0F17] text-white flex flex-col items-center justify-center px-6 text-center">
      <div className="flex items-center gap-3 mb-8">
        <LogoGlyph className="h-10 w-10" />
        <span className="font-manrope font-extrabold text-sm tracking-widest uppercase">
          ALVISION<span className="text-sky-400">MEDIA</span>
        </span>
      </div>
      <p className="text-sky-400 font-manrope font-extrabold text-7xl sm:text-8xl mb-4">404</p>
      <h1 className="font-manrope font-bold text-2xl sm:text-3xl mb-3">This page could not be found.</h1>
      <p className="text-slate-400 text-sm max-w-md mb-8 font-inter leading-relaxed">
        The page you are looking for may have been moved or no longer exists. Explore our work or get in touch instead.
      </p>
      <div className="flex flex-col sm:flex-row items-center gap-4">
        <Link
          href="/"
          className="px-6 py-3 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-manrope font-bold text-xs uppercase tracking-widest transition-colors"
        >
          Back to Home
        </Link>
        <Link
          href="/contact"
          className="px-6 py-3 rounded-xl border border-slate-700 hover:border-sky-400 text-slate-200 hover:text-sky-400 font-manrope font-bold text-xs uppercase tracking-widest transition-colors"
        >
          Contact Us
        </Link>
      </div>
    </main>
  );
}
