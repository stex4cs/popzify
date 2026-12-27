import { createHash, createHmac } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { cacheLife } from "next/cache";
import {
  kljucevi,
  putanja,
  type Izvor,
  type Manifest,
  type Potpisi,
} from "./galerija-zajedno";

/**
 * Galerije za klijente, serverski deo: ucitava manifest iz R2 i potpisuje
 * adrese fajlova. Vidi lib/galerija-zajedno.ts za objasnjenje.
 *
 * Promenljive (Vercel + .env.local):
 *   R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET
 *   GALERIJA_LOKALNO=1  -> fajlovi iz public/_galerija (proba bez R2)
 */

const LOKALNO = process.env.GALERIJA_LOKALNO === "1";
const ROK = 7 * 24 * 3600; // najduze sto SigV4 dozvoljava

const SLUG = /^[a-z0-9-]{6,80}$/;

function hmac(k: Buffer | string, s: string): Buffer {
  return createHmac("sha256", k).update(s, "utf8").digest();
}

type Potpisnik = {
  osnova: string;
  upit: string;
  potpisi: (kljuc: string, dodatno?: string) => string;
};

function potpisnik(prefiks: string): Potpisnik | null {
  const nalog = process.env.R2_ACCOUNT_ID;
  const kljucId = process.env.R2_ACCESS_KEY_ID;
  const tajna = process.env.R2_SECRET_ACCESS_KEY;
  const bucket = process.env.R2_BUCKET;
  if (!nalog || !kljucId || !tajna || !bucket) return null;

  const host = `${nalog}.r2.cloudflarestorage.com`;
  // Pocetak danasnjeg dana (UTC): isti potpisi ceo dan, vaze jos 6-7 dana.
  const d = new Date();
  const dan = d.toISOString().slice(0, 10).replace(/-/g, "");
  const amzDatum = `${dan}T000000Z`;
  const opseg = `${dan}/auto/s3/aws4_request`;
  const upit = [
    "X-Amz-Algorithm=AWS4-HMAC-SHA256",
    `X-Amz-Credential=${encodeURIComponent(`${kljucId}/${opseg}`)}`,
    `X-Amz-Date=${amzDatum}`,
    `X-Amz-Expires=${ROK}`,
    "X-Amz-SignedHeaders=host",
  ].join("&");

  const kljucPotpisa = hmac(hmac(hmac(hmac(`AWS4${tajna}`, dan), "auto"), "s3"), "aws4_request");
  const osnovaPutanje = `/${bucket}/${prefiks}`;

  return {
    osnova: `https://${host}${osnovaPutanje}`,
    upit,
    potpisi(kljuc) {
      const kanonski = [
        "GET",
        osnovaPutanje + putanja(kljuc),
        upit, // vec poredjan po imenu parametra
        `host:${host}`,
        "",
        "host",
        "UNSIGNED-PAYLOAD",
      ].join("\n");
      const zaPotpis = [
        "AWS4-HMAC-SHA256",
        amzDatum,
        opseg,
        createHash("sha256").update(kanonski, "utf8").digest("hex"),
      ].join("\n");
      return createHmac("sha256", kljucPotpisa).update(zaPotpis, "utf8").digest("hex");
    },
  };
}

async function procitajManifest(slug: string, p: Potpisnik | null): Promise<Manifest | null> {
  if (LOKALNO) {
    try {
      const f = path.join(process.cwd(), "public", "_galerija", "g", slug, "manifest.json");
      return JSON.parse(await readFile(f, "utf8"));
    } catch {
      return null;
    }
  }
  if (!p) return null;
  const r = await fetch(`${p.osnova}manifest.json?${p.upit}&X-Amz-Signature=${p.potpisi("manifest.json")}`, {
    cache: "no-store",
  });
  // Samo "nema takve galerije" je null. Svaka druga greska (R2 trenutno ne
  // odgovara) se baca: greska se ne kesira, a null bi drzao 404 do sat vremena.
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`R2 manifest: HTTP ${r.status}`);
  return r.json();
}

export type Galerija = { manifest: Manifest; izvor: Izvor };

/**
 * Manifest + potpisane adrese. Kes do sat vremena: potpisi vaze 6+ dana,
 * a nove slike posle slanja se vide najkasnije za 15 minuta.
 */
export async function ucitajGaleriju(slug: string): Promise<Galerija | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 900, expire: 3600 });

  if (!SLUG.test(slug)) return null;
  const prefiks = `g/${slug}/`;
  const p = LOKALNO ? null : potpisnik(prefiks);
  const manifest = await procitajManifest(slug, p);
  if (!manifest) return null;

  const potpisi: Potpisi = {};
  const zipovi: Record<string, string> = {};
  if (p) {
    for (const deo of manifest.delovi) {
      for (const s of deo.stavke) potpisi[s.id] = kljucevi(s).map((k) => p.potpisi(k));
      if (deo.zip) zipovi[deo.zip.kljuc] = `${p.osnova}${putanja(deo.zip.kljuc)}?${p.upit}&X-Amz-Signature=${p.potpisi(deo.zip.kljuc)}`;
    }
    if (manifest.zip)
      zipovi[manifest.zip.kljuc] = `${p.osnova}${putanja(manifest.zip.kljuc)}?${p.upit}&X-Amz-Signature=${p.potpisi(manifest.zip.kljuc)}`;
  } else {
    const osnova = `/_galerija/${prefiks}`;
    for (const deo of manifest.delovi) if (deo.zip) zipovi[deo.zip.kljuc] = osnova + putanja(deo.zip.kljuc);
    if (manifest.zip) zipovi[manifest.zip.kljuc] = osnova + putanja(manifest.zip.kljuc);
  }

  return {
    manifest,
    izvor: {
      osnova: p ? p.osnova : `/_galerija/${prefiks}`,
      upit: p ? p.upit : "",
      potpisi,
      zipovi,
    },
  };
}

/** Adresa naslovne za pregled linka (WhatsApp, Viber, Facebook). */
export async function adresaNaslovne(slug: string): Promise<string | null> {
  if (!SLUG.test(slug)) return null;
  if (LOKALNO) return `/_galerija/g/${slug}/og.jpg`;
  const p = potpisnik(`g/${slug}/`);
  if (!p) return null;
  return `${p.osnova}og.jpg?${p.upit}&X-Amz-Signature=${p.potpisi("og.jpg")}`;
}

export function istekla(m: Manifest): boolean {
  return !!m.istice && new Date().toISOString().slice(0, 10) > m.istice;
}
