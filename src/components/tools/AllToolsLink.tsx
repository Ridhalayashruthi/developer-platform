'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';

export default function AllToolsLink() {
  const toolSegment = useSelectedLayoutSegment();
  if (!toolSegment) return null;

  return (
    <nav aria-label="Tool navigation" className="mb-3">
      <Link href="/tools" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-control-border bg-card px-3.5 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary hover:text-brand">
        <ArrowLeft aria-hidden="true" className="size-4" />
        All tools
      </Link>
    </nav>
  );
}
