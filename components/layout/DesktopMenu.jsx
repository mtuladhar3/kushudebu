"use client";

import { useState } from "react";
import NavDropdown from "./NavDropdown";
import { mainMenu } from "@/data/siteData";

export default function DesktopMenu() {
  // Label of the dropdown that is open, if any.
  const [openLabel, setOpenLabel] = useState(null);

  return (
    <nav aria-label="Main" className="hidden xl:block">
      <ul className="flex items-center text-[13px] font-medium">
        {mainMenu.map((item) =>
          item.children ? (
            <NavDropdown
              key={item.label}
              item={item}
              open={openLabel === item.label}
              onChange={(next) => setOpenLabel(next ? item.label : null)}
            />
          ) : (
            <li key={item.label}>
              <a
                href={item.href}
                className={`block whitespace-nowrap rounded-full px-2.5 py-2.5 transition-colors ${
                  item.highlight ? "ml-2 bg-accent px-4 font-bold hover:bg-white hover:text-accent" : "text-white/85 hover:bg-white/10 hover:text-white"
                }`}
              >
                {item.label}
              </a>
            </li>
          )
        )}
      </ul>
    </nav>
  );
}
