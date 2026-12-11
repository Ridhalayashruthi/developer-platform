'use client';

import { useEffect, useState } from 'react';
import { Check, Copy } from 'lucide-react';

export const copyButtonClass = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-control-border bg-card px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50';

type Props = {
  value: string | (() => string);
  label?: string;
  accessibleLabel?: string;
  className?: string;
  disabled?: boolean;
};

export default function CopyButton({ value, label = 'Copy result', accessibleLabel, className = copyButtonClass, disabled = false }: Props) {
  const [feedback, setFeedback] = useState<{ outcome: 'success' | 'error' } | null>(null);

  useEffect(() => {
    if (feedback?.outcome !== 'success') return;
    const timeout = window.setTimeout(() => setFeedback(null), 2000);
    return () => window.clearTimeout(timeout);
  }, [feedback]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(typeof value === 'string' ? value : value());
      setFeedback({ outcome: 'success' });
    } catch {
      setFeedback({ outcome: 'error' });
    }
  }

  const success = feedback?.outcome === 'success';
  return (
    <div className="max-w-full">
      <button type="button" className={className} aria-label={accessibleLabel} disabled={disabled || value === ''} onClick={() => void copy()}>
        {success ? <Check aria-hidden="true" className="size-4 shrink-0 text-success" /> : <Copy aria-hidden="true" className="size-4 shrink-0" />}
        {label}
      </button>
      <span role="status" className={feedback?.outcome === 'error' ? 'mt-1 block text-xs text-danger' : 'sr-only'}>
        {success ? 'Copied.' : feedback?.outcome === 'error' ? 'Could not copy to the clipboard.' : ''}
      </span>
    </div>
  );
}
