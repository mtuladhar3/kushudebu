import Icon from "@/components/ui/Icon";

export default function ProjectTab({ icon, title, text, active, onSelect }) {
  return (
    <li className={`flex rounded-xl transition-[flex-grow,background-color,color] duration-500 ease-out lg:basis-0 ${active ? "bg-deep text-white lg:grow-[2]" : "bg-cream lg:grow"}`}>
      <button
        type="button"
        onClick={onSelect}
        aria-expanded={active}
        className="group flex w-full items-center gap-5 rounded-xl px-5 py-4 text-left sm:px-6"
      >
        <span className={`grid size-14 shrink-0 place-items-center rounded-xl transition-colors duration-500 ${active ? "bg-accent text-white" : "bg-white text-accent"}`}>
          <Icon name={icon} className="size-7" />
        </span>
        <span className="flex-1">
          <span className="block font-display text-xl font-semibold tracking-tight sm:text-2xl">{title}</span>
          {/* Opens smoothly by growing the grid row from 0 to its natural height */}
          <span className={`grid transition-[grid-template-rows,opacity] duration-500 ease-out ${active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}>
            <span className="overflow-hidden">
              <span className="block pt-2 text-sm leading-6 text-white/80">{text}</span>
            </span>
          </span>
        </span>
        <span aria-hidden="true" className={`text-xl transition-transform duration-500 ${active ? "" : "opacity-50 group-hover:translate-x-1"}`}>
          →
        </span>
      </button>
    </li>
  );
}
