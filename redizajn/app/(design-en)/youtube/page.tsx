import type { Metadata } from "next";
import Youtube from "@/components/design/Youtube";

export const metadata: Metadata = {
  metadataBase: new URL("https://popzify.com"),
  title: "YouTube thumbnails & video editing | Stefan Popović",
  description:
    "Thumbnails and edits for YouTube channels, from the designer behind Arena Sport's highlight thumbnails. Fixed price per piece, layered files included.",
  alternates: {
    canonical: "/youtube",
    languages: { en: "/youtube", ru: "/youtube/ru", "x-default": "/youtube" },
  },
  openGraph: {
    type: "website",
    siteName: "Popzify",
    title: "YouTube thumbnails & video editing",
    description:
      "Thumbnails and edits for YouTube channels. Fixed price per piece, layered files included.",
    locale: "en_US",
    url: "/youtube",
    images: [{ url: "/design/youtube/intro.webp", width: 1600, height: 900, alt: "Popzify — YouTube thumbnails" }],
  },
};

export default function Strana() {
  return <Youtube jezik="en" />;
}
