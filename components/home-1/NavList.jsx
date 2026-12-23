"use client";

import { useState } from "react";
import NavDropdown from "./NavDropdown";

const link = "flex items-center gap-1.5 whitespace-nowrap px-2 py-3 transition-colors hover:text-brand-red 2xl:px-3.5";

export default function NavList({ items, label, current, className = "" }) {
  const [openLabel, setOpenLabel] = useState(null);

  return (
    <nav aria-label={label} className={className}>
      <ul className="flex items-center text-[13px] font-medium 2xl:text-sm">
        {items.map((item) =>
          item.children ? (
            <NavDropdown key={item.label} item={item} current={item.label === current} linkClass={link} open={openLabel === item.label} onChange={(next) => setOpenLabel(next ? item.label : null)} />
          ) : (
            <li key={item.label}>
              <a href={item.href} aria-current={item.label === current ? "page" : undefined} className={link}>
                {item.label === current && <span aria-hidden="true" className="size-2 rounded-full bg-brand-red" />}
                {item.label}
              </a>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}
