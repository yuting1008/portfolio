import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PostVersions from "@/components/post-versions";
import { findNote, notes } from "@/lib/notes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const note = findNote((await params).slug);
  if (!note) return { title: "Sally Chen" };
  return { title: `${note.versions[0].title} | Sally Chen` };
}

export default async function Page({ params }: Props) {
  const note = findNote((await params).slug);
  if (!note) notFound();

  return (
    <article>
      <PostVersions
        date={note.date}
        versions={note.versions.map(
          ({ lang, switchLabel, title, Content }) => ({
            lang,
            switchLabel,
            title,
            body: <Content />,
          }),
        )}
      >
        {note.original && (
          <p className="mt-14 max-w-[680px] border-t border-hairline pt-6 text-[14px] text-muted">
            Originally published in {note.original.language} on{" "}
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
      </PostVersions>
    </article>
  );
}
