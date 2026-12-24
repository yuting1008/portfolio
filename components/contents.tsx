"use client";

import { useEffect, useState, type RefObject } from "react";

type Heading = { id: string; text: string };

export function useContents(
  bodyRef: RefObject<HTMLElement | null>,
  version = 0,
) {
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
      const chosen = elements.find(
        (element) =>
          `#${element.id}` === window.location.hash &&
          element.getBoundingClientRect().top > 0,
      );
      const active = atBottom ? (chosen ?? elements.at(-1)) : passed.at(-1);
      setActiveId(active?.id);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, [bodyRef, version]);

  return { headings, activeId };
}

export function Contents({
  headings,
  activeId,
  lang,
  className,
}: {
  headings: Heading[];
  activeId?: string;
  lang?: string;
  className: string;
}) {
  if (headings.length === 0) return null;

  return (
    <nav aria-label="Contents" lang={lang} className={className}>
      <ul className="flex flex-col gap-2.5 leading-snug">
        {headings.map((heading) => {
          const active = heading.id === activeId;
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
}
