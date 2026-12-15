import type { Locale } from "./i18n";

/**
 * Strana /aplikacije: izrada web, iOS i Android aplikacija.
 *
 * Strana ce primati placen saobracaj, ali za razliku od ostalih
 * kampanja nosi svoju 3D scenu: telefoni sa pravim snimcima ekrana su
 * sam dokaz da su aplikacije napravljene, pa se ne skidaju radi
 * ustede.
 *
 * Svaka tvrdnja o aplikacijama dolazi iz njihovog koda i dokumentacije
 * (4S, correct-score-ai, dostava-aplikacija). Nijedna aplikacija nije
 * javno u App Store-u ni na Google Play-u (provereno 12. 12. 2026), pa
 * se to nigde ne tvrdi. Brojevi su cinjenice o samim proizvodima (broj
 * modela, jezika, ekrana), nikad rezultati.
 */

export type AppId = "csp" | "4s" | "ortak";

export type Aplikacija = {
  id: AppId;
  /** Redni broj i oblast, HUD oznaka iznad naslova. */
  oznaka: string;
  ime: string;
  naglasak: string;
  opis: string;
  platforme: string[];
  stek: string[];
  /** Sta je napravljeno, recenica po stavci. */
  stavke: string[];
  veze: { tekst: string; url: string; spolja?: boolean; preuzimanje?: boolean }[];
  /** Snimak ekrana telefona; isti fajl crta i 3D scena. */
  ekran: string;
  poster: string;
  /** Desktop snimak web verzije. */
  web: { src: string; poster: string; adresa: string };
};

export type Strana = {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    accent: string;
    sub: string;
    cta: string;
    oznake: string[];
  };
  /** Cinjenice o tri aplikacije, ne rezultati. */
  brojke: { n: string; t: string }[];
  radoviNaslov: { eyebrow: string; title: string; accent: string; p: string };
  aplikacije: Aplikacija[];
  meri: { eyebrow: string; title: string; accent: string; p: string; items: { h: string; p: string }[] };
  film: { eyebrow: string; title: string; accent: string; p: string; dugme: string };
  web: { eyebrow: string; title: string; accent: string; p: string };
  koraci: { eyebrow: string; title: string; accent: string; p: string; steps: { h: string; p: string }[] };
  probaj: { eyebrow: string; title: string; accent: string; p: string; napomena: string };
  pitanja: { eyebrow: string; title: string; accent: string; items: { q: string; a: string }[] };
  kraj: { eyebrow: string; title: string; accent: string; p: string };
  usluge: string[];
  whatsapp: string;
  natpisi: { platforme: string; stek: string; napravljeno: string; web: string; uzivo: string; usluga: string };
  /** Snimak admin panela Ortaka u sekciji "po meri". */
  admin: { oznaka: string; p: string };
};

/** Na ovoj strani je sav kontakt (poziv i WhatsApp) na jedan broj. */
export const KONTAKT = {
  telefon: "+381 60 597 3212",
  telefonIntl: "+381605973212",
  waBroj: "381605973212",
  waIspis: "+381 60 597 3212",
};

const veze = {
  cspSajt: "https://correctscore.pro",
  cspApk: "/apk/correctscore",
  cspStudija: "/ui",
  fourSajt: "https://4s-info.rs",
  fourApk: "/apk/4s",
};

const ekrani = {
  csp: { ekran: "/aplikacije/ekran-csp.mp4", poster: "/aplikacije/ekran-csp.webp" },
  "4s": { ekran: "/aplikacije/ekran-4s.mp4", poster: "/aplikacije/ekran-4s.webp" },
  ortak: { ekran: "/aplikacije/ekran-ortak.mp4", poster: "/aplikacije/ekran-ortak.webp" },
};

const webovi = {
  csp: { src: "/aplikacije/web-csp.mp4", poster: "/aplikacije/web-csp.webp", adresa: "correctscore.pro" },
  "4s": { src: "/aplikacije/web-4s.mp4", poster: "/aplikacije/web-4s.webp", adresa: "4s-info.rs" },
  ortak: { src: "/aplikacije/web-ortak.mp4", poster: "/aplikacije/web-ortak.webp", adresa: "ortak · web" },
};

/* ------------------------------------------------------------------ sr */

const sr: Strana = {
  meta: {
    title: "Izrada aplikacija — iOS, Android i web aplikacije | Popzify",
    description:
      "Pravimo web aplikacije i nativne iOS i Android aplikacije od nule: dizajn, kod, backend, baza, admin panel i CMS. Sve po meri, bez šablona. Beograd.",
  },
  hero: {
    eyebrow: "Web · iOS · Android",
    title: "Aplikacije koje pišemo",
    accent: "od nule.",
    sub:
      "Web aplikacije i nativne aplikacije za iPhone i Android. Dizajn, kod, backend, baza, admin panel i CMS pravimo sami, za vaš posao. Bez šablona i gotovih tema.",
    cta: "Opišite svoju aplikaciju",
    oznake: ["Swift · SwiftUI", "Kotlin · Compose", "React Native", "Next.js · Node"],
  },
  brojke: [
    { n: "3", t: "aplikacije na ovoj strani, sve tri i na webu" },
    { n: "4", t: "AI modela u Correct Score Pro" },
    { n: "2", t: "pisma i 4 jezika u 4S, uz sopstveni CMS" },
    { n: "3", t: "ekrana za osoblje u Ortaku: kuhinja, dostava, admin" },
  ],
  radoviNaslov: {
    eyebrow: "Radovi",
    title: "Tri aplikacije,",
    accent: "tri posla.",
    p: "Sve što vidite na telefonima su pravi snimci ekrana, ne makete. Svaka aplikacija rešava drugačiji problem i ima svoj backend.",
  },
  aplikacije: [
    {
      id: "csp",
      oznaka: "01 · Sportska analitika",
      ime: "Correct Score Pro",
      naglasak: "AI prognoze.",
      opis:
        "Fudbalske prognoze za svaki meč dana: četiri modela, verovatnoće, najverovatniji rezultat i analiza, uz rezultate uživo i mesečnu ligu sa nagradama.",
      platforme: ["iOS", "Android", "Web"],
      stek: ["React Native · Expo", "TypeScript", "Node.js", "PostgreSQL · Redis", "Python ML", "Socket.IO"],
      stavke: [
        "Mobilna aplikacija za iOS i Android: pet tabova, jedan sistem komponenti, tamna tema.",
        "Četiri modela predviđanja (Hybrid AI, Neural ML, Monte Carlo, Poisson) i AI analiza svakog meča.",
        "Rezultati uživo preko WebSocket-a, push obaveštenja i Live Activity na iPhone-u.",
        "Mesečna liga: pogađanje tačnog rezultata, tabela i nagrade, prijava preko Google-a i Telegrama.",
        "Web platforma na četiri jezika: strana za svaki meč, kalkulatori i VIP deo.",
      ],
      veze: [
        { tekst: "correctscore.pro", url: veze.cspSajt, spolja: true },
        { tekst: "Android APK", url: veze.cspApk, preuzimanje: true },
        { tekst: "UI/UX studija", url: veze.cspStudija },
      ],
      ...ekrani.csp,
      web: webovi.csp,
    },
    {
      id: "4s",
      oznaka: "02 · Mediji",
      ime: "4S",
      naglasak: "portal i aplikacije.",
      opis:
        "Informativni portal u formatu društvene mreže: sajt sa sopstvenom redakcijom i dve nativne aplikacije, sve na istom nalogu i istom API-ju.",
      platforme: ["iOS · SwiftUI", "Android · Kotlin", "Web"],
      stek: ["Swift · SwiftUI", "Kotlin · Jetpack Compose", "Next.js", "Payload CMS", "PostgreSQL", "FCM · APNs"],
      stavke: [
        "Redakcija u sopstvenom CMS-u: vesti, galerije, live blog, BREAKING traka i moderacija komentara.",
        "Nativne aplikacije, ne omotan sajt: SwiftUI za iPhone i Jetpack Compose za Android.",
        "Jedan nalog svuda: Google, Apple ili link na imejl; komentari, reakcije i „Za tebe“ isti su na sajtu i telefonu.",
        "Latinica i ćirilica automatski, engleski i ruski kroz AI prevod koji urednik proverava.",
        "Trenutna obaveštenja za BREAKING vesti, odgovore na komentare i jutarnji pregled.",
        "Google News sitemap, RSS, strukturirani podaci i automatske slike za deljenje.",
      ],
      veze: [
        { tekst: "4s-info.rs", url: veze.fourSajt, spolja: true },
        { tekst: "Android APK", url: veze.fourApk, preuzimanje: true },
      ],
      ...ekrani["4s"],
      web: webovi["4s"],
    },
    {
      id: "ortak",
      oznaka: "03 · Dostava hrane",
      ime: "Ortak Picerija",
      naglasak: "dostava.",
      opis:
        "Poručivanje za piceriju u Zemunu, od menija do kuhinje: kupac poruči sa telefona ili sajta, kuhinja prihvati i štampa slip, vlasnik prati prodaju.",
      platforme: ["Android", "iOS", "Web"],
      stek: ["React Native · Expo", "Next.js", "Supabase", "PostgreSQL", "TypeScript", "Turborepo"],
      stavke: [
        "Meni sa dodacima, napomenom za kuhinju i korpom koja predlaže piće i desert.",
        "Zone dostave na mapi i radno vreme koje samo zaključava porudžbine posle poslednjeg termina.",
        "Ekran za kuhinju: prihvatanje porudžbine, rok i automatska štampa slipova na termalnom štampaču.",
        "Admin panel: meni i cene, slike, recenzije, vozači i statistika prodaje sa izvozom u Excel.",
        "Plaćanje karticom preko WSPay integracije, push podsetnici, srpski, engleski i ruski.",
        "Web i aplikacija dele istu logiku cena, zona i radnog vremena, u jednom repozitorijumu.",
      ],
      veze: [],
      ...ekrani.ortak,
      web: webovi.ortak,
    },
  ],
  meri: {
    eyebrow: "Šta dobijate",
    title: "Sve je",
    accent: "po meri.",
    p:
      "Ne sklapamo aplikaciju od gotovih dodataka. Svaki ekran, API i panel pišemo za vaš posao, a sadržaj posle menjate sami.",
    items: [
      { h: "Dizajn", p: "Ekrani i klikabilan prototip u Figmi, pre prve linije koda." },
      { h: "Web aplikacija", p: "Radi u pregledaču na računaru i telefonu, brza i vidljiva na Google-u." },
      { h: "iOS i Android", p: "Nativno (Swift, Kotlin) ili React Native, prema tome šta aplikacija radi." },
      { h: "Backend i API", p: "Server, baza, poslovna logika i API koji koriste i web i aplikacija." },
      { h: "Admin panel", p: "Porudžbine, korisnici, cene, statistika. Sve što inače traži programera." },
      { h: "CMS", p: "Vesti, stranice, slike i prevodi, za vas i vašu redakciju." },
      { h: "Plaćanje i nalozi", p: "Kartice, prijava preko Google-a i Apple-a, uloge za osoblje." },
      { h: "Obaveštenja", p: "Push na iPhone i Android, imejl i podsetnici koji se šalju sami." },
      { h: "Jezici i SEO", p: "Više jezika i pisama, strukturirani podaci, sitemap i brz prvi prikaz." },
      { h: "Objava", p: "Build-ovi, ikonice, snimci ekrana i opis za App Store i Google Play." },
    ],
  },
  film: {
    eyebrow: "Film",
    title: "Tri aplikacije",
    accent: "za 38 sekundi.",
    p: "Correct Score Pro, 4S i Ortak Picerija, snimljeni na iPhone-u i Androidu. Sve što se vidi na ekranima su pravi snimci aplikacija.",
    dugme: "Pusti film · 0:38",
  },
  web: {
    eyebrow: "Na webu",
    title: "Ista aplikacija,",
    accent: "veći ekran.",
    p: "Uz svaku mobilnu aplikaciju ide i web verzija. Ista baza, isti nalog i isti admin, samo raspored za veliki ekran.",
  },
  koraci: {
    eyebrow: "Kako radimo",
    title: "Od razgovora do",
    accent: "telefona u ruci.",
    p: "Test verziju dobijate na svoj telefon dok se aplikacija pravi, ne tek na kraju.",
    steps: [
      { h: "Razgovor", p: "Šta aplikacija treba da radi, ko je koristi i šta je obavezno za prvu verziju." },
      { h: "Dizajn", p: "Ekrani i tok korisnika u Figmi. Kliknete kroz prototip pre nego što počne kod." },
      { h: "Razvoj", p: "Pravimo u krugovima i šaljemo test verziju na vaš telefon posle svakog kruga." },
      { h: "Objava i dalje", p: "Prodavnice, domen i server, pa ažuriranja i nove funkcije kad zatrebaju." },
    ],
  },
  probaj: {
    eyebrow: "Probajte sami",
    title: "Instalirajte",
    accent: "na svoj telefon.",
    p: "Android verzije dve aplikacije sa ove strane. Isti fajl koji dobijaju testeri.",
    napomena:
      "Aplikacije još nisu na Google Play-u, pa će Android jednom pitati da dozvolite instalaciju iz pregledača.",
  },
  pitanja: {
    eyebrow: "Pitanja",
    title: "Pre nego što",
    accent: "pitate.",
    items: [
      {
        q: "Koliko košta aplikacija?",
        a: "Web aplikacija počinje od 500 €. Konačna cena zavisi od toga šta aplikacija radi i na kojim platformama. Opišite je u formi ispod i vraćamo se sa planom, rokom i cenom.",
      },
      {
        q: "Nativno ili React Native?",
        a: "Zavisi od aplikacije. 4S je pisan nativno, u Swift-u i Kotlinu, jer se vesti tako najbrže čitaju. Correct Score Pro i Ortak su u React Native-u, pa jedan kod pokriva obe platforme. Preporuku dajemo posle razgovora.",
      },
      {
        q: "Da li mogu sam da menjam sadržaj?",
        a: "Da. Uz aplikaciju dobijate admin panel ili CMS, pa cene, meni, vesti i korisnike menjate sami, bez programera.",
      },
      {
        q: "Da li radite samo web aplikaciju?",
        a: "Da. Web aplikacija je često prvi korak: radi u pregledaču na telefonu i računaru, a nativna aplikacija dolazi kad zatreba, na istom backendu.",
      },
      {
        q: "Ko objavljuje aplikaciju u prodavnicama?",
        a: "Mi pripremamo build-ove, ikonice, snimke ekrana i opis, i prolazimo kroz pregled na App Store-u i Google Play-u. Nalog u prodavnici glasi na vas.",
      },
    ],
  },
  kraj: {
    eyebrow: "Upit",
    title: "Opišite",
    accent: "aplikaciju.",
    p: "Par rečenica je dovoljno: šta treba da radi i za koga. Vraćamo se sa planom, rokom i cenom u roku od 24 sata.",
  },
  usluge: ["Web aplikacija", "iOS i Android aplikacija", "Admin panel ili CMS", "Online porudžbine i dostava", "Nešto drugo"],
  whatsapp: "Zdravo, pišem sa strane o aplikacijama. Treba mi aplikacija za…",
  natpisi: { platforme: "Platforme", stek: "Tehnologije", napravljeno: "Šta je napravljeno", web: "Web verzija", uzivo: "uživo", usluga: "Šta pravimo" },
  admin: {
    oznaka: "Ortak · admin panel · Android",
    p: "Panel za vlasnika u istoj aplikaciji: dan na jednom ekranu, kuhinja, ocene, meni sa cenama, statistika i kupci. Na snimku su probni podaci.",
  },
};

/* ------------------------------------------------------------------ en */

const en: Strana = {
  meta: {
    title: "App development — iOS, Android and web apps | Popzify",
    description:
      "We build web apps and native iOS and Android apps from scratch: design, code, backend, database, admin panel and CMS. All custom, no templates. Belgrade.",
  },
  hero: {
    eyebrow: "Web · iOS · Android",
    title: "Apps we write",
    accent: "from scratch.",
    sub:
      "Web apps and native apps for iPhone and Android. We build the design, code, backend, database, admin panel and CMS ourselves, for your business. No templates, no off-the-shelf themes.",
    cta: "Describe your app",
    oznake: ["Swift · SwiftUI", "Kotlin · Compose", "React Native", "Next.js · Node"],
  },
  brojke: [
    { n: "3", t: "apps on this page, all three on the web too" },
    { n: "4", t: "AI models in Correct Score Pro" },
    { n: "2", t: "scripts and 4 languages in 4S, on its own CMS" },
    { n: "3", t: "staff screens in Ortak: kitchen, delivery, admin" },
  ],
  radoviNaslov: {
    eyebrow: "Work",
    title: "Three apps,",
    accent: "three jobs.",
    p: "Everything on the phones is a real screen recording, not a mockup. Each app solves a different problem and runs on its own backend.",
  },
  aplikacije: [
    {
      id: "csp",
      oznaka: "01 · Sports analytics",
      ime: "Correct Score Pro",
      naglasak: "AI predictions.",
      opis:
        "Football predictions for every match of the day: four models, probabilities, the most likely scoreline and an analysis, with live scores and a monthly league with prizes.",
      platforme: ["iOS", "Android", "Web"],
      stek: ["React Native · Expo", "TypeScript", "Node.js", "PostgreSQL · Redis", "Python ML", "Socket.IO"],
      stavke: [
        "A mobile app for iOS and Android: five tabs, one component system, dark by default.",
        "Four prediction models (Hybrid AI, Neural ML, Monte Carlo, Poisson) and an AI analysis of every match.",
        "Live scores over WebSocket, push notifications and a Live Activity on iPhone.",
        "A monthly league: pick the exact score, a leaderboard and prizes, sign-in with Google and Telegram.",
        "A web platform in four languages: a page per match, calculators and a VIP area.",
      ],
      veze: [
        { tekst: "correctscore.pro", url: veze.cspSajt, spolja: true },
        { tekst: "Android APK", url: veze.cspApk, preuzimanje: true },
        { tekst: "UI/UX case study", url: veze.cspStudija },
      ],
      ...ekrani.csp,
      web: webovi.csp,
    },
    {
      id: "4s",
      oznaka: "02 · Media",
      ime: "4S",
      naglasak: "portal and apps.",
      opis:
        "A news portal shaped like a social network: a site with its own newsroom and two native apps, all on the same account and the same API.",
      platforme: ["iOS · SwiftUI", "Android · Kotlin", "Web"],
      stek: ["Swift · SwiftUI", "Kotlin · Jetpack Compose", "Next.js", "Payload CMS", "PostgreSQL", "FCM · APNs"],
      stavke: [
        "A newsroom on its own CMS: stories, galleries, live blogs, a BREAKING bar and comment moderation.",
        "Native apps, not a wrapped website: SwiftUI on iPhone and Jetpack Compose on Android.",
        "One account everywhere: Google, Apple or an email link; comments, reactions and “For you” match on site and phone.",
        "Latin and Cyrillic automatically, English and Russian through an AI translation the editor checks.",
        "Instant notifications for breaking news, replies to comments and a morning briefing.",
        "Google News sitemap, RSS, structured data and automatic share images.",
      ],
      veze: [
        { tekst: "4s-info.rs", url: veze.fourSajt, spolja: true },
        { tekst: "Android APK", url: veze.fourApk, preuzimanje: true },
      ],
      ...ekrani["4s"],
      web: webovi["4s"],
    },
    {
      id: "ortak",
      oznaka: "03 · Food delivery",
      ime: "Ortak Pizzeria",
      naglasak: "delivery.",
      opis:
        "Ordering for a pizzeria in Zemun, from the menu to the kitchen: the customer orders from a phone or the site, the kitchen accepts and prints a slip, the owner watches the sales.",
      platforme: ["Android", "iOS", "Web"],
      stek: ["React Native · Expo", "Next.js", "Supabase", "PostgreSQL", "TypeScript", "Turborepo"],
      stavke: [
        "A menu with extras, a note for the kitchen and a cart that suggests a drink and dessert.",
        "Delivery zones on a map and opening hours that close ordering on their own after the last slot.",
        "A kitchen screen: accept the order, set the time, and slips print automatically on a thermal printer.",
        "An admin panel: menu and prices, photos, reviews, drivers and sales statistics with an Excel export.",
        "Card payments through a WSPay integration, push reminders, Serbian, English and Russian.",
        "Web and app share the same pricing, zone and opening-hours logic, in one repository.",
      ],
      veze: [],
      ...ekrani.ortak,
      web: webovi.ortak,
    },
  ],
  meri: {
    eyebrow: "What you get",
    title: "Everything is",
    accent: "custom.",
    p:
      "We do not assemble apps from ready-made plugins. Every screen, API and panel is written for your business, and you change the content yourself afterwards.",
    items: [
      { h: "Design", p: "Screens and a clickable prototype in Figma, before the first line of code." },
      { h: "Web app", p: "Runs in the browser on desktop and phone, fast and visible on Google." },
      { h: "iOS and Android", p: "Native (Swift, Kotlin) or React Native, depending on what the app does." },
      { h: "Backend and API", p: "Server, database, business logic and one API for both web and app." },
      { h: "Admin panel", p: "Orders, users, prices, statistics. Everything that would otherwise need a developer." },
      { h: "CMS", p: "Stories, pages, images and translations, for you and your editors." },
      { h: "Payments and accounts", p: "Cards, sign-in with Google and Apple, roles for staff." },
      { h: "Notifications", p: "Push on iPhone and Android, email, and reminders that send themselves." },
      { h: "Languages and SEO", p: "Several languages and scripts, structured data, sitemaps and a fast first paint." },
      { h: "Store release", p: "Builds, icons, screenshots and listings for the App Store and Google Play." },
    ],
  },
  film: {
    eyebrow: "Film",
    title: "Three apps",
    accent: "in 38 seconds.",
    p: "Correct Score Pro, 4S and Ortak Picerija, recorded on iPhone and Android. Everything on the screens is real footage of the apps.",
    dugme: "Play film · 0:38",
  },
  web: {
    eyebrow: "On the web",
    title: "The same app,",
    accent: "a bigger screen.",
    p: "Every mobile app comes with a web version. The same database, the same account and the same admin, laid out for a large screen.",
  },
  koraci: {
    eyebrow: "How we work",
    title: "From a call to",
    accent: "a phone in your hand.",
    p: "You get a test build on your own phone while the app is being made, not only at the end.",
    steps: [
      { h: "Call", p: "What the app must do, who uses it and what the first version cannot ship without." },
      { h: "Design", p: "Screens and the user flow in Figma. You click through the prototype before any code." },
      { h: "Build", p: "We work in rounds and send a test build to your phone after each one." },
      { h: "Release and beyond", p: "Stores, domain and server, then updates and new features when you need them." },
    ],
  },
  probaj: {
    eyebrow: "Try them",
    title: "Install them",
    accent: "on your phone.",
    p: "Android builds of two apps from this page. The same file the testers get.",
    napomena: "The apps are not on Google Play yet, so Android will ask once to allow installs from your browser.",
  },
  pitanja: {
    eyebrow: "Questions",
    title: "Before",
    accent: "you ask.",
    items: [
      {
        q: "How much does an app cost?",
        a: "A web app starts at €500. The final price depends on what the app does and on which platforms. Describe it in the form below and we come back with a plan, a timeline and a price.",
      },
      {
        q: "Native or React Native?",
        a: "It depends on the app. 4S is written natively, in Swift and Kotlin, because news reads fastest that way. Correct Score Pro and Ortak are React Native, so one codebase covers both platforms. We recommend after a call.",
      },
      {
        q: "Can I change the content myself?",
        a: "Yes. The app comes with an admin panel or a CMS, so you change prices, the menu, stories and users yourself, without a developer.",
      },
      {
        q: "Do you build web apps only?",
        a: "Yes. A web app is often the first step: it runs in the browser on phone and desktop, and the native app follows when you need it, on the same backend.",
      },
      {
        q: "Who publishes the app in the stores?",
        a: "We prepare the builds, icons, screenshots and listing, and take the app through App Store and Google Play review. The store account is in your name.",
      },
    ],
  },
  kraj: {
    eyebrow: "Enquiry",
    title: "Describe",
    accent: "your app.",
    p: "A few sentences are enough: what it should do and for whom. We come back with a plan, a timeline and a price within 24 hours.",
  },
  usluge: ["Web app", "iOS and Android app", "Admin panel or CMS", "Online ordering and delivery", "Something else"],
  whatsapp: "Hi, I'm writing from your apps page. I need an app for…",
  natpisi: { platforme: "Platforms", stek: "Stack", napravljeno: "What was built", web: "Web version", uzivo: "live", usluga: "What we build" },
  admin: {
    oznaka: "Ortak · admin panel · Android",
    p: "The owner's panel inside the same app: the day on one screen, kitchen, reviews, menu and prices, stats and customers. The recording uses test data.",
  },
};

/* ------------------------------------------------------------------ ru */

const ru: Strana = {
  meta: {
    title: "Разработка приложений — iOS, Android и веб-приложения | Popzify",
    description:
      "Делаем веб-приложения и нативные приложения для iOS и Android с нуля: дизайн, код, бэкенд, база данных, админ-панель и CMS. Всё под заказ, без шаблонов. Белград.",
  },
  hero: {
    eyebrow: "Web · iOS · Android",
    title: "Приложения, которые мы пишем",
    accent: "с нуля.",
    sub:
      "Веб-приложения и нативные приложения для iPhone и Android. Дизайн, код, бэкенд, базу, админ-панель и CMS делаем сами, под ваш бизнес. Без шаблонов и готовых тем.",
    cta: "Опишите ваше приложение",
    oznake: ["Swift · SwiftUI", "Kotlin · Compose", "React Native", "Next.js · Node"],
  },
  brojke: [
    { n: "3", t: "приложения на этой странице, все три и в вебе" },
    { n: "4", t: "AI-модели в Correct Score Pro" },
    { n: "2", t: "алфавита и 4 языка в 4S, на собственной CMS" },
    { n: "3", t: "экрана для персонала в Ortak: кухня, доставка, админка" },
  ],
  radoviNaslov: {
    eyebrow: "Работы",
    title: "Три приложения,",
    accent: "три задачи.",
    p: "Всё, что вы видите на телефонах, — настоящие записи экрана, а не макеты. Каждое приложение решает свою задачу и работает на собственном бэкенде.",
  },
  aplikacije: [
    {
      id: "csp",
      oznaka: "01 · Спортивная аналитика",
      ime: "Correct Score Pro",
      naglasak: "AI-прогнозы.",
      opis:
        "Футбольные прогнозы на каждый матч дня: четыре модели, вероятности, самый вероятный счёт и разбор, плюс результаты в реальном времени и ежемесячная лига с призами.",
      platforme: ["iOS", "Android", "Web"],
      stek: ["React Native · Expo", "TypeScript", "Node.js", "PostgreSQL · Redis", "Python ML", "Socket.IO"],
      stavke: [
        "Мобильное приложение для iOS и Android: пять вкладок, единая система компонентов, тёмная тема.",
        "Четыре модели прогноза (Hybrid AI, Neural ML, Monte Carlo, Poisson) и AI-разбор каждого матча.",
        "Счёт в реальном времени через WebSocket, push-уведомления и Live Activity на iPhone.",
        "Ежемесячная лига: угадайте точный счёт, таблица и призы, вход через Google и Telegram.",
        "Веб-платформа на четырёх языках: страница каждого матча, калькуляторы и VIP-раздел.",
      ],
      veze: [
        { tekst: "correctscore.pro", url: veze.cspSajt, spolja: true },
        { tekst: "Android APK", url: veze.cspApk, preuzimanje: true },
        { tekst: "Кейс UI/UX", url: veze.cspStudija },
      ],
      ...ekrani.csp,
      web: webovi.csp,
    },
    {
      id: "4s",
      oznaka: "02 · Медиа",
      ime: "4S",
      naglasak: "портал и приложения.",
      opis:
        "Новостной портал в формате соцсети: сайт с собственной редакцией и два нативных приложения — один аккаунт и один API на всё.",
      platforme: ["iOS · SwiftUI", "Android · Kotlin", "Web"],
      stek: ["Swift · SwiftUI", "Kotlin · Jetpack Compose", "Next.js", "Payload CMS", "PostgreSQL", "FCM · APNs"],
      stavke: [
        "Редакция в собственной CMS: новости, галереи, live-блог, строка BREAKING и модерация комментариев.",
        "Нативные приложения, а не обёрнутый сайт: SwiftUI для iPhone и Jetpack Compose для Android.",
        "Один аккаунт везде: Google, Apple или ссылка на почту; комментарии, реакции и «Для вас» совпадают на сайте и в телефоне.",
        "Латиница и кириллица автоматически, английский и русский — через AI-перевод, который проверяет редактор.",
        "Мгновенные уведомления о срочных новостях, ответах на комментарии и утренний обзор.",
        "Sitemap для Google News, RSS, структурированные данные и автоматические картинки для соцсетей.",
      ],
      veze: [
        { tekst: "4s-info.rs", url: veze.fourSajt, spolja: true },
        { tekst: "Android APK", url: veze.fourApk, preuzimanje: true },
      ],
      ...ekrani["4s"],
      web: webovi["4s"],
    },
    {
      id: "ortak",
      oznaka: "03 · Доставка еды",
      ime: "Ortak Picerija",
      naglasak: "доставка.",
      opis:
        "Заказы для пиццерии в Земуне — от меню до кухни: клиент заказывает с телефона или сайта, кухня принимает заказ и печатает чек, владелец видит продажи.",
      platforme: ["Android", "iOS", "Web"],
      stek: ["React Native · Expo", "Next.js", "Supabase", "PostgreSQL", "TypeScript", "Turborepo"],
      stavke: [
        "Меню с добавками, комментарием для кухни и корзиной, которая предлагает напиток и десерт.",
        "Зоны доставки на карте и часы работы, которые сами закрывают приём заказов после последнего времени.",
        "Экран кухни: приём заказа, срок и автоматическая печать чеков на термопринтере.",
        "Админ-панель: меню и цены, фото, отзывы, курьеры и статистика продаж с выгрузкой в Excel.",
        "Оплата картой через интеграцию WSPay, push-напоминания, сербский, английский и русский.",
        "Веб и приложение используют одну логику цен, зон и часов работы, в одном репозитории.",
      ],
      veze: [],
      ...ekrani.ortak,
      web: webovi.ortak,
    },
  ],
  meri: {
    eyebrow: "Что вы получаете",
    title: "Всё сделано",
    accent: "под заказ.",
    p:
      "Мы не собираем приложение из готовых плагинов. Каждый экран, API и панель пишем под ваш бизнес, а контент потом меняете сами.",
    items: [
      { h: "Дизайн", p: "Экраны и кликабельный прототип в Figma — до первой строки кода." },
      { h: "Веб-приложение", p: "Работает в браузере на компьютере и телефоне, быстро и видно в Google." },
      { h: "iOS и Android", p: "Нативно (Swift, Kotlin) или на React Native — в зависимости от задачи." },
      { h: "Бэкенд и API", p: "Сервер, база, бизнес-логика и один API для веба и приложения." },
      { h: "Админ-панель", p: "Заказы, пользователи, цены, статистика — всё, для чего иначе нужен программист." },
      { h: "CMS", p: "Новости, страницы, изображения и переводы — для вас и вашей редакции." },
      { h: "Оплата и аккаунты", p: "Карты, вход через Google и Apple, роли для персонала." },
      { h: "Уведомления", p: "Push на iPhone и Android, письма и напоминания, которые отправляются сами." },
      { h: "Языки и SEO", p: "Несколько языков и алфавитов, структурированные данные, sitemap и быстрая загрузка." },
      { h: "Публикация", p: "Сборки, иконки, скриншоты и описание для App Store и Google Play." },
    ],
  },
  film: {
    eyebrow: "Фильм",
    title: "Три приложения",
    accent: "за 38 секунд.",
    p: "Correct Score Pro, 4S и Ortak Picerija, снятые на iPhone и Android. Всё, что видно на экранах, — настоящие записи приложений.",
    dugme: "Смотреть фильм · 0:38",
  },
  web: {
    eyebrow: "В вебе",
    title: "То же приложение,",
    accent: "большой экран.",
    p: "К каждому мобильному приложению идёт веб-версия. Та же база, тот же аккаунт и та же админка, только раскладка для большого экрана.",
  },
  koraci: {
    eyebrow: "Как мы работаем",
    title: "От разговора до",
    accent: "телефона в руке.",
    p: "Тестовую версию вы получаете на свой телефон, пока приложение делается, а не только в конце.",
    steps: [
      { h: "Разговор", p: "Что должно делать приложение, кто им пользуется и без чего первая версия не выйдет." },
      { h: "Дизайн", p: "Экраны и сценарии в Figma. Вы прокликиваете прототип до начала кода." },
      { h: "Разработка", p: "Работаем итерациями и после каждой присылаем тестовую сборку на ваш телефон." },
      { h: "Публикация и дальше", p: "Магазины, домен и сервер, затем обновления и новые функции, когда понадобятся." },
    ],
  },
  probaj: {
    eyebrow: "Попробуйте сами",
    title: "Установите",
    accent: "на свой телефон.",
    p: "Android-сборки двух приложений с этой страницы. Тот же файл, который получают тестировщики.",
    napomena: "Приложений пока нет в Google Play, поэтому Android один раз попросит разрешить установку из браузера.",
  },
  pitanja: {
    eyebrow: "Вопросы",
    title: "Прежде чем",
    accent: "спросить.",
    items: [
      {
        q: "Сколько стоит приложение?",
        a: "Веб-приложение — от 500 €. Итоговая цена зависит от того, что делает приложение и на каких платформах. Опишите его в форме ниже — мы вернёмся с планом, сроками и ценой.",
      },
      {
        q: "Нативно или React Native?",
        a: "Зависит от приложения. 4S написан нативно, на Swift и Kotlin, потому что так новости читаются быстрее всего. Correct Score Pro и Ortak — на React Native, один код на обе платформы. Рекомендацию даём после разговора.",
      },
      {
        q: "Смогу ли я сам менять контент?",
        a: "Да. Вместе с приложением вы получаете админ-панель или CMS и сами меняете цены, меню, новости и пользователей — без программиста.",
      },
      {
        q: "Делаете ли вы только веб-приложения?",
        a: "Да. Веб-приложение часто первый шаг: оно работает в браузере на телефоне и компьютере, а нативное приложение появляется, когда нужно, на том же бэкенде.",
      },
      {
        q: "Кто публикует приложение в магазинах?",
        a: "Мы готовим сборки, иконки, скриншоты и описание и проводим приложение через проверку в App Store и Google Play. Аккаунт в магазине оформлен на вас.",
      },
    ],
  },
  kraj: {
    eyebrow: "Заявка",
    title: "Опишите",
    accent: "приложение.",
    p: "Пары предложений достаточно: что оно должно делать и для кого. В течение 24 часов вернёмся с планом, сроками и ценой.",
  },
  usluge: ["Веб-приложение", "Приложение для iOS и Android", "Админ-панель или CMS", "Онлайн-заказы и доставка", "Другое"],
  whatsapp: "Здравствуйте, пишу со страницы о приложениях. Мне нужно приложение для…",
  natpisi: { platforme: "Платформы", stek: "Технологии", napravljeno: "Что сделано", web: "Веб-версия", uzivo: "в эфире", usluga: "Что делаем" },
  admin: {
    oznaka: "Ortak · админ-панель · Android",
    p: "Панель владельца в том же приложении: день на одном экране, кухня, отзывы, меню и цены, статистика и клиенты. На записи тестовые данные.",
  },
};

export const aplikacije: Record<Locale, Strana> = { sr, en, ru };
