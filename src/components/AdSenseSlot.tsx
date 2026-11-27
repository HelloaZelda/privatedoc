'use client';

import React, { useEffect, useRef } from 'react';

interface AdSlotProps {
  adsterraKey?: string;
  className?: string;
}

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

  if (!key) return null;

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
