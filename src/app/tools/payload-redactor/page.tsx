import Link from "next/link";
import ToolPageShell from "@/components/tools/ToolPageShell";
import PayloadRedactor from "@/features/tools/payload-redactor/PayloadRedactor";
import ToolGuide from "@/components/tools/ToolGuide";

export const metadata = {
  title: "JSON Payload Redactor | Mask Sensitive Fields Before Sharing",
  description: "Mask selected JSON fields before sharing API responses and bug reports. Process locally, preserve exact numbers, review nested keys and download redacted JSON.",
};

export default function PayloadRedactorPage() {
  return (
    <ToolPageShell href="/tools/payload-redactor" title="JSON Payload Redactor" description="Prepare a reviewable API example or bug report by masking selected field values locally, including nested objects and arrays.">
      <PayloadRedactor />
      <p className="text-sm leading-6 text-subtle">Need to inspect your result first? <Link href="/tools/json-formatter" className="font-semibold text-brand underline underline-offset-4">Open the JSON formatter</Link>.</p>
      <ToolGuide title="Make debugging examples easier to share" overview="When reporting a frontend or API issue, keep the useful structure and remove the values under known sensitive fields. This tool masks matching field values locally instead of rounding identifiers or converting the payload through JavaScript number serialization."
        steps={["Paste a test JSON payload or load the fictional example.", "Review and customize the comma-separated field names for your own API.", "Mask the fields and inspect every remaining value and key before sharing.", "Copy or download the redacted JSON for your report or test fixture."]}
        useCases={["Prepare a reviewable example for an issue tracker without copying authentication fields.", "Create a sanitized API response for documentation or a frontend test.", "Mask contact details and session tokens in structured application logs."]}
        faqs={[{question:"Does this automatically find every secret?",answer:"No. It masks fields with matching names. Sensitive strings, identifiers, nested data in unmatched keys, and private information in field names may remain. Always review the output manually."},{question:"Does it keep long numbers unchanged?",answer:"Non-matching raw JSON values retain their exact spelling, including large integers and exponent notation."},{question:"Is the payload sent to a server?",answer:"The redaction and formatting operate on your device. Site analytics may record your page visit, but the tool does not transmit your input or result."}]} />
    </ToolPageShell>
  );
}
