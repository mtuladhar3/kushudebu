import { Geist, Inter_Tight, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"] });
const baskerville = Libre_Baskerville({ variable: "--font-baskerville", subsets: ["latin"], weight: "400", style: "italic" });

export const metadata = {
  title: "Kushudebu Public Health Mission Nepal",
  description:
    "A non-profit, non-government organization improving health care in the remote villages of Solukhumbu, Nepal.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geist.variable} ${interTight.variable} ${baskerville.variable}`} data-scroll-behavior="smooth">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
