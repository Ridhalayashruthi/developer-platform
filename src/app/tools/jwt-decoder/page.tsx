import ToolPageShell from "@/components/tools/ToolPageShell";
import JwtDecoder from "@/features/tools/jwt-decoder/JwtDecoder";
import ToolGuide from "@/components/tools/ToolGuide";
import { TOOL_GUIDES } from "@/constants/toolGuides";

export const metadata = {
  title: "JWT Decoder | Inspect JSON Web Token Header & Claims Locally",
  description:
    "Decode and inspect JWT headers, payload claims, and expiration timestamps 100% locally in your browser without sending tokens to a server.",
};

export default function JwtDecoderPage() {
  return (
    <ToolPageShell href="/tools/jwt-decoder" title="JWT Decoder" description="Inspect token headers and claims locally. Decoding does not verify the signature or prove that the token is trustworthy.">
      <JwtDecoder />
      <ToolGuide {...TOOL_GUIDES["jwt-decoder"]} />
    </ToolPageShell>
  );
}