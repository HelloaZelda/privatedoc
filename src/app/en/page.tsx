'use client';

import React from 'react';
import { Header } from '@/components/Header';
import { UniversalWorkspace } from '@/components/UniversalWorkspace';
import { FormatMatrixGrid } from '@/components/FormatMatrixGrid';
import { AdSenseSlot } from '@/components/AdSenseSlot';
import { Footer } from '@/components/Footer';

export default function EnglishHome() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50/70 relative overflow-x-hidden selection:bg-emerald-100 selection:text-emerald-900">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[420px] overflow-hidden -z-10 pointer-events-none select-none">
        <div className="absolute top-[-140px] left-1/2 -translate-x-1/2 w-[700px] h-[320px] bg-gradient-to-b from-emerald-200/35 via-teal-100/20 to-transparent blur-3xl rounded-full" />
      </div>

      <Header lang="en" />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-10 sm:pt-14 pb-16">
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900">
            Local File Converter
          </h1>
          <p className="mt-2.5 text-xs sm:text-sm text-zinc-500 font-mono">
            100% in-browser · Zero uploads · Works offline
          </p>
        </div>

        <div className="w-full mb-12">
          <UniversalWorkspace lang="en" />
        </div>

        <FormatMatrixGrid lang="en" />

        <AdSenseSlot />
      </main>

      <Footer />
    </div>
  );
}
