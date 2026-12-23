import Person from "./Person";
import Scene from "./Scene";

const HEART = "M0 17 C-30 -3 -19 -27 0 -11 C19 -27 30 -3 0 17Z";

export default function CampArt() {
  return (
    <Scene
      sky="#8ccbd0" sun="#fbe3a0" cloud="#fdf6e4" peaks="#7c8fb0" snow="#ffffff" hill="#5c9a78" ground="#3e7a5c" sunX={330}
      floating={
        <>
          <g data-depth="-16">
            {/* Health worker in a white coat */}
            <Person x={214} y={268} skin="#c98a62" hair="#2a1b16" shirt="#ffffff">
              <path d="M-15 44 L0 70 L15 44" fill="none" stroke="#17695f" strokeWidth="5" />
              <path d="M-20 46 C-24 88 2 92 2 104 M22 46 C26 84 2 90 2 104" fill="none" stroke="#24405a" strokeWidth="3.500" />
              <circle cx="2" cy="110" r="8" fill="#24405a" />
            </Person>
            <Person x={450} y={286} skin="#b87850" hair="#1f1512" shirt="#c9502f" />
          </g>
          <g data-depth="-40">
            <g transform="translate(334 196)">
              <path d="M-52 -40 H52 A16 16 0 0 1 68 -24 V24 A16 16 0 0 1 52 40 H12 L0 58 L-12 40 H-52 A16 16 0 0 1 -68 24 V-24 A16 16 0 0 1 -52 -40Z" fill="#fff" />
              <path transform="translate(0 4) scale(1.300)" d={HEART} fill="#c9502f" />
            </g>
          </g>
        </>
      }
    >
      <g transform="translate(476 268)">
        <rect width="170" height="110" fill="#fff6ea" />
        <path d="M-16 6 L26 -44 H144 L186 6Z" fill="#3c8a76" />
        <rect x="116" y="30" width="34" height="32" fill="#7fb7cc" />
      </g>
    </Scene>
  );
}
