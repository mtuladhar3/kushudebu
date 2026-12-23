"use client";

import { useState } from "react";

export default function CopyLink() {
  const [status, setStatus] = useState("Copy link");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setStatus("Link copied");
    } catch {
      setStatus("Could not copy");
    }
  };

  return (
    <button type="button" onClick={copy} className="w-full rounded-md bg-brand-red px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-sky">
      <span aria-live="polite">{status}</span>
    </button>
  );
}
