import Chevron from "@/components/ui/Chevron";

// Opens on hover with a mouse, and on click or keyboard otherwise.
export default function NavDropdown({ item, open, onChange, linkClass, current }) {
  return (
    <li
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && onChange(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && onChange(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && onChange(false)}
      onKeyDown={(e) => e.key === "Escape" && onChange(false)}
    >
      <button type="button" aria-expanded={open} onClick={(e) => onChange(e.nativeEvent.pointerType === "mouse" ? true : !open)} className={linkClass}>
        {current && <span aria-hidden="true" className="size-2 rounded-full bg-brand-red" />}
        {item.label}
        <Chevron open={open} />
      </button>
      <div className={`absolute left-0 top-full pt-2 transition-all duration-200 ${open ? "" : "invisible translate-y-2 opacity-0"}`}>
        <ul className={`${item.children.length > 4 ? "w-72" : "w-48"} rounded-lg border border-edge bg-white p-1.5`}>
          {item.children.map((child) => (
            <li key={child.label}>
              <a href={child.href} onClick={() => onChange(false)} className="block rounded-md px-3.5 py-2.5 transition-colors hover:bg-mist hover:text-brand-red">
                {child.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
