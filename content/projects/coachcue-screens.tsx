"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const steps = [
  {
    title: "Speak a note",
    text: "The coach taps an earbud and says what they saw, such as “Maya, great first touch.” There’s no form to fill in during practice.",
    src: "/projects/coachcue/live-session.webp",
    alt: "The live session screen, listening to a voice note while the camera records",
  },
  {
    title: "Match it to a player",
    text: "Whisper transcribes each note using the names and nicknames on the roster. The app matches it to a player, or the coach picks one.",
    src: "/projects/coachcue/processing.webp",
    alt: "The processing screen, showing progress through transcribing notes, matching players, cutting clips and drafting notes",
  },
  {
    title: "Find the moment",
    text: "Each note gets a 20-second clip that starts 15 seconds before the coach spoke. The coach can drag the yellow handles to trim it.",
    src: "/projects/coachcue/trim-clip.webp",
    alt: "The clip screen, with yellow handles for trimming a 20-second clip and a marker where the note was spoken",
  },
  {
    title: "Edit the draft",
    text: "GPT-4.1 mini drafts a note of up to 120 words, with one strength and one or two corrections. The coach can change any of it.",
    src: "/projects/coachcue/review-note.webp",
    alt: "The review screen, showing a drafted note for a player with clips and an Approve button",
  },
  {
    title: "Choose assignments",
    text: "The draft also suggests up to three assignments, based on the player’s goals and the team’s drill library. The coach can swap them, remove them or write their own.",
    src: "/projects/coachcue/assignments.webp",
    alt: "The review screen, showing two suggested drills with how often to do them and when they are due",
  },
  {
    title: "Approve and send",
    text: "Nothing is sent until the coach approves it. The session summary then shows who got a note and suggests a focus for the next practice.",
    src: "/projects/coachcue/session-summary.webp",
    alt: "The session summary screen, showing attendance, notes sent and a suggested focus for the next session",
  },
];

export default function CoachCueScreens() {
  const phoneRef = useRef<HTMLDivElement>(null);
  const stepsRef = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const update = () => {
      if (!phoneRef.current || !stepsRef.current) return;
      const phone = phoneRef.current.getBoundingClientRect();
      const list = stepsRef.current.getBoundingClientRect();
      const sideBySide = phone.right <= list.left;
      const line = sideBySide
        ? (phone.top + phone.bottom) / 2
        : (phone.bottom + window.innerHeight) / 2;
      const passed = Array.from(stepsRef.current.children).filter(
        (step) => step.getBoundingClientRect().top <= line,
      );
      setActive(Math.max(passed.length - 1, 0));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div className="mt-6! [--phone:min(44svh,380px)] sm:grid sm:grid-cols-[auto_minmax(0,1fr)] sm:gap-x-10 sm:[--phone:min(500px,calc(100svh-11rem))] lg:[--phone:min(620px,calc(100svh-11rem))] lg:gap-x-20">
      <div className="sticky top-28 z-10 bg-paper after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-8 after:bg-linear-to-b after:from-paper after:to-transparent sm:self-start sm:after:hidden">
        <div
          ref={phoneRef}
          className="mx-auto aspect-[768/1668] h-(--phone) rounded-[26px] border border-hairline bg-black p-1.5 sm:rounded-[38px] sm:p-2"
        >
          <div className="relative size-full overflow-hidden rounded-[20px] sm:rounded-[30px]">
            {steps.map((step, index) => (
              <Image
                key={step.src}
                src={step.src}
                alt={step.alt}
                aria-hidden={index !== active}
                fill
                sizes="290px"
                className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${
                  index === active ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      <ol ref={stepsRef} className="list-none! pl-0!">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className={`mt-0! flex min-h-[44svh] flex-col justify-center transition-colors duration-500 motion-reduce:transition-none sm:min-h-[26rem] sm:first:min-h-(--phone) sm:last:min-h-(--phone) ${
              index === active ? "text-ink" : "text-muted"
            }`}
          >
            <h3 className="mt-0!">
              {index + 1}. {step.title}
            </h3>
            <p className="mt-2!">{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
