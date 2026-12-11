import type { Metadata } from "next";
import ToolPageShell from "@/components/tools/ToolPageShell";
import PdfSignerClientWrapper from "@/features/tools/pdf-signer/PdfSignerClientWrapper";

export const metadata: Metadata = {
  title: "Sign a PDF Online Without Uploading | DevDocuSign",
  description:
    "Sign PDF contracts, offer letters, and forms 100% locally in your browser with zero file uploads, no watermarks, and instant date stamps.",
};

export default function PdfSignerPage() {
  return (
    <ToolPageShell href="/tools/pdf-signer" title="Sign a PDF Online Without Uploading"
      description="Draw or type a signature, position it on your PDF, and download the signed file. Your document stays in your browser.">
          <PdfSignerClientWrapper />
          <section
            aria-labelledby="pdf-signer-guide"
            className="space-y-4 rounded-2xl border border-border bg-card p-6 text-card-foreground"
          >
            <h2 id="pdf-signer-guide" className="text-xl font-semibold">
              How to sign a PDF without uploading it
            </h2>
            <ol className="list-decimal space-y-2 pl-5">
              <li>Open a PDF from your device in the tool above.</li>
              <li>Draw, type, or choose an image of your signature.</li>
              <li>Place and resize the signature on the page. Add a date if you need one.</li>
              <li>Export the PDF and open the downloaded copy to check placement.</li>
            </ol>
            <p>
              Just trying it out?{" "}
              <a
                href="/samples/pdf-signing-practice.pdf"
                download
                className="font-medium underline underline-offset-4"
              >
                Download a two-page practice PDF
              </a>{" "}
              and open it in the signer. It contains no personal information.
            </p>
            <h3 className="font-semibold">What kind of signature does it add?</h3>
            <p>
              It adds a visible signature to the PDF, not a certificate-based
              digital signature. Check what format your recipient accepts before
              sending the document.
            </p>
          </section>
    </ToolPageShell>
  );
}
