'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { findInlineAnswers, INLINE_ANSWERS, type InlineAnswer } from './inlineAnswers';

const STARTERS = ['react-memo-hooks', 'js-closures', 'js-event-loop']
  .flatMap((id) => INLINE_ANSWERS.filter((answer) => answer.id === id));

function AnswerCard({ answer }: { answer: InlineAnswer }) {
  return (
    <details className="group min-w-0 rounded-xl border border-border bg-card">
      <summary className="flex min-h-12 cursor-pointer list-none items-center gap-3 rounded-xl p-3 sm:p-4 [&::-webkit-details-marker]:hidden">
        <span className="min-w-0 flex-1">
          <span className="block text-xs font-medium text-brand">{answer.topic}</span>
          <span className="mt-1 block wrap-break-word text-sm font-semibold leading-snug text-foreground sm:text-base">{answer.question}</span>
        </span>
        <span aria-hidden="true" className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-brand">
          <span className="hidden sm:inline sm:group-open:hidden">Show answer</span>
          <span className="hidden sm:group-open:inline">Hide answer</span>
          <ChevronDown aria-hidden="true" className="size-4 transition-transform group-open:rotate-180 motion-reduce:transition-none" />
        </span>
      </summary>
      <div className="space-y-3 border-t border-border p-3 sm:p-4">
        <p className="text-sm leading-6 text-subtle">{answer.answer}</p>
        <p className="text-xs font-semibold text-foreground">Code example</p>
        <pre tabIndex={0} aria-label="Code example" className="overflow-x-auto rounded-lg border border-border bg-inset p-3 text-xs leading-6 text-foreground focus-visible:outline-ring"><code>{answer.example}</code></pre>
        <p className="rounded-lg bg-brand-soft/45 px-3 py-2 text-sm leading-6 text-subtle">
          <strong className="text-foreground">Common interview mistake:</strong>{' '}{answer.mistake}
        </p>
      </div>
    </details>
  );
}

export default function InlinePracticeAnswers({ query }: { query: string }) {
  const [browseAll, setBrowseAll] = useState(false);
  const matches = query ? findInlineAnswers(query) : STARTERS;
  const results = browseAll ? (matches.length && query ? matches : INLINE_ANSWERS) : matches.slice(0, 4);
  const hasMore = query && matches.length ? matches.length > 4 : true;
  return (
    <section aria-labelledby="inline-practice-heading" className="mt-4 min-w-0 rounded-2xl border border-border bg-card/70 p-3 sm:p-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h3 id="inline-practice-heading" className="text-base font-semibold text-foreground">Practice answers</h3>
          <p className="mt-1 text-sm leading-6 text-subtle">
            Read original React and JavaScript answers, with code examples and common mistakes.
          </p>
        </div>
        <span className="rounded-lg bg-brand-soft/60 px-2.5 py-1 text-xs font-medium text-brand">Read on this site</span>
      </div>
      {query && <p className="mt-2 text-xs leading-5 text-subtle" role="status">
        {matches.length ? `${matches.length} ${matches.length === 1 ? 'answer matches' : 'answers match'} this topic.` : 'No on-site practice answer matches this topic yet.'}
        {' '}Matched by topic, not interview level.
      </p>}
      {!!results.length && <div className="mt-3 grid min-w-0 gap-2">
        {results.map((answer) => <AnswerCard key={answer.id} answer={answer} />)}
      </div>}
      {hasMore && (
        <button type="button" className="mt-2 min-h-11 rounded-lg px-2 text-sm font-semibold text-brand underline-offset-4 hover:underline" aria-expanded={browseAll} onClick={() => setBrowseAll((value) => !value)}>
          {browseAll ? (matches.length && query ? 'Show fewer matches' : 'Show fewer answers') : (matches.length && query ? 'Show all matching answers' : 'Browse all React and JavaScript answers')}
        </button>
      )}
    </section>
  );
}
