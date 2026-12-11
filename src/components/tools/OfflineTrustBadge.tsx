import { ShieldCheck } from "lucide-react";

export default function BrowserProcessingNote() {
  return (
    <p className="inline-flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground">
      <ShieldCheck aria-hidden="true" className="size-3.5 shrink-0 text-brand" />
      Runs in your browser
    </p>
  );
}
