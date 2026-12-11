'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

export const primaryAction = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50';
export const secondaryAction = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-control-border bg-card px-3 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-secondary disabled:cursor-not-allowed disabled:opacity-50';
export const editor = 'mt-2 block w-full min-w-0 resize-y rounded-lg border border-control-border bg-inset px-3 py-2.5 font-mono text-base leading-6 text-foreground placeholder:text-muted-foreground sm:text-sm';
export const panel = 'min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5';

export function CopyOutput({ value, label = 'Copy result', compactFeedback = false }: { value: string; label?: string; compactFeedback?: boolean }) {
  const [status, setStatus] = useState('');
  const success = status === 'Copied.';
  async function copy() {
    try { await navigator.clipboard.writeText(value); setStatus('Copied.'); }
    catch { setStatus('Could not copy. Select the text to copy it.'); }
  }
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="button" className={secondaryAction} disabled={!value} onClick={() => void copy()}>
        {compactFeedback && success ? <Check aria-hidden="true" className="size-4 text-success" /> : <Copy aria-hidden="true" className="size-4" />} {label}
      </button>
      <span role="status" className={compactFeedback && success ? "sr-only" : "text-xs text-subtle"}>{status}</span>
    </div>
  );
}
