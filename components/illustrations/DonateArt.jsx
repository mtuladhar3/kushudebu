import Scene from "./Scene";

const Coin = ({ x, y, r = 19 }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill="#d98a1f" cx="2" cy="3" />
    <circle r={r} fill="#f7be4f" />
    <circle r={r * 0.68} fill="none" stroke="#d98a1f" strokeWidth="2.5" />
  </g>
);

export default function DonateArt() {
  return (
    <Scene
      sky="#f0a45f" sun="#ffd98a" cloud="#fbe3c0" peaks="#b9674f" snow="#fff3e4" hill="#8c4a45" ground="#5e3038" sunX={330}
      floating={
        <>
          <g data-depth="-70"><Coin x={318} y={150} /></g>
          <g data-depth="-45"><Coin x={352} y={205} r={16} /></g>
          <g data-depth="-95"><Coin x={296} y={90} r={14} /></g>
        </>
      }
    >
      {/* Health post with the mission's green roof */}
      <g transform="translate(486 318)">
        <rect width="132" height="60" fill="#fff6ea" />
        <path d="M-12 4 L20 -34 H112 L144 4Z" fill="#3c8a76" />
        <rect x="54" y="20" width="24" height="40" fill="#8a4b2c" />
        <rect x="14" y="20" width="24" height="20" fill="#7fb7cc" />
        <rect x="94" y="20" width="24" height="20" fill="#7fb7cc" />
      </g>
      {/* Collection box */}
      <g transform="translate(232 268)">
        <path d="M0 22 L24 0 H172 L196 22Z" fill="#d9694c" />
        <rect x="66" y="8" width="64" height="7" rx="3.5" fill="#5e1f16" />
        <rect y="22" width="196" height="136" rx="8" fill="#b0452f" />
        <rect y="22" width="196" height="14" fill="#96371f" />
        <path transform="translate(98 100) scale(1.9)" d="M0 17 C-30 -3 -19 -27 0 -11 C19 -27 30 -3 0 17Z" fill="#fff6ea" />
      </g>
      {/* A few coins already on the ground */}
      <Coin x={176} y={404} r={17} />
      <Coin x={204} y={414} r={17} />
      <Coin x={456} y={412} r={17} />
    </Scene>
  );
}
