import { firma } from "@/lib/privatnost";
import { osoba, veze } from "@/lib/design";
import { intro, montaza, thumbnailovi, yt } from "@/lib/youtube";
import Galerija from "./Galerija";
import styles from "./design.module.css";
import y from "./youtube.module.css";

/**
 * Strana za jutjubere, cilj poslovnih mejlova sa ponudom thumbnailova i
 * montaze. Isti svet kao /design (zaglavlje, galerija, kraj), ali kraca:
 * covek je stigao iz mejla i treba za pola minuta da vidi rad i nadje
 * kako da odgovori.
 *
 * Intro video ima zvuk, pa se ne pusta sam: kontrole i poster, a pustanje
 * je odluka posetioca.
 */
export default function Youtube() {
  const natpisi = {
    uvecaj: yt.uvecaj,
    zatvori: yt.zatvori,
    prethodna: yt.prethodna,
    sledeca: yt.sledeca,
  };

  return (
    <main className={styles.page}>
      <span className="corner tl" />
      <span className="corner tr" />

      <header className={styles.top}>
        <a className={styles.brand} href="/en">
          <b>Pop</b>zify
        </a>
        <div className={styles.desno}>
          <a className="mono" href="#thumbnails">
            {yt.thumbNaslov}
          </a>
          <a className="mono" href="#editing">
            {yt.editNaslov}
          </a>
          <a className="mono" href="#kontakt">
            Contact
          </a>
        </div>
      </header>

      <section className={styles.uvod}>
        <div className={styles.uvodTekst}>
          <p className="mono">{yt.eyebrow}</p>
          <h1 className="display">
            {yt.naslov} <em className="outline">{yt.naglasak}</em>
          </h1>
          <p className="lead">{yt.uvod}</p>
          <p className={styles.potpis}>
            <strong>{osoba.ime}</strong>
            <span className="mono">{yt.uloga}</span>
          </p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className={styles.foto}
          src={osoba.foto}
          alt={osoba.ime}
          width={720}
          height={864}
          decoding="async"
        />
      </section>

      <section className={y.film}>
        <div className={y.kadar}>
          <video
            src={intro.video}
            poster={intro.poster}
            controls
            playsInline
            preload="none"
            aria-label="Stefan Popović — YouTube thumbnails and video editing, 30-second intro"
          />
        </div>
        <p className={`mono ${y.oznaka}`}>
          <span className={y.rec} aria-hidden="true" /> {yt.videoOznaka}
        </p>
      </section>

      <section className={styles.projekat} id="thumbnails">
        <div className={styles.zaglavljeProjekta}>
          <h2 className="display">{yt.thumbNaslov}</h2>
          <p className={`mono ${styles.grana}`}>Arena Sport · YouTube</p>
          <p className={styles.uvodProjekta}>{yt.thumbP}</p>
        </div>
        <Galerija slike={thumbnailovi} natpisi={natpisi} />
      </section>

      <section className={styles.projekat} id="editing">
        <div className={styles.zaglavljeProjekta}>
          <h2 className="display">{yt.editNaslov}</h2>
          <p className={`mono ${styles.grana}`}>Arenica TV</p>
          <p className={styles.uvodProjekta}>{yt.editP}</p>
        </div>
        <Galerija slike={montaza} natpisi={natpisi} />
      </section>

      <section className={y.koraci}>
        <p className="mono">{yt.korakNaslov}</p>
        <ol>
          {yt.koraci.map((k, i) => (
            <li key={k.naslov}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <h3>{k.naslov}</h3>
              <p>{k.tekst}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.kraj} id="kontakt">
        <h2 className="display">{yt.kontaktNaslov}</h2>
        <p className="lead">{yt.kontaktP}</p>
        <div className={styles.akcije}>
          <a className={styles.dugme} href={`mailto:${firma.email}?subject=Thumbnails%20for%20my%20channel`}>
            {yt.pisi}
          </a>
          <a className={styles.dugmeTiho} href={veze.whatsapp} target="_blank" rel="noopener">
            {yt.vatsap}
          </a>
        </div>
        <p className={`mono ${y.adresa}`}>{firma.email}</p>
      </section>

      <footer className={styles.foot}>
        <p className="mono">
          {osoba.ime} · {firma.ime} · {firma.sediste} · <a href="/design">{yt.radovi}</a> ·{" "}
          <a href="/en">{yt.nazad}</a>
        </p>
      </footer>
    </main>
  );
}
