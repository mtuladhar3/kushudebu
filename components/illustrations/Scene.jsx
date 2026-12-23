// Shared landscape for the four illustrations. Groups marked data-depth move at their own
// speed while scrolling: the number is how far (in SVG units) they travel each way.
const Cloud = ({ x, y, scale = 1, fill }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} fill={fill}>
    <circle cx="0" cy="0" r="34" />
    <circle cx="42" cy="-20" r="44" />
    <circle cx="94" cy="-8" r="38" />
    <circle cx="132" cy="6" r="26" />
    <rect x="-34" y="0" width="192" height="34" rx="17" />
  </g>
);

export default function Scene({ sky, sun, cloud, peaks, snow, hill, ground, sunX = 480, children, floating }) {
  return (
    <svg viewBox="0 0 660 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 size-full">
      <rect width="660" height="460" fill={sky} />
      <g data-depth="70">
        <circle cx={sunX} cy="150" r="92" fill={sun} />
      </g>
      <g data-depth="38">
        <Cloud x={60} y={130} fill={cloud} />
        <Cloud x={430} y={210} scale={1.25} fill={cloud} />
        <Cloud x={270} y={80} scale={0.6} fill={cloud} />
      </g>
      <g data-depth="24">
        <path fill={peaks} d="M-20 350 L95 215 L160 275 L285 150 L395 280 L470 225 L590 165 L700 300 V560 H-20Z" />
        <path fill={snow} d="M285 150 L322 194 L303 190 L288 206 L268 188 L246 189Z M590 165 L627 208 L608 203 L590 217 L572 200 L546 203Z M95 215 L118 236 L102 235 L92 246 L80 235 L77 236Z" />
      </g>
      <g data-depth="12">
        <path fill={hill} d="M-20 330 C120 270 240 350 370 315 S580 270 690 320 V560 H-20Z" />
      </g>
      <g data-depth="-6">
        <path fill={ground} d="M-20 392 C130 350 300 396 440 372 S610 362 690 386 V560 H-20Z" />
        {children}
      </g>
      {floating}
    </svg>
  );
}
