import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { findNote, notes } from "@/lib/notes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = findNote((await params).slug);
  if (!note) return { title: "Sally Chen" };
  return {
    title: `${note.title} | Sally Chen`,
    alternates: note.original ? { canonical: note.original.href } : undefined,
  };
}

export default async function Page({ params }: Props) {
  const note = findNote((await params).slug);
  if (!note) notFound();
  const { Content } = note;

  return (
    <article lang={note.lang} className="max-w-[680px]">
      <Link
        href="/blog"
        className="text-[14px] text-muted transition-colors hover:text-ink"
      >
        Back to Blog
      </Link>

      <header className="mt-8 mb-10 md:mb-12">
        <h1 className="text-[clamp(1.5rem,3.2vw,2rem)] leading-snug font-semibold tracking-[-0.01em] text-balance">
          {note.title}
        </h1>
        <p className="mt-4 text-[14px] text-muted">{note.date}</p>
      </header>

      <div className="post">
        <Content />
      </div>

      {note.original && (
        <p className="mt-14 border-t border-hairline pt-6 text-[14px] text-muted">
          Originally published on{" "}
          <a
            href={note.original.href}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor-label="Visit"
            className="text-ink underline decoration-hairline underline-offset-4 transition-colors hover:decoration-accent"
          >
            {note.original.publisher}
          </a>{" "}
          on Medium.
        </p>
      )}
    </article>
  );
}
