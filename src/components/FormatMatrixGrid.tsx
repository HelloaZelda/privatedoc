'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CONVERSION_PAIRS } from '@/lib/format-registry';
import { ArrowUpRight, FileText, Image as ImageIcon, Database, Layers } from 'lucide-react';

export function FormatMatrixGrid({ lang = 'en' }: { lang?: 'zh' | 'en' }) {
  void lang;
  const [activeTab, setActiveTab] = useState<'all' | 'document' | 'image' | 'data'>('all');

  const filteredPairs =
    activeTab === 'all'
      ? CONVERSION_PAIRS
      : CONVERSION_PAIRS.filter((p) => p.category === activeTab);

  const tabs = [
    { id: 'all', label: 'All', icon: Layers },
    { id: 'document', label: 'Documents', icon: FileText },
    { id: 'image', label: 'Images', icon: ImageIcon },
    { id: 'data', label: 'Data', icon: Database },
  ] as const;

  return (
    <section className="my-12">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <h2 className="text-sm font-bold tracking-tight text-zinc-900">
            Formats ({filteredPairs.length})
          </h2>

          <div className="flex items-center p-1 rounded-full bg-zinc-200/60 border border-zinc-200/80 text-xs overflow-x-auto self-start sm:self-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full font-medium transition-all duration-200 whitespace-nowrap ${
                    isActive
                      ? 'bg-white text-zinc-900 shadow-xs font-semibold'
                      : 'text-zinc-600 hover:text-zinc-900 hover:bg-white/50'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
          {filteredPairs.map((pair) => (
            <Link
              key={pair.slug}
              href={`/convert/${pair.slug}`}
              className="group p-3.5 rounded-2xl border border-zinc-200/80 bg-white hover:bg-zinc-50/80 hover:border-zinc-300 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-all duration-200 flex items-center justify-between"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-zinc-900 group-hover:text-emerald-700 transition-colors truncate">
                  {pair.from} → {pair.to}
                </div>
                <div className="text-[11px] text-zinc-400 font-mono mt-0.5 truncate">
                  {pair.slug}
                </div>
              </div>
              <ArrowUpRight className="w-3.5 h-3.5 text-zinc-400 group-hover:text-emerald-700 shrink-0 ml-2 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
