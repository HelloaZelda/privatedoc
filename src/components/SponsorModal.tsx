'use client';

import React, { useState } from 'react';
import { X, Coffee, ExternalLink, Copy, Check, Coins, QrCode, Sparkles } from 'lucide-react';

interface SponsorModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang?: 'zh' | 'en';
}

type PaymentChannel = 'wechat' | 'alipay' | 'afdian' | 'coffee' | 'usdt';

export function SponsorModal({ isOpen, onClose, lang = 'en' }: SponsorModalProps) {
  void lang;
  const [activeChannel, setActiveChannel] = useState<PaymentChannel>('wechat');
  const [copiedUsdt, setCopiedUsdt] = useState(false);
  const [hasAlipayImg, setHasAlipayImg] = useState(true);

  if (!isOpen) return null;

  const usdtAddress = 'TQxN8Z9JmK2p8P3xY1w9v7u5t4s3r2q1Z';

  const handleCopyUsdt = async () => {
    try {
      await navigator.clipboard.writeText(usdtAddress);
      setCopiedUsdt(true);
      setTimeout(() => setCopiedUsdt(false), 2000);
    } catch {
      // ignore
    }
  };

  const channels: { id: PaymentChannel; name: string }[] = [
    { id: 'wechat', name: 'WeChat' },
    { id: 'alipay', name: 'Alipay' },
    { id: 'afdian', name: 'Afdian' },
    { id: 'coffee', name: 'Coffee' },
    { id: 'usdt', name: 'USDT' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/50 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-sm rounded-[2rem] bg-white border border-zinc-200/90 p-6 shadow-[0_25px_60px_rgba(0,0,0,0.18)] space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full border border-zinc-200/80 bg-zinc-50 hover:bg-zinc-100 flex items-center justify-center text-zinc-400 hover:text-zinc-700 transition-colors"
          title="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center">
          <h3 className="text-base font-bold text-zinc-900">Buy Me a Coffee</h3>
          <p className="text-xs text-zinc-400 mt-0.5">Support LocalDoc</p>
        </div>

        <div className="flex items-center p-1 rounded-xl bg-zinc-100 border border-zinc-200/80 text-xs gap-1">
          {channels.map((ch) => (
            <button
              key={ch.id}
              onClick={() => setActiveChannel(ch.id)}
              className={`flex-1 py-1.5 rounded-lg font-medium transition-all ${
                activeChannel === ch.id
                  ? 'bg-white text-zinc-900 shadow-xs font-semibold'
                  : 'text-zinc-500 hover:text-zinc-900'
              }`}
            >
              {ch.name}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-zinc-50 p-5 border border-zinc-200/70 flex flex-col items-center justify-center text-center">
          {activeChannel === 'wechat' && (
            <div className="space-y-2.5 flex flex-col items-center">
              <div className="w-48 h-48 rounded-xl bg-white border border-zinc-200 p-2 flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/sponsor-qr.png"
                  alt="WeChat Pay QR"
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
              <span className="text-xs font-medium text-zinc-500">Scan with WeChat</span>
            </div>
          )}

          {activeChannel === 'alipay' && (
            <div className="space-y-2.5 flex flex-col items-center">
              {hasAlipayImg ? (
                <div className="w-48 h-48 rounded-xl bg-white border border-zinc-200 p-2 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/alipay-qr.png"
                    alt="Alipay QR"
                    className="w-full h-full object-contain rounded-lg"
                    onError={() => setHasAlipayImg(false)}
                  />
                </div>
              ) : (
                <div className="w-48 h-48 rounded-xl bg-blue-50/50 border border-dashed border-blue-200 p-4 flex flex-col items-center justify-center">
                  <QrCode className="w-8 h-8 text-blue-500 mb-2" />
                  <p className="text-xs text-zinc-500 font-mono">public/alipay-qr.png</p>
                </div>
              )}
              <span className="text-xs font-medium text-zinc-500">Scan with Alipay</span>
            </div>
          )}

          {activeChannel === 'afdian' && (
            <div className="space-y-4 py-4 flex flex-col items-center w-full">
              <Sparkles className="w-8 h-8 text-purple-600" />
              <a
                href="https://afdian.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-full bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition-all"
              >
                <span>Open Afdian</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {activeChannel === 'coffee' && (
            <div className="space-y-4 py-4 flex flex-col items-center w-full">
              <Coffee className="w-8 h-8 text-amber-600" />
              <a
                href="https://buymeacoffee.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 rounded-full bg-amber-400 hover:bg-amber-500 text-zinc-900 text-xs font-bold transition-all"
              >
                <span>Buy Me a Coffee</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          )}

          {activeChannel === 'usdt' && (
            <div className="space-y-3 py-3 flex flex-col items-center w-full">
              <Coins className="w-8 h-8 text-teal-600" />
              <span className="text-xs font-bold text-zinc-800">USDT (TRC-20)</span>
              <div className="w-full bg-white p-2 rounded-xl border border-zinc-200 flex items-center justify-between text-xs font-mono text-zinc-700">
                <span className="truncate max-w-[200px] select-all">{usdtAddress}</span>
                <button
                  onClick={handleCopyUsdt}
                  className="ml-2 inline-flex items-center space-x-1 px-2 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-xs font-sans shrink-0"
                >
                  {copiedUsdt ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedUsdt ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
