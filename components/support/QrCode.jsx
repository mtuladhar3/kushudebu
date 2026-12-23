import QRCode from "qrcode";

// Draws any text as a QR code, so it always matches the details on the page.
export default function QrCode({ text, label, className = "" }) {
  const { modules } = QRCode.create(text, { errorCorrectionLevel: "M" });
  const { size, data } = modules;
  let path = "";
  data.forEach((dark, i) => {
    if (dark) path += `M${i % size} ${Math.floor(i / size)}h1v1h-1z`;
  });

  // The white margin around the code helps phones read it.
  return (
    <svg viewBox={`-3 -3 ${size + 6} ${size + 6}`} role="img" aria-label={label} shapeRendering="crispEdges" className={`bg-white ${className}`}>
      <path d={path} className="fill-brand" />
    </svg>
  );
}
