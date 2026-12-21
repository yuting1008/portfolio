"use client";

import { useState } from "react";

const email = "chenyuting1008@gmail.com";

export function CopyEmail({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      data-cursor-label="Copy"
      className={className}
    >
      <span aria-live="polite">{copied ? "Email copied" : "Email"}</span>
    </button>
  );
}
