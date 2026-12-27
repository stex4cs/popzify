import { waVeza } from "@/lib/whatsapp";
import styles from "./Galerija.module.css";

/** Galerija kojoj je prosao rok: fajlovi se vise ne nude, ali ostaje kontakt. */
export default function Istekla({ naslov }: { naslov: string }) {
  return (
    <main className={styles.istekla}>
      <p className={styles.oznaka}>Galerija</p>
      <h1>{naslov}</h1>
      <p>Ova galerija više nije dostupna. Ako vam fotografije i dalje trebaju, javite nam se.</p>
      <a
        className={styles.dugme}
        href={waVeza(`Zdravo! Treba mi galerija: ${naslov}.`)}
        target="_blank"
        rel="noopener"
      >
        Pišite nam na WhatsApp
      </a>
    </main>
  );
}
