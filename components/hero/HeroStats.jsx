import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { stats } from "@/data/siteData";

export default function HeroStats() {
  return (
    <div className="relative border-t border-white/15 bg-deep">
      <Container>
        <dl className="grid grid-cols-2 gap-y-6 py-6 lg:grid-cols-4 lg:divide-x lg:divide-white/15">
          {stats.map((stat) => (
            <div key={stat.label} className="flex items-center gap-4 lg:px-8 lg:first:pl-0">
              <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/30 text-[#f0a58f] max-sm:hidden">
                <Icon name={stat.icon} />
              </span>
              <div className="flex flex-col-reverse">
                <dt className="text-xs text-white/70">{stat.label}</dt>
                <dd className="font-display text-2xl font-semibold">{stat.value}</dd>
              </div>
            </div>
          ))}
        </dl>
      </Container>
    </div>
  );
}
