"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { mainMenu } from "@/data/siteData";

const pagesOf = (menu) => mainMenu.find((item) => item.label === menu).children;

export const aboutPages = pagesOf("About Us");

// `counts` is optional: a number to show on a tab, keyed by its address.
export default function SubNav({ menu, counts }) {
  const pathname = usePathname();

  return (
    <nav aria-label={menu} className="mx-auto mt-4 max-w-[1776px]">
      <ul className="mx-auto flex w-max max-w-full gap-2 overflow-x-auto pb-2 lg:w-auto lg:flex-wrap lg:justify-center">
        {pagesOf(menu).map((page) => {
          // The Download overview shows the first report, so its tab is marked there too
          const active = page.href === pathname || (pathname === "/download" && page === pagesOf(menu)[0]);
          return (
            <li key={page.href} className="shrink-0">
              <Link
                href={page.href}
                aria-current={active ? "page" : undefined}
                className={`block rounded-full border px-4 py-2.5 text-xs font-semibold transition-colors ${active ? "border-brand bg-brand text-white" : "border-edge bg-white hover:border-brand-sky hover:text-brand-red"}`}
              >
                {page.label}
                {counts?.[page.href] !== undefined && <span className={`ml-2 rounded-full px-2 py-0.5 tabular-nums ${active ? "bg-white/20" : "bg-mist"}`}>{counts[page.href]}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
