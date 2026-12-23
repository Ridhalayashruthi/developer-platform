import Link from 'next/link';
import Container from '@/components/common/Container';
import InterviewSprint from '@/features/interview/InterviewSprint';

export const metadata = { title: 'Interview Sprint | Five-question self-guided practice', description: 'Practice up to five curated engineering questions, reveal worked answers, self-rate, and create a personal review plan. No AI scoring or sign-up.' };
export default function InterviewSprintPage() {
  return <Container><div className="py-8 sm:py-12">
    <header className="mx-auto mb-6 max-w-3xl">
      <Link href="/interview" className="inline-flex min-h-11 items-center font-semibold text-sm text-brand hover:underline">← Back to interview question bank</Link>
      <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-brand">Career Studio</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">Interview Sprint</h1>
      <p className="mt-2 text-base leading-7 text-subtle">A focused practice session that turns your own answer review into a next-step plan.</p>
    </header>
    <InterviewSprint />
  </div></Container>;
}
