"use client";

import { useEffect, useRef, useState } from "react";

const offset = { x: 12, y: 14 };

function labelAt(x: number, y: number) {
  const element = document
    .elementFromPoint(x, y)
    ?.closest<HTMLElement>("[data-cursor-label]");
  return element?.dataset.cursorLabel ?? null;
}

export default function CursorLabel() {
  const ref = useRef<HTMLDivElement>(null);
  const position = useRef<{ x: number; y: number } | null>(null);
  const [text, setText] = useState("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      if (!position.current) return;
      const { x, y } = position.current;
      const label = labelAt(x, y);
      if (label) setText(label);
      setVisible(Boolean(label));
      if (ref.current) {
        ref.current.style.transform = `translate3d(${x + offset.x}px, ${y + offset.y}px, 0)`;
      }
    };

    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      position.current = { x: event.clientX, y: event.clientY };
      update();
    };

    const leave = () => {
      position.current = null;
      setVisible(false);
    };

    window.addEventListener("pointermove", move);
    window.addEventListener("scroll", update, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", update);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className={`pointer-events-none fixed top-0 left-0 z-50 rounded-full bg-[#3352d6] px-3 py-1 text-[13px] whitespace-nowrap text-white shadow-[0_2px_8px_rgb(0_0_0/0.15)] ring-1 ring-white/70 transition-opacity duration-150 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
    >
      {text}
    </div>
  );
}
