import type { Jezik, Slika } from "./design";

/**
 * Strana za jutjubere: na nju vode poslovni mejlovi u kojima nudimo
 * thumbnailove i montazu. Engleski (/youtube) i ruski (/youtube/ru),
 * jer se pise kanalima van Balkana.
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

/** Izvorni Figma fajl Arena Sport thumbnailova: dokaz da je sve editabilno. */
export const figmaArena =
  "https://www.figma.com/design/L93MBpn7jBMkl7GS3cJwQA/Arena-Sport-Thumbnails--editable-?node-id=2-2&p=f&t=zmb5YMNMCajH5ARu-0";

type Korak = { naslov: string; tekst: string };

type Tekst = {
  eyebrow: string;
  naslov: string;
  naglasak: string;
  uvod: string;
  uloga: string;
  videoOznaka: string;
  videoAlt: string;
  thumbNaslov: string;
  thumbP: string;
  figma: string;
  editNaslov: string;
  editP: string;
  korakNaslov: string;
  koraci: Korak[];
  kontaktNaslov: string;
  kontaktP: string;
  kontaktVeza: string;
  pisi: string;
  temaMejla: string;
  vatsap: string;
  nazad: string;
  radovi: string;
  video: string;
  jezik: string;
  uvecaj: string;
  zatvori: string;
  prethodna: string;
  sledeca: string;
};

export const tekstovi: Record<Jezik, Tekst> = {
  en: {
    eyebrow: "YouTube thumbnails & editing",
    naslov: "Thumbnails and edits for",
    naglasak: "YouTube channels.",
    uvod: "I design the highlight thumbnails for Arena Sport's YouTube channel and edit video for Arenica TV. I'm taking on a few creators alongside that: thumbnails, long-form edits and Shorts, at a fixed price per piece, with the layered files included.",
    uloga: "Thumbnail designer & video editor · Popzify",
    videoOznaka: "30 sec · who I am and what I make",
    videoAlt: "Stefan Popović — YouTube thumbnails and video editing, 30-second intro",
    thumbNaslov: "Thumbnails",
    thumbP: "Each one is built to be read at the size YouTube actually shows it: a small rectangle next to a dozen others. Big, clear subject, few words, and a look your viewers start recognising as your channel.",
    figma: "Open the Figma file — every thumbnail is fully editable",
    editNaslov: "Editing",
    editP: "Long-form edits, Shorts cut from your long videos, motion titles and sound. Below is a promo I edited for Arenica TV, a sports channel I make content for every day.",
    korakNaslov: "How it works",
    koraci: [
      { naslov: "Send the video", tekst: "A link, the working title and a thumbnail or two you like from other channels. That is enough to start." },
      { naslov: "Pick a direction", tekst: "You get thumbnail concepts sized for the feed, not just for full screen. Pick one, ask for changes." },
      { naslov: "Get the files", tekst: "Final PNG plus the layered file, so the next video can reuse the same template." },
    ],
    kontaktNaslov: "Got a video coming up?",
    kontaktP: "Reply to my email or write here with your channel link. I'll come back with a price and an idea for your next thumbnail.",
    kontaktVeza: "Contact",
    pisi: "Email me",
    temaMejla: "Thumbnails for my channel",
    vatsap: "WhatsApp",
    nazad: "Popzify",
    radovi: "Full portfolio",
    video: "Video portfolio",
    jezik: "Русский",
    uvecaj: "Open full size",
    zatvori: "Close",
    prethodna: "Previous",
    sledeca: "Next",
  },
  ru: {
    eyebrow: "Превью для YouTube и монтаж",
    naslov: "Превью и монтаж для",
    naglasak: "YouTube-каналов.",
    uvod: "Я делаю превью к обзорам матчей для YouTube-канала Arena Sport и монтирую видео для Arenica TV. Параллельно беру несколько авторов: превью, монтаж длинных роликов и Shorts — по фиксированной цене за работу, с многослойными исходниками.",
    uloga: "Дизайнер превью и видеомонтажёр · Popzify",
    videoOznaka: "30 сек · кто я и что делаю",
    videoAlt: "Стефан Попович — превью для YouTube и видеомонтаж, интро 30 секунд",
    thumbNaslov: "Превью",
    thumbP: "Каждое собрано под тот размер, в котором YouTube его реально показывает: небольшой прямоугольник среди десятка других. Крупный, понятный объект, минимум слов и стиль, по которому зрители узнают ваш канал.",
    figma: "Открыть файл в Figma — каждое превью полностью редактируемое",
    editNaslov: "Монтаж",
    editP: "Монтаж длинных роликов, Shorts из ваших длинных видео, анимированные титры и звук. Ниже — промо, которое я смонтировал для Arenica TV, спортивного канала, для которого делаю контент каждый день.",
    korakNaslov: "Как это работает",
    koraci: [
      { naslov: "Пришлите видео", tekst: "Ссылку, рабочее название и пару превью с других каналов, которые вам нравятся. Этого достаточно, чтобы начать." },
      { naslov: "Выберите направление", tekst: "Вы получаете варианты превью, рассчитанные на ленту, а не только на полный экран. Выбираете один, просите правки." },
      { naslov: "Получите файлы", tekst: "Готовый PNG и многослойный исходник, чтобы следующее видео использовало тот же шаблон." },
    ],
    kontaktNaslov: "Скоро новое видео?",
    kontaktP: "Ответьте на моё письмо или напишите сюда со ссылкой на канал. Я вернусь с ценой и идеей для вашего следующего превью.",
    kontaktVeza: "Контакты",
    pisi: "Написать",
    temaMejla: "Превью для моего канала",
    vatsap: "WhatsApp",
    nazad: "Popzify",
    radovi: "Всё портфолио",
    video: "Видео-портфолио",
    jezik: "English",
    uvecaj: "Открыть в полном размере",
    zatvori: "Закрыть",
    prethodna: "Назад",
    sledeca: "Вперёд",
  },
};
