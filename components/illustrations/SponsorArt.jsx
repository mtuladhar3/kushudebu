import Scene from "./Scene";

const Leaf = ({ x, y, angle, size = 1 }) => (
  <path transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`} d="M0 0 C10 -20 38 -22 52 -6 C38 12 14 14 0 0Z" fill="#6fae5d" />
);

const Plant = ({ x, height, pairs }) => (
  <g transform={`translate(${x} 394)`}>
    <path d={`M0 0 C-5 ${-height * 0.4} 5 ${-height * 0.7} 0 ${-height}`} stroke="#3f7d46" strokeWidth="6" strokeLinecap="round" fill="none" />
    {Array.from({ length: pairs }, (_, i) => {
      const y = -height * ((i + 1) / pairs);
      const size = 0.7 + (pairs - i) * 0.12;
      return (
        <g key={i}>
          <Leaf x={0} y={y} angle={-28} size={size} />
          <g transform="scale(-1 1)">
            <Leaf x={0} y={y + 5} angle={-28} size={size} />
          </g>
        </g>
      );
    })}
    <ellipse cy="4" rx="42" ry="13" fill="#5f4428" />
  </g>
);

// Each plant is taller than the last: steady giving, steady growth.
export default function SponsorArt() {
  return (
    <Scene sky="#f4cf72" sun="#fdf0b8" cloud="#fff7dc" peaks="#a3a55f" snow="#fffbea" hill="#7f9a4b" ground="#8a6a3b" sunX={150}>
      <Plant x={104} height={42} pairs={1} />
      <Plant x={236} height={92} pairs={2} />
      <Plant x={376} height={156} pairs={3} />
      <g>
        <Plant x={536} height={214} pairs={4} />
        <path transform="translate(536 160) scale(1.7)" d="M0 17 C-30 -3 -19 -27 0 -11 C19 -27 30 -3 0 17Z" fill="#c9502f" />
      </g>
    </Scene>
  );
}
