"use client";

import { useState } from "react";

const CopyIcon = ({ done }) => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4 shrink-0">
    {done ? <path d="m3 8.500 3.200 3L13 4.500" /> : <path d="M5.500 5.500h8v8h-8zM10.500 3v-.500h-8v8H3" />}
  </svg>
);

// Each detail is a tile that copies itself when chosen.
export default function BankDetails({ fields, allText }) {
  const [copied, setCopied] = useState("");
  const [name, number, swift, bank, branch] = fields;

  const copy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(label);
    } catch {
      setCopied("");
    }
  };

  return (
    <div>
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {[number, name, swift, bank, branch].map((field) => {
          const main = field === number;
          return (
            <li key={field.label} className={`min-w-0 ${main ? "sm:col-span-2" : ""}`}>
              <button type="button" onClick={() => copy(field.label, field.value)} aria-label={`Copy ${field.label}: ${field.value}`} className={`group flex h-full w-full items-start justify-between gap-3 rounded-2xl border p-5 text-left transition-colors ${main ? "border-brand bg-brand text-white" : "border-edge bg-white hover:border-brand"}`}>
                <span className="min-w-0">
                  <span className={`block text-[11px] font-semibold uppercase tracking-widest ${main ? "text-white/70" : "text-muted"}`}>{field.label}</span>
                  <span className={`mt-1 block break-words font-semibold ${main ? "font-display text-2xl tabular-nums tracking-wide sm:text-4xl" : ""}`}>{field.value}</span>
                </span>
                <span className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors ${copied === field.label ? "bg-brand-sky text-white" : main ? "bg-white/15 group-hover:bg-brand-red" : "bg-mist group-hover:bg-brand-red group-hover:text-white"}`}>
                  <CopyIcon done={copied === field.label} />
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button type="button" onClick={() => copy("all", allText)} className="inline-flex items-center gap-2 rounded-md bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-sky">
          <CopyIcon done={copied === "all"} />
          {copied === "all" ? "All details copied" : "Copy all details"}
        </button>
        <p role="status" className="text-sm text-muted">
          {copied && copied !== "all" ? `${copied} copied` : ""}
        </p>
      </div>
    </div>
  );
}
