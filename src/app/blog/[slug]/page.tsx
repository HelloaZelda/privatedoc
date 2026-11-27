import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AdSenseSlot } from '@/components/AdSenseSlot';
import { BLOG_POSTS, getBlogPostBySlug } from '@/lib/blog-posts';
import { ArrowLeft, ArrowRight, Clock, Calendar, User, Sparkles } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SITE_URL = 'https://irisproject.dpdns.org';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) return { title: '文章未找到' };

  const canonicalUrl = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: `${post.title} — LocalDoc 技术专栏`,
    description: post.description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.title,
      description: post.description,
      url: canonicalUrl,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author],
    },
  };
}

export default async function BlogDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'LocalDoc 本地文转',
      url: SITE_URL,
    },
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
  };

  const otherPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50/70">
      <Header />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 pt-10 pb-20">
        <div className="mb-6 flex items-center justify-between">
          <Link
            href="/blog"
            className="inline-flex items-center text-xs font-medium text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1.5" />
            返回技术专栏
          </Link>

          <Link
            href={`/convert/${post.relatedToolSlug}`}
            className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200/70 text-xs font-semibold transition-colors"
          >
            <Sparkles className="w-3 h-3 mr-1.5" />
            体验对应工具：{post.relatedToolName}
          </Link>
        </div>

        <article className="p-2 sm:p-2.5 rounded-[2rem] bg-zinc-200/60 border border-zinc-200/80 shadow-[0_15px_35px_rgba(0,0,0,0.03)]">
          <div className="rounded-[calc(2rem-0.625rem)] bg-white p-6 sm:p-12 border border-zinc-200/80">
            <header className="border-b border-zinc-100 pb-8 mb-8">
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/60 text-xs font-semibold mb-4">
                {post.category}
              </span>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-zinc-900 leading-tight">
                {post.title}
              </h1>

              <p className="mt-3 text-sm sm:text-base text-zinc-500 leading-relaxed">
                {post.subtitle}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-mono text-zinc-400">
                <span className="inline-flex items-center">
                  <User className="w-3.5 h-3.5 mr-1.5" />
                  {post.author}
                </span>
                <span className="inline-flex items-center">
                  <Calendar className="w-3.5 h-3.5 mr-1.5" />
                  {post.publishedAt}
                </span>
                <span className="inline-flex items-center">
                  <Clock className="w-3.5 h-3.5 mr-1.5" />
                  {post.readTime}
                </span>
              </div>
            </header>

            <div className="space-y-8 text-zinc-700 leading-relaxed">
              {post.sections.map((sec, i) => (
                <section key={i} className="space-y-4">
                  <h2 className="text-lg sm:text-xl font-bold text-zinc-900 tracking-tight">
                    {sec.heading}
                  </h2>
                  {sec.paragraphs.map((p, j) => (
                    <p key={j} className="text-sm sm:text-[15px] text-zinc-700 leading-7">
                      {p}
                    </p>
                  ))}
                  {sec.bullets && (
                    <ul className="space-y-2.5 bg-zinc-50/80 p-5 rounded-2xl border border-zinc-200/70">
                      {sec.bullets.map((b, k) => (
                        <li key={k} className="text-xs sm:text-sm text-zinc-700 flex items-start leading-relaxed">
                          <span className="text-emerald-600 font-bold mr-2.5 mt-0.5">•</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Bottom Tool Callout */}
            <div className="mt-12 pt-8 border-t border-zinc-100">
              <div className="p-6 rounded-2xl bg-gradient-to-r from-emerald-50/90 to-teal-50/70 border border-emerald-200/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-sm font-bold text-zinc-900">
                    想立即验证本文介绍的 100% 本地零上传方案？
                  </h3>
                  <p className="text-xs text-zinc-600 mt-1">
                    打开 Chrome Network 面板即可亲眼验证：全程 0 KB 数据发包，断网可用。
                  </p>
                </div>
                <Link
                  href={`/convert/${post.relatedToolSlug}`}
                  className="inline-flex items-center justify-center px-5 py-2.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold shrink-0 transition-all active:scale-95"
                >
                  <span>使用 {post.relatedToolName}</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Related Articles */}
        <section className="mt-12">
          <h3 className="text-sm font-bold text-zinc-900 mb-4">继续阅读其他深度文章</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {otherPosts.map((other) => (
              <Link
                key={other.slug}
                href={`/blog/${other.slug}`}
                className="p-4 rounded-2xl bg-white border border-zinc-200/80 hover:border-emerald-300 transition-colors flex flex-col justify-between"
              >
                <div>
                  <span className="text-[10px] font-mono text-emerald-700 font-semibold">
                    {other.category}
                  </span>
                  <h4 className="text-xs font-bold text-zinc-900 mt-1 line-clamp-2 leading-snug">
                    {other.title}
                  </h4>
                </div>
                <span className="text-[11px] text-zinc-400 mt-3 font-mono">{other.readTime}</span>
              </Link>
            ))}
          </div>
        </section>

        <div className="mt-10">
          <AdSenseSlot />
        </div>
      </main>

      <Footer />
    </div>
  );
}
