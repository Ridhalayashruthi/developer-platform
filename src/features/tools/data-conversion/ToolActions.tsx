'use client';

import { copyButtonClass } from '@/components/common/CopyButton';
export { default as CopyOutput } from '@/components/common/CopyButton';

export const primaryAction = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-50';
export const secondaryAction = copyButtonClass;
export const editor = 'mt-2 block w-full min-w-0 resize-y rounded-lg border border-control-border bg-inset px-3 py-2.5 font-mono text-base leading-6 text-foreground placeholder:text-muted-foreground sm:text-sm';
export const panel = 'min-w-0 rounded-2xl border border-border bg-card p-4 sm:p-5';
