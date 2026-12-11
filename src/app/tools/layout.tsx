import type { ReactNode } from "react";
import Container from "@/components/common/Container";
import AllToolsLink from "@/components/tools/AllToolsLink";
import OfflineTrustBadge from "@/components/tools/OfflineTrustBadge";

export default function ToolsLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="pt-6">
        <Container>
          <div className="max-w-5xl mx-auto">
            <AllToolsLink />
            <OfflineTrustBadge />
          </div>
        </Container>
      </div>
      {children}
    </>
  );
}
