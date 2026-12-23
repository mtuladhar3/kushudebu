import Icon from "@/components/ui/Icon";

export default function FocusCard({ icon, title, text }) {
  return (
    <article data-reveal-item className="rounded-xl border border-white/15 bg-white/10 p-8 backdrop-blur-md">
      <span className="grid size-12 place-items-center rounded-full bg-accent">
        <Icon name={icon} className="size-6" />
      </span>
      <h3 className="mt-8 border-b border-white/15 pb-4 text-2xl font-semibold">{title}</h3>
      <p className="mt-4 text-sm leading-6 text-white/75">{text}</p>
    </article>
  );
}
