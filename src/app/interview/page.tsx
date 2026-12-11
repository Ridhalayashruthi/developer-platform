import Link from 'next/link';
import { ArrowRight, Braces } from 'lucide-react';
import Container from '@/components/common/Container';
import { EFFECT_GUIDE_PATH } from '@/features/coding-fixes/effectLoop';
import InterviewPreparation from "@/features/interview/InterviewPreparation";

export const metadata = {
  title: "Frontend Developer Interview Practice | HTML, CSS, React & CI/CD",
  description:
    "Practice HTML, CSS, JavaScript, React, testing, CI/CD, Docker, and Kubernetes with sample answers and follow-up questions.",
};

export default function InterviewPage() {
  return (
    <>
      <InterviewPreparation />
      <Container className="pb-3">
        <aside aria-label="Related coding guide" className="mx-auto flex max-w-5xl flex-wrap items-center gap-3 rounded-2xl border border-border bg-card p-4 sm:gap-4 sm:p-5">
          <Braces aria-hidden="true" className="size-5 shrink-0 text-brand" />
          <div className="min-w-0 flex-1 basis-52">
            <p className="font-semibold">Fix a React useEffect infinite loop</p>
            <p className="mt-1 text-sm text-subtle">Try four code variants and see which one actually fixes the loop.</p>
          </div>
          <Link href={EFFECT_GUIDE_PATH} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">Open the React guide <ArrowRight aria-hidden="true" className="size-4" /></Link>
        </aside>
      </Container>
    </>
  );
}
