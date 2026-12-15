import { dict, htmlLang, type Locale } from "@/lib/i18n";
import type { Kampanja } from "@/lib/kampanje";
import { firma } from "@/lib/privatnost";
import ContactForm from "../ContactForm";
import Klipovi from "./Klipovi";
import Film from "./Film";
import { WaPlutajuce, WaZnak } from "../WhatsApp";
import { waVeza, WA_ISPIS } from "@/lib/whatsapp";
import { Zaglavlje, Podnozje } from "../Okvir";
import styles from "./kampanja.module.css";

/**
 * Kampanjska strana.
 *
 * Isti jezik kao ostatak sajta — vizir, tipografija, paleta — ali bez
 * 3D sveta. Ove strane primaju placen saobracaj sa telefona, gde se
 * dvanaest megabajta scene ne isplati ni na jednom upitu.
 */
export default function Stranica({ k, locale }: { k: Kampanja; locale: Locale }) {
  const t = dict[locale];

  // Usluga za pretrazivace: sta se nudi, gde i ko. Firma je opisana na
  // pocetnoj (components/Podaci) pod istim @id, pa se ovde samo poziva.
  const usluga = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: k.meta.title.split(" | ")[0],
    description: k.meta.description,
    url: `https://popzify.com/${locale}/${k.slug}`,
    inLanguage: htmlLang[locale],
    provider: {
      "@type": "LocalBusiness",
      "@id": "https://popzify.com/#popzify",
      name: "Popzify",
      telephone: firma.telefonIntl,
      email: firma.email,
    },
    areaServed: [
      { "@type": "City", name: "Beograd" },
      { "@type": "City", name: "Novi Sad" },
      { "@type": "Country", name: "Srbija" },
    ],
    ...(k.ponuda && {
      offers: {
        "@type": "Offer",
        name: k.ponuda.naziv,
        url: `https://popzify.com/${locale}/${k.slug}`,
        priceCurrency: "EUR",
        price: k.ponuda.od,
        priceSpecification: { "@type": "PriceSpecification", minPrice: k.ponuda.od, priceCurrency: "EUR" },
      },
    }),
  };

  // Pitanja i odgovori u obliku koji citaju pretrazivaci i AI alati.
  const pitanja = k.pitanja && {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: k.pitanja.items.map((p) => ({
      "@type": "Question",
      name: p.q,
      acceptedAnswer: { "@type": "Answer", text: p.a },
    })),
  };

  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        // Sadrzaj je nas, ne korisnicki unos.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(usluga) }}
      />
      {pitanja && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(pitanja) }}
        />
      )}
      <span className="corner tl" />
      <span className="corner tr" />

      <Zaglavlje
        locale={locale}
        telefon={k.hero.ctaDrugi}
        putanja={`/${k.slug}`}
      />

      {k.hero.poster && (
        <div
          className={styles.heroSlika}
          style={{ backgroundImage: `url(${k.hero.poster})` }}
          aria-hidden="true"
        />
      )}

      <section className={styles.hero}>
        <p className="mono">{k.hero.eyebrow}</p>
        <h1 className="display">
          {k.hero.title} <em className="outline">{k.hero.accent}</em>
        </h1>
        <p className="lead">{k.hero.sub}</p>
        <div className={styles.akcije}>
          <a className={styles.primarno} href="#upit">
            {k.hero.cta}
          </a>
          {/* Telefon je i u zaglavlju i u podnozju; ovde ide WhatsApp,
              jer sa telefona ljudi radije pisu nego sto zovu. */}
          <a
            className={`${styles.sporedno} ${styles.wa}`}
            href={waVeza(k.whatsapp)}
            target="_blank"
            rel="noopener"
          >
            <WaZnak size={18} />
            {t.whatsapp}
          </a>
        </div>
        <ul className={`${styles.oznake} mono`}>
          {k.hero.oznake.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </section>

      {/* ---------- brendovi ---------- */}
      {k.partneri && (
        <section className={styles.partneri} aria-label={k.partneri.naslov}>
          <p className="mono">{k.partneri.naslov}</p>
          <ul>
            {k.partneri.slike.map((o) => {
              /* eslint-disable-next-line @next/next/no-img-element */
              const slika = <img src={o.src} alt={o.ime} loading="lazy" decoding="async" />;
              return (
                <li key={o.src}>
                  {o.url ? (
                    <a href={o.url} target="_blank" rel="noopener" aria-label={o.ime}>
                      {slika}
                    </a>
                  ) : (
                    slika
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {/* ---------- pregled vise dogadjaja ---------- */}
      {k.pregled && (
        <section className={styles.sekcija}>
          <p className="mono">{k.pregled.eyebrow}</p>
          <h2 className="display">
            {k.pregled.title} <em className="outline">{k.pregled.accent}</em>
          </h2>
          <p className="lead">{k.pregled.p}</p>
          <Film
            src={k.pregled.src}
            poster={k.pregled.poster}
            dugme={k.pregled.dugme}
            naslov={`${k.pregled.title} ${k.pregled.accent}`}
          />
        </section>
      )}

      {/* ---------- film ---------- */}
      {k.film && (
        <section className={styles.sekcija}>
          <p className="mono">{k.film.eyebrow}</p>
          <h2 className="display">
            {k.film.title} <em className="outline">{k.film.accent}</em>
          </h2>
          <p className="lead">{k.film.p}</p>
          <Film
            src={k.film.src}
            poster={k.film.poster}
            dugme={k.film.dugme}
            naslov={`${k.film.title} ${k.film.accent}`}
          />
        </section>
      )}

      {/* ---------- isti dogadjaj u 9:16 ---------- */}
      {k.uspravno && (
        <section className={`${styles.sekcija} ${styles.uspravno}`}>
          <Film
            src={k.uspravno.src}
            poster={k.uspravno.poster}
            dugme={k.uspravno.dugme}
            naslov={`${k.uspravno.title} ${k.uspravno.accent}`}
            uspravno
          />
          <div>
            <p className="mono">{k.uspravno.eyebrow}</p>
            <h2 className="display">
              {k.uspravno.title} <em className="outline">{k.uspravno.accent}</em>
            </h2>
            <p className="lead">{k.uspravno.p}</p>
            <ul className={styles.stavke}>
              {k.uspravno.stavke.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* ---------- primeri ---------- */}
      {k.klipovi && (
        <section className={styles.sekcija}>
          <p className="mono">{k.klipovi.eyebrow}</p>
          <h2 className="display">
            {k.klipovi.title} <em className="outline">{k.klipovi.accent}</em>
          </h2>
          <p className="lead">{k.klipovi.p}</p>
          <Klipovi locale={locale} />
        </section>
      )}

      {/* ---------- sta ulazi u posao ---------- */}
      {k.dobijate && (
        <section className={styles.sekcija}>
          <p className="mono">{k.dobijate.eyebrow}</p>
          <h2 className="display">
            {k.dobijate.title} <em className="outline">{k.dobijate.accent}</em>
          </h2>
          <p className="lead">{k.dobijate.p}</p>
          <ul className={styles.paketi}>
            {k.dobijate.kolone.map((kol) => (
              <li key={kol.h}>
                <h3>{kol.h}</h3>
                <p>{kol.p}</p>
                <ul>
                  {kol.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- zaustavljeni kadrovi ---------- */}
      {k.galerija && (
        <section className={styles.sekcija}>
          <p className="mono">{k.galerija.eyebrow}</p>
          <h2 className="display">
            {k.galerija.title} <em className="outline">{k.galerija.accent}</em>
          </h2>
          <p className="lead">{k.galerija.p}</p>
          <ul className={styles.galerija}>
            {k.galerija.slike.map((src) => (
              <li key={src}>
                {/* Obicna slika: Next bi je optimizovao, ali je vec
                    pripremljena u pravoj velicini i formatu. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="" loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- prave fotografije ---------- */}
      {k.fotografije && (
        <section className={styles.sekcija}>
          <p className="mono">{k.fotografije.eyebrow}</p>
          <h2 className="display">
            {k.fotografije.title} <em className="outline">{k.fotografije.accent}</em>
          </h2>
          <p className="lead">{k.fotografije.p}</p>
          <ul className={styles.fotografije}>
            {k.fotografije.slike.map((f) => (
              <li key={f.src} className={f.w > f.h ? styles.polozena : undefined}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={f.src} alt={f.alt} width={f.w} height={f.h} loading="lazy" decoding="async" />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- sta te muci ---------- */}
      {k.bol && (
        <section className={styles.sekcija}>
          <p className="mono">{k.bol.eyebrow}</p>
          <h2 className="display">
            {k.bol.title} <em className="outline">{k.bol.accent}</em>
          </h2>
          <p className="lead">{k.bol.p}</p>
          <ul className={styles.mreza}>
            {k.bol.items.map((i) => (
              <li key={i.h}>
                <h3>{i.h}</h3>
                <p>{i.p}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- sta radimo ---------- */}
      {k.usluge && (
        <section className={styles.sekcija}>
          <p className="mono">{k.usluge.eyebrow}</p>
          <h2 className="display">
            {k.usluge.title} <em className="outline">{k.usluge.accent}</em>
          </h2>
          <p className="lead">{k.usluge.p}</p>
          <ul className={styles.mreza}>
            {k.usluge.items.map((i) => (
              <li key={i.h}>
                <h3>{i.h}</h3>
                <p>{i.p}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- radovi ---------- */}
      {k.radovi && (
        <section className={styles.sekcija}>
          <p className="mono">{k.radovi.eyebrow}</p>
          <h2 className="display">
            {k.radovi.title} <em className="outline">{k.radovi.accent}</em>
          </h2>
          <p className="lead">{k.radovi.p}</p>
          <ul className={styles.radovi}>
            {k.radovi.items.map((r) => (
              <li key={r.url}>
                <a
                  // Interna adresa je u podacima zapisana sa /sr; ovde se
                  // prevodi na jezik strane.
                  href={r.interno ? r.interno.replace("/sr/", `/${locale}/`) : r.url}
                  {...(r.interno ? {} : { target: "_blank", rel: "noopener" })}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={r.slika} alt={r.h} loading="lazy" decoding="async" />
                  <h3>{r.h}</h3>
                  <p>{r.p}</p>
                  <span className="mono">{r.url.replace(/^https?:\/\//, "")}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- kako ide ---------- */}
      <section className={styles.sekcija}>
        <p className="mono">{k.koraci.eyebrow}</p>
        <h2 className="display">
          {k.koraci.title} <em className="outline">{k.koraci.accent}</em>
        </h2>
        <p className="lead">{k.koraci.p}</p>
        <ol className={styles.koraci}>
          {k.koraci.steps.map((s, i) => (
            <li key={s.h}>
              <span className="mono">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.h}</h3>
              <p>{s.p}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- paketi ---------- */}
      <section className={styles.sekcija}>
        <p className="mono">{k.paketi.eyebrow}</p>
        <h2 className="display">
          {k.paketi.title} <em className="outline">{k.paketi.accent}</em>
        </h2>
        <p className="lead">{k.paketi.p}</p>
        <ul className={styles.paketi}>
          {k.paketi.items.map((pkg) => (
            <li key={pkg.h}>
              <h3>{pkg.h}</h3>
              <p>{pkg.p}</p>
              <ul>
                {pkg.list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className={`${styles.napomena} mono`}>{k.paketi.note}</p>
      </section>

      {/* ---------- zasto mi ---------- */}
      {k.razlozi && (
        <section className={styles.sekcija}>
          <p className="mono">{k.razlozi.eyebrow}</p>
          <h2 className="display">
            {k.razlozi.title} <em className="outline">{k.razlozi.accent}</em>
          </h2>
          <p className="lead">{k.razlozi.p}</p>
          <ul className={styles.mreza}>
            {k.razlozi.items.map((i) => (
              <li key={i.h}>
                <h3>{i.h}</h3>
                <p>{i.p}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- pitanja ---------- */}
      {k.pitanja && (
        <section className={styles.sekcija}>
          <p className="mono">{k.pitanja.eyebrow}</p>
          <h2 className="display">
            {k.pitanja.title} <em className="outline">{k.pitanja.accent}</em>
          </h2>
          <p className="lead">{k.pitanja.p}</p>
          <div className={styles.pitanja}>
            {k.pitanja.items.map((i) => (
              <details key={i.q}>
                <summary>{i.q}</summary>
                <p>{i.a}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* ---------- upit ---------- */}
      <section id="upit" className={`${styles.sekcija} ${styles.upit}`}>
        <p className="mono">{k.kraj.eyebrow}</p>
        <h2 className="display">
          {k.kraj.title} <em className="outline">{k.kraj.accent}</em>
        </h2>
        <p className="lead">{k.kraj.p}</p>
        <ContactForm
          locale={locale}
          stranica={k.slug}
          prosireno
          usluge={k.uslugeIzbor}
          polja={k.forma}
        />
        <p className={`${styles.direktno} mono`}>
          {t.form.or}:{" "}
          <a href={waVeza(k.whatsapp)} target="_blank" rel="noopener">
            WhatsApp {WA_ISPIS}
          </a>{" "}
          · <a href={`tel:${firma.telefonIntl}`}>{firma.telefon}</a>
        </p>
      </section>

      <Podnozje locale={locale} />

      <WaPlutajuce poruka={k.whatsapp} natpis={t.whatsapp} />
    </main>
  );
}
