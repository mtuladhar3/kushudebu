import Scene from "./Scene";

const Sparkle = ({ x, y, scale = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${scale})`} d="M0 -20 C3 -5 5 -3 20 0 C5 3 3 5 0 20 C-3 5 -5 3 -20 0 C-5 -3 -3 -5 0 -20Z" fill="#fffbea" />
);

export default function DentalArt() {
  return (
    <Scene
      sky="#f2b071" sun="#ffe0a0" cloud="#fdebd0" peaks="#c47a5c" snow="#fff6ea" hill="#a45c4e" ground="#6e3a40" sunX={330}
      floating={
        <>
          <g data-depth="-45">
            <Sparkle x={196} y={150} scale={1.3} />
            <Sparkle x={470} y={196} />
            <Sparkle x={446} y={112} scale={0.7} />
          </g>
          <g data-depth="-24">
            {/* Toothbrush */}
            <g transform="translate(520 300) rotate(24)">
              <rect x="-11" y="-66" width="22" height="220" rx="11" fill="#2f8f86" />
              <rect x="-13" y="-120" width="26" height="70" rx="8" fill="#2f8f86" />
              {[0, 1, 2, 3].map((i) => (
                <rect key={i} x="-37" y={-116 + i * 16} width="26" height="12" rx="3" fill="#fffbea" />
              ))}
            </g>
          </g>
        </>
      }
    >
      <g transform="translate(330 270) scale(1.450)">
        <path d="M0 -60 C-30 -85 -85 -70 -82 -15 C-80 25 -60 40 -52 85 C-46 115 -22 112 -18 80 C-14 55 14 55 18 80 C22 112 46 115 52 85 C60 40 80 25 82 -15 C85 -70 30 -85 0 -60Z" fill="#fffdf6" />
        <path d="M-62 -36 C-58 -52 -44 -58 -32 -55" fill="none" stroke="#f0dfc4" strokeWidth="7" strokeLinecap="round" />
        <circle cx="-24" cy="-6" r="5" fill="#3b2420" />
        <circle cx="24" cy="-6" r="5" fill="#3b2420" />
        <path d="M-18 12 Q0 32 18 12" fill="none" stroke="#3b2420" strokeWidth="5" strokeLinecap="round" />
        <circle cx="-42" cy="10" r="8" fill="#f3b49c" />
        <circle cx="42" cy="10" r="8" fill="#f3b49c" />
      </g>
    </Scene>
  );
}
