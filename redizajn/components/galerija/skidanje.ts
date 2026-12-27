/**
 * Preuzimanje iz galerije, u pregledacu.
 *
 * - Racunar: ZIP se pravi u letu (client-zip). Gde postoji izbor fajla
 *   (Chrome, Edge), ZIP se upisuje direktno na disk i velicina nije
 *   ogranicena memorijom; inace se sklapa u memoriji pa cuva.
 * - Telefon: slike idu kroz meni za deljenje, odakle se cuvaju pravo u
 *   galeriju telefona ("Sacuvaj slike" na iPhone-u). ZIP na telefonu
 *   zavrsi u Fajlovima i ljudi ga ne nadju.
 *
 * Deljenje mora da krene iz dodira, a skidanje traje, pa ide u dva koraka:
 * "Pripremi" skine fajlove, tek onda "Sacuvaj" otvara meni.
 */
import { downloadZip } from "client-zip";

export type Fajl = { url: string; ime: string };

/** Jedna tura za meni deljenja: iPhone ne voli stotine fajlova odjednom. */
export const TURA = 20;

export type Nacin = "ios" | "android" | "racunar";

/**
 * iPhone: meni za deljenje ("Sacuvaj slike" ide pravo u Fotografije).
 * Android: svaka slika kao poseban fajl; Preuzimanja se vide u galeriji,
 *   a meni za deljenje na Androidu nema "sacuvaj u galeriju".
 * Racunar: ZIP.
 */
export function nacinPreuzimanja(): Nacin {
  if (typeof navigator === "undefined") return "racunar";
  const ua = navigator.userAgent;
  const ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  if (ios && mozeDeljenje()) return "ios";
  if (/Android/.test(ua)) return "android";
  if (mozeDeljenje()) return "ios"; // ostali telefoni sa deljenjem fajlova
  return "racunar";
}

export async function preuzmiPojedinacno(fajlovi: Fajl[], napredak: (gotovo: number) => void) {
  let br = 0;
  for (const f of fajlovi) {
    const r = await skini(f.url);
    sacuvajBlob(await r.blob(), f.ime);
    napredak(++br);
    // Mali razmak: Chrome inace spoji brze uzastopne preuzimanja.
    await new Promise((ok) => setTimeout(ok, 350));
  }
}

export function mozeDeljenje(): boolean {
  if (typeof navigator === "undefined" || !("canShare" in navigator)) return false;
  if (!matchMedia("(pointer: coarse)").matches) return false;
  try {
    return navigator.canShare({ files: [new File([new Blob()], "a.jpg", { type: "image/jpeg" })] });
  } catch {
    return false;
  }
}

async function skini(url: string): Promise<Response> {
  // no-store: ista slika je mozda vec u kesu iz <img>, a taj odgovor je
  // stigao bez CORS zaglavlja; Chrome bi ga ponovo upotrebio i fetch bi pao.
  const r = await fetch(url, { mode: "cors", credentials: "omit", cache: "no-store" });
  if (!r.ok) throw new Error(`HTTP ${r.status}`);
  return r;
}

export function sacuvajBlob(blob: Blob, ime: string) {
  const u = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = u;
  a.download = ime;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(u), 60_000);
}

type Picker = (o: {
  suggestedName: string;
  types: { description: string; accept: Record<string, string[]> }[];
}) => Promise<{ createWritable(): Promise<WritableStream> }>;

/** Mora se pozvati odmah iz klika, pre bilo kog cekanja. */
export async function izaberiMesto(ime: string, zip: boolean) {
  const p = (window as unknown as { showSaveFilePicker?: Picker }).showSaveFilePicker;
  if (!p) return null;
  return p({
    suggestedName: ime,
    types: zip
      ? [{ description: "ZIP arhiva", accept: { "application/zip": [".zip"] } }]
      : [{ description: "Fotografija", accept: { "image/jpeg": [".jpg", ".jpeg"] } }],
  });
}

export async function preuzmiZip(
  fajlovi: Fajl[],
  imeZipa: string,
  mesto: Awaited<ReturnType<typeof izaberiMesto>>,
  napredak: (gotovo: number) => void,
) {
  let br = 0;
  async function* ulazi() {
    for (const f of fajlovi) {
      const r = await skini(f.url);
      yield { name: f.ime, input: r, lastModified: new Date() };
      napredak(++br);
    }
  }
  const zip = downloadZip(ulazi());
  if (mesto) {
    await zip.body!.pipeTo(await mesto.createWritable());
  } else {
    sacuvajBlob(await zip.blob(), imeZipa);
  }
}

export async function preuzmiJedan(
  f: Fajl,
  mesto: Awaited<ReturnType<typeof izaberiMesto>>,
) {
  const r = await skini(f.url);
  if (mesto) await r.body!.pipeTo(await mesto.createWritable());
  else sacuvajBlob(await r.blob(), f.ime);
}

export async function pripremiTuru(fajlovi: Fajl[], napredak: (gotovo: number) => void) {
  const out: File[] = [];
  for (const f of fajlovi) {
    const r = await skini(f.url);
    const b = await r.blob();
    out.push(new File([b], f.ime, { type: b.type || "image/jpeg" }));
    napredak(out.length);
  }
  return out;
}

export async function podeli(fajlovi: File[]) {
  await navigator.share({ files: fajlovi });
}
