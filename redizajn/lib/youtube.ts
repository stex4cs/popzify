import type { Slika } from "./design";

/**
 * Strana za jutjubere: na nju vode poslovni mejlovi u kojima nudimo
 * thumbnailove i montazu. Samo engleski, jer se pise kanalima van
 * Balkana.
 *
 * Sve sto stoji ovde je posao koji je stvarno uradjen (Arena Sport,
 * Arenica TV). Nema pregleda, CTR-a ni „rasta kanala": ti brojevi se
 * ne znaju i ne izmisljaju se.
 */

const an = (file: string, alt: string): Slika => ({
  file: `/design/arena/${file}.webp`,
  oblik: "16:9",
  alt,
});

export const thumbnailovi: Slika[] = [
  an("europa-league", "Europa League highlights thumbnail, Lech Poznań vs Bayer Leverkusen"),
  an("premier-league", "Premier League highlights thumbnail, Newcastle vs Aston Villa"),
  an("serie-a", "Serie A highlights thumbnail, Roma vs Genoa"),
  {
    file: "/design/cs/01_arena-sport_thumbnail_cutout.webp",
    oblik: "16:9",
    alt: "EuroLeague highlights thumbnail, Paris vs ASVEL",
  },
  an("premier-league-druga", "Premier League thumbnail, second layout"),
  an("euroleague-druga", "EuroLeague thumbnail rebuilt as a cut-paper collage"),
];

export const montaza: Slika[] = [
  {
    file: "/design/youtube/arenica-promo.webp",
    video: "/design/youtube/arenica-promo.mp4",
    oblik: "16:9",
    alt: "Motion-graphics promo edited for Arenica TV",
  },
];

export const intro = {
  video: "/design/youtube/intro.mp4",
  poster: "/design/youtube/intro.webp",
};

export const yt = {
  eyebrow: "YouTube thumbnails & editing",
  naslov: "Thumbnails and edits for",
  naglasak: "YouTube channels.",
  uvod: "I design the highlight thumbnails for Arena Sport's YouTube channel and edit video for Arenica TV. I'm taking on a few creators alongside that: thumbnails, long-form edits and Shorts, at a fixed price per piece, with the layered files included.",
  uloga: "Thumbnail designer & video editor · Popzify",
  videoOznaka: "30 sec · who I am and what I make",

  thumbNaslov: "Thumbnails",
  thumbP: "Each one is built to be read at the size YouTube actually shows it: a small rectangle next to a dozen others. Big, clear subject, few words, and a look your viewers start recognising as your channel.",

  editNaslov: "Editing",
  editP: "Long-form edits, Shorts cut from your long videos, motion titles and sound. Below is a promo I edited for Arenica TV, a sports channel I make content for every day.",

  korakNaslov: "How it works",
  koraci: [
    {
      naslov: "Send the video",
      tekst: "A link, the working title and a thumbnail or two you like from other channels. That is enough to start.",
    },
    {
      naslov: "Pick a direction",
      tekst: "You get thumbnail concepts sized for the feed, not just for full screen. Pick one, ask for changes.",
    },
    {
      naslov: "Get the files",
      tekst: "Final PNG plus the layered file, so the next video can reuse the same template.",
    },
  ],

  kontaktNaslov: "Got a video coming up?",
  kontaktP: "Reply to my email or write here with your channel link. I'll come back with a price and an idea for your next thumbnail.",
  pisi: "Email me",
  vatsap: "WhatsApp",
  nazad: "Popzify",
  radovi: "Full portfolio",
  uvecaj: "Open full size",
  zatvori: "Close",
  prethodna: "Previous",
  sledeca: "Next",
} as const;
