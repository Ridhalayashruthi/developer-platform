import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/common/Container";
import PdfSignerClientWrapper from "@/features/tools/pdf-signer/PdfSignerClientWrapper";

export const metadata: Metadata = {
  title: "Sign a PDF Online Without Uploading | DevDocuSign",
  description:
    "Sign PDF contracts, offer letters, and forms 100% locally in your browser with zero file uploads, no watermarks, and instant date stamps.",
};

export default function PdfSignerPage() {
  return (
    <div className="py-14">
      <Container>
        <div className="max-w-5xl mx-auto space-y-12">
          <div className="space-y-3">
            <div className="text-xs text-muted-foreground">
              <Link href="/tools" className="hover:text-brand">
                Tools
              </Link>{" "}
              / <span className="text-foreground">DevDocuSign (PDF Signer)</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
              Sign a PDF Online Without Uploading
            </h1>
            <p className="text-muted-foreground max-w-3xl leading-relaxed">
              Draw or type a crisp signature, position and resize it across any
              page of your PDF, add an optional date stamp, and export a clean,
              watermark-free PDF—without ever uploading documents to a server.
            </p>
          </div>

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
        </div>
      </Container>
    </div>
  );
}