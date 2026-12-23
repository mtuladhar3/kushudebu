"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Arrow from "@/components/home-1/Arrow";
import Contours from "@/components/ui/Contours";
import Container from "@/components/ui/Container";
import { aboutPages } from "./SubNav";

// Large link on to the following About page.
export default function NextPage() {
  const pathname = usePathname();
  const next = aboutPages[(aboutPages.findIndex((page) => page.href === pathname) + 1) % aboutPages.length];

  return (
    <div className="bg-white py-16">
      <Container>
        <Link href={next.href} className="group relative flex items-center justify-between gap-6 overflow-hidden rounded-3xl border border-edge bg-mist p-8 transition-colors duration-300 hover:border-brand hover:bg-brand hover:text-white sm:p-12">
          <Contours className="-bottom-60 right-10 size-[34rem] text-brand/15 transition-colors group-hover:text-white/15" />
          <span className="relative">
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-red group-hover:text-brand-sky">Read next</span>
            <span className="mt-3 block font-display text-2xl font-bold sm:text-4xl">{next.label}</span>
          </span>
          <span className="relative grid size-14 shrink-0 place-items-center rounded-full bg-brand-red text-white transition-colors group-hover:bg-brand-sky sm:size-20">
            <Arrow to="right" className="size-6" />
          </span>
        </Link>
      </Container>
    </div>
  );
}
