import Person from "./Person";
import Scene from "./Scene";

// Someone in the audience, seen from behind
const Listener = ({ x, y, hair, shirt }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M-62 130 V64 C-62 34 -36 26 0 26 C36 26 62 34 62 64 V130Z" fill={shirt} />
    <circle r="32" fill={hair} />
  </g>
);

export default function TrainingArt() {
  return (
    <Scene
      sky="#9fc7e0" sun="#fbe3a0" cloud="#fdf6e4" peaks="#7288ab" snow="#ffffff" hill="#6a9a6b" ground="#4a7a55" sunX={560}
      floating={
        <>
          <g data-depth="-14">
            <Person x={536} y={284} skin="#c98a62" hair="#2a1b16" shirt="#c9502f" />
          </g>
          <g data-depth="-34">
            <Listener x={110} y={366} hair="#2a1b16" shirt="#e0a83a" />
            <Listener x={266} y={382} hair="#5b3420" shirt="#17695f" />
            <Listener x={420} y={370} hair="#1f1512" shirt="#24507a" />
          </g>
        </>
      }
    >
      {/* Teaching board */}
      <path d="M150 330 L128 430 M396 330 L418 430" stroke="#8a5a30" strokeWidth="10" strokeLinecap="round" />
      <rect x="96" y="120" width="354" height="216" rx="12" fill="#a87338" />
      <rect x="110" y="134" width="326" height="188" rx="6" fill="#23504a" />
      <path transform="translate(182 214) scale(2)" d="M0 17 C-30 -3 -19 -27 0 -11 C19 -27 30 -3 0 17Z" fill="#f0a58f" />
      <path d="M246 214 H282 L296 182 L316 246 L332 200 L342 214 H408" fill="none" stroke="#fffbea" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M250 268 H400 M250 288 H350" stroke="#fffbea" strokeOpacity="0.45" strokeWidth="6" strokeLinecap="round" />
    </Scene>
  );
}
