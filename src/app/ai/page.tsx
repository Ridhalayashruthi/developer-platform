import type { Metadata } from 'next';
import Link from 'next/link';
import Container from '@/components/common/Container';
import AiWorkspace from '@/features/ai/AiWorkspace';
import { Braces } from 'lucide-react';

export const metadata: Metadata = {
  title: 'AI Token & Context Budget Planner',
  description: 'Estimate prompt tokens, plan room for instructions and output, and browse copyable developer prompts. Text stays in your browser.',
};

export default function AiHubPage() {
  return (
    <Container>
      <div className="mx-auto max-w-5xl space-y-6 py-8 sm:py-12">
        <header>
          <div className="flex items-center gap-3">
            <span className="rounded-lg bg-brand-soft p-2.5 text-brand"><Braces aria-hidden="true" className="size-5" /></span>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">AI Token &amp; Context Planner</h1>
          </div>
          <p className="mt-3 max-w-3xl text-base leading-7 text-subtle">Estimate how much room a prompt takes, reserve space for the answer, and find prompts you can adapt. Your text stays in this browser.</p>
        </header>
        <AiWorkspace />
        <section className="rounded-2xl border border-border bg-card p-4 sm:p-6" aria-labelledby="planner-guide">
          <h2 id="planner-guide" className="text-xl font-semibold">How to plan a prompt budget</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-6 text-subtle">
            <li>Use the context limit published for the model you plan to call. The presets are window sizes, not model recommendations.</li>
            <li>Reserve output tokens and use the extra context field for instructions, history, or tool definitions not in your pasted text.</li>
            <li>Keep a margin. Exact token counts vary by tokenizer, language, and formatting; a model may also have a separate maximum output limit.</li>
          </ol>
          <Link href="/tools/json-formatter" className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-brand underline underline-offset-4">Inspect a structured response with JSON Formatter</Link>
        </section>
      </div>
    </Container>
  );
}
