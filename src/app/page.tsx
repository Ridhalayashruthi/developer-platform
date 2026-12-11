import Link from "next/link";
import Container from "@/components/common/Container";
import { Card } from "@/components/ui/card";
import { tools } from "@/constants/tools";
import { ArrowRight, Sparkles, ShieldCheck, Zap } from "lucide-react";

export default function HomePage() {
  const devTools = tools.filter((t) => t.category === "dev");
  const financeTools = tools.filter((t) => t.category === "finance");

  return (
    <div className="pb-12">
      {/* Hero Section */}
      <section className="home-hero border-b border-border py-12 sm:py-20">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center lg:gap-12">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-medium text-brand">
                <Sparkles className="w-3.5 h-3.5" />
                Browser tools with local processing
              </div>

              <h1 className="mt-5 text-4xl sm:text-5xl font-bold tracking-tight text-foreground leading-tight">
                Fast, Private{" "}
                <span className="text-brand">Developer Tools</span> &amp;{" "}
                <span className="text-success">Salary Calculators</span>
              </h1>

              <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
                Sign PDFs locally with DevDocuSign, inspect JWTs, format JSON,
                convert Unix timestamps, and calculate take-home salary or
                freelance rates—all running privately in your browser.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/tools"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition"
                >
                  Explore all tools
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <Link
                  href="/tools/pdf-signer"
                  className="inline-flex items-center gap-2 rounded-xl border border-control-border bg-card px-5 py-3 text-sm font-semibold text-foreground hover:border-violet-500 hover:text-foreground transition"
                >
                  Sign a PDF
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap gap-6 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-success" />
                  PDF files stay on your device
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-brand" />
                  No signup or paywall required
                </span>
              </div>
            </div>
            <nav aria-labelledby="shortcut-heading" className="rounded-3xl border border-border bg-card p-4 shadow-xl shadow-brand/5 sm:p-5">
              <h2 id="shortcut-heading" className="px-1 text-sm font-semibold text-brand">Start here</h2>
              <ul className="mt-3 grid gap-2">
                {[
                  { href: "/tools/pdf-signer", title: "Sign a PDF", description: "Place a signature and export your document." },
                  { href: "/tools/json-formatter", title: "Format JSON", description: "Validate and tidy a response or payload." },
                  { href: "/tools/ctc-calculator", title: "Estimate take-home pay", description: "See how an Indian CTC translates to monthly pay." },
                ].map(({ href, title, description }) => (
                  <li key={href}>
                    <Link href={href} className="group flex min-h-14 items-center justify-between gap-3 rounded-xl border border-border bg-inset/70 px-4 py-3 transition-colors hover:border-ring hover:bg-brand-soft/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-foreground">{title}</span>
                        <span className="mt-1 block text-xs leading-5 text-subtle">{description}</span>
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

      {/* Featured DevDocuSign Banner */}
      <section className="pt-12">
        <Container>
          <Card className="rounded-2xl border border-violet-500/40 bg-gradient-to-r from-card via-card to-brand-soft/30 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div>
              <span className="inline-block rounded-md bg-violet-500/20 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand">
                Featured Flagship Tool • DevDocuSign
              </span>
              <h2 className="mt-2 text-2xl font-bold text-foreground">
                ✍️ Sign &amp; Export Multi-Page PDFs Locally
              </h2>
              <p className="mt-1.5 text-sm text-subtle max-w-2xl">
                Draw, type, or upload your signature, drag and resize across any
                page, and download a flattened signed PDF with zero server
                uploads.
              </p>
            </div>

            <Link
              href="/tools/pdf-signer"
              className="shrink-0 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary-hover transition"
            >
              Launch DevDocuSign
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Card>
        </Container>
      </section>

      <section className="pt-6" aria-labelledby="interview-practice-link">
        <Container>
          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-card/55 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
            <div className="space-y-1">
              <h2 id="interview-practice-link" className="font-semibold text-foreground">Preparing for a developer interview?</h2>
              <p className="text-sm text-subtle">Browse the question bank or request practice for a specific role, topic, and level.</p>
            </div>
            <Link href="/interview" className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-violet-500/40 px-4 py-3 text-sm font-semibold text-brand hover:bg-violet-500/10">
              Practice interview questions <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </Container>
      </section>

      {/* Developer Utilities */}
      <section className="pt-14">
        <Container>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Developer Utilities
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Essential everyday browser tools for encoding, formatting, and
                security.
              </p>
            </div>
            <Link
              href="/tools"
              className="text-xs font-medium text-brand hover:text-brand"
            >
              View all →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {devTools.map((tool) => (
              <Link key={tool.href} href={tool.href} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                <Card className="h-full rounded-2xl border border-border bg-card/90 p-6 flex flex-col justify-between transition group-hover:border-violet-500/70 group-hover:bg-card">
                  <div>
                    <span aria-hidden="true" className="text-3xl">{tool.icon}</span>
                    <h3 className="mt-4 text-lg font-semibold text-foreground group-hover:text-brand transition">
                      {tool.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/80 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">100% Client-Side</span>
                    <span className="font-medium text-brand group-hover:translate-x-0.5 transition-transform">
                      Open Tool →
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Developer Salary & Finance Calculators (3 Cards - 1x3 Row) */}
      <section className="pt-14">
        <Container>
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Salary &amp; Freelance Calculators
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                Plan job offers, estimate Indian New Regime in-hand pay, and set
                sustainable freelance rates.
              </p>
            </div>
            <Link
              href="/tools"
              className="text-xs font-medium text-success hover:text-success"
            >
              Open calculators →
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {financeTools.map((tool) => (
              <Link key={tool.href} href={tool.href} className="group block rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring">
                <Card className="h-full rounded-2xl border border-border bg-card/90 p-6 flex flex-col justify-between transition group-hover:border-emerald-500/70 group-hover:bg-card">
                  <div>
                    <span aria-hidden="true" className="text-3xl">{tool.icon}</span>
                    <h3 className="mt-4 text-lg font-semibold text-foreground group-hover:text-success transition">
                      {tool.title}
                    </h3>
                    <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                      {tool.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border/80 flex items-center justify-between text-xs">
                    <span className="text-muted-foreground">100% Client-Side</span>
                    <span className="font-medium text-success group-hover:translate-x-0.5 transition-transform">
                      Open Tool →
                    </span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}