import Link from "next/link";
import Container from "@/components/common/Container";

export default function Footer() {
  return (
    <footer className="border-t border-border/80 bg-chrome mt-20 py-12 text-sm text-muted-foreground">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 pb-10 border-b border-border/80">
          <div className="space-y-3">
            <p className="text-base font-bold text-foreground">DevToolkit Hub</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Free, privacy-first browser utilities, senior engineering interview prep,
              and interactive career roadmaps for modern developers.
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

          <div className="space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-subtle">
              Company &amp; Legal
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <Link href="/about" className="hover:text-brand transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-brand transition">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-brand transition">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-brand transition">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} DevToolkit Hub. All rights reserved.</p>
          <p>Browser utilities process tool inputs locally.</p>
        </div>
      </Container>
    </footer>
  );
}