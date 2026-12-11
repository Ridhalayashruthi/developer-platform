import Link from "next/link";
import { ArrowRight, ShieldCheck } from "lucide-react";
import Container from "@/components/common/Container";
import ToolIcon from "@/components/tools/ToolIcon";
import { tools } from "@/constants/tools";

const shortcuts = [
  { href: "/tools/pdf-signer", title: "Sign a PDF", description: "Add a signature without uploading your file." },
  { href: "/tools/json-formatter", title: "Format JSON", description: "Clean up, validate, or minify a payload." },
  { href: "/tools/ctc-calculator", title: "Estimate take-home pay", description: "Turn an annual CTC into a monthly estimate." },
];

const groups = [
  { id: "dev", title: "Developer tools", description: "Format data, sign documents, and handle everyday developer tasks." },
  { id: "finance", title: "Salary & freelance calculators", description: "Estimate take-home pay, compare offers, or set a freelance rate." },
] as const;

export default function HomePage() {
  return (
    <div className="pb-12">
      <section className="border-b border-border bg-card/65 py-12 sm:py-16 lg:py-20" aria-labelledby="home-heading">
        <Container>
          <div className="grid items-center gap-9 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-16">
            <div className="max-w-xl">
              <p className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-brand uppercase">
                <span aria-hidden="true" className="h-px w-5 bg-brand" /> Free browser toolkit
              </p>
              <h1 id="home-heading" className="mt-4 text-[clamp(2rem,5.3vw,3.75rem)] leading-[1.05] font-semibold tracking-[-0.045em] text-foreground">
                <span className="block">Developer tools</span>
                <span className="block">&amp; salary calculators</span>
              </h1>
              <p className="mt-5 max-w-md text-base leading-relaxed text-muted-foreground sm:text-lg">
                Sign PDFs, format JSON, and estimate your take-home pay. No uploads or account needed for these tools.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link href="/tools" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary-hover">
                  Browse all tools <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
                <Link href="/interview" className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-sm font-semibold text-subtle transition-colors hover:text-brand hover:underline">
                  Practice interviews
                </Link>
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
                <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-brand" /> PDF files stay on your device
              </p>
            </div>

            <nav aria-labelledby="shortcut-heading" className="rounded-2xl border border-border bg-card p-4 sm:p-5">
              <h2 id="shortcut-heading" className="px-2 py-1 text-sm font-semibold text-foreground">Quick access</h2>
              <ul className="mt-2 divide-y divide-border">
                {shortcuts.map(({ href, title, description }) => (
                  <li key={href} className="py-1.5">
                    <Link href={href} className="flex min-h-14 items-center gap-3 rounded-lg p-2 transition-colors hover:bg-secondary/70">
                      <ToolIcon href={href} />
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-semibold text-foreground">{title}</span>
                        <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{description}</span>
                      </span>
                      <ArrowRight aria-hidden="true" className="size-4 shrink-0 text-brand" />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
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
