import { dict, htmlLang, type Locale } from "@/lib/i18n";
import { KONTAKT, type Strana as StranaT } from "@/lib/aplikacije";
import { firma } from "@/lib/privatnost";
import { waVeza } from "@/lib/whatsapp";
import ContactForm from "../ContactForm";
import SmoothScroll from "../SmoothScroll";
import { WaPlutajuce, WaZnak } from "../WhatsApp";
import { Zaglavlje, Podnozje } from "../Okvir";
import Telefoni from "./Telefoni";
import Film from "../kampanja/Film";
import Petlja from "./Petlja";
import styles from "./aplikacije.module.css";

/**
 * Strana o izradi aplikacija.
 *
 * Tekst je serverski HTML; iza njega je jedna fiksirana 3D scena sa
 * tri telefona (Telefoni). Sekcije sa `data-kadar` govore sceni gde su
 * telefoni u tom delu strane. Bez WebGL-a ili JavaScripta umesto
 * telefona stoje posteri istih snimaka (.rezerva).
 */

/** Oznake iz koda svake aplikacije: paket i verzija. Samo cinjenice. */
const BUILD: Record<string, string> = {
  csp: "pro.correctscore.app · v1.0.1 (7)",
  "4s": "rs.info4s.app · v2.7.1 (10)",
  ortak: "com.ortakpicerija.app · v1.0.0",
};

/** Kratke oznake u mrezi "sve po meri", kao nazivi modula u kodu. */
const MODULI = ["UI", "WEB", "iOS / AND", "API · DB", "ADMIN", "CMS", "PAY · AUTH", "PUSH", "i18n · SEO", "STORE"];

const QR: Record<string, string> = { csp: "/aplikacije/qr-csp.svg", "4s": "/aplikacije/qr-4s.svg" };

export default function Strana({ s, locale }: { s: StranaT; locale: Locale }) {
  const t = dict[locale];
  const filmJezik = locale === "sr" ? "" : `-${locale}`;

  const usluga = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.meta.title.split(" | ")[0],
    description: s.meta.description,
    url: `https://popzify.com/${locale}/aplikacije`,
    inLanguage: htmlLang[locale],
    serviceType: "Mobile and web application development",
    provider: {
      "@type": "LocalBusiness",
      "@id": "https://popzify.com/#popzify",
      name: "Popzify",
      telephone: KONTAKT.telefonIntl,
      email: firma.email,
    },
    areaServed: [{ "@type": "Country", name: "Srbija" }, { "@type": "Place", name: "Europe" }],
    // Ista cena stoji u odgovoru na "Koliko kosta aplikacija?".
    offers: {
      "@type": "Offer",
      name: s.usluge[0],
      url: `https://popzify.com/${locale}/aplikacije`,
      priceCurrency: "EUR",
      price: 500,
      priceSpecification: { "@type": "PriceSpecification", minPrice: 500, priceCurrency: "EUR" },
    },
  };

  const pitanja = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: s.pitanja.items.map((p) => ({
      "@type": "Question",
      name: p.q,
      acceptedAnswer: { "@type": "Answer", text: p.a },
    })),
  };

  const apk = s.aplikacije.filter((a) => a.veze.some((v) => v.preuzimanje));

  return (
    <main className={styles.strana}>
      <script
        type="application/ld+json"
        // Sadrzaj je nas, ne korisnicki unos.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(usluga) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pitanja) }}
      />
      <SmoothScroll />
      <Telefoni ekrani={s.aplikacije.map((a) => ({ id: a.id, src: a.ekran, poster: a.poster }))} />
      <span className="corner tl" />
      <span className="corner tr" />

      <Zaglavlje locale={locale} putanja="/aplikacije" telefon={KONTAKT.telefon} />

      {/* ---------- uvod ---------- */}
      <section className={styles.uvod} data-kadar="uvod">
        <div className={styles.uvodTekst} data-uvod-tekst>
          <p className="mono">{s.hero.eyebrow}</p>
          <h1 className="display">
            {s.hero.title} <em className="outline">{s.hero.accent}</em>
          </h1>
          <p className="lead">{s.hero.sub}</p>
          <div className={styles.akcije}>
            <a className={styles.primarno} href="#upit">
              {s.hero.cta}
            </a>
            <a className={styles.sporedno} href={waVeza(s.whatsapp, KONTAKT.waBroj)} target="_blank" rel="noopener">
              <WaZnak size={18} />
              {t.whatsapp}
            </a>
          </div>
          <ul className={`${styles.oznake} mono`}>
            {s.hero.oznake.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
        <div className={`${styles.rezerva} ${styles.rezervaUvod}`} aria-hidden="true">
          {s.aplikacije.map((a) => (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img key={a.id} src={a.poster} alt="" width={540} height={1200} />
          ))}
        </div>
        <p className={`${styles.hud} mono`} aria-hidden="true">
          <span className={styles.rec} /> {s.natpisi.uzivo} · 60 FPS · 1206 × 2622
        </p>
      </section>

      {/* ---------- cinjenice ---------- */}
      <section className={styles.brojke} aria-label={s.radoviNaslov.eyebrow}>
        {s.brojke.map((b) => (
          <div key={b.t}>
            <b>{b.n}</b>
            <span>{b.t}</span>
          </div>
        ))}
      </section>

      <section className={styles.najava}>
        <p className="mono">{s.radoviNaslov.eyebrow}</p>
        <h2 className="display">
          {s.radoviNaslov.title} <em className="outline">{s.radoviNaslov.accent}</em>
        </h2>
        <p className="lead">{s.radoviNaslov.p}</p>
      </section>

      {/* ---------- tri aplikacije ---------- */}
      {s.aplikacije.map((a, i) => (
        <section
          key={a.id}
          id={a.id}
          className={`${styles.app} ${i % 2 ? styles.desno : styles.levo}`}
          data-kadar={a.id}
        >
          <div className={styles.appTekst}>
            <p className={`${styles.appOznaka} mono`}>
              <span>{String(i + 1).padStart(2, "0")} / 03</span>
              {a.oznaka.split(" · ")[1]}
            </p>
            <h2 className="display">
              {a.ime} <em className="outline">{a.naglasak}</em>
            </h2>
            <p className="lead">{a.opis}</p>

            <figure className={styles.rezerva} aria-hidden="true">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.poster} alt="" width={540} height={1200} loading="lazy" />
            </figure>

            <dl className={styles.meta}>
              <div>
                <dt className="mono">{s.natpisi.platforme}</dt>
                <dd>
                  {a.platforme.map((p) => (
                    <span key={p}>{p}</span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="mono">{s.natpisi.stek}</dt>
                <dd>
                  {a.stek.map((p) => (
                    <span key={p}>{p}</span>
                  ))}
                </dd>
              </div>
            </dl>

            <p className="mono">{s.natpisi.napravljeno}</p>
            <ul className={styles.stavke}>
              {a.stavke.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>

            {a.veze.length > 0 && (
              <ul className={styles.veze}>
                {a.veze.map((v) => (
                  <li key={v.url}>
                    <a
                      href={v.url}
                      {...(v.spolja ? { target: "_blank", rel: "noopener" } : {})}
                      {...(v.preuzimanje ? { download: true } : {})}
                    >
                      {v.tekst}
                      <span aria-hidden="true">{v.preuzimanje ? "↓" : v.spolja ? "↗" : "→"}</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}

            <p className={`${styles.build} mono`}>{BUILD[a.id]}</p>
          </div>

          <figure className={styles.pregledac}>
            <div className={styles.traka} aria-hidden="true">
              <i />
              <i />
              <i />
              <span className="mono">{a.web.adresa}</span>
            </div>
            <Petlja src={a.web.src} poster={a.web.poster} className={styles.webVideo} label={`${a.ime} — ${s.natpisi.web}`} />
            <figcaption className="mono">{s.natpisi.web}</figcaption>
          </figure>
        </section>
      ))}

      {/* ---------- sve po meri ---------- */}
      <section className={styles.meri} data-kadar="meri">
        <div className={styles.meriGore}>
          <div className={styles.glava}>
            <p className="mono">{s.meri.eyebrow}</p>
            <h2 className="display">
              {s.meri.title} <em className="outline">{s.meri.accent}</em>
            </h2>
            <p className="lead">{s.meri.p}</p>
          </div>
          <figure className={styles.admin}>
            <div className={styles.adminEkran}>
              <Petlja
                src="/aplikacije/admin-ortak.mp4"
                poster="/aplikacije/admin-ortak.webp"
                className={styles.adminVideo}
                label={s.admin.oznaka}
              />
            </div>
            <figcaption>
              <span className="mono">{s.admin.oznaka}</span>
              <p>{s.admin.p}</p>
            </figcaption>
          </figure>
        </div>
        <ul className={styles.moduli}>
          {s.meri.items.map((m, i) => (
            <li key={m.h}>
              <span className="mono">{MODULI[i]}</span>
              <h3>{m.h}</h3>
              <p>{m.p}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------- film ---------- */}
      <section className={styles.filmSekcija}>
        <div className={styles.glava}>
          <p className="mono">{s.film.eyebrow}</p>
          <h2 className="display">
            {s.film.title} <em className="outline">{s.film.accent}</em>
          </h2>
          <p className="lead">{s.film.p}</p>
        </div>
        {/* Sirok ekran dobija 16:9, uspravan 9:16; skriveni se nikad ne ucitava (preload none).
            Svaki jezik ima svoj film (natpisi su prevedeni, snimci ekrana isti). */}
        <div className={styles.filmSiroko}>
          <Film src={`/aplikacije/film-169${filmJezik}.mp4`} poster={`/aplikacije/film-169${filmJezik}.webp`} dugme={s.film.dugme} naslov={`${s.film.title} ${s.film.accent}`} />
        </div>
        <div className={styles.filmUspravno}>
          <Film src={`/aplikacije/film-916${filmJezik}.mp4`} poster={`/aplikacije/film-916${filmJezik}.webp`} dugme={s.film.dugme} naslov={`${s.film.title} ${s.film.accent}`} uspravno />
        </div>
      </section>

      {/* ---------- web ---------- */}
      <section className={styles.webSekcija}>
        <div className={styles.glava}>
          <p className="mono">{s.web.eyebrow}</p>
          <h2 className="display">
            {s.web.title} <em className="outline">{s.web.accent}</em>
          </h2>
          <p className="lead">{s.web.p}</p>
        </div>
        <div className={styles.webRed}>
          {s.aplikacije.map((a) => (
            <figure key={a.id} className={styles.pregledac}>
              <div className={styles.traka} aria-hidden="true">
                <i />
                <i />
                <i />
                <span className="mono">{a.web.adresa}</span>
              </div>
              <Petlja src={a.web.src} poster={a.web.poster} className={styles.webVideo} label={`${a.ime} — ${s.natpisi.web}`} />
              <figcaption className="mono">{a.ime}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- koraci ---------- */}
      <section className={styles.koraci}>
        <div className={styles.glava}>
          <p className="mono">{s.koraci.eyebrow}</p>
          <h2 className="display">
            {s.koraci.title} <em className="outline">{s.koraci.accent}</em>
          </h2>
          <p className="lead">{s.koraci.p}</p>
        </div>
        <ol>
          {s.koraci.steps.map((k, i) => (
            <li key={k.h}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <h3>{k.h}</h3>
              <p>{k.p}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- probajte ---------- */}
      <section className={styles.probaj}>
        <div className={styles.glava}>
          <p className="mono">{s.probaj.eyebrow}</p>
          <h2 className="display">
            {s.probaj.title} <em className="outline">{s.probaj.accent}</em>
          </h2>
          <p className="lead">{s.probaj.p}</p>
        </div>
        <ul className={styles.apk}>
          {apk.map((a) => {
            const v = a.veze.find((x) => x.preuzimanje)!;
            return (
              <li key={a.id}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className={styles.qr} src={QR[a.id]} alt="" width={120} height={120} loading="lazy" />
                <div>
                  <h3>{a.ime}</h3>
                  <p className="mono">{BUILD[a.id]}</p>
                  <a href={v.url} download className={styles.primarno}>
                    {v.tekst} <span aria-hidden="true">↓</span>
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
        <p className={styles.napomena}>{s.probaj.napomena}</p>
      </section>

      {/* ---------- pitanja ---------- */}
      <section className={styles.pitanja}>
        <div className={styles.glava}>
          <p className="mono">{s.pitanja.eyebrow}</p>
          <h2 className="display">
            {s.pitanja.title} <em className="outline">{s.pitanja.accent}</em>
          </h2>
        </div>
        <div>
          {s.pitanja.items.map((p) => (
            <details key={p.q}>
              <summary>{p.q}</summary>
              <p>{p.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- upit ---------- */}
      <section id="upit" className={styles.upit}>
        <div className={styles.glava}>
          <p className="mono">{s.kraj.eyebrow}</p>
          <h2 className="display">
            {s.kraj.title} <em className="outline">{s.kraj.accent}</em>
          </h2>
          <p className="lead">{s.kraj.p}</p>
          <ul className={styles.kontakt}>
            <li>
              <a href={`tel:${KONTAKT.telefonIntl}`}>{KONTAKT.telefon}</a>
            </li>
            <li>
              <a href={waVeza(s.whatsapp, KONTAKT.waBroj)} target="_blank" rel="noopener">
                WhatsApp {KONTAKT.waIspis}
              </a>
            </li>
            <li>
              <a href={`mailto:${firma.email}`}>{firma.email}</a>
            </li>
          </ul>
        </div>
        <ContactForm locale={locale} stranica="aplikacije" usluge={s.usluge} uslugaNatpis={s.natpisi.usluga} />
      </section>

      <Podnozje locale={locale} kontakt={KONTAKT} />
      <WaPlutajuce poruka={s.whatsapp} natpis={t.whatsapp} broj={KONTAKT.waBroj} />
    </main>
  );
}
