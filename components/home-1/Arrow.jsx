const rotation = { up: "", right: "rotate-45", down: "rotate-[135deg]" };

export default function Arrow({ to = "up", className = "size-4" }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`${className} ${rotation[to]}`}>
      <path d="M3.5 12.500l9-9M5.5 3.500h7v7" />
    </svg>
  );
}
