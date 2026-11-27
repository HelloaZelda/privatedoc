import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AdSenseSlot } from '@/components/AdSenseSlot';
import { UniversalWorkspace } from '@/components/UniversalWorkspace';
import { FormatMatrixGrid } from '@/components/FormatMatrixGrid';
import { CONVERSION_PAIRS, getConversionPairBySlug, getEnglishPairData } from '@/lib/format-registry';
import { ArrowLeft } from 'lucide-react';

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SITE_URL = 'https://irisproject.dpdns.org';

export function generateStaticParams() {
  return CONVERSION_PAIRS.map((pair) => ({
    slug: pair.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const pair = getConversionPairBySlug(slug);
  if (!pair) return { title: 'Format Not Found' };

  const enData = getEnglishPairData(pair);
  const canonicalUrl = `${SITE_URL}/convert/${pair.slug}`;

  return {
    title: `${enData.title} | LocalDoc`,
    description: enData.shortDesc,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${enData.h1} | LocalDoc`,
      description: enData.shortDesc,
      url: canonicalUrl,
      type: 'website',
    },
  };
}

export default async function ConvertPage({ params }: PageProps) {
  const { slug } = await params;
  const pair = getConversionPairBySlug(slug);

  if (!pair) {
    notFound();
  }

  const enData = getEnglishPairData(pair);

  return (
    <div className="min-h-screen flex flex-col bg-zinc-50/70">
      <Header lang="en" />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 pt-8 pb-16">
        <div className="mb-6 flex items-center space-x-2 text-xs text-zinc-500">
          <Link href="/" className="hover:text-zinc-900 transition-colors flex items-center space-x-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Home</span>
          </Link>
          <span>/</span>
          <span className="text-zinc-900 font-medium">{enData.name}</span>
        </div>

        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-zinc-900">
            {enData.h1}
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-zinc-500 font-mono">
            {enData.shortDesc}
          </p>
        </div>

        <div className="mb-12">
          <UniversalWorkspace initialSlug={pair.slug} lang="en" />
        </div>

        <FormatMatrixGrid lang="en" />

        <AdSenseSlot />
      </main>

      <Footer />
    </div>
  );
}
