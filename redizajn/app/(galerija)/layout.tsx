import { Unbounded, Manrope, JetBrains_Mono } from "next/font/google";
import "../globals.css";
import Analitika from "@/components/Analitika";
import Piksel from "@/components/Piksel";

/* Galerije za klijente (popzify.com/g/...). Poseban koren: bez jezika u
   adresi i bez navigacije sajta, ali isti fontovi i merenje. Piksel je tu
   namerno: gosti sa svadbe su tacno publika za oglase za svadbe. */
const unbounded = Unbounded({
  subsets: ["latin", "latin-ext"],
  weight: ["500", "700"],
  variable: "--font-unbounded",
  display: "swap",
});
const manrope = Manrope({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  variable: "--font-manrope",
  display: "swap",
});
const mono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
  themeColor: "#07060d",
};

export default function GalerijaKoren({ children }: { children: React.ReactNode }) {
  return (
    <html lang="sr-Latn" className={`${unbounded.variable} ${manrope.variable} ${mono.variable}`}>
      <body>
        {children}
        <Analitika />
        <Piksel />
      </body>
    </html>
  );
}
