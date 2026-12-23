import ToolPageShell from '@/components/tools/ToolPageShell';
import BugReportStudio from '@/features/tools/bug-report-studio/BugReportStudio';
import ToolGuide from '@/components/tools/ToolGuide';

export const metadata = {
 title: 'Bug Report Studio | Create a Reproducible Issue Report',
 description: 'Write clear reproduction steps and expected versus actual results, optionally mask selected JSON fields, then copy or download a Markdown bug report locally.',
};
export default function BugReportPage() {
 return <ToolPageShell href="/tools/bug-report-studio" title="Bug Report Studio" description="Turn an unclear issue into a structured, reproducible report, with optional local JSON redaction.">
  <BugReportStudio />
  <ToolGuide title="From a problem to a reproducible issue" overview="A useful bug report states where the issue occurs, how to reproduce it, and what the actual result is. The studio creates a Markdown draft for your review without an issue-tracker account or uploading your inputs." steps={['Add the issue title, environment and reproduction steps.','Describe the expected and actual results.','If useful, attach a JSON example and choose fields to mask.','Review the entire report, then copy or download it.']} useCases={['Create a clear frontend QA report.','Share a minimal API example with teammates.','Write a reproducible issue for an open-source project.']} faqs={[{question:'Does it submit a GitHub or Jira issue?',answer:'No. It produces a local Markdown draft. You decide whether and where to share it.'},{question:'Does it detect every secret?',answer:'No. Only selected JSON field values are masked; the rest of the report needs human review.'}]}/>
 </ToolPageShell>;
}
