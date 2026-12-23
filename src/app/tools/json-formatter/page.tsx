import Link from "next/link";
import ToolPageShell from "@/components/tools/ToolPageShell";
import JsonFormatter from "@/features/tools/json-formatter/JsonFormatter";
import ToolGuide from "@/components/tools/ToolGuide";
import { TOOL_GUIDES } from "@/constants/toolGuides";

export const metadata = {
  title: "JSON Formatter & Validator | Free Online JSON Beautifier",
  description:
    "Format, validate, and minify JSON payloads 100% locally in your browser with zero server uploads.",
};

export default function JsonFormatterPage() {
  return (
    <ToolPageShell href="/tools/json-formatter" title="JSON Formatter & Validator" description="Format, validate, or minify a JSON payload directly in your browser.">
      <JsonFormatter />
      <p className="text-sm leading-6 text-subtle">Sharing a payload with another person? <Link href="/tools/payload-redactor" className="font-semibold text-brand underline underline-offset-4">Mask selected sensitive fields first</Link>.</p>
      <ToolGuide {...TOOL_GUIDES["json-formatter"]} />
    </ToolPageShell>
  );
}