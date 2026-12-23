import Scene from "./Scene";

// Green on purpose: a red cross on white is a protected emblem.
const Plus = ({ x, y, size = 24, fill }) => (
  <path transform={`translate(${x} ${y}) scale(${size / 24})`} d="M-4 -12 H4 V-4 H12 V4 H4 V12 H-4 V4 H-12 V-4 H-4Z" fill={fill} />
);

export default function SupplyArt() {
  return (
    <Scene sky="#5ba3bf" sun="#f9d98c" cloud="#f3ead2" peaks="#6f86a8" snow="#ffffff" hill="#4d8c80" ground="#2f6462" sunX={520}>
      {/* Contents, tucked behind the crate */}
      <g transform="translate(196 206)">
        <rect x="14" y="-14" width="40" height="18" rx="4" fill="#fdf6e8" />
        <rect width="68" height="120" rx="12" fill="#c9762f" />
        <rect y="34" width="68" height="46" fill="#fdf6e8" />
        <Plus x={34} y={57} size={28} fill="#2f6462" />
      </g>
      <g transform="translate(276 176)">
        <rect width="104" height="150" rx="8" fill="#fdf6e8" />
        <rect width="104" height="30" rx="8" fill="#b0452f" />
        <Plus x={52} y={78} size={54} fill="#2f6462" />
      </g>
      <g transform="translate(394 224) rotate(9)">
        <rect width="62" height="100" rx="9" fill="#d5e3ea" />
        {[20, 46, 72].map((y) => [18, 44].map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="9" fill="#e98a6c" />))}
      </g>
      {/* Crate */}
      <g transform="translate(168 298)">
        <rect width="324" height="112" rx="6" fill="#c08a4e" />
        <path d="M0 37 H324 M0 75 H324" stroke="#94622f" strokeWidth="4" />
        <rect width="20" height="112" fill="#a87338" />
        <rect x="304" width="20" height="112" fill="#a87338" />
        <rect x="112" y="24" width="100" height="64" rx="8" fill="#fdf6e8" />
        <Plus x={162} y={56} size={42} fill="#2f6462" />
      </g>
      {/* Bandage roll and small bottle beside it */}
      <g transform="translate(118 384)">
        <circle r="28" fill="#fdf6e8" />
        <circle r="17" fill="none" stroke="#d8c9a8" strokeWidth="3" />
        <circle r="7" fill="#d8c9a8" />
      </g>
      <g transform="translate(522 344)">
        <rect x="9" y="-12" width="26" height="14" rx="3" fill="#fdf6e8" />
        <rect width="44" height="66" rx="9" fill="#e98a6c" />
        <rect y="20" width="44" height="24" fill="#fdf6e8" />
      </g>
    </Scene>
  );
}
