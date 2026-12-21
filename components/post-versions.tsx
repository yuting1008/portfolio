"use client";

import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";

type Version = {
  lang: string;
  switchLabel: string;
  title: string;
  body: ReactNode;
};
type Heading = { id: string; text: string };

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
  const bodyRef = useRef<HTMLDivElement>(null);
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState<string>();

  useEffect(() => {
    const elements = Array.from(bodyRef.current?.querySelectorAll("h2") ?? []);
    elements.forEach((element, index) => {
      element.id = `section-${index + 1}`;
    });
    setHeadings(
      elements.map((element) => ({
        id: element.id,
        text: element.textContent ?? "",
      })),
    );

    const update = () => {
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      const passed = elements.filter(
        (element) => element.getBoundingClientRect().top <= 200,
      );
      const active = atBottom ? elements.at(-1) : passed.at(-1);
      setActiveId(active?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [current]);

  const contents = (className: string, sticky: boolean) =>
    headings.length > 0 && (
      <nav aria-label="Contents" lang={version.lang} className={className}>
        <ul className="space-y-2 text-[14px] leading-snug">
          {headings.map((heading) => {
            const active = sticky && heading.id === activeId;
            return (
              <li key={heading.id}>
                <a
                  href={`#${heading.id}`}
                  aria-current={active ? "location" : undefined}
                  className={`relative transition-colors ${
                    active
                      ? "text-accent before:absolute before:top-[0.6em] before:-left-3 before:size-1 before:bg-accent"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {heading.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    );

  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,680px)_200px] xl:gap-16">
      <div className="min-w-0">
        <Link
          href="/blog"
          className="text-[14px] text-muted transition-colors hover:text-ink"
        >
          Back to Blog
        </Link>

        <header className="mt-8 mb-10 max-w-[680px] md:mb-12">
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

        {contents(
          "mb-10 max-w-[680px] border-l border-hairline pl-4 xl:hidden",
          false,
        )}

        <div ref={bodyRef} lang={version.lang} className="post">
          {version.body}
        </div>

        {children}
      </div>

      <div className="hidden xl:block">
        {contents("sticky top-40 pl-3", true)}
      </div>
    </div>
  );
}
