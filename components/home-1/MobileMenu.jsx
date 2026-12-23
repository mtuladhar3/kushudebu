"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Chevron from "@/components/ui/Chevron";
import { contact } from "@/data/contactData";
import { mainMenu, organization } from "@/data/siteData";

const row = "flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3.5 text-left text-[0.95rem] font-semibold transition-colors hover:bg-white/10";
const dot = <span aria-hidden="true" className="size-2 shrink-0 rounded-full bg-brand-red" />;
const items = mainMenu.filter((item) => !item.highlight);
const support = mainMenu.find((item) => item.highlight);

function Item({ item, pathname, active, onNavigate }) {
  // The section holding the current page starts opened
  const [open, setOpen] = useState(active);

  if (!item.children) {
    return (
      <Link href={item.href} onClick={onNavigate} aria-current={active ? "page" : undefined} className={`${row} ${active ? "bg-white/10" : ""}`}>
        {item.label}
        {active && dot}
      </Link>
    );
  }

  return (
    <>
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} className={`${row} ${active ? "bg-white/10" : ""}`}>
        <span className="flex items-center gap-2.5">
          {active && dot}
          {item.label}
        </span>
        <Chevron open={open} />
      </button>
      <div inert={!open} className={`grid transition-[grid-template-rows] duration-300 motion-reduce:transition-none ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <ul className="ml-4 overflow-hidden border-l border-white/20">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link href={child.href} onClick={onNavigate} aria-current={child.href === pathname ? "page" : undefined} className={`-ml-px block border-l-2 py-2.5 pl-4 pr-2 text-sm leading-5 ${child.href === pathname ? "border-brand-red font-semibold text-white" : "border-transparent text-white/75"}`}>
                {child.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

// Drawer that slides in from the left. A modal dialog keeps the keyboard inside it,
// closes on Escape and stops the page behind from being used.
export default function MobileMenu({ open, pathname, current, onNavigate }) {
  const ref = useRef(null);

  useEffect(() => {
    if (open && !ref.current.open) ref.current.showModal();
    if (!open && ref.current.open) ref.current.close();
  }, [open]);

  // The desktop menu takes over on wide screens, so the drawer must not stay open there
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 80rem)");
    const onChange = () => wide.matches && onNavigate();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, [onNavigate]);

  return (
    <dialog
      ref={ref}
      id="home1-mobile-menu"
      aria-label="Menu"
      onClose={onNavigate}
      // A tap on the dimmed page beside the drawer closes it
      onClick={(event) => event.target === ref.current && onNavigate()}
      className="m-0 h-dvh max-h-dvh w-[min(22rem,86vw)] max-w-none -translate-x-full bg-brand p-0 text-white transition-[translate,display,overlay] transition-discrete duration-300 ease-out backdrop:bg-brand/60 open:translate-x-0 motion-reduce:transition-none starting:open:-translate-x-full"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center gap-3 border-b border-white/15 p-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-white p-1">
            <Image src="/images/kushudebu-logo.png" alt="" width={96} height={96} className="size-full" />
          </span>
          <p className="text-sm font-semibold leading-snug">{organization.name}</p>
          <button type="button" onClick={onNavigate} aria-label="Close menu" className="ml-auto grid size-11 shrink-0 place-items-center rounded-full border border-white/25 transition-colors hover:bg-white hover:text-brand">
            ✕
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain p-3">
          <ul className="space-y-1">
            {items.map((item) => (
              // The key includes the page so the right section is open after moving around
              <li key={`${item.label}-${current}`}>
                <Item item={item} pathname={pathname} active={item.label === current} onNavigate={onNavigate} />
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-white/15 p-4">
          <Link href={support.href} onClick={onNavigate} className="block rounded-md bg-brand-red px-5 py-3.5 text-center text-sm font-semibold transition-colors hover:bg-brand-sky">
            {support.label}
          </Link>
          <p className="mt-4 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-white/75">
            <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </p>
        </div>
      </div>
    </dialog>
  );
}
