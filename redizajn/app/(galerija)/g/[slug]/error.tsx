"use client";

import styles from "@/components/galerija/Galerija.module.css";

/* Skladiste trenutno ne odgovara: umesto prazne strane, poruka i ponovni pokusaj. */
export default function Greska({ reset }: { error: Error; reset: () => void }) {
  return (
    <main className={styles.istekla}>
      <p className={styles.oznaka}>Galerija</p>
      <h1>Galerija se trenutno ne učitava.</h1>
      <p>Proverite internet i pokušajte ponovo za minut.</p>
      <button type="button" className={styles.dugme} onClick={() => reset()}>
        Pokušaj ponovo
      </button>
    </main>
  );
}
