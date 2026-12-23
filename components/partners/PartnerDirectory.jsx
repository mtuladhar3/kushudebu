"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Built to stay usable with hundreds of partners: small tiles, a page at a time, and the full profile in a popup.
const PAGE = 24;
const action = "inline-block rounded-md bg-brand-red px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-sky";

function Logo({ partner, large = false }) {
  return (
    <span className={`relative grid place-items-center rounded-2xl bg-mist ${large ? "h-44" : "aspect-[3/2]"}`}>
      {partner.logo ? (
        <Image src={partner.logo} alt="" fill sizes={large ? "480px" : "240px"} className="object-contain p-5" />
      ) : (
        <span aria-hidden="true" className={`font-display font-bold text-brand/70 ${large ? "text-5xl" : "text-2xl"}`}>{partner.initials}</span>
      )}
    </span>
  );
}

export default function PartnerDirectory({ partners }) {
  const [limit, setLimit] = useState(PAGE);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);

  const sorted = [...partners].sort((a, b) => a.name.localeCompare(b.name));
  const shown = sorted.slice(0, limit);

  const open = (partner) => {
    setSelected(partner);
    dialog.current.showModal();
  };

  return (
    <div>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {shown.map((partner) => (
          <li key={partner.name}>
            <button type="button" onClick={() => open(partner)} aria-haspopup="dialog" className="flex size-full flex-col rounded-3xl border border-edge bg-white p-2 text-left transition-colors duration-300 hover:border-brand">
              <Logo partner={partner} />
              <span className="line-clamp-2 px-2 pt-3 text-sm font-semibold leading-5 text-brand">{partner.name}</span>
              <span className="px-2 pb-2 pt-1 text-xs text-muted">{partner.place}</span>
            </button>
          </li>
        ))}
      </ul>

      {shown.length < sorted.length && (
        <div className="mt-10 text-center">
          <button type="button" onClick={() => setLimit(limit + PAGE)} className={action}>Show more partners</button>
        </div>
      )}

      {/* Clicking the dimmed area around the popup closes it */}
      <dialog ref={dialog} onClick={(event) => event.target === dialog.current && dialog.current.close()} aria-label={selected?.name} className="m-auto w-[min(32rem,calc(100%-2rem))] rounded-[2rem] bg-white p-0 text-brand backdrop:bg-brand/70">
        {selected && (
          <div className="p-4 sm:p-6">
            <div className="relative flex flex-col">
              <Logo partner={selected} large />
              <button type="button" onClick={() => dialog.current.close()} aria-label="Close" className="absolute right-3 top-3 grid size-10 place-items-center rounded-full border border-edge bg-white hover:border-brand">✕</button>
            </div>
            <div className="px-2 pb-2 pt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">{selected.type}</p>
              <h2 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">{selected.name}</h2>
              <p className="mt-2 text-sm font-semibold text-brand-red">{selected.place}</p>
              <p className="mt-4 leading-7 text-muted">{selected.text}</p>
              {selected.website ? (
                <a href={selected.website} target="_blank" rel="noopener noreferrer" className={`mt-6 ${action}`}>
                  Visit website ↗<span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                selected.page && <Link href={selected.page} className={`mt-6 ${action}`}>Read their story →</Link>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
