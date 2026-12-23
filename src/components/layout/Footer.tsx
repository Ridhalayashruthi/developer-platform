import Link from "next/link";
import Container from "@/components/common/Container";
import { SITE_INFO_PAGES } from "@/components/site-info/siteInfo";

export default function Footer() {
  return (
    <footer className="border-t border-border/80 bg-chrome mt-20 py-12 text-sm text-muted-foreground">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 pb-10 border-b border-border/80">
          <div className="space-y-3">
            <p className="text-base font-bold text-foreground">RidhaStack</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              A privacy-minded developer workbench, from everyday coding tasks to career decisions.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
              Popular Tools
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/tools/json-formatter" className="hover:text-brand transition">
                  JSON Formatter &amp; Validator
                </Link>
              </li>
              <li>
                <Link href="/tools/bug-report-studio" className="hover:text-brand transition">Bug Report Studio</Link>
              </li>
              <li>
                <Link href="/tools/payload-redactor" className="hover:text-brand transition">
                  JSON Payload Redactor
                </Link>
              </li>
              <li>
                <Link href="/tools/jwt-decoder" className="hover:text-brand transition">
                  JWT Token Decoder
                </Link>
              </li>
              <li>
                <Link href="/tools/uuid-generator" className="hover:text-brand transition">
                  UUID v4 Generator
                </Link>
              </li>
              <li>
                <Link href="/tools/regex-tester" className="hover:text-brand transition">
                  Regex Tester
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
              Learn &amp; Prepare
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/interview" className="hover:text-brand transition">
                  Interview Practice
                </Link>
              </li>
              <li>
                <Link href="/interview/sprint" className="hover:text-brand transition">Interview Sprint</Link>
              </li>
              <li>
                <Link href="/roadmaps" className="hover:text-brand transition">
                  Developer Career Roadmaps
                </Link>
              </li>
              <li>
                <Link href="/ai" className="hover:text-brand transition">
                  AI Prompt &amp; Token Estimator
                </Link>
              </li>
              <li>
                <Link href="/tools" className="hover:text-brand transition">
                  All Developer Tools
                </Link>
              </li>
            </ul>
          </div>

          <nav className="space-y-2.5" aria-label="Company and Legal footer">
            <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
              Company &amp; Legal
            </p>
            <ul className="space-y-2 text-xs">
              {SITE_INFO_PAGES.map(({ href, label }) => (
                <li key={href}><Link href={href} className="hover:text-brand transition">{label}</Link></li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} RidhaStack. All rights reserved.</p>
          <p>Browser utilities process tool inputs locally.</p>
        </div>
      </Container>
    </footer>
  );
}
