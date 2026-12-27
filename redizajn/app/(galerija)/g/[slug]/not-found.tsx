import Link from "next/link";
import styles from "@/components/galerija/Galerija.module.css";

/* Pogresan ili obrisan link: kratko objasnjenje umesto engleskog 404. */
export default function NemaGalerije() {
  return (
    <main className={styles.istekla}>
      <p className={styles.oznaka}>Galerija</p>
      <h1>Ova galerija ne postoji.</h1>
      <p>Proverite da li je link prepisan do kraja ili zatražite novi od mladenaca.</p>
      <Link className={styles.dugme} href="/sr/svadbe?utm_source=galerija&utm_medium=404">
        Popzify · snimanje venčanja
      </Link>
    </main>
  );
}
