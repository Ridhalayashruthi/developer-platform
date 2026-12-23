import Link from "next/link";
import { ArrowRight, ShieldCheck, Braces, FilePenLine, GraduationCap, TrendingUp, Sparkles } from "lucide-react";
import Container from "@/components/common/Container";
import ToolIcon from "@/components/tools/ToolIcon";
import { tools } from "@/constants/tools";

const workflows = [
  {
    label: "01 / Debug & protect",
    title: "Make a bug easier to reproduce",
    description: "Turn reproduction steps, expected and actual results, and a redacted API example into an issue report.",
    icon: Braces,
    href: "/tools/bug-report-studio",
    action: "Create a bug report",
    secondary: { href: "/tools/payload-redactor", label: "Mask sensitive JSON" },
  },
  {
    label: "02 / Handle paperwork",
    title: "Sign documents on your device",
    description: "Draw or type a signature, position it across multiple pages, and download your PDF without uploading the file.",
    icon: FilePenLine,
    href: "/tools/pdf-signer",
    action: "Sign a PDF",
    secondary: { href: "/tools", label: "Explore browser tools" },
  },
  {
    label: "03 / Grow your career",
    title: "Prepare for the next engineering role",
    description: "Run a focused five-question interview sprint, self-rate your answers, and create a review plan.",
    icon: GraduationCap,
    href: "/interview/sprint",
    action: "Start interview sprint",
    secondary: { href: "/roadmaps", label: "View roadmaps" },
  },
  {
    label: "04 / Make a decision",
    title: "Know what a job offer is worth",
    description: "Estimate take-home pay, explore an offer's salary hike, or calculate a freelance rate based on your goals.",
    icon: TrendingUp,
    href: "/tools/ctc-calculator",
    action: "Estimate take-home pay",
    secondary: { href: "/tools/salary-hike-calculator", label: "Compare offers" },
  },
] as const;

const groups = [
  { id: "dev", title: "Developer tools", description: "Format data, sign documents, and handle everyday developer tasks." },
  { id: "finance", title: "Salary & freelance calculators", description: "Estimate take-home pay, compare offers, or set a freelance rate." },
] as const;

export default function HomePage() {
  return (
    <div className="pb-12">
      <section className="relative overflow-hidden border-b border-border bg-card/80 py-10 sm:py-14 lg:py-16" aria-labelledby="home-heading">
        <Container>
          <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
            <div className="max-w-xl">
              <p className="inline-flex items-center gap-2 rounded-full border border-border bg-brand-soft/60 px-3 py-1.5 text-xs font-semibold uppercase tracking-wide text-brand">
                <Sparkles aria-hidden="true" className="size-3.5" /> Your everyday developer work kit
              </p>
              <h1 id="home-heading" className="mt-5 text-[clamp(2.3rem,5.3vw,4.15rem)] leading-[1.03] font-semibold tracking-[-0.055em] text-foreground">
                Work smarter.<br /><span className="text-brand">Build better.</span>
              </h1>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-subtle sm:text-lg">
                Grow your skills with a practical workspace for developer utilities, clear bug reports, technical interviews and career decisions. Browser tools keep your inputs on your device.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="/tools/bug-report-studio" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover">
                  Build a bug report <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link href="/tools" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-control-border bg-card px-4 py-2.5 text-sm font-semibold text-foreground hover:bg-secondary">
                  Browse all tools
                </Link>
              </div>
              <p className="mt-5 flex items-start gap-2 text-sm leading-6 text-muted-foreground">
                <ShieldCheck aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand" /> Browser utilities process inputs locally. Interview search sends the query to the site; production analytics may record visits.
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-border bg-background p-4 shadow-sm sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-foreground">From a bug to a reviewable report</p>
                <span className="shrink-0 rounded-full bg-success-soft px-2.5 py-1 text-xs font-semibold text-success">New</span>
              </div>
              <p className="mt-1 text-xs leading-5 text-muted-foreground">Bug Report Studio · fictional example</p>
              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-border bg-card p-3 sm:p-4">
                  <p className="text-xs font-medium text-muted-foreground">ISSUE</p>
                  <p className="mt-2 text-base font-semibold text-foreground">Order page shows a blank status badge</p>
                  <p className="mt-2 text-sm leading-6 text-subtle"><strong>Reproduce:</strong> Open an existing order, refresh the details page, look at the status badge.</p>
                  <p className="mt-1 text-sm leading-6 text-subtle"><strong>Expected:</strong> Ready. <strong>Actual:</strong> Badge is blank.</p>
                </div>
                <div className="flex items-center gap-2 px-1 text-xs font-semibold text-brand"><ShieldCheck aria-hidden="true" className="size-4" /> Include only a reviewed redacted example</div>
                <div className="rounded-xl border border-border bg-card p-3 sm:p-4">
                  <p className="text-xs font-medium text-muted-foreground">REDACTED JSON · REVIEW BEFORE SHARING</p>
                  <pre className="mt-2 whitespace-pre-wrap break-all font-mono text-xs leading-6 text-foreground">{'{\n  "status": "ready",\n  "orderId": 9007199254740993,\n  "email": "[REDACTED]",\n  "accessToken": "[REDACTED]"\n}'}</pre>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="pt-10 sm:pt-14" aria-labelledby="workflows-heading">
        <Container>
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-brand">Start with your task</p>
            <h2 id="workflows-heading" className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Pick up where the work starts.</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">Choose what you want to accomplish. Each workflow takes you straight to the tools that help.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {workflows.map(({ label, title, description, icon: Icon, href, action, secondary }) => (
              <article key={label} className="flex flex-col rounded-2xl border border-border bg-card p-5 sm:p-6">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand"><Icon aria-hidden="true" className="size-5" /></span>
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">{label}</p>
                </div>
                <h3 className="mt-4 text-xl font-semibold tracking-tight text-foreground">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-subtle">{description}</p>
                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <Link href={href} className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-brand-soft/65 px-3 text-sm font-semibold text-brand hover:bg-secondary">{action}<ArrowRight aria-hidden="true" className="size-4" /></Link>
                  <Link href={secondary.href} className="inline-flex min-h-11 items-center text-sm font-medium text-subtle hover:text-brand hover:underline">{secondary.label}</Link>
                </div>
              </article>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card p-4 sm:px-6">
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-foreground">Plan an AI prompt before you send it</h3>
              <p className="mt-1 text-sm text-muted-foreground">Use the prompt library and approximate token budget to plan your work.</p>
            </div>
            <Link href="/ai" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand hover:underline">Open AI workspace <ArrowRight className="size-4" aria-hidden="true" /></Link>
          </div>
        </Container>
      </section>

      {groups.map(({ id, title, description }) => (
        <section key={id} className="pt-10 sm:pt-12" aria-labelledby={`home-tools-${id}`}>
          <Container>
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 id={`home-tools-${id}`} className="text-2xl font-semibold tracking-tight text-foreground">{title}</h2>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {tools.filter((tool) => tool.category === id).map((tool) => (
                <li key={tool.href} className="min-w-0">
                  <Link href={tool.href} className="group flex h-full items-start gap-3 rounded-xl border border-border bg-card p-4 transition-colors hover:border-ring">
                    <ToolIcon href={tool.href} />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold leading-snug text-foreground group-hover:text-brand">{tool.title}</span>
                      <span className="mt-1.5 block text-sm leading-6 text-muted-foreground">{tool.description}</span>
                    </span>
                    <ArrowRight aria-hidden="true" className="mt-1 size-4 shrink-0 text-brand" />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ))}
    </div>
  );
}
