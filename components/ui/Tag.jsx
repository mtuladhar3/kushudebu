export default function Tag({ tone = "bg-deep", children }) {
  return (
    <span className={`inline-block rounded-full px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white ${tone}`}>
      {children}
    </span>
  );
}
