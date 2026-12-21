import { CopyEmail } from "@/components/copy-email";
import { education, experience, type Entry } from "@/lib/experience";

const linkStyle =
  "text-ink underline decoration-hairline underline-offset-4 transition-colors hover:decoration-accent";

function Timeline({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section className="mt-14">
      <h2 className="mb-4 text-[15px] text-ink">{title}</h2>
      <ul className="flex flex-col gap-5">
        {entries.map((entry) => (
          <li
            key={`${entry.place}-${entry.role}`}
            className="grid grid-cols-1 gap-x-4 text-[15px] leading-snug sm:grid-cols-[1fr_auto]"
          >
            <span>
              <a
                href={entry.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink underline decoration-transparent underline-offset-4 transition-colors hover:decoration-accent"
              >
                {entry.place}
              </a>
              <span className="block text-muted">{entry.role}</span>
            </span>
            <span
              className={`mt-1 text-[14px] sm:mt-0 sm:text-right ${
                entry.current ? "text-accent" : "text-muted"
              }`}
            >
              {entry.start} – {entry.end}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Page() {
  return (
    <div className="max-w-[560px]">
      <div className="flex flex-col gap-4 text-[16px] leading-relaxed text-muted">
        <p>
          I&apos;m Sally Chen. Born and raised in Kaohsiung, Taiwan. Based in
          Berkeley, CA, USA.
        </p>
      </div>

      <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
        <li>
          <a
            href="/Resume.pdf"
            download="Sally-Chen-Resume.pdf"
            data-cursor-label="Download"
            className={linkStyle}
          >
            Resume
          </a>
        </li>
        <li>
          <a
            href="https://www.linkedin.com/in/yu-ting-sally-chen-8b237b251/"
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyle}
          >
            LinkedIn
          </a>
        </li>
        <li>
          <a
            href="https://github.com/yuting1008"
            target="_blank"
            rel="noopener noreferrer"
            className={linkStyle}
          >
            GitHub
          </a>
        </li>
        <li>
          <CopyEmail className={linkStyle} />
        </li>
      </ul>

      <Timeline title="Experience" entries={experience} />
      <Timeline title="Education" entries={education} />
    </div>
  );
}
