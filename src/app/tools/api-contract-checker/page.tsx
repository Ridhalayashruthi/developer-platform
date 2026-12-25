import ToolPageShell from "@/components/tools/ToolPageShell";
import ContractChecker from "@/features/tools/api-contract-checker/ContractChecker";
import Link from "next/link";
export const metadata = { title:"API Contract Checker | Compare JSON Response Shapes",description:"Compare two JSON API examples locally to spot missing fields, changed types and inconsistent array item fields before a frontend release." };
export default function Page() {
 return <ToolPageShell href="/tools/api-contract-checker" title="API Contract Checker" description="Find changes in API response structure before they surprise your frontend. No account or API connection required.">
  <ContractChecker/>
  <aside className="rounded-xl border border-border bg-card p-4 sm:p-6 text-sm leading-6 text-subtle"><h2 className="text-base font-semibold text-foreground">When to use it</h2><p className="mt-2">Use test responses from two API versions. The checker compares field paths, types, and presence across observed array items. It ignores ordinary value changes, cannot infer a full schema, and treats empty arrays as uncertain. For a shareable payload instead, use the <Link href="/tools/payload-redactor" className="font-semibold text-brand underline">JSON Payload Redactor</Link>.</p></aside>
 </ToolPageShell>;
}
