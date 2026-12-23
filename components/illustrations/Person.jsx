// Simple half-length figure. `children` are drawn on top of the shirt.
export default function Person({ x, y, skin, hair, shirt, cap, wave, children }) {
  return (
  <g transform={`translate(${x} ${y}) scale(1.35)`}>
    {wave && (
      <>
        <path d="M30 62 C52 46 54 20 50 -6" stroke={shirt} strokeWidth="17" strokeLinecap="round" fill="none" />
        <circle cx="49" cy="-20" r="10" fill={skin} />
      </>
    )}
    <path d="M-42 150 V74 C-42 50 -24 42 0 42 C24 42 42 50 42 74 V150Z" fill={shirt} />
    <path d="M-11 40 L0 56 L11 40Z" fill={skin} />
    <rect x="-8" y="26" width="16" height="18" fill={skin} />
    <circle cy="12" r="22" fill={skin} />
    <path d="M-23 13 C-25 -18 25 -18 23 13 C14 2 -10 0 -23 13Z" fill={cap ?? hair} />
    {cap && <path d="M-4 3 C10 -2 28 2 36 9 C24 11 8 10 -4 3Z" fill={cap} />}
    <circle cx="-7" cy="14" r="2" fill="#2b1c17" />
    <circle cx="9" cy="14" r="2" fill="#2b1c17" />
    <path d="M-6 21 Q1 28 9 21" stroke="#2b1c17" strokeWidth="2" strokeLinecap="round" fill="none" />
    <circle cx="20" cy="70" r="6" fill="#f7be4f" />
    {children}
  </g>
  );
}
