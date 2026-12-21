import type { Metadata } from "next";
import { notes } from "@/lib/notes";

export const metadata: Metadata = { title: "Blog | Sally Chen" };

export default function Page() {
  return (
    <div className="max-w-[720px]">
      <ul className="border-t border-hairline">
        {notes.map((note) => (
          <li key={note.href} className="border-b border-hairline">
            <a
              href={note.href}
              target="_blank"
              data-cursor-label="Visit"
              rel="noopener noreferrer"
              className="group grid gap-1 py-5 sm:grid-cols-[120px_1fr] sm:gap-6"
            >
              <span className="text-[14px] text-muted">{note.date}</span>
              <span>
                <span className="text-[16px] leading-snug underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-accent">
                  {note.title}
                </span>
                <span className="mt-1 block text-[14px] text-muted">
                  {note.publisher}
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
