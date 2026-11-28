import type { Metadata } from "next";
import Youtube from "@/components/design/Youtube";

export const metadata: Metadata = {
  metadataBase: new URL("https://popzify.com"),
  title: "Превью для YouTube и видеомонтаж | Stefan Popović",
  description:
    "Превью и монтаж для YouTube-каналов от дизайнера превью Arena Sport. Фиксированная цена за работу, многослойные исходники в комплекте.",
  alternates: {
    canonical: "/youtube/ru",
    languages: { en: "/youtube", ru: "/youtube/ru", "x-default": "/youtube" },
  },
  openGraph: {
    type: "website",
    siteName: "Popzify",
    title: "Превью для YouTube и видеомонтаж",
    description: "Превью и монтаж для YouTube-каналов. Фиксированная цена, многослойные исходники в комплекте.",
    locale: "ru_RU",
    url: "/youtube/ru",
    images: [{ url: "/design/youtube/intro.webp", width: 1600, height: 900, alt: "Popzify — превью для YouTube" }],
  },
};

export default function Strana() {
  return <Youtube jezik="ru" />;
}
