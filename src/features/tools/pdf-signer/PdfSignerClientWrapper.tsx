"use client";

import dynamic from "next/dynamic";

const PdfSignerTool = dynamic(() => import("./PdfSignerTool"), {
  ssr: false,
  loading: () => (
    <div className="min-h-80 rounded-2xl border border-border bg-card/60 flex items-center justify-center text-sm text-muted-foreground">
      Loading DevDocuSign workspace...
    </div>
  ),
});

export default function PdfSignerClientWrapper() {
  return <PdfSignerTool />;
}