"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import ArrowButton from "./ArrowButton";
import MobileMenu from "./MobileMenu";
import NavList from "./NavList";
import { gsap, useGSAP, MOTION_OK } from "@/components/ui/gsap";
import { mainMenu, organization } from "@/data/siteData";

const items = mainMenu.filter((item) => !item.highlight);
const support = mainMenu.find((item) => item.highlight);

export default function Header() {
  const ref = useRef(null);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const pathname = usePathname();
  const current = mainMenu.find((item) => item.href === pathname || (["/news", "/projects"].includes(item.href) && pathname.startsWith(`${item.href}/`)) || item.children?.some((child) => child.href.split("#")[0] === pathname))?.label;

  // The logo hangs over the hero, then shrinks to fit inside the bar while scrolling down.
  useGSAP(
    () => {
      gsap.matchMedia().add(MOTION_OK, () => {
        gsap.from("[data-logo]", { scale: 0, rotation: -120, duration: 1, ease: "power3.out" });
      });
      gsap.to("[data-badge]", {
        scale: 0.52,
        y: -4,
        ease: "none",
        scrollTrigger: { start: 0, end: 160, scrub: true },
      });
    },
    { scope: ref }
  );

  return (
    <header ref={ref} className="sticky top-0 z-50 border-b border-edge/70 bg-mist">
      <div className="mx-auto grid h-[4.5rem] max-w-[1840px] grid-cols-[1fr_auto_1fr] grid-rows-[4.5rem] items-center px-4 sm:px-8">
        <NavList items={items.slice(0, 6)} label="Main" current={current} className="hidden xl:block" />
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded={open}
          aria-controls="home1-mobile-menu"
          aria-haspopup="dialog"
          className="flex h-11 items-center gap-2 justify-self-start rounded-md bg-brand-red px-4 text-sm font-semibold text-white transition-colors hover:bg-brand-sky xl:hidden"
        >
          <span aria-hidden="true" className="grid gap-1">
            <span className="h-0.5 w-4 rounded-full bg-current" />
            <span className="h-0.5 w-4 rounded-full bg-current" />
            <span className="h-0.5 w-2.5 rounded-full bg-current" />
          </span>
          Menu
        </button>

        <Link
          href="/"
          onClick={close}
          data-badge
          className="relative z-10 mt-2 size-24 origin-top self-start rounded-full bg-mist p-1.5 sm:size-[7.5rem] sm:p-2"
        >
          <Image data-logo src="/images/kushudebu-logo.png" alt={`${organization.name}, home`} width={480} height={480} sizes="120px" preload className="size-full" />
        </Link>

        <div className="flex items-center justify-end gap-3">
          <NavList items={items.slice(6)} label="More" current={current} className="hidden xl:block" />
          <ArrowButton href={support.href} compact>
            {support.label}
          </ArrowButton>
        </div>
      </div>

      <MobileMenu open={open} pathname={pathname} current={current} onNavigate={close} />
    </header>
  );
}
