import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import ToolPageShell from '@/components/tools/ToolPageShell';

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
    <ToolPageShell href={href} title={title} description={description + ' Your input stays in your browser.'}>
        {children}
        <section className="rounded-2xl border border-border bg-card p-4 sm:p-6" aria-labelledby="conversion-guide">
          {guide}
        </section>
    </ToolPageShell>
  );
}
