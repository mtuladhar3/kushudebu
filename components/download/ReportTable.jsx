"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { reportTypes } from "@/data/reportsData";

const PdfIcon = () => (
  <svg viewBox="0 0 32 40" aria-hidden="true" className="h-10 w-8 shrink-0">
    <path d="M3 1h18l10 10v26a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2Z" className="fill-white stroke-brand-red" strokeWidth="1.500" />
    <path d="M21 1v8a2 2 0 0 0 2 2h8" fill="none" className="stroke-brand-red" strokeWidth="1.500" />
    <rect x="1" y="22" width="30" height="11" className="fill-brand-red" />
    <text x="16" y="30.500" textAnchor="middle" className="fill-white text-[9px] font-bold">
      PDF
    </text>
  </svg>
);

// A search box and a table for the report type in the address.
export default function ReportTable() {
  const pathname = usePathname();
  const [query, setQuery] = useState("");
  const active = reportTypes.find((type) => pathname === `/download/${type.slug}`) ?? reportTypes[0];
  const words = query.trim().toLowerCase();
  const rows = active.reports.filter((report) => `${report.title} ${report.period}`.toLowerCase().includes(words));

  return (
    <>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="text-2xl font-semibold">{active.name}</h2>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search reports" aria-label="Search reports" className="w-full rounded-md border border-edge px-4 py-2.5 text-sm outline-none focus:border-brand sm:w-72" />
      </div>

      <table className="mt-5 w-full text-left text-sm">
        <thead>
          <tr className="border-b border-brand/30 text-xs uppercase tracking-wider text-muted">
            <th scope="col" className="py-3 pr-4 font-semibold">Report</th>
            <th scope="col" className="hidden py-3 pr-4 font-semibold sm:table-cell">Period</th>
            <th scope="col" className="hidden py-3 pr-4 font-semibold sm:table-cell">Size</th>
            <th scope="col" className="py-3 text-right font-semibold">File</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((report) => (
            <tr key={report.title} className="border-b border-edge transition-colors hover:bg-mist">
              <td className="py-4 pr-4 font-medium">
                <div className="flex items-center gap-3">
                  <PdfIcon />
                  <div>
                    {report.title}
                    <span className="mt-1 block text-xs font-normal text-muted sm:hidden">
                      {report.period} · {report.size}
                    </span>
                  </div>
                </div>
              </td>
              <td className="hidden py-4 pr-4 text-muted sm:table-cell">{report.period}</td>
              <td className="hidden py-4 pr-4 text-muted sm:table-cell">{report.size}</td>
              <td className="py-4 text-right">
                <a href={report.file} download aria-label={`Download ${report.title}`} className="inline-block rounded-md bg-brand-red px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-brand-sky">
                  Download
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p role="status" className="py-6 text-center text-sm text-muted empty:hidden">
        {rows.length ? "" : words ? "No reports match your search." : "Reports will be added soon."}
      </p>
    </>
  );
}
