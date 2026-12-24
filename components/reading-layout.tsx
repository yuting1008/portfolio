"use client";

import { useRef, type ReactNode } from "react";
import BackLink from "@/components/back-link";
import { Contents, useContents } from "@/components/contents";

export default function ReadingLayout({
  back,
  header,
  lang,
  version,
  footer,
  children,
}: {
  back: { href: string; label: string };
  header: ReactNode;
  lang?: string;
  version?: number;
  footer?: ReactNode;
  children: ReactNode;
}) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const { headings, activeId } = useContents(bodyRef, version);

  return (
    <article
      data-reading
      className="md:grid md:grid-cols-[150px_minmax(0,1fr)] md:gap-x-12 lg:grid-cols-[220px_minmax(0,1fr)]"
    >
      <aside className="hidden md:sticky md:top-40 md:block md:self-start">
        <BackLink {...back} />
        <Contents
          headings={headings}
          activeId={activeId}
          lang={lang}
          className="mt-7 text-[15px]"
        />
      </aside>

      <div className="min-w-0">
        <div className="mb-8 md:hidden">
          <BackLink {...back} />
        </div>

        {header}

        <Contents
          headings={headings}
          lang={lang}
          className="mb-10 border-l border-hairline pl-4 text-[14px] md:hidden"
        />

        <div
          ref={bodyRef}
          lang={lang}
          className="post max-w-[820px] [&>h2:first-child]:mt-0!"
        >
          {children}
        </div>

        {footer}
      </div>
    </article>
  );
}
