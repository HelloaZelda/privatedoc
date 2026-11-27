import type { Metadata } from 'next';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AdSenseSlot } from '@/components/AdSenseSlot';
import { BLOG_POSTS } from '@/lib/blog-posts';
import { BookOpen, Clock, ArrowRight, ShieldCheck } from 'lucide-react';

export const metadata: Metadata = {
  title: '技术专栏与隐私办公指南 (Blog) — 本地文转 LocalDoc',
  description:
    '深度探讨浏览器本地计算、WebAssembly 文档解析算法、企业商业秘密防泄密合规以及高效文档处理工作流。',
  alternates: {
    canonical: 'https://irisproject.dpdns.org/blog',
  },
  openGraph: {
    title: '技术专栏与隐私办公指南 — 本地文转 LocalDoc',
    description: '深度解析纯前端文档处理技术、PDF 几何排版算法与企业数据安全实战。',
    url: 'https://irisproject.dpdns.org/blog',
    type: 'website',
  },
};

export default function BlogIndexPage() {
  return (
    <div className="min-h-screen flex flex-col bg-zinc-50/70">
      <Header />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-12 pb-20">
        {/* Hero */}
        <header className="mb-12">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-mono font-medium mb-3 border border-emerald-200/60">
            <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
            <span>LocalDoc 深度专栏 · {BLOG_POSTS.length} 篇原创长文</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900">
            技术架构与数据隐私实战专栏
          </h1>
          <p className="mt-3 text-sm sm:text-base text-zinc-500 max-w-2xl leading-relaxed">
            聚焦 WebAssembly 客户端沙盒、PDF/Excel 底层解析原理、以及高保密场景下的无服务器办公工作流指南。
          </p>
        </header>

        {/* Articles Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {BLOG_POSTS.map((post, idx) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className={`group p-2 rounded-[1.75rem] bg-zinc-200/60 border border-zinc-200/80 hover:border-emerald-300/80 transition-all duration-200 ${
                idx === 0 ? 'md:col-span-2' : ''
              }`}
            >
              <article className="h-full rounded-[calc(1.75rem-0.5rem)] bg-white p-6 sm:p-7 border border-zinc-200/80 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60 text-[11px] font-semibold">
                      {post.category}
                    </span>
                    <div className="flex items-center space-x-3 text-[11px] font-mono text-zinc-400">
                      <span>{post.publishedAt}</span>
                      <span className="inline-flex items-center">
                        <Clock className="w-3 h-3 mr-1" />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  <h2
                    className={`font-extrabold text-zinc-900 group-hover:text-emerald-700 transition-colors leading-snug ${
                      idx === 0 ? 'text-xl sm:text-2xl' : 'text-lg'
                    }`}
                  >
                    {post.title}
                  </h2>

                  <p className="mt-2.5 text-xs sm:text-sm text-zinc-600 leading-relaxed line-clamp-3">
                    {post.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between text-xs">
                  <span className="font-mono text-zinc-400 flex items-center">
                    <ShieldCheck className="w-3.5 h-3.5 mr-1 text-emerald-600" />
                    {post.author}
                  </span>
                  <span className="inline-flex items-center font-semibold text-emerald-700 group-hover:translate-x-0.5 transition-transform">
                    阅读全文
                    <ArrowRight className="w-3.5 h-3.5 ml-1" />
                  </span>
                </div>
              </article>
            </Link>
          ))}
        </div>

        <div className="mt-12">
          <AdSenseSlot />
        </div>
      </main>

      <Footer />
    </div>
  );
}
