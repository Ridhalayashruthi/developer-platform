import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/common/Container';
import ToolIcon from '@/components/tools/ToolIcon';

type ToolPageProps = {
  title: string;
  description: string;
  href: string;
  children: ReactNode;
  guide: ReactNode;
};

export function conversionMetadata(title: string, description: string, href: string): Metadata {
  const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://devtoolkit-hub.vercel.app';
  return { title, description, alternates: { canonical: site + href }, openGraph: { title, description, url: site + href, type: 'website' } };
}

export default function ConversionToolPage({ title, description, href, children, guide }: ToolPageProps) {
  return (
    <Container>
      <div className="mx-auto max-w-5xl space-y-6 py-8 sm:py-12">
        <header>
          <Link href="/tools" className="text-sm font-medium text-brand underline-offset-4 hover:underline">All tools</Link>
          <div className="mt-3 flex items-center gap-3">
            <ToolIcon href={href} />
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h1>
          </div>
          <p className="mt-3 max-w-3xl text-base leading-7 text-subtle">{description}</p>
          <p className="mt-1 text-sm text-muted-foreground">Your input stays in your browser.</p>
        </header>
        {children}
        <section className="rounded-2xl border border-border bg-card p-4 sm:p-6" aria-labelledby="conversion-guide">
          {guide}
        </section>
      </div>
    </Container>
  );
}
