import Link from "next/link";
import Container from "@/components/common/Container";
import InterviewPreparation from "@/features/interview/InterviewPreparation";

const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://devtoolkit-hub.vercel.app';

export const metadata = {
  title: "Frontend Interview Questions & Sample Answers",
  description:
    "Practise frontend interview questions for JavaScript, React, TypeScript, HTML and CSS. Browse sample answers and follow-up questions by topic.",
  alternates: { canonical: `${site}/interview` },
};

export default function InterviewPage() {
  return <>
    <Container><div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
      <div><p className="font-semibold">Want a guided practice session?</p><p className="mt-1 text-sm text-subtle">Try up to five questions and build a personal review plan.</p></div>
      <Link href="/interview/sprint" className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary-hover">Start interview sprint</Link>
    </div></Container>
    <InterviewPreparation />
  </>;
}
