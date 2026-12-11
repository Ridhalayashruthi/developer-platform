import type { ReactNode } from "react";
import Container from "@/components/common/Container";
import ToolIcon from "@/components/tools/ToolIcon";

export function ToolPageHeader({ href, title, description }: { href: string; title: string; description: string }) {
  return (
    <header className="min-w-0">
      <div className="flex items-center gap-3">
        <ToolIcon href={href} />
        <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">{title}</h1>
      </div>
      <p className="mt-2 max-w-3xl text-base leading-7 text-subtle">{description}</p>
    </header>
  );
}

export default function ToolPageShell({ href, title, description, children }: { href: string; title: string; description: string; children: ReactNode }) {
  return (
    <Container>
      <div className="mx-auto max-w-5xl space-y-4 pb-8 pt-2 sm:space-y-5 sm:pb-12 sm:pt-3">
        <ToolPageHeader href={href} title={title} description={description} />
        {children}
      </div>
    </Container>
  );
}
