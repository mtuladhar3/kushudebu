import Person from "./Person";
import Scene from "./Scene";

const books = [
  { x: 330, y: 372, w: 236, color: "#24507a" },
  { x: 350, y: 330, w: 206, color: "#c9502f" },
  { x: 336, y: 288, w: 214, color: "#17695f" },
];

export default function ScholarArt() {
  return (
    <Scene
      sky="#f4cf72" sun="#fdf0b8" cloud="#fff7dc" peaks="#a3a55f" snow="#fffbea" hill="#7f9a4b" ground="#5d7a3c" sunX={440}
      floating={
        <>
          <g data-depth="-16">
            <Person x={190} y={262} skin="#c98a62" hair="#2a1b16" shirt="#4a8fc0" wave>
              {/* School bag straps */}
              <path d="M-24 48 V150 M24 48 V150" stroke="#8a3a24" strokeWidth="9" />
            </Person>
          </g>
          <g data-depth="-40">
            {/* Graduation cap */}
            <g transform="translate(446 226)">
              <path d="M-52 4 V38 C-30 58 30 58 52 38 V4Z" fill="#1b2f45" />
              <path d="M0 -38 L104 0 L0 38 L-104 0Z" fill="#24405a" />
              <path d="M0 0 L78 14 V56" fill="none" stroke="#f2b13c" strokeWidth="5" />
              <path d="M70 54 H86 L90 84 H66Z" fill="#f2b13c" />
            </g>
          </g>
        </>
      }
    >
      {books.map((book) => (
        <g key={book.color} transform={`translate(${book.x} ${book.y})`}>
          <rect width={book.w} height="42" rx="7" fill={book.color} />
          <rect x="16" y="8" width={book.w - 16} height="26" fill="#fffbea" />
          <path d={`M24 17 H${book.w} M24 25 H${book.w}`} stroke="#e2d6b8" strokeWidth="2.500" />
        </g>
      ))}
    </Scene>
  );
}
