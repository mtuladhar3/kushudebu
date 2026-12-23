import Reveal from "./Reveal";
import Tag from "./Tag";

export default function SectionIntro({ tag, tone, title, children }) {
  return (
    <Reveal className="mb-12 grid gap-6 lg:grid-cols-[1.6fr_1fr] lg:items-end">
      <div>
        <Tag tone={tone}>{tag}</Tag>
        <h2 className="mt-5 max-w-xl text-4xl font-semibold leading-[1.05] sm:text-6xl">{title}</h2>
      </div>
      {children && <div className="space-y-5 leading-7 text-muted">{children}</div>}
    </Reveal>
  );
}
