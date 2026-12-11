import type { ReactNode } from "react";
import Container from "@/components/common/Container";
import AllToolsLink from "@/components/tools/AllToolsLink";

export default function ToolsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Container>
        <div className="mx-auto max-w-5xl"><AllToolsLink /></div>
      </Container>
      {children}
    </>
  );
}
