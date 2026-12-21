import InterviewPreparation from "@/features/interview/InterviewPreparation";

const site = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '') || 'https://devtoolkit-hub.vercel.app';

export const metadata = {
  title: "Frontend Interview Questions & Sample Answers",
  description:
    "Practise frontend interview questions for JavaScript, React, TypeScript, HTML and CSS. Browse sample answers and follow-up questions by topic.",
  alternates: { canonical: `${site}/interview` },
};

export default function InterviewPage() {
  return <InterviewPreparation />;
}
