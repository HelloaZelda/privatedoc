'use client';

import React, { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';

interface AdSlotProps {
  adsterraKey?: string;
  className?: string;
}

const SMARTLINK_URL = 'https://araplhn.org/4/c2f79272b86128f322731b8933223719';

export function AdSenseSlot({
  adsterraKey,
  className = '',
}: AdSlotProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const key = adsterraKey || process.env.NEXT_PUBLIC_ADSTERRA_KEY;

  useEffect(() => {
    if (!key || !containerRef.current) return;

    const el = containerRef.current;
    el.innerHTML = '';

    const configScript = document.createElement('script');
    configScript.type = 'text/javascript';
    configScript.text = `atOptions = { 'key' : '${key}', 'format' : 'iframe', 'height' : 90, 'width' : 728, 'params' : {} };`;

    const invokeScript = document.createElement('script');
    invokeScript.type = 'text/javascript';
    invokeScript.src = `//www.highperformanceformat.com/${key}/invoke.js`;
    invokeScript.async = true;

    el.appendChild(configScript);
    el.appendChild(invokeScript);

    return () => {
      el.innerHTML = '';
    };
  }, [key]);

  if (key) {
    return (
      <div className={`w-full max-w-5xl mx-auto my-8 ${className}`}>
        <div className="rounded-2xl border border-zinc-200/80 bg-white p-3 flex flex-col items-center justify-center overflow-hidden">
          <div
            ref={containerRef}
            className="min-h-[90px] w-full flex items-center justify-center overflow-x-auto"
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full max-w-5xl mx-auto my-8 ${className}`}>
      <a
        href={SMARTLINK_URL}
        target="_blank"
        rel="noopener noreferrer nofollow"
        className="group flex items-center justify-between rounded-2xl border border-zinc-200/80 bg-white hover:border-zinc-300 px-5 py-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.02)] transition-all"
      >
        <div className="flex items-center space-x-3">
          <span className="px-2 py-0.5 rounded-md bg-zinc-100 text-zinc-500 text-[10px] font-mono uppercase tracking-wider">
            Ad
          </span>
          <span className="text-xs font-medium text-zinc-700 group-hover:text-zinc-900 transition-colors">
            Featured Partner Offer
          </span>
        </div>
        <ExternalLink className="w-3.5 h-3.5 text-zinc-400 group-hover:text-zinc-700 transition-colors" />
      </a>
    </div>
  );
}
