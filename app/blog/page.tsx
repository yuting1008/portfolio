import type { Metadata } from "next";
import Link from "next/link";
import { notes } from "@/lib/notes";

export const metadata: Metadata = { title: "Sally Chen | Blog" };

export default function Page() {
  return (
    <div className="max-w-[720px]">
      <ul className="border-t border-hairline">
        {notes.map((note) => (
          <li key={note.slug} className="border-b border-hairline">
            <Link
              href={`/blog/${note.slug}`}
              lang={note.versions[0].lang}
              className="group grid gap-1 py-5 sm:grid-cols-[120px_1fr] sm:gap-6"
            >
              <span className="text-[14px] text-muted">
                {note.date}
              </span>
              <span className="text-[16px] leading-snug underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent">
                {note.versions[0].title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
