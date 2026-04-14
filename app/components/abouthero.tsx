'use client';

import React from 'react';
import Image from 'next/image';

export const AboutHero = () => {
  return (
    <section className="relative h-screen bg-black overflow-hidden flex items-center">
      {/* Background - Two Dark Cars */}
      <div className="absolute inset-0 z-0">
        <div className="absolute left-0 top-0 w-1/2 h-full">
          <Image
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d"
            alt="Left BMW"
            fill
            className="object-cover brightness-75"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent" />
        </div>

        <div className="absolute right-0 top-0 w-1/2 h-full">
          <Image
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d"
            alt="Right BMW"
            fill
            className="object-cover brightness-75 scale-x-[-1]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-l from-black via-black/80 to-transparent" />
        </div>
      </div>

      {/* Overlay for better text visibility */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* Main Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-6 text-center">
        <div className="space-y-6">
          {/* "About" Text */}
          <h1 className="text-[120px] md:text-[160px] font-light tracking-[-4px] text-white leading-none">
            About
          </h1>

          {/* Nobuko Japan Text */}
          <div className="flex items-center justify-center gap-3 text-5xl md:text-7xl font-semibold tracking-tight">
            <span className="text-white">Nobuko</span>
            <span className="text-red-600">Japan</span>
          </div>

          {/* Thin Line Under Text (as in image) */}
          <div className="w-40 h-px bg-white/30 mx-auto mt-8" />
        </div>
      </div>

      {/* Subtle bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
    </section>
  );
};

