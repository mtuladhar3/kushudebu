import { cacheLife } from "next/cache";
import Image from "next/image";
import Container from "@/components/ui/Container";
import { mainMenu, organization } from "@/data/siteData";

// A menu with its own page is listed once; otherwise its dropdown items are listed.
const links = mainMenu.flatMap((item) => (item.href ? item : item.children));

// Cached for a day at a time, so the year moves on without a new release.
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

export default function Footer() {
  return (
    <footer className="relative bg-brand text-white">
      <div className="absolute inset-0 overflow-hidden">
        <Image src="/images/dummy/hero/village.jpg" alt="" fill sizes="100vw" className="object-cover opacity-15" />
      </div>

      <a href="#top" className="absolute left-1/2 top-0 size-36 -translate-x-1/2 -translate-y-1/2 rounded-full bg-mist p-2.5">
        <Image src="/images/kushudebu-logo.png" alt="Back to top" width={480} height={480} sizes="144px" className="size-full" />
      </a>

      <Container className="relative">
        <div className="flex flex-col items-center pb-12 pt-28 text-center">
          <p className="font-display text-2xl font-semibold">{organization.name}</p>
          <nav aria-label="Footer" className="mt-7">
            <ul className="flex flex-wrap justify-center gap-x-7 gap-y-1 text-sm font-medium">
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="block py-2 text-white/85 transition-colors hover:text-white hover:underline hover:underline-offset-4">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-col items-center gap-3 border-t border-white/20 py-7 text-center text-xs text-white/75 md:flex-row md:justify-between">
          <p>
            © <CurrentYear /> {organization.shortName}. All rights reserved.
          </p>
          <p>
            Reg. No. {organization.regNo} · SWC No. {organization.affiliationNo}
          </p>
          <p>Developed by Webtech Nepal</p>
        </div>
      </Container>
    </footer>
  );
}
