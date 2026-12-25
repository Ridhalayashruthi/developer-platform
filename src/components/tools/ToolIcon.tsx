import {
  ArrowLeftRight, Braces, BriefcaseBusiness, Calculator, Clock3, FilePenLine,
  Fingerprint, KeyRound, Link2, LockKeyhole, Network, Palette, Regex, Table2, TrendingUp, Wrench, ShieldCheck, ClipboardList,
} from "lucide-react";

const icons = {
  "/tools/pdf-signer": FilePenLine,
  "/tools/json-formatter": Braces,
  "/tools/api-contract-checker": ArrowLeftRight,
  "/tools/bug-report-studio": ClipboardList,
  "/tools/payload-redactor": ShieldCheck,
  "/tools/jwt-decoder": KeyRound,
  "/tools/uuid-generator": Fingerprint,
  "/tools/base64-encoder": ArrowLeftRight,
  "/tools/color-picker": Palette,
  "/tools/regex-tester": Regex,
  "/tools/password-generator": LockKeyhole,
  "/tools/timestamp-converter": Clock3,
  "/tools/subnet-calculator": Network,
  "/tools/url-encoder-decoder": Link2,
  "/tools/json-to-csv": Table2,
  "/tools/ctc-calculator": Calculator,
  "/tools/freelance-rate-calculator": BriefcaseBusiness,
  "/tools/salary-hike-calculator": TrendingUp,
};

export default function ToolIcon({ href }: { href: string }) {
  const Icon = icons[href as keyof typeof icons] ?? Wrench;
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-soft/65 text-brand" aria-hidden="true">
      <Icon className="size-[19px]" strokeWidth={1.7} />
    </span>
  );
}
