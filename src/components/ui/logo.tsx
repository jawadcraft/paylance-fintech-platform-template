import Link from "next/link";
import { cn } from "@/lib/utils";

export function LogoMark({
  className,
  tone = "accent",
}: {
  className?: string;
  tone?: "accent" | "ink";
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden
      className={cn("logo__mark", tone === "ink" && "logo__mark--ink", className)}
      fill="none"
    >
      <rect width="32" height="32" rx="9" className="logo__mark-tile" />
      <path
        d="M11 24V8h5.6a5.7 5.7 0 0 1 0 11.4H11"
        className="logo__mark-path"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({
  className,
  markClassName,
  tone = "accent",
  href = "/",
}: {
  className?: string;
  markClassName?: string;
  tone?: "accent" | "ink";
  href?: string;
}) {
  return (
    <Link href={href} className={cn("logo", className)} aria-label="PAYLANCE home">
      <LogoMark tone={tone} className={markClassName} />
      <span className="logo__word">PAYLANCE</span>
    </Link>
  );
}
