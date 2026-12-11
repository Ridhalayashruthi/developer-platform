import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowLeft, ArrowUpRight } from 'lucide-react';
import Container from '@/components/common/Container';
import EffectLoopLab from '@/features/coding-fixes/EffectLoopLab';

export const metadata: Metadata = {
  title: 'React useEffect Infinite Loop: Why It Happens and How to Fix It',
  description: 'Debug a React useEffect infinite loop with an interactive example. Compare a changing dependency, stale results, and filtering during render.',
};

const section = 'rounded-2xl border border-border bg-card p-4 sm:p-6';
const link = 'font-semibold text-brand underline underline-offset-4';
const heading = 'text-xl font-semibold text-foreground sm:text-2xl';

export default function EffectLoopGuide() {
  return (
    <Container className="py-6 text-foreground sm:py-9">
      <article className="mx-auto max-w-6xl space-y-5 sm:space-y-6">
        <Link href="/interview" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-sm font-semibold text-brand hover:underline"><ArrowLeft aria-hidden="true" className="size-4" /> Interview Practice</Link>
        <header className={section}>
          <p className="text-xs font-semibold uppercase tracking-wider text-brand">Coding fixes · React</p>
          <h1 className="mt-2 max-w-4xl text-3xl font-bold tracking-tight sm:text-4xl">How to fix a React useEffect infinite loop</h1>
          <p className="mt-3 max-w-3xl leading-relaxed text-subtle">If your Effect updates state and that update changes one of its dependencies, the Effect can keep running. In this searchable course list, the fix is to calculate the filtered list during render rather than saving it in another state variable.</p>
          <a href="#try-it" className="mt-3 inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">Try the example <ArrowDown aria-hidden="true" className="size-4" /></a>
        </header>

        <EffectLoopLab />

        <div className="grid gap-4 lg:grid-cols-2">
          <section className={section} aria-labelledby="why-loop">
            <h2 id="why-loop" className={heading}>Why this Effect keeps running</h2>
            <ol className="mt-3 list-decimal space-y-2 pl-5 leading-relaxed text-subtle">
              <li>The component renders and the Effect filters the course list.</li>
              <li><code>filter()</code> returns a new array, even if it contains the same courses. <code>setVisible</code> stores that array and schedules another render.</li>
              <li>React compares dependencies by <code>Object.is</code>. The new <code>visible</code> array is a different reference, so the Effect runs again.</li>
            </ol>
          </section>
          <section className={section} aria-labelledby="choose-fix">
            <h2 id="choose-fix" className={heading}>What to change</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed text-subtle">
              <li><strong className="text-foreground">Skip the Effect for derived values.</strong> Filter from the current <code>items</code> and <code>query</code> while rendering. The list then updates as either input changes.</li>
              <li><strong className="text-foreground">If you actually need an Effect,</strong> keep all reactive inputs it reads in the dependency list. Here, <code>[items, query]</code> stops this loop when <code>items</code> stays stable, but still adds a state update and a render.</li>
              <li><strong className="text-foreground">Don’t use <code>[]</code> to hide the problem.</strong> It won’t use the new query when someone searches.</li>
            </ul>
          </section>
        </div>

        <section className={section} aria-labelledby="real-app">
          <h2 id="real-app" className={heading}>What to check in your own code</h2>
          <p className="mt-2 leading-relaxed text-subtle">Start with the state setter inside the Effect. Does the next render change any dependency? Look for arrays, objects, or functions created during render, including props a parent recreates. Keep the dependency lint warning enabled instead of bypassing it.</p>
          <p className="mt-2 leading-relaxed text-subtle">Seeing setup run twice in development isn’t by itself an infinite loop. React Strict Mode can run an extra setup and cleanup on mount. The simulator leaves that development-only check out so it can show just the dependency behavior.</p>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            <li><a className={link + ' inline-flex min-h-11 items-center gap-1'} href="https://react.dev/reference/react/useEffect#my-effect-keeps-re-running-in-an-infinite-cycle">React’s Effect troubleshooting <ArrowUpRight aria-hidden="true" className="size-4" /></a></li>
            <li><a className={link + ' inline-flex min-h-11 items-center gap-1'} href="https://react.dev/learn/you-might-not-need-an-effect">When you don’t need an Effect <ArrowUpRight aria-hidden="true" className="size-4" /></a></li>
          </ul>
        </section>
      </article>
    </Container>
  );
}
