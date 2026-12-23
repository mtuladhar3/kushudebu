// Faint map contour lines, a nod to the mountains. Colour comes from the text colour.
export default function Contours({ className = "" }) {
  return (
    <svg viewBox="0 0 600 600" fill="none" stroke="currentColor" aria-hidden="true" className={`pointer-events-none absolute ${className}`}>
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          transform={`translate(300 300) rotate(${i * 7}) scale(${0.2 + i * 0.1}) translate(-300 -300)`}
          vectorEffect="non-scaling-stroke"
          d="M300 40C420 30 560 130 550 270C542 390 600 470 470 540C360 600 300 500 190 520C70 540 30 420 70 320C105 232 40 150 130 90C200 44 240 45 300 40Z"
        />
      ))}
    </svg>
  );
}
