import Link from "next/link";

export default function Logo() {
  return (
    <Link
      href="/"
      className="text-xl sm:text-2xl font-bold tracking-tight text-foreground hover:text-brand transition"
    >
      DevToolkit <span className="text-brand">Hub</span>
    </Link>
  );
}