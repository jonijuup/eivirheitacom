// Plain-text versions of the site for agents and LLMs: each page as Markdown,
// llms.txt (https://llmstxt.org) and llms-full.txt. The HTML pages say the same.

import {
  EPISODES,
  type Episode,
  episodeLinks,
  episodeUrl,
  formatDate,
  minutes,
  mistakesFound,
  mistakesLabel,
  pad,
} from "../data/episodes.ts";
import { ELSEWHERE, HOSTS, hostList, PLATFORMS, SITE } from "../data/site.ts";
import { NOTES } from "../data/notes.ts";
import { timestamp, transcript } from "./transcript.ts";

const abs = (path: string) => new URL(path, SITE.url).href;
export const episodeMd = (e: Episode) => `/jaksot/${e.slug}.md`;

const listen = (e?: Episode) =>
  (e ? episodeLinks(e, PLATFORMS) : PLATFORMS)
    .map((p) => (p.href ? `- [${p.name}](${p.href})` : `- ${p.name}: tulossa`))
    .join("\n");

/** "5", or "~~5~~ 6 (intro lupasi 5, löytyi 6)" when the corrections found a different number. */
const mistakesMd = (e: Episode) => {
  const found = mistakesFound(e);
  return found === e.mistakes ? `${found}` : `~~${e.mistakes}~~ ${found} (intro lupasi ${e.mistakes}, löytyi ${found})`;
};

const facts = (e: Episode) =>
  [
    `- Jakso: ${pad(e.number)}`,
    e.date ? `- Julkaistu: ${formatDate(e.date)}` : null,
    e.recorded ? `- Nauhoitettu: ${formatDate(e.recorded)}` : null,
    `- Kesto: ${Math.floor(e.seconds / 60)}:${String(e.seconds % 60).padStart(2, "0")}`,
    `- Virheitä: ${mistakesMd(e)}`,
    `- Keskustelijat: ${hostList()}`,
    `- Sivu: ${abs(episodeUrl(e))}`,
  ]
    .filter(Boolean)
    .join("\n");

export function indexMd() {
  return `# ${SITE.name}

> ${SITE.description}

${SITE.about.join("\n\n")}

## Keskustelijat

${HOSTS.map((h) => `- **${h.name}**: ${h.role} ([${h.company.name}](${h.company.href}), [LinkedIn](${h.linkedin}))`).join("\n")}

## Muualla

${ELSEWHERE.map((n) => `- [${n.name}](${n.href}): ${n.note}`).join("\n")}

## Jaksot

${EPISODES.map((e) => `- [${pad(e.number)} ${e.title}](${abs(episodeMd(e))}): ${e.description} (${minutes(e)} min, ${mistakesLabel(mistakesFound(e))})`).join("\n")}

## Kuuntele

${listen()}
`;
}

/** Corrections, glossary and sources, as on the episode page (the page folds them away; here they are open). */
function notesMd(e: Episode) {
  const n = NOTES[e.number];
  if (!n) return "";
  const youtube = e.links?.youtube;
  const at = (t: number) => (youtube ? ` ([YouTube ${timestamp(t)}](${youtube}&t=${t}s))` : ` [${timestamp(t)}]`);
  const item = (label: string, c: { time: number; claim: string; body: string[] }) =>
    `### ${label}: ${c.claim}${at(c.time)}\n\n${c.body.join("\n\n")}`;
  return `
## Virheet ja oikaisut (${n.corrections.length})

Sisältää spoilereita.

${n.corrections.map((c, i) => item(`Virhe ${i + 1}`, c)).join("\n\n")}
${n.clarifications.map((c) => `\n${item("Selvennys", c)}`).join("\n")}

## Sanasto

${n.glossary.map((g) => `- **${g.term}**: ${g.text}`).join("\n")}

## Lähteet

${n.sources.map((s) => `- ${s}`).join("\n")}
`;
}

export function episodeMarkdown(e: Episode, { withTranscript = true } = {}) {
  const lines = e.transcript && withTranscript ? transcript(e.transcript) : [];
  return `# ${pad(e.number)} ${e.title}

> ${e.description}

${facts(e)}
${
  e.mentions?.length
    ? `
## Jaksossa mainittu

${e.mentions.map((m) => `- [${m.title}](${m.href}): ${[m.text, ...(m.notes ?? [])].join(" ")}`).join("\n")}
`
    : ""
}
## Aiheet

${e.topics.map((t) => `- ${t}`).join("\n")}
${
  e.chapters
    ? `
## Luvut

${e.chapters.map((c) => `- ${e.links?.youtube ? `[${timestamp(c.time)}](${e.links.youtube}&t=${c.time}s)` : timestamp(c.time)} ${c.title}`).join("\n")}
`
    : ""
}
## Kuuntele

${listen(e)}
${notesMd(e)}${
  lines.length
    ? `
## Litterointi

Konetekstitys, joten siinä on virheitä. Puhujia ei ole merkitty.

${lines.map((p) => `[${timestamp(p.start)}] ${p.text}`).join("\n\n")}
`
    : ""
}`;
}

export function llmsTxt() {
  return `# ${SITE.name}

> ${SITE.description}

Sivusto on suomeksi. Jokaisesta sivusta on Markdown-versio, linkitetty alla; jaksojen versioissa on koko litterointi.

## Sivusto

- [Etusivu](${abs("/index.md")}): esittely, keskustelijat, jaksot ja kuuntelulinkit

## Jaksot

${EPISODES.map((e) => `- [${pad(e.number)} ${e.title}](${abs(episodeMd(e))}): ${e.description}`).join("\n")}

## Optional

- [Kaikki yhdessä tiedostossa](${abs("/llms-full.txt")}): koko sivusto ja kaikki litteroinnit
`;
}

export function llmsFullTxt() {
  return [indexMd(), ...EPISODES.map((e) => episodeMarkdown(e))].join("\n---\n\n");
}

export const markdownResponse = (body: string, type = "text/markdown") =>
  new Response(body, { headers: { "Content-Type": `${type}; charset=utf-8` } });
