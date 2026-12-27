import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { adresaNaslovne, istekla, ucitajGaleriju } from "@/lib/galerija";
import { datumLepo } from "@/lib/galerija-zajedno";
import Galerija from "@/components/galerija/Galerija";
import Istekla from "@/components/galerija/Istekla";
import styles from "@/components/galerija/Galerija.module.css";

type Props = { params: Promise<{ slug: string }> };

/* Privatna strana: ne ide u pretragu i ne prati linkove. Pregled linka
   (WhatsApp, Viber) i dalje radi, jer on cita og oznake, ne robots. */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = await ucitajGaleriju(slug);
  const robots = { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } };
  if (!g) return { title: "Galerija | Popzify", robots };
  const m = g.manifest;
  const naslov = `${m.naslov} · ${datumLepo(m.datum)}`;
  const slika = await adresaNaslovne(slug);
  return {
    metadataBase: new URL("https://popzify.com"),
    title: `${naslov} | Popzify`,
    description: "Fotografije i video sa venčanja. Izaberite i preuzmite u punoj rezoluciji.",
    robots,
    openGraph: {
      type: "website",
      siteName: "Popzify",
      title: naslov,
      description: "Fotografije i video. Izaberite i preuzmite u punoj rezoluciji.",
      images: slika ? [{ url: slika, width: 1200, height: 630, alt: m.naslov }] : undefined,
    },
  };
}

async function Sadrzaj({ params }: Props) {
  const { slug } = await params;
  const g = await ucitajGaleriju(slug);
  if (!g) notFound();
  if (istekla(g.manifest)) return <Istekla naslov={g.manifest.naslov} />;
  return <Galerija manifest={g.manifest} izvor={g.izvor} />;
}

export default function Page({ params }: Props) {
  return (
    <Suspense fallback={<div className={styles.cekanje} aria-label="Učitavanje" />}>
      <Sadrzaj params={params} />
    </Suspense>
  );
}
