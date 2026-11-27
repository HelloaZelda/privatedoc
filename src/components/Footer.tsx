import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 bg-white/60 py-6 mt-auto">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-zinc-500">
        <span>© 2026 LocalDoc</span>

        <nav className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-zinc-600">
          <Link href="/" className="hover:text-zinc-900 transition-colors">
            Home
          </Link>
          <Link href="/blog" className="hover:text-zinc-900 transition-colors">
            Blog
          </Link>
          <Link href="/about" className="hover:text-zinc-900 transition-colors">
            About
          </Link>
          <Link href="/en/privacy" className="hover:text-zinc-900 transition-colors">
            Privacy
          </Link>
          <Link href="/terms" className="hover:text-zinc-900 transition-colors">
            Terms
          </Link>
          <a
            href="https://github.com/HelloaZelda/privatedoc"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-900 transition-colors"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
