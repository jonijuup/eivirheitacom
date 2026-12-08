import { NOTES } from "./notes.ts";

// The episodes, newest first. For a new one: add its artwork to media/episodes/<nn>.png
// (and to EPISODES in scripts/dither.mjs), its subtitles to content/transcripts/<nn>.srt,
// and an entry here.

export type Episode = {
  number: number;
  slug: string;
  title: string;
  /** ISO date (YYYY-MM-DD); left out until it is published. */
  date?: string;
  /** ISO date it was recorded. */
  recorded?: string;
  /** Length in seconds, as in the feed. */
  seconds: number;
  /** How many mistakes the intro says the episode has. */
  mistakes: number;
  description: string;
  topics: string[];
  /** Chapters, as in the YouTube description: seconds into the episode and a title. Shown instead of the topics. */
  chapters?: { time: number; title: string }[];
  /** Subtitles in content/transcripts/, used as the transcript. */
  transcript?: string;
  /** Per-episode links; a platform left out falls back to the show's link. */
  links?: Partial<Record<"spotify" | "apple" | "youtube", string>>;
};

export const EPISODES: Episode[] = [
  {
    number: 3,
    slug: "03-nopeasti-vaarassa",
    title: "Nopeasti väärässä",
    date: "2026-12-08",
    recorded: "2026-10-09",
    seconds: 2692,
    mistakes: 5,
    description:
      "Luokittelija, jota ei tarvitse kouluttaa, ja kielimalli, joka on tosi nopea mutta joskus väärässä. Mihin niistä voi luottaa? Ja kuka huomaa uuden työkalun, kun kuka tahansa pystyy rakentamaan appin nopeasti?",
    topics: [
      "Jev ja OpenAI:n Decisions API eli kyllä/ei-luokittelu ilman koulutusta",
      "Miksi paketointi ratkaisee launchin",
      "Mistralin Le Chaton Fat ja Euroopan digitaalinen suvereniteetti",
      "Tokenien hinnat ja muuttuvat kustannukset",
      "Testidatan generointi Claudella: ”make number go up”",
      "Koodilla tehdyt launch-videot",
      "Turun siltojen liikennesimulaatio avoimella datalla",
    ],
    chapters: [
      { time: 0, title: "Alkuun" },
      { time: 72, title: "Intro" },
      { time: 87, title: "Esittelyt" },
      { time: 204, title: "Mikä Jev on?" },
      { time: 318, title: "Hot dog vai ei hot dog" },
      { time: 355, title: "Paketointi ratkaisee" },
      { time: 432, title: "Kun kielimalli on liian hidas ja kallis" },
      { time: 467, title: "ICP eli Insane Clown Posse" },
      { time: 553, title: "OpenAI:n Decisions API" },
      { time: 639, title: "Open source -Jevit" },
      { time: 675, title: "Nopeasti väärässä" },
      { time: 703, title: "Ruuhkaennuste, jonka baseline voitti" },
      { time: 789, title: "Kuka launchaa ja miten" },
      { time: 834, title: "Zero Data Retention" },
      { time: 891, title: "Jexel" },
      { time: 969, title: "Kaikki rakentavat appeja: miten erottua?" },
      { time: 1020, title: "Reflection AI ja freedom weights" },
      { time: 1054, title: "Le Chaton Fat" },
      { time: 1181, title: "Digitaalinen suvereniteetti" },
      { time: 1315, title: "Euroopan vaihtoehdot ja suvereeni Excel" },
      { time: 1452, title: "Tokenien hinnat" },
      { time: 1519, title: "Muuttuvat kustannukset" },
      { time: 1569, title: "Luolamies kirjoittaa itse git push" },
      { time: 1660, title: "Testidataa Claudella: make number go up" },
      { time: 1761, title: "Caveman-skilli" },
      { time: 1796, title: "Opus 5.5 ja effort-taso" },
      { time: 1875, title: "Podcastin generatiiviset introt" },
      { time: 1935, title: "Aardman ja 24 kuvaa sekunnissa" },
      { time: 1959, title: "Launch-videot koodilla" },
      { time: 1995, title: "WebGL ja 3D-maailmat" },
      { time: 2117, title: "Remotion" },
      { time: 2152, title: "Blender ja VR-metsä" },
      { time: 2278, title: "Turku isometrisenä pikselikarttana" },
      { time: 2310, title: "Turun siltojen liikennesimulaatio" },
      { time: 2429, title: "Datan ja taikasanojen yhdistely" },
      { time: 2527, title: "Ihminen keksii yhdistelmät" },
      { time: 2575, title: "Mallien omat suosikit" },
      { time: 2644, title: "Suunnittelu ei katoa" },
      { time: 2665, title: "Outro" },
    ],
    transcript: "03.srt",
    links: {
      spotify: "https://open.spotify.com/episode/5XPOph4UWGPHS7OFkExTQm",
      apple: "https://podcasts.apple.com/us/podcast/jakso-3-nopeasti-v%C3%A4%C3%A4r%C3%A4ss%C3%A4/id6819228625?i=1000806454376",
      youtube: "https://www.youtube.com/watch?v=HCtetinlX8c",
    },
  },
  {
    number: 2,
    slug: "02-agi-tuli-arki-ei-muuttunut",
    title: "AGI tuli, arki ei muuttunut",
    date: "2026-10-18",
    recorded: "2026-09-13",
    seconds: 1394,
    mistakes: 4,
    description:
      "Entä jos äly olisi nopeaa, halpaa ja lokaalia? Mikä arjessa oikeasti muuttuisi, ja mikä ei muuttuisi yhtään? Kysymys on vanha, ja siihen on luvattu vastaus ennenkin.",
    topics: [
      "Kaksi skenaariota siitä, mihin geneerinen äly vie, ja miksi some on varoittava esimerkki",
      "Ambientit agentit, ja käyttäjän toimien ennakointi tutkimusaiheena jo 90-luvulla",
      "Siri, se suuri pettymys, ja livedemo, jossa Siri ei löydä yhtään paikkaa",
      "Apple, personal context ja käyttöjärjestelmien etulyöntiasema",
      "Sääntelyn ensirefleksi: punaisella lipulla auton edessä",
      "Itseajavat autot ja kaupunkien uusjako",
    ],
    chapters: [
      { time: 0, title: "Alkuun" },
      { time: 60, title: "Intro" },
      { time: 120, title: "Entä jos äly olisi nopeaa, halpaa ja lokaalia?" },
      { time: 162, title: "Kaksi skenaariota: tehokkuus vai syvenevät railot" },
      { time: 273, title: "Somekin alkoi hyvin" },
      { time: 382, title: "Kotiassistentit, jotka eivät koskaan toimineet" },
      { time: 459, title: "AGI vai ASI? Reaktiivisesta ennakoivaan" },
      { time: 536, title: "Ennakoivat agentit ja kandi 90-luvulta" },
      { time: 582, title: "Ambientit agentit" },
      { time: 656, title: "Siri, se suuri pettymys" },
      { time: 744, title: "Livedemo: Siri ei löydä yhtään paikkaa" },
      { time: 766, title: "GPT Live ja pieruapit" },
      { time: 820, title: "Apple, personal context ja käyttöjärjestelmät" },
      { time: 932, title: "Milloin EU:hun? Sääntelyn ensirefleksi" },
      { time: 970, title: "Punaisella lipulla auton edessä" },
      { time: 998, title: "Vihreät taksikilvet" },
      { time: 1017, title: "Henkilökohtainen konteksti ja arjen kitka" },
      { time: 1090, title: "Tietotyö on historiallisesti uusi ilmiö" },
      { time: 1162, title: "Onko AGI yksi systeemi vai joukko?" },
      { time: 1226, title: "Itseajavat autot ja kaupunkien uusjako" },
      { time: 1298, title: "Yhteiskunnan tasolla: ruoka, varastot ja optimismi" },
      { time: 1355, title: "Outro" },
    ],
    transcript: "02.srt",
    links: {
      spotify: "https://open.spotify.com/episode/1QT8UlOODEW5vOW3O8pDYA",
      apple: "https://podcasts.apple.com/us/podcast/jakso-2-agi-tuli-arki-ei-muuttunut/id6819228625?i=1000796918007",
      youtube: "https://www.youtube.com/watch?v=MxxKt6qDOvc",
    },
  },
  {
    number: 1,
    slug: "01-agi-tuli-suomen-kieli-meni",
    title: "AGI tuli, suomen kieli meni",
    date: "2026-10-04",
    recorded: "2026-09-13",
    seconds: 2676,
    mistakes: 5,
    description:
      "OpenAI julkaisi GPT-6 Astran ja puhui AGI-aikakaudesta. Samaan aikaan kielimallien suomi on mennyt huonommaksi, ja se maksaa sinulle enemmän jokaisessa pyynnössä.",
    topics: [
      "Miksi OpenAI on tekoälyfirmojen Microsoft, ja kuka on Linux",
      "Mistral, kiinalaiset avoimet painot ja eurooppalainen rauta",
      "Miksi benchmarkit eivät enää kerro mitään",
      "Miksi \"ice cream\" on kolme tokenia mutta \"jäätelöpuikko\" kahdeksan",
      "Tuhat tokenia sekunnissa: nopea inferenssi ja lennosta generoidut käyttöliittymät",
      "Kun agentti korjaa väärää projektia ja kreditit loppuvat",
      "Myötäilevä tekoäly: saat juuri sen vastauksen, jonka haluat",
    ],
    transcript: "01.srt",
    links: {
      spotify: "https://open.spotify.com/episode/5N0hlF3nt3rwTEA5AznuTk",
      apple: "https://podcasts.apple.com/us/podcast/jakso-1-agi-tuli-suomen-kieli-meni/id6819228625?i=1000793228193",
      youtube: "https://www.youtube.com/watch?v=RQwKO6B9Y8g",
    },
  },
];

export const pad = (n: number) => String(n).padStart(2, "0");
export const episodeUrl = (e: Episode) => `/jaksot/${e.slug}/`;
export const episodeImage = (e: Episode) => `/media/episodes/${pad(e.number)}.png`;
export const episodeOg = (e: Episode) => `/media/og/${pad(e.number)}.jpg`;

/** Rounded minutes, for labels: "45 min". */
export const minutes = (e: Episode) => Math.round(e.seconds / 60);
/** ISO 8601 duration, for schema.org: "PT44M36S". */
export const isoDuration = (e: Episode) => `PT${Math.floor(e.seconds / 60)}M${e.seconds % 60}S`;

/** Where to listen to an episode: its own links, else the show's. */
export const episodeLinks = (e: Episode, platforms: { id: string; name: string; href: string | null }[]) =>
  platforms.map((p) => ({ ...p, href: e.links?.[p.id as keyof NonNullable<Episode["links"]>] ?? p.href }));

/** How many mistakes the corrections found, which need not be what the intro promised. */
export const mistakesFound = (e: Episode) => NOTES[e.number]?.corrections.length ?? e.mistakes;

/** "5 virhettä", "1 virhe". */
export const mistakesLabel = (n: number) => `${n} ${n === 1 ? "virhe" : "virhettä"}`;

export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d}.${m}.${y}`;
};
