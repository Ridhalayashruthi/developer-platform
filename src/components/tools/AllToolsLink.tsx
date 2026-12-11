'use client';

import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import BrowserProcessingNote from './OfflineTrustBadge';

export default function AllToolsLink() {
  const toolSegment = useSelectedLayoutSegment();
  if (!toolSegment) return null;

  return (
    <div className="flex min-w-0 items-center justify-between gap-2 pt-2">
      <nav aria-label="Tool navigation" className="shrink-0">
        <Link href="/tools" className="inline-flex min-h-11 items-center gap-1.5 rounded-lg pr-2 text-sm font-semibold text-brand underline-offset-4 hover:underline">
          <ArrowLeft aria-hidden="true" className="size-4" />
          All tools
        </Link>
      </nav>
      <BrowserProcessingNote />
    </div>
  );
}
