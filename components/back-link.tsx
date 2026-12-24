import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function BackLink({
  href,
  label,
}: {
  href: string;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-1.5 text-[14px] text-muted transition-colors hover:text-ink"
    >
      <ArrowLeft
        className="size-3.5 transition-transform motion-safe:group-hover:-translate-x-0.5"
        strokeWidth={1.75}
        aria-hidden
      />
      Back to {label}
    </Link>
  );
}
