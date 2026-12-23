import Person from "./Person";
import Scene from "./Scene";

const flags = ["#2f6fd0", "#ffffff", "#d3503b", "#2e9b5b", "#f2c12e"];

// Flag positions along a gently sagging string
const flagX = (side, i) => 330 + side * (52 + i * 60);
const flagY = (i) => [168, 160, 149, 134, 114][i];

export default function VolunteerArt() {
  return (
    <Scene
      sky="#7cc0c4" sun="#fbe3a0" cloud="#fdf6e4" peaks="#7c8fb0" snow="#ffffff" hill="#5c9a78" ground="#3e7a5c" sunX={150}
      floating={
        <g data-depth="-16">
          <Person x={110} y={306} skin="#c98a62" hair="#2a1b16" shirt="#17695f" wave />
          <Person x={556} y={300} skin="#f0c3a0" hair="#d8b070" shirt="#17695f" cap="#fdf6e4" />
          <Person x={262} y={318} skin="#f0c3a0" hair="#7b4a2a" shirt="#1c7a6e" />
          <Person x={410} y={316} skin="#b87850" hair="#1f1512" shirt="#1c7a6e" cap="#c9502f" />
        </g>
      }
    >
      {/* Health camp tent */}
      <g transform="translate(330 176)">
        <path d="M0 0 L176 118 V214 H-176 V118Z" fill="#fdf6e4" />
        <path d="M0 0 L60 118 V214 H-60 V118Z" fill="#e9dcc0" />
        <path d="M0 0 L176 118 H-176Z" fill="#d3603f" />
        <path d="M0 0 L60 118 H-60Z" fill="#b94c2e" />
        <circle cy="78" r="26" fill="#fdf6e4" />
        <path transform="translate(0 78) scale(1.200)" d="M-4 -12 H4 V-4 H12 V4 H4 V12 H-4 V4 H-12 V-4 H-4Z" fill="#17695f" />
      </g>
      {/* Prayer flags strung from the tent top */}
      {[-1, 1].map((side) => (
        <g key={side}>
          <polyline points={["330,176", ...flags.map((_, i) => `${flagX(side, i)},${flagY(i)}`), `${330 + side * 380},84`].join(" ")} fill="none" stroke="#fdf6e4" strokeWidth="2.5" />
          {flags.map((color, i) => (
            <rect key={color} x={flagX(side, i) - 14} y={flagY(i)} width="28" height="24" fill={color} />
          ))}
        </g>
      ))}
    </Scene>
  );
}
