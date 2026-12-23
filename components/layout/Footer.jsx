import Container from "@/components/ui/Container";
import { menuGroups, organization } from "@/data/siteData";

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-deep pt-20 text-white">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {menuGroups.map((group) => (
            <div key={group.title}>
              <h2 className="border-b border-white/15 pb-4 text-lg font-semibold">{group.title}</h2>
              <ul className="mt-4 space-y-3">
                {group.links.map((label) => (
                  <li key={label}>
                    <a href="#" className="text-sm text-white/65 transition-colors hover:text-white">
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* SVG text always stretches to exactly the content width */}
        <svg viewBox="0 0 1000 200" aria-hidden="true" className="mt-16 block w-full">
          <text x="0" y="160" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="currentColor" fontSize="200" fontWeight="700" className="font-display opacity-95">
            Kushudebu
          </text>
        </svg>

        <div className="flex flex-col gap-4 border-t border-white/15 py-8 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>
            © 2026 {organization.name} ({organization.shortName}). All rights reserved.
          </p>
          <p>Reg. No. {organization.regNo}</p>
          <p>Developed and maintained by Webtech Nepal</p>
          <a href="#top" className="self-start rounded-full border border-white/30 px-5 py-2.5 font-bold uppercase tracking-wider text-white transition-colors hover:bg-white hover:text-deep">
            Back to top ↑
          </a>
        </div>
      </Container>
    </footer>
  );
}
