"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  adreseStavke,
  datumKratko,
  datumLepo,
  trajanje,
  velicina,
  type Izvor,
  type Manifest,
  type Stavka,
} from "@/lib/galerija-zajedno";
import { waVeza } from "@/lib/whatsapp";
import Preuzimanje, { fotografija } from "./Preuzimanje";
import styles from "./Galerija.module.css";

type Red = { s: Stavka; deo: number; mala: string; velika: string; original: string };

const POPZIFY_UTM = "utm_source=galerija&utm_medium=link";

export default function Galerija({ manifest: m, izvor }: { manifest: Manifest; izvor: Izvor }) {
  // Ravna lista svih stavki: pregled preko celog ekrana ide kroz delove.
  const sve = useMemo<Red[]>(
    () =>
      m.delovi.flatMap((d, deo) =>
        d.stavke.map((s) => {
          const [mala, velika, original] = adreseStavke(izvor, s);
          return { s, deo, mala, velika, original };
        }),
      ),
    [m, izvor],
  );
  const poId = useMemo(() => new Map(sve.map((r, i) => [r.s.id, i])), [sve]);

  const [izabrane, setIzabrane] = useState<Set<string>>(new Set());
  const [biranje, setBiranje] = useState(false);
  const [otvoren, setOtvoren] = useState<number | null>(null);
  const [zaPreuzimanje, setZaPreuzimanje] = useState<string[] | null>(null);

  // Dug dodir na slici pocinje biranje, kao u galeriji telefona.
  const drzanje = useRef<{ tajmer: number; x: number; y: number } | null>(null);
  // Posle dugog dodira iPhone ponekad ne posalje klik; zato vreme, a ne
  // zastavica koja bi progutala sledeci obican dodir.
  const dugiDodir = useRef<{ id: string; t: number } | null>(null);
  const pusti = () => {
    if (drzanje.current) clearTimeout(drzanje.current.tajmer);
    drzanje.current = null;
  };

  const brojFoto = sve.filter((r) => r.s.tip === "foto").length;
  const brojVideo = sve.length - brojFoto;
  const naslovna = sve.find((r) => r.s.id === m.naslovna) ?? sve[0];
  const aktivnoBiranje = biranje || izabrane.size > 0;

  const prebaci = useCallback((id: string) => {
    setIzabrane((st) => {
      const n = new Set(st);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  }, []);

  const prebaciDeo = (deo: number) => {
    const ids = m.delovi[deo].stavke.filter((s) => s.tip === "foto").map((s) => s.id);
    setIzabrane((st) => {
      const n = new Set(st);
      const sveIzabrane = ids.every((id) => n.has(id));
      for (const id of ids) {
        if (sveIzabrane) n.delete(id);
        else n.add(id);
      }
      return n;
    });
  };

  const imena = m.naslov.split(/\s+i\s+|\s*&\s*/);
  const popzifyZasluga = m.zasluge.find((z) => z.popzify);
  const imeBaze = m.naslov.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "");

  return (
    <main className={styles.strana}>
      {/* ---------------------------------------------------- naslovna */}
      <header className={styles.naslovna}>
        {naslovna && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className={styles.naslovnaSlika}
            src={naslovna.s.tip === "video" ? naslovna.mala : naslovna.velika}
            alt=""
            fetchPriority="high"
            style={m.fokus ? { objectPosition: `${m.fokus[0] * 100}% ${m.fokus[1] * 100}%` } : undefined}
          />
        )}
        <div className={styles.zatamni} aria-hidden />
        <span className={`${styles.ugao} ${styles.ugaoGL}`} aria-hidden />
        <span className={`${styles.ugao} ${styles.ugaoGD}`} aria-hidden />
        <span className={`${styles.ugao} ${styles.ugaoDL}`} aria-hidden />
        <span className={`${styles.ugao} ${styles.ugaoDD}`} aria-hidden />

        <a className={styles.znak} href={`/sr/svadbe?${POPZIFY_UTM}`} aria-label="Popzify">
          {/* Samo slovo P iz znaka (supljina je play trougao), bez podloge i prstena. */}
          <svg viewBox="162 132 188 250" aria-hidden>
            <defs>
              <linearGradient id="galerija-p" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#C7C8FF" />
                <stop offset=".35" stopColor="#7C7FF7" />
                <stop offset=".7" stopColor="#4F46E5" />
                <stop offset="1" stopColor="#B66DFF" />
              </linearGradient>
            </defs>
            <path
              fill="url(#galerija-p)"
              fillRule="evenodd"
              transform="translate(-16 -2)"
              d="M190 136H276A88 88 0 0 1 276 312H246V370A10 10 0 0 1 236 380H190A10 10 0 0 1 180 370V146A10 10 0 0 1 190 136ZM248 186L248 262L312 224Z"
            />
          </svg>
          <span>POPZIFY</span>
        </a>
        <div className={styles.hudGore}>
          <span className={styles.hudDatum}>{datumKratko(m.datum)}</span>
          {m.mesto && <span>{m.mesto}</span>}
        </div>

        <div className={styles.naslovnaTekst}>
          <p className={styles.oznaka}>Venčanje · {datumLepo(m.datum)}</p>
          {m.mesto && <p className={`${styles.oznaka} ${styles.mestoTelefon}`}>{m.mesto}</p>}
          <h1
            className={styles.imena}
            style={{ "--duz": Math.max(...imena.map((x) => x.length + (x === imena[1] ? 2 : 0))) } as React.CSSProperties}
          >
            {imena.length === 2 ? (
              <>
                {imena[0]}
                <span className={styles.i}>&amp;</span>
                {imena[1]}
              </>
            ) : (
              m.naslov
            )}
          </h1>
          <div className={styles.naslovnaDugmad}>
            <a className={styles.dugme} href="#galerija">
              Pogledajte fotografije
              <svg viewBox="0 0 12 12" aria-hidden><path d="M6 1v9M2 6.5 6 10.5 10 6.5" /></svg>
            </a>
            {m.zip && izvor.zipovi[m.zip.kljuc] && (
              <a className={styles.dugmeTiho} href={izvor.zipovi[m.zip.kljuc]} download>
                Preuzmi sve · ZIP {velicina(m.zip.vel)}
              </a>
            )}
          </div>
        </div>

        <div className={styles.hudDole}>
          <span>
            {fotografija(brojFoto)}
            {brojVideo > 0 && ` · ${brojVideo} video`}
          </span>
          <span>{m.delovi.length > 1 ? `SC 01–${String(m.delovi.length).padStart(2, "0")}` : "SC 01"}</span>
        </div>
      </header>

      {/* ---------------------------------------------------- zasluge */}
      <section className={styles.zasluge}>
        <dl>
          {m.zasluge.map((z) => (
            <div key={z.uloga + z.ime}>
              <dt>{z.uloga}</dt>
              <dd>
                {z.ime}
                {z.popzify && (
                  <a href={`/sr/svadbe?${POPZIFY_UTM}`} className={styles.zaslugaPopzify}>
                    Popzify
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
        <p className={styles.uputstvo}>
          Dodirnite fotografiju za pregled. Za više odjednom: <strong>Izaberi</strong>, označite
          fotografije i preuzmite ih. Na telefonu idu pravo u galeriju.
        </p>
      </section>

      {/* ---------------------------------------------------- traka */}
      <nav className={styles.traka} id="galerija" aria-label="Delovi dana">
        <div className={styles.trakaDelovi}>
          {m.delovi.length > 1 &&
            m.delovi.map((d, i) => (
              <a key={i} href={`#deo-${i + 1}`}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {d.ime || "Ostalo"}
              </a>
            ))}
        </div>
        <button
          type="button"
          className={`${styles.izaberi} ${aktivnoBiranje ? styles.izaberiAktivno : ""}`}
          onClick={() => {
            if (aktivnoBiranje) {
              setBiranje(false);
              setIzabrane(new Set());
            } else setBiranje(true);
          }}
        >
          {aktivnoBiranje ? "Otkaži" : "Izaberi"}
        </button>
      </nav>

      {/* ---------------------------------------------------- delovi */}
      {m.delovi.map((d, i) => {
        const foto = d.stavke.filter((s) => s.tip === "foto");
        const svi = foto.length > 0 && foto.every((s) => izabrane.has(s.id));
        return (
          <section key={i} id={`deo-${i + 1}`} className={styles.deo}>
            {(m.delovi.length > 1 || d.ime) && (
              <div className={styles.deoZaglavlje}>
                <p className={styles.oznaka}>
                  SC {String(i + 1).padStart(2, "0")} · {d.stavke.length}
                </p>
                <h2>{d.ime || "Ostalo"}</h2>
                <div className={styles.deoAkcije}>
                  {foto.length > 0 && (
                    <button type="button" onClick={() => prebaciDeo(i)}>
                      {svi ? "Poništi izbor" : "Izaberi sve"}
                    </button>
                  )}
                  {d.zip && izvor.zipovi[d.zip.kljuc] && (
                    <a href={izvor.zipovi[d.zip.kljuc]} download>
                      ZIP · {velicina(d.zip.vel)}
                    </a>
                  )}
                </div>
              </div>
            )}
            <div className={`${styles.mreza} ${aktivnoBiranje ? styles.mrezaBiranje : ""}`}>
              {d.stavke.map((s) => {
                const idx = poId.get(s.id)!;
                const r = sve[idx];
                const izabrana = izabrane.has(s.id);
                return (
                  <div
                    key={s.id}
                    className={`${styles.plocica} ${izabrana ? styles.izabrana : ""}`}
                    style={{ "--ar": (s.w / s.h).toFixed(4) } as React.CSSProperties}
                    onContextMenu={(e) => s.tip === "foto" && e.preventDefault()}
                    onTouchStart={(e) => {
                      if (s.tip !== "foto" || e.touches.length > 1) return;
                      const t = e.touches[0];
                      pusti();
                      drzanje.current = {
                        x: t.clientX,
                        y: t.clientY,
                        tajmer: window.setTimeout(() => {
                          dugiDodir.current = { id: s.id, t: Date.now() };
                          setBiranje(true);
                          setIzabrane((st) => new Set(st).add(s.id));
                          navigator.vibrate?.(12);
                        }, 450),
                      };
                    }}
                    onTouchMove={(e) => {
                      const d = drzanje.current;
                      const t = e.touches[0];
                      if (d && Math.hypot(t.clientX - d.x, t.clientY - d.y) > 10) pusti();
                    }}
                    onTouchEnd={pusti}
                    onTouchCancel={pusti}
                  >
                    <i aria-hidden />
                    <button
                      type="button"
                      className={styles.otvori}
                      aria-label={s.tip === "video" ? `Pusti video ${s.ime}` : `Otvori ${s.ime}`}
                      onClick={() => {
                        const dd = dugiDodir.current;
                        dugiDodir.current = null;
                        if (dd && dd.id === s.id && Date.now() - dd.t < 1000) return; // vec izabrana dugim dodirom
                        if (aktivnoBiranje && s.tip === "foto") prebaci(s.id);
                        else setOtvoren(idx);
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={r.mala} alt="" loading="lazy" decoding="async" width={s.w} height={s.h} />
                    </button>
                    {s.tip === "foto" ? (
                      <button
                        type="button"
                        className={styles.kruzic}
                        aria-pressed={izabrana}
                        aria-label={izabrana ? "Ukloni iz izbora" : "Izaberi"}
                        onClick={() => prebaci(s.id)}
                      >
                        <svg viewBox="0 0 16 16" aria-hidden><path d="M3.5 8.5 6.5 11.5 12.5 5" /></svg>
                      </button>
                    ) : (
                      <span className={styles.trajanje}>
                        <svg viewBox="0 0 10 10" aria-hidden><path d="M2 1 9 5 2 9Z" /></svg>
                        {s.trajanje ? trajanje(s.trajanje) : "Video"}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* ---------------------------------------------------- Popzify */}
      <section className={styles.popzify}>
        <span className={`${styles.ugao} ${styles.ugaoGL}`} aria-hidden />
        <span className={`${styles.ugao} ${styles.ugaoDD}`} aria-hidden />
        <p className={styles.oznaka}>Popzify · video produkcija · Beograd</p>
        <h2>
          Vaše venčanje,
          <br />
          <span className={styles.obris}>kao film.</span>
        </h2>
        <p className={styles.popzifyTekst}>
          {popzifyZasluga
            ? `Video sa ovog venčanja snimili su ${popzifyZasluga.ime} iz Popzify-ja. `
            : "Ovu galeriju je napravio Popzify. "}
          Snimamo venčanja u Beogradu, Novom Sadu i celoj Srbiji: kratak film za deljenje, dužu
          verziju sa ceremonijom i govorima, vertikalni isečak za Instagram i snimke iz vazduha.
        </p>
        <a className={styles.film} href={`/sr/svadbe?${POPZIFY_UTM}`} aria-label="Film sa venčanja na popzify.com">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/svadbe/poster.webp" alt="" loading="lazy" />
          <span className={styles.filmPlay} aria-hidden>
            <svg viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" /><path d="M26 21 45 32 26 43Z" /></svg>
          </span>
          <span className={`${styles.oznaka} ${styles.filmOznaka}`}>Film · venčanje</span>
        </a>
        <div className={styles.popzifyDugmad}>
          <a className={styles.dugme} href={`/sr/svadbe?${POPZIFY_UTM}`}>
            Pogledajte film sa venčanja
          </a>
          <a
            className={styles.dugmeTiho}
            href={waVeza("Zdravo! Pišem sa galerije venčanja na popzify.com, zanima me snimanje.")}
            target="_blank"
            rel="noopener"
          >
            Proverite termin na WhatsApp-u
          </a>
        </div>
      </section>

      <footer className={styles.podnozje}>
        <span>Galerija je privatna. Link delite samo sa gostima.</span>
        <a href={`/sr?${POPZIFY_UTM}`}>popzify.com</a>
      </footer>

      {/* ---------------------------------------------------- izbor */}
      {izabrane.size > 0 && (
        <div className={styles.izbor} role="region" aria-label="Izabrane fotografije">
          <span className={styles.izborBroj}>
            <strong>{izabrane.size}</strong> izabrano
          </span>
          <button type="button" className={styles.izborPonisti} onClick={() => setIzabrane(new Set())}>
            Poništi
          </button>
          <button
            type="button"
            className={styles.dugme}
            onClick={() => setZaPreuzimanje(sve.filter((r) => izabrane.has(r.s.id)).map((r) => r.s.id))}
          >
            Preuzmi
          </button>
        </div>
      )}

      {otvoren !== null && (
        <Pregled
          sve={sve}
          indeks={otvoren}
          postavi={setOtvoren}
          izabrane={izabrane}
          prebaci={prebaci}
          preuzmi={(id) => setZaPreuzimanje([id])}
        />
      )}

      {zaPreuzimanje && (
        <Preuzimanje
          stavke={zaPreuzimanje.map((id) => sve[poId.get(id)!])}
          imeBaze={imeBaze}
          zatvori={(gotovo) => {
            setZaPreuzimanje(null);
            if (gotovo && zaPreuzimanje.length > 1) {
              setIzabrane(new Set());
              setBiranje(false);
            }
          }}
        />
      )}
    </main>
  );
}

/* ====================================================== pregled */

function Pregled({
  sve,
  indeks,
  postavi,
  izabrane,
  prebaci,
  preuzmi,
}: {
  sve: Red[];
  indeks: number;
  postavi: (i: number | null) => void;
  izabrane: Set<string>;
  prebaci: (id: string) => void;
  preuzmi: (id: string) => void;
}) {
  const r = sve[indeks];
  const dodir = useRef<{ x: number; y: number; smer: "x" | "y" | null } | null>(null);
  const scena = useRef<HTMLDivElement>(null);

  const pomeri = (x: number, y: number, glatko: boolean) => {
    const el = scena.current;
    if (!el) return;
    el.style.transition = glatko ? "transform .28s cubic-bezier(.22,1,.36,1), opacity .28s" : "none";
    el.style.transform = x || y ? `translate3d(${x}px, ${y}px, 0)` : "";
    el.style.opacity = y > 0 ? String(Math.max(0.35, 1 - y / 500)) : "";
  };
  // Nova slika uvek krece sa mesta.
  useEffect(() => pomeri(0, 0, false), [indeks]);

  const idi = useCallback(
    (k: number) => postavi(Math.min(sve.length - 1, Math.max(0, indeks + k))),
    [indeks, postavi, sve.length],
  );

  // Dugme "nazad" na telefonu zatvara pregled, a ne napusta galeriju.
  useEffect(() => {
    history.pushState({ pregled: true }, "");
    const nazad = () => postavi(null);
    window.addEventListener("popstate", nazad);
    const koren = document.documentElement;
    const pre = koren.style.overflow;
    koren.style.overflow = "hidden";
    return () => {
      window.removeEventListener("popstate", nazad);
      koren.style.overflow = pre;
    };
  }, [postavi]);

  const zatvori = useCallback(() => history.back(), []);

  useEffect(() => {
    const tast = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") idi(1);
      else if (e.key === "ArrowLeft") idi(-1);
      else if (e.key === "Escape") zatvori();
    };
    window.addEventListener("keydown", tast);
    return () => window.removeEventListener("keydown", tast);
  }, [idi, zatvori]);

  // Susedne slike unapred, da listanje bude trenutno.
  useEffect(() => {
    for (const k of [1, -1, 2]) {
      const n = sve[indeks + k];
      if (n && n.s.tip === "foto") new Image().src = n.velika;
    }
  }, [indeks, sve]);

  const izabrana = izabrane.has(r.s.id);

  return (
    <div
      className={styles.pregled}
      role="dialog"
      aria-modal="true"
      aria-label="Pregled"
      onTouchStart={(e) => {
        // Dva prsta ili uvecan ekran: to je zumiranje, ne listanje.
        if (e.touches.length > 1 || (window.visualViewport?.scale ?? 1) > 1.01) {
          dodir.current = null;
          return;
        }
        const t = e.touches[0];
        dodir.current = { x: t.clientX, y: t.clientY, smer: null };
      }}
      onTouchMove={(e) => {
        const p = dodir.current;
        if (!p || e.touches.length > 1) return;
        const t = e.touches[0];
        const dx = t.clientX - p.x;
        const dy = t.clientY - p.y;
        if (!p.smer && Math.hypot(dx, dy) > 8) p.smer = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
        if (p.smer === "x") {
          // Na krajevima niza slika se opire.
          const kraj = (dx > 0 && indeks === 0) || (dx < 0 && indeks === sve.length - 1);
          pomeri(kraj ? dx * 0.3 : dx, 0, false);
        } else if (p.smer === "y" && dy > 0) pomeri(0, dy, false);
      }}
      onTouchEnd={(e) => {
        const p = dodir.current;
        dodir.current = null;
        if (!p) return;
        const t = e.changedTouches[0];
        const dx = t.clientX - p.x;
        const dy = t.clientY - p.y;
        if (p.smer === "x" && Math.abs(dx) > 60) {
          const k = dx < 0 ? 1 : -1;
          if (sve[indeks + k]) {
            pomeri(dx < 0 ? -window.innerWidth : window.innerWidth, 0, true);
            setTimeout(() => idi(k), 180);
            return;
          }
        } else if (p.smer === "y" && dy > 110) {
          zatvori();
          return;
        }
        pomeri(0, 0, true);
      }}
    >
      <div className={styles.pregledVrh}>
        <span className={styles.oznaka}>
          {String(indeks + 1).padStart(3, "0")} / {String(sve.length).padStart(3, "0")}
        </span>
        <div className={styles.pregledAkcije}>
          {r.s.tip === "foto" ? (
            <>
              <button
                type="button"
                className={`${styles.pregledDugme} ${izabrana ? styles.pregledIzabrana : ""}`}
                aria-pressed={izabrana}
                onClick={() => prebaci(r.s.id)}
              >
                <svg viewBox="0 0 16 16" aria-hidden><path d="M3.5 8.5 6.5 11.5 12.5 5" /></svg>
                <span>{izabrana ? "Izabrana" : "Izaberi"}</span>
              </button>
              <button type="button" className={styles.pregledDugme} onClick={() => preuzmi(r.s.id)}>
                <svg viewBox="0 0 16 16" aria-hidden><path d="M8 2v9M4 7.5 8 11.5 12 7.5M2.5 14h11" /></svg>
                <span>Preuzmi</span>
              </button>
            </>
          ) : (
            <a className={styles.pregledDugme} href={r.original} download>
              <svg viewBox="0 0 16 16" aria-hidden><path d="M8 2v9M4 7.5 8 11.5 12 7.5M2.5 14h11" /></svg>
              <span>Preuzmi · {velicina(r.s.vel)}</span>
            </a>
          )}
          <button type="button" className={styles.pregledDugme} onClick={zatvori} aria-label="Zatvori">
            <svg viewBox="0 0 16 16" aria-hidden><path d="M3.5 3.5l9 9M12.5 3.5l-9 9" /></svg>
          </button>
        </div>
      </div>

      <div className={styles.pregledScena} ref={scena}>
        {r.s.tip === "foto" ? (
          // Mala slika stoji ispod dok velika ne stigne: nema praznog ekrana.
          <div
            key={r.s.id}
            className={styles.pregledOkvir}
            style={
              {
                aspectRatio: `${r.s.w} / ${r.s.h}`,
                "--ar": (r.s.w / r.s.h).toFixed(4),
                backgroundImage: `url("${r.mala}")`,
              } as React.CSSProperties
            }
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={r.velika} alt="" decoding="async" />
          </div>
        ) : (
          <video
            key={r.s.id}
            className={styles.pregledVideo}
            src={r.velika}
            poster={r.mala}
            controls
            playsInline
            autoPlay
          />
        )}
      </div>

      {indeks > 0 && (
        <button type="button" className={`${styles.strelica} ${styles.strelicaL}`} onClick={() => idi(-1)} aria-label="Prethodna">
          <svg viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg>
        </button>
      )}
      {indeks < sve.length - 1 && (
        <button type="button" className={`${styles.strelica} ${styles.strelicaD}`} onClick={() => idi(1)} aria-label="Sledeća">
          <svg viewBox="0 0 16 16" aria-hidden><path d="M6 3l5 5-5 5" /></svg>
        </button>
      )}
    </div>
  );
}
