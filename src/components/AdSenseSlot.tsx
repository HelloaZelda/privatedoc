'use client';

import React, { useEffect, useRef } from 'react';

interface AdSlotProps {
  className?: string;
}

const NATIVE_ID = '7bdda455882203d9d7af84d8da406858';
const NATIVE_SRC = `https://bauval.org/21/${NATIVE_ID}`;

export function AdSenseSlot({ className = '' }: AdSlotProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return;

    const scriptId = `adsterra-native-${NATIVE_ID}`;
    const existing = document.getElementById(scriptId);
    if (existing) existing.remove();

    const script = document.createElement('script');
    script.id = scriptId;
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.src = NATIVE_SRC;
    el.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div ref={wrapperRef} className={`w-full max-w-5xl mx-auto my-8 ${className}`}>
      <div id={`container-${NATIVE_ID}`} className="w-full min-h-[60px]" />
    </div>
  );
}
