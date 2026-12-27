/**
 * Galerije za klijente: tipovi i sastavljanje adresa fajlova, zajednicko
 * za server i pregledac.
 *
 * Fajlovi su u Cloudflare R2 (bez naplate za skidanje), a ne na Vercelu.
 * Bucket nije javan: server potpisuje svaku adresu (SigV4, vazi 7 dana).
 * Svi potpisi jedne strane dele isti datum i rok, pa pregledacu saljemo
 * zajednicki deo upita jednom, a po fajlu samo sam potpis (64 znaka).
 * Datum je zaokruzen na dan, pa su adrese iste ceo dan i slike ostaju u
 * kesu pregledaca.
 */

export type Stavka = {
  id: string;
  tip: "foto" | "video";
  w: number;
  h: number;
  /** Ime originala, onako kako ga je fotograf nazvao. */
  ime: string;
  /** Velicina originala u bajtovima. */
  vel: number;
  /** Velicina verzije "za telefon" (foto) ili web videa. */
  velW: number;
  trajanje?: number;
};

export type Deo = {
  ime: string;
  stavke: Stavka[];
  zip?: { kljuc: string; vel: number };
};

export type Manifest = {
  verzija: number;
  slug: string;
  naslov: string;
  datum: string;
  mesto?: string;
  naslovna: string;
  /** Tacka koju naslovna cuva pri secenju (lica), 0-1 po sirini i visini. */
  fokus?: [number, number];
  istice: string | null;
  zasluge: { uloga: string; ime: string; popzify: boolean }[];
  delovi: Deo[];
  zip: { kljuc: string; vel: number } | null;
};

/** Potpis po fajlu: [mala, velika ili video, original, poster videa]. */
export type Potpisi = Record<string, string[]>;

export type Izvor = {
  /** Do kose crte posle sluga, npr. https://….r2.cloudflarestorage.com/bucket/g/slug/ */
  osnova: string;
  /** Zajednicki deo upita, bez potpisa; prazno kad potpisa nema (lokalno). */
  upit: string;
  potpisi: Potpisi;
  /** Gotove adrese za ZIP arhive (ima ih malo). */
  zipovi: Record<string, string>;
};

/** Kodiranje putanje kako ga SigV4 trazi: sve osim A-Z a-z 0-9 - _ . ~ */
export function kodiraj(s: string): string {
  return encodeURIComponent(s).replace(
    /[!'()*]/g,
    (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase(),
  );
}

export function putanja(kljuc: string): string {
  return kljuc.split("/").map(kodiraj).join("/");
}

/** Kljucevi fajlova jedne stavke, istim redom kao potpisi. */
export function kljucevi(s: Stavka): string[] {
  // Original je pod svojim ID-jem (ID zavisi od sadrzaja fajla), pa
  // zamenjena slika dobija novu adresu i kes je ne vraca staru.
  return s.tip === "foto"
    ? [`t/${s.id}.webp`, `w/${s.id}.jpg`, `o/${s.id}/${s.ime}`]
    : [`p/${s.id}.jpg`, `v/${s.id}.mp4`, `o/${s.id}/${s.ime}`];
}

export function adresa(izv: Izvor, kljuc: string, potpis?: string): string {
  const u = izv.osnova + putanja(kljuc);
  return izv.upit && potpis ? `${u}?${izv.upit}&X-Amz-Signature=${potpis}` : u;
}

/** [mala, velika/video, original] za stavku. */
export function adreseStavke(izv: Izvor, s: Stavka): [string, string, string] {
  const k = kljucevi(s);
  const p = izv.potpisi[s.id] ?? [];
  return [adresa(izv, k[0], p[0]), adresa(izv, k[1], p[1]), adresa(izv, k[2], p[2])];
}

const MESECI = [
  "januar", "februar", "mart", "april", "maj", "jun",
  "jul", "avgust", "septembar", "oktobar", "novembar", "decembar",
];

export function datumLepo(iso: string): string {
  const [g, m, d] = iso.split("-").map(Number);
  return `${d}. ${MESECI[m - 1]} ${g}.`;
}

export function datumKratko(iso: string): string {
  const [g, m, d] = iso.split("-");
  return `${d}.${m}.${g}`;
}

export function velicina(b: number): string {
  if (b >= 1e9) return `${(b / 1e9).toFixed(1).replace(".", ",")} GB`;
  if (b >= 1e6) return `${Math.round(b / 1e6)} MB`;
  return `${Math.max(1, Math.round(b / 1e3))} KB`;
}

export function trajanje(s: number): string {
  const m = Math.floor(s / 60);
  const ss = Math.round(s % 60);
  return `${m}:${String(ss).padStart(2, "0")}`;
}
