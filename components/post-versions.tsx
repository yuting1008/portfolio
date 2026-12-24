"use client";

import { Fragment, useState, type ReactNode } from "react";
import ReadingLayout from "@/components/reading-layout";

type Version = {
  lang: string;
  switchLabel: string;
  title: string;
  body: ReactNode;
};

export default function PostVersions({
  date,
  versions,
  children,
}: {
  date: string;
  versions: Version[];
  children?: ReactNode;
}) {
  const [current, setCurrent] = useState(0);
  const version = versions[current];

  return (
    <ReadingLayout
      back={{ href: "/blog", label: "Blog" }}
      lang={version.lang}
      version={current}
      footer={children}
      header={
        <header className="mb-10 max-w-[820px] md:mb-12">
          <h1
            lang={version.lang}
            className="text-[clamp(1.5rem,3.2vw,2rem)] leading-snug font-semibold tracking-[-0.01em] text-balance"
          >
            {version.title}
          </h1>
          <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[14px] text-muted">
            <p>{date}</p>
            {versions.map(
              (item, index) =>
                index !== current && (
                  <Fragment key={item.lang}>
                    <span aria-hidden className="h-3 w-px bg-hairline" />
                    <button
                      type="button"
                      onClick={() => setCurrent(index)}
                      className="underline decoration-hairline decoration-dotted underline-offset-4 transition-colors hover:text-ink hover:decoration-accent"
                    >
                      {item.switchLabel}
                    </button>
                  </Fragment>
                ),
            )}
          </div>
        </header>
      }
    >
      {version.body}
    </ReadingLayout>
  );
}
