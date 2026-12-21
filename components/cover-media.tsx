"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { Project } from "@/lib/projects";

type Cover = NonNullable<Project["cover"]>;

const sizes = "(min-width: 1024px) 1100px, 100vw";

function useMotionAllowed() {
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setAllowed(!query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return allowed;
}

export default function CoverMedia({ cover }: { cover: Cover }) {
  const motionAllowed = useMotionAllowed();

  if (cover.still && !motionAllowed) {
    return (
      <Image
        src={cover.still}
        alt={cover.alt}
        fill
        sizes={sizes}
        className="object-cover"
      />
    );
  }

  if (cover.src.endsWith(".mp4")) {
    return (
      <video
        src={cover.src}
        poster={cover.still}
        aria-label={cover.alt}
        autoPlay={motionAllowed}
        muted
        loop
        playsInline
        preload="metadata"
        className="absolute inset-0 size-full object-cover"
      />
    );
  }

  return (
    <Image
      src={cover.src}
      alt={cover.alt}
      fill
      sizes={sizes}
      className="object-cover"
    />
  );
}
