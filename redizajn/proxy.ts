import { NextResponse, type NextRequest } from "next/server";
import type { Locale } from "./lib/i18n";

/**
 * Jezik po drzavi posetioca, za adrese bez oznake jezika: pocetnu
 * (popzify.com) i kratke adrese iz oglasa i sa vizitki (popzify.com/reels).
 * Balkan dobija srpski, svi ostali engleski. Ruski se bira rucno.
 *
 * Drzavu daje Vercel (x-vercel-ip-country). Lokalno tog zaglavlja nema,
 * pa se gleda jezik pregledaca, a bez njega ide srpski.
 *
 * Privremeno (307): isti URL vodi razlicite ljude na razlicite jezike.
 */
const BALKAN = new Set(["RS", "BA", "ME", "HR", "MK", "SI", "XK"]);
const JEZICI_BALKANA = /^(sr|hr|bs|sh|cnr|mk|sl)\b/i;

function jezik(request: NextRequest): Locale {
  const drzava = request.headers.get("x-vercel-ip-country");
  if (drzava) return BALKAN.has(drzava.toUpperCase()) ? "sr" : "en";
  const pregledac = request.headers.get("accept-language");
  if (pregledac) return JEZICI_BALKANA.test(pregledac.trim()) ? "sr" : "en";
  return "sr";
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const putanja = url.pathname === "/" ? "" : url.pathname;
  url.pathname = `/${jezik(request)}${putanja}`;
  const odgovor = NextResponse.redirect(url, 307);
  // Isti URL daje razlicit odgovor po drzavi: ne sme se deliti iz kesa.
  odgovor.headers.set("Cache-Control", "private, no-store");
  odgovor.headers.set("Vary", "Accept-Language");
  return odgovor;
}

export const config = {
  // Samo adrese bez jezika; sve ostalo (strane sa /sr|en|ru, API,
  // fajlovi) ne prolazi kroz proxy.
  matcher: ["/", "/marketing", "/reels", "/svadbe", "/dogadjaji", "/radovi", "/privatnost", "/aplikacije"],
};
