"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import DesktopMenu from "./DesktopMenu";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-3 top-3 z-50 mx-auto max-w-7xl sm:inset-x-8 sm:top-4">
      <div className="flex items-center justify-between gap-4 rounded-xl border border-white/15 bg-deep/90 p-2.5 text-white backdrop-blur-xl">
        <a href="#top" onClick={close} className="flex items-center gap-2.5 pl-1">
          <Image src="/images/logo.jpg" alt="" width={58} height={58} className="size-9 rounded-full" />
          <span className="font-display text-lg font-bold tracking-tight">Kushudebu</span>
        </a>

        <DesktopMenu />

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          className="rounded-full border border-white/30 px-4 py-3 text-xs font-bold uppercase tracking-wider xl:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <MobileMenu open={open} onNavigate={close} />
    </header>
  );
}
