'use client';

import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { SponsorModal } from './SponsorModal';
import Link from 'next/link';

export function Header({ lang = 'en' }: { lang?: 'zh' | 'en' }) {
  const [isSponsorOpen, setIsSponsorOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 sm:top-3 z-40 w-full max-w-5xl mx-auto px-3 sm:px-6 transition-all duration-300">
        <div className="bg-white/85 backdrop-blur-xl border border-zinc-200/90 rounded-2xl sm:rounded-full px-4 sm:px-5 py-2.5 shadow-[0_8px_25px_rgba(0,0,0,0.04)] ring-1 ring-black/[0.02] flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2.5 group">
            <div className="w-7 h-7 rounded-lg bg-zinc-900 p-0.5 border border-zinc-700/50 shrink-0 group-hover:scale-105 transition-transform duration-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/icon.svg" alt="LocalDoc" className="w-full h-full object-cover rounded-[6px]" />
            </div>
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-zinc-900 group-hover:text-emerald-700 transition-colors">
              LocalDoc
            </span>
          </Link>

          <div className="flex items-center space-x-2">
            <Link
              href="/blog"
              className="px-3 py-1.5 rounded-full border border-zinc-200/80 bg-zinc-50/80 hover:bg-zinc-100/80 text-zinc-700 hover:text-zinc-900 text-xs font-medium transition-all active:scale-95"
            >
              Blog
            </Link>

            <button
              onClick={() => setIsSponsorOpen(true)}
              className="group inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-full border border-rose-200/70 bg-rose-50/80 hover:bg-rose-100/80 text-rose-700 text-xs font-medium transition-all active:scale-95"
            >
              <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
              <span>Sponsor</span>
            </button>
          </div>
        </div>
      </header>

      <SponsorModal isOpen={isSponsorOpen} onClose={() => setIsSponsorOpen(false)} lang={lang === 'zh' ? 'en' : lang} />
    </>
  );
}
