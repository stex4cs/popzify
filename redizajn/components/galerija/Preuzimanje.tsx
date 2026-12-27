"use client";

import { useEffect, useMemo, useState } from "react";
import { velicina, type Stavka } from "@/lib/galerija-zajedno";
import {
  TURA,
  izaberiMesto,
  nacinPreuzimanja,
  preuzmiPojedinacno,
  type Nacin,
  podeli,
  pripremiTuru,
  preuzmiJedan,
  preuzmiZip,
  type Fajl,
} from "./skidanje";
import styles from "./Galerija.module.css";

type Red = { s: Stavka; velika: string; original: string };
type Kvalitet = "telefon" | "original";

function imeTelefon(ime: string) {
  return ime.replace(/\.[^.]+$/, "") + ".jpg";
}

/** "A.png" i "A.jpg" u verziji za telefon postaju isto ime: u ZIP-u bi se pregazili. */
function jedinstvena(f: Fajl[]): Fajl[] {
  const vidjena = new Map<string, number>();
  return f.map((x) => {
    const k = x.ime.toLowerCase();
    const n = vidjena.get(k) ?? 0;
    vidjena.set(k, n + 1);
    return n === 0 ? x : { ...x, ime: x.ime.replace(/(\.[^.]+)?$/, `-${n + 1}$1`) };
  });
}

export function fotografija(n: number) {
  const d = n % 10;
  const s = n % 100;
  if (d === 1 && s !== 11) return `${n} fotografija`;
  if (d >= 2 && d <= 4 && (s < 12 || s > 14)) return `${n} fotografije`;
  return `${n} fotografija`;
}

export default function Preuzimanje({
  stavke,
  imeBaze,
  zatvori,
}: {
  stavke: Red[];
  imeBaze: string;
  zatvori: (gotovo: boolean) => void;
}) {
  const foto = useMemo(() => stavke.filter((r) => r.s.tip === "foto"), [stavke]);
  // Dijalog se otvara tek na klik, nikad na serveru, pa se uredjaj moze
  // proveriti odmah.
  const [nacin, setNacin] = useState<Nacin>(() => nacinPreuzimanja());
  const telefon = nacin === "ios";
  const [kvalitet, setKvalitet] = useState<Kvalitet>(() =>
    nacinPreuzimanja() === "racunar" ? "original" : "telefon",
  );

  const [stanje, setStanje] = useState<"izbor" | "radi" | "spremno" | "gotovo" | "greska">("izbor");
  const [gotovo, setGotovo] = useState(0);
  const [tura, setTura] = useState(0);
  const [spremni, setSpremni] = useState<File[]>([]);

  const fajlovi: Fajl[] = jedinstvena(
    foto.map((r) =>
      kvalitet === "telefon" ? { url: r.velika, ime: imeTelefon(r.s.ime) } : { url: r.original, ime: r.s.ime },
    ),
  );
  const ukupno = foto.reduce((a, r) => a + (kvalitet === "telefon" ? r.s.velW : r.s.vel), 0);
  const ture = Math.ceil(fajlovi.length / TURA);
  const trenutnaTura = fajlovi.slice(tura * TURA, (tura + 1) * TURA);

  useEffect(() => {
    const tast = (e: KeyboardEvent) => {
      if (e.key === "Escape" && stanje !== "radi") {
        e.stopImmediatePropagation();
        zatvori(stanje === "gotovo");
      }
    };
    window.addEventListener("keydown", tast, true);
    return () => window.removeEventListener("keydown", tast, true);
  }, [stanje, zatvori]);

  async function naRacunar() {
    const jedan = fajlovi.length === 1;
    const ime = jedan ? fajlovi[0].ime : `${imeBaze}-izbor-${fajlovi.length}.zip`;
    let mesto = null;
    try {
      mesto = await izaberiMesto(ime, !jedan);
    } catch (e) {
      // Odustao od izbora mesta; svaka druga greska: cuvanje na stari nacin.
      if ((e as Error).name === "AbortError") return;
      mesto = null;
    }
    setStanje("radi");
    setGotovo(0);
    try {
      if (jedan) {
        await preuzmiJedan(fajlovi[0], mesto);
        setGotovo(1);
      } else {
        await preuzmiZip(fajlovi, ime, mesto, setGotovo);
      }
      setStanje("gotovo");
      meri();
    } catch {
      setStanje("greska");
    }
  }

  async function naAndroid() {
    setStanje("radi");
    setGotovo(0);
    try {
      await preuzmiPojedinacno(fajlovi, setGotovo);
      setStanje("gotovo");
      meri();
    } catch {
      setStanje("greska");
    }
  }

  async function pripremi() {
    setStanje("radi");
    setGotovo(0);
    try {
      setSpremni(await pripremiTuru(trenutnaTura, setGotovo));
      setStanje("spremno");
    } catch {
      setStanje("greska");
    }
  }

  async function sacuvaj() {
    try {
      await podeli(spremni);
    } catch (e) {
      if ((e as Error).name === "AbortError") return; // zatvorio meni, moze ponovo
      setStanje("greska");
      return;
    }
    setSpremni([]);
    if (tura + 1 < ture) {
      setTura(tura + 1);
      setStanje("izbor");
    } else {
      setStanje("gotovo");
      meri();
    }
  }

  function meri() {
    const w = window as unknown as { gtag?: (...a: unknown[]) => void };
    w.gtag?.("event", "galerija_preuzimanje", { broj: fajlovi.length, kvalitet });
  }

  const ukupnoTura = trenutnaTura.length;

  return (
    <div className={styles.dijalogPozadina} onClick={() => stanje !== "radi" && zatvori(stanje === "gotovo")}>
      <div
        className={styles.dijalog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="preuzimanje-naslov"
        onClick={(e) => e.stopPropagation()}
      >
        <p className={styles.oznaka}>Preuzimanje</p>
        <h3 id="preuzimanje-naslov">{fotografija(foto.length)}</h3>

        {stanje === "izbor" && tura === 0 && (
          <fieldset className={styles.kvalitet}>
            <legend className={styles.skriveno}>Kvalitet</legend>
            <label>
              <input
                type="radio"
                name="kvalitet"
                checked={kvalitet === "telefon"}
                onChange={() => setKvalitet("telefon")}
              />
              <span>
                <strong>Za telefon i deljenje</strong>
                <em>2048 px · {velicina(foto.reduce((a, r) => a + r.s.velW, 0))}</em>
              </span>
            </label>
            <label>
              <input
                type="radio"
                name="kvalitet"
                checked={kvalitet === "original"}
                onChange={() => setKvalitet("original")}
              />
              <span>
                <strong>Puna rezolucija</strong>
                <em>Original, za štampu · {velicina(foto.reduce((a, r) => a + r.s.vel, 0))}</em>
              </span>
            </label>
          </fieldset>
        )}

        {stanje === "radi" && (
          <div className={styles.napredak}>
            <div className={styles.napredakTraka}>
              <span style={{ width: `${(gotovo / Math.max(1, telefon ? ukupnoTura : fajlovi.length)) * 100}%` }} />
            </div>
            <p>
              Preuzimam {gotovo} / {telefon ? ukupnoTura : fajlovi.length}
              {!telefon && ` · ${velicina(ukupno)}`}
            </p>
          </div>
        )}

        {stanje === "gotovo" && (
          <p className={styles.poruka}>
            {nacin === "android"
              ? "Gotovo. Fotografije su u Preuzimanjima i u galeriji telefona."
              : "Gotovo. Fotografije su sačuvane."}
          </p>
        )}
        {stanje === "greska" && (
          <p className={styles.poruka}>
            Preuzimanje je prekinuto. Proverite internet i pokušajte ponovo.
          </p>
        )}

        <div className={styles.dijalogDugmad}>
          {telefon ? (
            <>
              {stanje === "izbor" && (
                <button type="button" className={styles.dugme} onClick={pripremi}>
                  {ture > 1 ? `Pripremi ${tura + 1}. deo od ${ture}` : "Pripremi"}
                </button>
              )}
              {stanje === "spremno" && (
                <button type="button" className={styles.dugme} onClick={sacuvaj}>
                  Sačuvaj u galeriju{ture > 1 ? ` (${tura + 1}/${ture})` : ""}
                </button>
              )}
              {stanje === "greska" && (
                <button type="button" className={styles.dugme} onClick={pripremi}>
                  Pokušaj ponovo
                </button>
              )}
            </>
          ) : nacin === "android" ? (
            (stanje === "izbor" || stanje === "greska") && (
              <button type="button" className={styles.dugme} onClick={naAndroid}>
                Preuzmi · {velicina(ukupno)}
              </button>
            )
          ) : (
            (stanje === "izbor" || stanje === "greska") && (
              <button type="button" className={styles.dugme} onClick={naRacunar}>
                {fajlovi.length === 1 ? "Preuzmi" : "Preuzmi ZIP"} · {velicina(ukupno)}
              </button>
            )
          )}
          {stanje !== "radi" && (
            <button type="button" className={styles.dugmeTiho} onClick={() => zatvori(stanje === "gotovo")}>
              {stanje === "gotovo" ? "Zatvori" : "Otkaži"}
            </button>
          )}
        </div>

        {telefon && stanje === "spremno" && (
          <p className={styles.napomena}>Na iPhone-u u meniju izaberite „Sačuvaj slike“.</p>
        )}
        {nacin === "android" && stanje === "izbor" && (
          <p className={styles.napomena}>
            Fotografije idu u Preuzimanja i vide se u galeriji telefona. Ako telefon pita da
            dozvoli više preuzimanja, izaberite Dozvoli.
          </p>
        )}
        {nacin !== "racunar" && stanje === "izbor" && tura === 0 && fajlovi.length > 1 && (
          <button type="button" className={styles.link} onClick={() => setNacin("racunar")}>
            Radije kao ZIP arhiva
          </button>
        )}
      </div>
    </div>
  );
}
