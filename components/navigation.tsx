"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", title: "About", match: ["/"] },
  { href: "/work", title: "Work", match: ["/work"] },
  { href: "/blog", title: "Blog", match: ["/blog"] },
  { href: "/side-quest", title: "Side Quest", match: ["/side-quest"] },
];

export default function Navigation() {
  const section = `/${usePathname().split("/")[1]}`;

  return (
    <nav className="mb-10 md:sticky md:top-40 md:mb-0 md:self-start">
      <ul className="flex gap-5 text-[15px] md:flex-col md:gap-2">
        {links.map((link) => {
          const active = link.match.includes(section);
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative transition-colors ${
                  active
                    ? "text-accent md:before:absolute md:before:top-1/2 md:before:-left-3 md:before:size-1 md:before:-translate-y-1/2 md:before:bg-accent"
                    : "text-muted hover:text-ink"
                }`}
              >
                {link.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
