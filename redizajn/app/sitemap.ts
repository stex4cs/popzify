import type { MetadataRoute } from "next";
import { htmlLang, locales } from "@/lib/i18n";
import { slugovi } from "@/lib/radovi";

const BASE = "https://popzify.com";

/** Strane koje postoje na oba jezika. Prazan string je pocetna. */
const PAGES = [
  "",
  "/marketing",
  "/reels",
  "/svadbe",
  "/dogadjaji",
  "/aplikacije",
  "/radovi",
  ...slugovi.map((s) => `/radovi/${s}`),
  "/privatnost",
];

/**
 * Portfolio dizajna stoji izvan `sr`/`en` sistema: na njemu su engleski
 * i ruski, jer se salje klijentima koji ne citaju srpski.
 */
const DESIGN = { en: `${BASE}/design`, ru: `${BASE}/design/ru` };

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const studija = {
    url: `${BASE}/ui`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  };

  // Rasputnica: strana koja se salje umesto pet linkova u poruci. Ide u
  // sitemap jer treba da se nadje i kad neko trazi ime, ne samo kad dobije
  // link.
  const rasputnica = {
    url: `${BASE}/links`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  };

  // Prototip je zasebna adresa jer se i salje zasebno, na konkurse koji
  // traze interaktivni rad.
  const prototip = {
    url: `${BASE}/ui/hud`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  };

  const dizajn = Object.values(DESIGN).map((url) => ({
    url,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: { languages: DESIGN },
  }));

  // Cilj poslovnih mejlova jutjuberima; samo engleski.
  const YT = { en: `${BASE}/youtube`, ru: `${BASE}/youtube/ru` };
  const youtube = Object.values(YT).map((url) => ({
    url,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.8,
    alternates: { languages: YT },
  }));

  return [
    ...dizajn,
    ...youtube,
    rasputnica,
    studija,
    prototip,
    ...locales.flatMap((locale) =>
    PAGES.map((page) => ({
      url: `${BASE}/${locale}${page}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: page === "" ? 1 : page === "/privatnost" ? 0.3 : page.startsWith("/radovi/") ? 0.7 : 0.9,
      // Isti kodovi kao u <link rel="alternate"> na samim stranama, da
      // pretrazivac ne dobije dve price o istoj strani.
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [htmlLang[l], `${BASE}/${l}${page}`])),
          "x-default": `${BASE}/sr${page}`,
        },
      },
    }))
  ),
  ];
}
