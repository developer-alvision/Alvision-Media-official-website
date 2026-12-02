'use client';

import React from 'react';

/**
 * Text-based brand lockup used in the navbar and footer.
 * "ALVISION MEDIA" on top, tagline "Digital Brilliance Delivered"
 * in white underneath. No raster logo image — it stays crisp on
 * any background and keeps the tagline visible.
 */
export function BrandLockup({ size = 'base' }: { size?: 'base' | 'lg' }) {
  return (
    <span className="inline-flex items-center gap-2.5 group select-none">
      <img
        src="/images/alvision-mark.png"
        alt=""
        aria-hidden="true"
        className={`shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 ${
          size === 'lg' ? 'h-11 w-auto' : 'h-8 w-auto'
        }`}
      />
      <span className="inline-flex flex-col">
        <span
          className={`flex items-center gap-1.5 whitespace-nowrap font-manrope font-extrabold uppercase tracking-wider transition-transform duration-300 group-hover:scale-[1.02] origin-left ${
            size === 'lg' ? 'text-xl' : 'text-base'
          }`}
        >
          <span className="text-white">ALVISION</span>
          <span className="text-sky-400">MEDIA</span>
        </span>
        <span
          className={`mt-1 whitespace-nowrap font-inter text-white uppercase tracking-[0.18em] ${
            size === 'lg' ? 'text-[11px]' : 'text-[9px]'
          }`}
        >
          Digital Brilliance Delivered
        </span>
      </span>
    </span>
  );
}
