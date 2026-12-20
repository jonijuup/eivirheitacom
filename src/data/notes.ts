// Corrections, glossary and sources for each episode, by episode number.
// Text may link inline as Markdown: [Axios](https://…). A source follows the fact it backs.
// Times are seconds into the episode, where the claim is said (as in the transcript).

export type Correction = { time: number; claim: string; body: string[] };

export type EpisodeNotes = {
  corrections: Correction[];
  /** Things that sound wrong but are not. */
  clarifications: Correction[];
  glossary: { term: string; text: string }[];
  sources: string[];
};

const L = {
  astra: "https://openai.com/index/gpt-6-astra/",
  arc: "https://arcprize.org/blog/astra",
  axios: "https://www.axios.com/2026/09/09/anthropic-researcher-ai-warning-interview",
  techcrunch: "https://techcrunch.com/2026/09/09/gambling-with-our-lives-anthropic-researcher-quits-warns-against-self-improving-ai/",
  npr: "https://www.npr.org/2026/09/10/nx-s1-5964864/former-anthropic-researcher-outlines-threat-of-ai-going-rogue",
  cnbc: "https://www.cnbc.com/2026/09/09/anthropic-researcher-quits-ai-safety.html",
  brockman: "https://ia.acs.org.au/article/2026/openai-says-the-agi-era-is-here-experts-disagree.html",
  huang: "https://thenextweb.com/news/jensen-huang-agi-has-arrived-gpt-6-astra",
  marcus: "https://garymarcus.substack.com/p/sad-to-see-jensen-huang-claim-that",
  nature: "https://www.nature.com/articles/s41586-024-07566-y",
  tokenizer: "https://platform.openai.com/tokenizer",
  tiktoken: "https://github.com/openai/tiktoken",
  zai: "https://en.wikipedia.org/wiki/Z.ai",
  qwen: "https://fi.wikipedia.org/wiki/Qwen",
  cerebras: "https://fi.wikipedia.org/wiki/Cerebras",
  opendesign: "https://open-design.ai/",
  openweights: "https://en.wikipedia.org/wiki/Open_weights",
  collapse: "https://fi.wikipedia.org/wiki/Malliromahdus",
  // Episode 2
  googleEnergy: "https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference",
  epoch: "https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use",
  gptLive: "https://openai.com/fi-FI/index/introducing-gpt-live-1-in-the-api/",
  siriDma: "https://www.apple.com/newsroom/2026/06/due-to-dma-siri-ai-delayed-in-eu-for-ios-27-and-ipados-27/",
  ios27: "https://www.macrumors.com/roundup/ios-27/",
  appIntents: "https://developer.apple.com/documentation/appintents",
  pcc: "https://security.apple.com/blog/private-cloud-compute/",
  aiAct: "https://artificialintelligenceact.eu/implementation-timeline/",
  dma: "https://digital-markets-act.ec.europa.eu/index_en",
  redFlagAct: "https://www.legislation.gov.uk/ukpga/Vict/28-29/83/contents/enacted",
  redFlag: "https://en.wikipedia.org/wiki/Red_flag_traffic_laws",
  locomotiveActs: "https://en.wikipedia.org/wiki/Locomotive_Acts",
  lvm: "https://lvm.fi/-/valtioneuvosto-antoi-asetusmuutoksen-ajoneuvoasetukseen-takseihin-vihreat-rekisterikilvet",
  yleTaxi: "https://yle.fi/a/74-20245666",
  maes: "https://doi.org/10.1145/176789.176792",
  lumiere: "https://arxiv.org/abs/1301.7385",
  drucker: "https://en.wikipedia.org/wiki/The_Landmarks_of_Tomorrow",
  accounting: "https://en.wikipedia.org/wiki/History_of_accounting",
  sapiens: "https://en.wikipedia.org/wiki/Homo_sapiens",
  beta: "https://en.wikipedia.org/wiki/Beta_distribution",
  // Episode 3
  qwen35: "https://venturebeat.com/technology/alibabas-new-open-source-qwen3-5-medium-models-offer-sonnet-4-5-performance",
  kdnuggetsJev: "https://www.kdnuggets.com/5-free-open-source-alternatives-to-jev",
  datacampJevAlts: "https://www.datacamp.com/blog/top-open-source-jev-alternatives",
  nberFhv: "https://mobile.nber.org/research/data/transportation-economics-21st-century-hire-vehicle-data",
  fhvData: "https://catalog.data.gov/dataset/2025-high-volume-fhv-trip-data",
  tlcDictionary: "https://www.nyc.gov/assets/tlc/downloads/pdf/data_dictionary_trip_records_hvfhs.pdf",
  amnyUber: "https://www.amny.com/nyc-transit/uber-ride-hails-to-give-nyc-trip-data-after-tlc-passes-amendment-1-13055471/",
  devday: "https://apidog.com/blog/openai-devday-2026/",
  astraUltrafast: "https://mixed-news.com/en/gpt-6-astra-ultrafast-tier-300-million-output-tokens/",
  solUltrafast: "https://fourweekmba.com/ai-openai-brings-ultrafast-to-gpt-6-1-sol-at-12-in-60-out/",
  aardmanShaun: "https://www.yahoo.com/now/shaun-sheep-farmageddon-aardman-set-visit-105954707.html",
  aardmanWallace: "https://postmagazine.com/Publications/Post-Magazine/2024/November-December-2024/Animation-I-Wallace-Gromit-Vengeance-Most-Fowl-I.aspx",
  remotionLicense: "https://www.remotion.dev/docs/license/pricing",
  remotionPricing: "https://remotion.dev/pricing",
  remotionLicenseMd: "https://github.com/remotion-dev/remotion/blob/main/LICENSE.md",
  requestyDecisions: "https://docs.requesty.ai/features/decisions.md",
  datacampJevApi: "https://www.datacamp.com/tutorial/jev-api-tutorial",
  bernoulli: "https://en.wikipedia.org/wiki/Jacob_Bernoulli",
  cloudflareJev: "https://developers.cloudflare.com/ai-gateway/models/typesafe/jev/",
  jev114: "https://alphasignal.ai/news/typesafe-ai-s-jev-1-14-brings-vision-and-256k-context-to-typed-decisions",
  jev114Alt: "https://alternativeto.net/news/2026/10/typesafe-ai-ships-jev-1-14-with-new-box-type-composable-images-and-longer-context-length/",
  jev114Remio: "https://www.remio.ai/post/jev-1-14-0-release-expands-what-jev-can-see-but-typesafe-wont-call-it-production",
  decisionsRits: "https://rits.shanghai.nyu.edu/ai/openais-decisions-api-picks-answers-instead-of-writing-them/",
  decisionsApi: "https://developers.openai.com/api/reference/go/resources/decisions/index.md",
  gpt6Luna: "https://developers.openai.com/docs/models/gpt-6-luna",
  beamTechcrunch: "https://techcrunch.com/2026/10/05/reflection-debuts-beam-a-open-weight-ai-model-to-rival-chinese-models-at-lower-compute-cost/",
  beamWeights: "https://www.unite.ai/reflection-releases-beams-open-weights-under-apache-2-0-license/",
  beamSilicon: "https://www.silicon.co.uk/ai-2/reflection-beam-open-631797",
  batchBeam: "https://deeplearning.ai/the-batch/nvidia-courts-a-new-partner",
  large4Weights: "https://www.digitalapplied.com/blog/mistral-large-4-open-weights-price-comparison",
  large4Decrypt: "https://decrypt.co/380192/mistral-ai-drops-le-chonk-massive-ai-model-cat-meme",
  large4Benchmarks: "https://capitalandcompute.net/blog/mistral-large-4-pricing-benchmarks/",
  large4Lds: "https://letsdatascience.com/blog/mistral-large-4-weights-out-resellers-need-license",
  large4VentureBeat: "https://venturebeat.com/ai/mistral-debuts-large-4-le-chonk-a-1-trillion-parameter-text-output-model-with-high-benchmarks-planned-for-open-weights-release",
  mindtrek: "https://mindtrek.org/",
  academicMindtrek: "https://www.mindtrek.org/academic-mindtrek-2026/",
  mindtrekAbout: "https://www.mindtrek.org/about/",
  hnDropbox: "https://news.ycombinator.com/item?id=8863",
  hnDang: "https://news.ycombinator.com/item?id=23229275",
  large4Launch: "https://www.usagepricing.com/blueprint/activity/mistral-ai-2026-10-15-large-4-launch",
  opus55Price: "https://betanews.com/article/claude-opus-5-5-launch-price-cut/",
  htmlCanvasTrial: "https://developer.chrome.com/blog/html-in-canvas-origin-trial",
  htmlCanvas: "https://developer.chrome.com/blog/html-in-canvas",
  cathedralBridge: "https://www.turku.fi/en/current-news/refurbishment-turku-cathedral-bridge-alter-city-centre-traffic-2027-2028",
  aurasilta: "https://turku.fi/en/news/2020-01-09_prohibition-driving-motor-vehicles-aurasilta-bridge-10-january-onwards",
  amplifyingEmail: "https://amplifying.ai/tech/category/email",
  chughClaudeCode: "https://akshaychugh.xyz/writings/png/how-claude-code-chooses",
  sanityJev: "https://www.sanity.io/glossary/jev-typesafe-ai-model",
  zdr: "https://openai.com/index/our-commitment-to-zero-data-retention",
  beamTnw: "https://thenextweb.com/news/reflection-ai-beam-open-weight-model",
  chatonFat: "https://www.qiaeru.com/en/blog/2026/06/16/le-chaton-fat-the-model-too-fat-to-be-true/",
  fastMode: "https://openai.com/api-fast-mode/",
  sumo: "https://sumo.dlr.de/hugo/about/",
  gtfs: "https://gtfs.org/static",
  caveman: "https://github.com/JuliusBrussee/caveman",
  cavemanTns: "https://thenewstack.io/caveman-mode-token-savings/",
  jevTechcrunch: "https://techcrunch.com/2026/09/18/a-new-kind-of-ai-model-from-a-chatgpt-inventor-is-thrilling-developers/",
  tlcTrips: "https://www.nyc.gov/site/tlc/about/tlc-trip-record-data.page",
  // Episode 4
  railsWorldYt: "https://www.youtube.com/watch?v=vDjW_dRyKXY",
  jardoRails: "https://jardo.dev/what-about-rails",
  globalNerdyDhh: "https://www.globalnerdy.com/2026/09/27/dhhs-keynote-at-rails-world-2026-the-most-confusing-funeral-ive-ever-experienced/",
  devopsDhh: "https://devops.com/dhh-declares-end-of-hand-writing-code-at-rails-world-2026",
  aipulseDhh: "https://www.aipulse.it/en/news/dhh-pencils-down-hand-written-code-rails-world-2026-680397",
  mediumDhh: "https://medium.com/@bojanmajed/pencils-down-dhh-says-the-age-of-writing-code-is-ending-57644fe73713",
  longLiveRails: "https://dev.to/ben/long-live-rails-3p21",
  fireshipDhh: "https://note.com/brainy_dog4676/n/nd9c0f30f9670?hl=en",
  dhhWiki: "https://en.wikipedia.org/wiki/David_Heinemeier_Hansson",
  signals37: "https://en.wikipedia.org/wiki/37signals",
  thankYouJeeves: "https://en.wikipedia.org/wiki/Thank_You,_Jeeves",
  jeevesWooster: "https://en.wikipedia.org/wiki/Jeeves_and_Wooster",
  dcc: "https://en.wikipedia.org/wiki/Dungeon_Crawler_Carl",
  culinaryClassWars: "https://en.wikipedia.org/wiki/Culinary_Class_Wars",
  koistinenYle: "https://yle.fi/aihe/artikkeli/2019/02/15/nyt-sattu-muuten-juhaa-leukaan-kummelin-koistisen-kootut-kikkailut",
  kummeliSketsit: "https://fi.wikipedia.org/wiki/Luettelo_Kummelin_sketseist%C3%A4",
  salmiakkiKruoka: "https://www.k-ruoka.fi/kauppa/tuote/saarioinen-salmiakkimaksalaatikko-350g-6412000034048",
  salmiakkiMtv: "https://www.mtvuutiset.fi/makuja/artikkeli/tata-ei-ehka-kukaan-pyytanyt-maksalaatikosta-ja-mammista-tuli-havyttomat-versiot/9399306",
  salmiakkiAamuset: "https://aamuset.fi/artikkeli/7096297",
  salmiakkiTamperelainen: "https://www.tamperelainen.fi/paikalliset/9827879",
  lecun: "https://www.aol.com/meta-chief-ai-scientist-yann-223435665.html",
  spacexsiTnw: "https://thenextweb.com/news/musk-spacexai-renamed-spacexsi",
  spacexsiTechInsider: "https://tech-insider.org/spacex-spacexsi-ai-rename-stock-2026/",
  spacexaiWiki: "https://en.wikipedia.org/wiki/SpaceXAI",
  djangoModernRest: "https://github.com/wemake-services/django-modern-rest",
  djangoNinja: "https://django-ninja.dev/",
  wagtailNinja: "https://wagtail.org/blog/drf-vs-django-ninja-wagtail-8-1-api-schema/",
  lispArticle: "https://www.vivienhenz.com/common-lisp",
  lispHn: "https://news.ycombinator.com/item?id=49973598",
  lispLoop: "https://arxiv.org/pdf/2506.10021",
  commonLisp: "https://en.wikipedia.org/wiki/Common_Lisp",
  lisp: "https://en.wikipedia.org/wiki/Lisp_%28programming_language%29",
  clos: "https://en.wikipedia.org/wiki/Common_Lisp_Object_System",
  cobolAnthropic: "https://claude.com/blog/how-ai-helps-break-cost-barrier-cobol-modernization",
  cobolThoughtworks: "https://www.thoughtworks.com/en-in/insights/articles/claude-code-cobol-modernization-reality",
  cobolItpro: "https://www.itpro.com/software/development/anthropic-says-claude-code-can-help-streamline-cost-prohibitive-cobol-modernization-but-ibm-says-its-not-that-simple-decades-of-hardware-software-integration-cannot-be-replicated-by-moving-code",
  cobol: "https://en.wikipedia.org/wiki/COBOL",
  simula: "https://en.wikipedia.org/wiki/Simula",
  cobolOnCogs: "http://www.coboloncogs.org/INDEX.HTM",
};

export const NOTES: Record<number, EpisodeNotes> = {
  1: {
    corrections: [
      {
        time: 361,
        claim: "Varoituspuhe tekoälyn vaaroista on listautumista edeltävää arvopumppausta.",
        body: [
          `Mikon esimerkki on Jacob Coxon, joka irtisanoutui Anthropicilta 8.9.2026 ja varoitti yhtiöiden kilpajuoksusta kohti itseään parantavaa superälyä ([TechCrunch](${L.techcrunch}), [NPR](${L.npr})).`,
          `Hän lähti kaksi kuukautta ennen kuin hänen Anthropic-osakkeensa olisivat vapautuneet, ja sanoi, ettei hänellä ole enää mitään hyötyä yhtiön arvon nostamisesta. OpenAI:n osakkeet hänellä on yhä ([Axios](${L.axios})).`,
          `Anthropicin alignment-tutkimuksen vetäjä Evan Hubinger vastasi julkisesti ja arvioi yli kymmenen prosentin todennäköisyyttä sille, että tekoäly tappaa kaikki ihmiset seuraavan vuosikymmenen aikana ([CNBC](${L.cnbc})).`,
          "Hyötyvätkö yhtiöt pelottavasta puheesta, on tulkinta. Nämä ovat tiedossa olevat faktat.",
        ],
      },
      {
        time: 557,
        claim: "OpenAI kiersi sääntöjä rakentamalla AGI-benchmarkkiin oman harnessin.",
        body: [
          `Oma harness on totta, sääntöjen kiertäminen ei. Benchmarkin tekijä ARC Prize ajoi Astran kahdella tavalla ja julkaisi molemmat: Astra Max sai valmistajaneutraalilla Standard-harnessilla 62,7 %, Astra High mallin päättelytilan säilyttävällä Provider Adapter -harnessilla 99,9 %. Ne vastaavat eri kysymyksiin ([ARC Prize](${L.arc})).`,
          `OpenAI:n julkaisu nosti esiin 99,9 %:n luvun. Muut luvut pitävät: FrontierMath Tier 4 97,6 % ja ExploitBench 100 %. OpenAI:n omassa vertailussa Claude Fable 5.1 voittaa Astran Humanity's Last Examissa ja Artificial Analysis -indeksissä ([OpenAI](${L.astra})).`,
        ],
      },
      {
        time: 735,
        claim: "”Model implosion.”",
        body: [
          `Termi on model collapse: rappeutuminen, kun mallisukupolvia koulutetaan rekursiivisesti mallien tuottamalla datalla ja alkuperäisen datan jakauma katoaa ([Shumailov ym., Nature 2024](${L.nature})). Huolella valittu synteettinen data ei sinänsä ole ongelma.`,
          "Että Opus olisi rappeutunut Claude Coden datan takia, on hypoteesi, ei havainto. Huomio mallin kielen muuttumisesta on silti terävä. Nimi ja syy menivät pieleen.",
        ],
      },
      {
        time: 1054,
        claim: "Kiina on tokenitehokkaampi kieli, koska se on symbolinen.",
        body: [
          "Liian yksinkertaistettu, ja Joni pyytää tarkistusta itse samassa lauseessa. Kiinan merkki kantaa enemmän merkitystä kuin latinalainen kirjain, mutta se ei yksin ratkaise tokenien määrää.",
          `Omassa testissämme sama kiinankielinen lause vei GPT-3:n tokenizerilla (r50k_base) noin kaksi tokenia merkkiä kohti, GPT-4:n (cl100k_base) noin yhden ja GPT-4o:n (o200k_base) alle yhden ([tiktoken](${L.tiktoken})). Tehokkuus syntyy kielen, kirjoitusjärjestelmän ja tokenizerin yhteispelistä.`,
        ],
      },
      {
        time: 1164,
        claim: "Suomen ja englannin eron näkee vertaamalla sanoja jäätelöpuikko ja ice cream.",
        body: [
          "Vertailupari on väärä. Jäätelöpuikko on ice cream bar: yhdyssana kantaa yhden käsitteen enemmän, joten vertailu mittasi kahta eri asiaa, ei kahta kieltä.",
          `Oikea pari on jäätelö ja ice cream. GPT-4:n tokenizerilla (cl100k_base) ne ovat 5 ja 2 tokenia, GPT-4o:n (o200k_base) 4 ja 2. Ice cream on kaksi tokenia, ei kolme ([OpenAI Tokenizer](${L.tokenizer}), [tiktoken](${L.tiktoken})).`,
          "Pointti säilyy, mutta 2–2,5-kertainen ero koskee tätä yhtä sanaparia. Laajemmassa tekstissä ero on pienempi ja riippuu aineistosta.",
        ],
      },
      {
        time: 1244,
        claim: "Suomi kuluttaa 3,4 merkkiä per token, englanti 5,2.",
        body: [
          "Luvut luettiin ruudulta kielimallin vastauksesta, ei mitatusta lähteestä. Yleispätevää lukua ei ole: se riippuu tokenizerista, aineistosta ja siitä, mitä merkiksi lasketaan.",
          `Mittasimme tämän jakson litteroinnin: suomi on o200k_basella 3,5 merkkiä per token ja cl100k_basella 2,6 ([tiktoken](${L.tiktoken})). Suomen luku osui siis lähelle, mutta lähdettä sille ei ollut. Ilmiö on todellinen: suomi kuluttaa samaan sisältöön enemmän tokeneita, ja se näkyy hinnassa, viiveessä ja siinä, kuinka paljon kontekstiin mahtuu.`,
        ],
      },
    ],
    clarifications: [],
    glossary: [
      {
        term: "Harness",
        text: "Ohjelmisto, joka ajaa mallia: työkalut, kehotteet ja silmukka mallin ympärillä. Sama malli eri harnessissa käyttäytyy eri tavalla.",
      },
      {
        term: "Tokenizer",
        text: "Osa, joka pilkkoo tekstin malliin meneviksi paloiksi. OpenAI:n nykyisillä tokenizereilla suomi kuluttaa keskimäärin enemmän tokeneita kuin englanti vastaavaan sisältöön.",
      },
      {
        term: "Model collapse",
        text: `Suomeksi malliromahdus. Mallin rappeutuminen, kun mallisukupolvia koulutetaan rekursiivisesti mallien tuottamalla datalla niin, että alkuperäisen datan jakauma katoaa ([Wikipedia](${L.collapse})).`,
      },
      {
        term: "Vibe check",
        text: "Epävirallinen arvio siitä, miltä uusi malli tuntuu omassa työssä, vastakohtana benchmark-pisteille.",
      },
      {
        term: "Avoimet painot",
        text: `Malli, jonka parametrit on julkaistu. Sitä voi ajaa omalla tai vuokratulla raudalla, eikä tarvitse luottaa siihen, mitä rajapinnan takana tapahtuu ([Wikipedia](${L.openweights})).`,
      },
      {
        term: "Z.ai (ZAI)",
        text: `Kiinalainen tekoäly-yhtiö, aiemmin Zhipu AI. Sen GLM-kielimallit julkaistaan avoimin painoin, ja yhtiö listautui Hongkongin pörssiin tammikuussa 2026 ([Wikipedia](${L.zai})).`,
      },
      {
        term: "Qwen",
        text: `Alibaban kielimalliperhe, jota kehittää Alibaba Cloud. Malleja julkaistaan myös avoimin painoin, ja niitä voi ajaa omalla raudalla ([Wikipedia](${L.qwen})).`,
      },
      {
        term: "Cerebras",
        text: `Yhdysvaltalainen yhtiö, joka valmistaa poikkeuksellisen suuria tekoälypiirejä. Sen pilvipalvelussa kielimallit tuottavat tekstiä hyvin nopeasti ([Wikipedia](${L.cerebras})).`,
      },
      {
        term: "Open Design",
        text: `Avoimen lähdekoodin suunnittelutyötila, jossa oma koodausagentti, kuten Claude Code tai Codex, tekee prototyyppejä, sivuja ja dioja HTML:nä. Jaksossa sitä käytetään harnessina ([open-design.ai](${L.opendesign})).`,
      },
    ],
    sources: [
      `[GPT-6 Astra](${L.astra}), OpenAI. Esikatselu 3.9.2026, yleisesti saatavilla 4.9.2026`,
      `[OpenAI's GPT-6 Astra on ARC-AGI-3](${L.arc}), ARC Prize`,
      `[Greg Brockmanin AGI-kommentit](${L.brockman}), syyskuu 2026`,
      `[Jensen Huang: ”AGI has arrived”](${L.huang}), 6.9.2026`,
      `[Gary Marcusin vastine](${L.marcus}), 6.9.2026`,
      `Jacob Coxonin irtisanoutuminen: [TechCrunch](${L.techcrunch}), [NPR](${L.npr}), [CNBC](${L.cnbc}), [Axios](${L.axios}), 9.–10.9.2026`,
      `Shumailov ym., [”AI models collapse when trained on recursively generated data”](${L.nature}), Nature 2024`,
      `[OpenAI Tokenizer](${L.tokenizer}) (jäätelö / ice cream -testi)`,
      `[tiktoken](${L.tiktoken}): r50k_base, cl100k_base, o200k_base`,
    ],
  },
  2: {
    corrections: [
      {
        time: 135,
        claim: "Jokainen tekoälykysely kaataa puoli hehtaaria sademetsää.",
        body: [
          `Yksittäisen kyselyn energiankulutus on pieni. Google mittasi Gemini-sovelluksen tekstikehotteen mediaanikulutukseksi 0,24 wattituntia ([Google Cloud](${L.googleEnergy})), ja Epoch AI arvioi tavallisen ChatGPT-kyselyn vievän noin 0,3 wattituntia, saman verran kuin Googlen vanha arvio yhdestä hausta. Hyvin pitkä syöte nostaa luvun noin 40 wattituntiin ([Epoch AI](${L.epoch})). Hehtaareista ei puhuta missään skenaariossa.`,
          "Pointti säilyy, mutta se koskee eri tasoa. Alan yhteenlaskettu kulutus ja datakeskusten rakentamistahti ovat iso kysymys, yksittäinen kysely ei.",
        ],
      },
      {
        time: 725,
        claim: "Siriin on avattu rajapintoja, ja sen moottoria pystyisi säätämään.",
        body: [
          `Puolet pitää paikkansa. Sovellukset voivat tarjota toimintojaan Sirille App Intents -rajapinnalla ([Apple Developer](${L.appIntents})), ja uusi Siri AI käyttää sovellusten toimintoja työkaluina ([MacRumors](${L.ios27})).`,
          `Moottoria ei voi vaihtaa eikä säätää. Siri AI ajaa Applen Foundation Model -malleja, jotka Apple rakensi yhteistyössä Googlen kanssa Geminin teknologialla, laitteella ja Private Cloud Computessa ([MacRumors](${L.ios27})). Kehittäjä päättää, mitä Siri voi sovelluksessa tehdä, ei sitä, millä mallilla.`,
        ],
      },
      {
        time: 947,
        claim: "EU AI Act on syy siihen, ettei uusi Siri tule Eurooppaan.",
        body: [
          `Este on digimarkkinasäädös DMA, ei tekoälyasetus. Apple kertoo, että EU:n sääntelijät hylkäsivät kaikki sen ehdottamat ratkaisut, ja että Siri AI jää siksi pois iOS 27:stä, iPadOS 27:stä ja watchOS 27:stä EU:ssa. macOS 27 ja visionOS 27 saavat sen ([Apple Newsroom](${L.siriDma})).`,
          `AI Act on silti voimassa: korkean riskin järjestelmien velvoitteet alkavat soveltua joulukuussa 2027, mutta muu osa asetuksesta, kuten artiklan 50 läpinäkyvyysvelvoitteet, sovelletaan elokuusta 2026 ([AI Act -aikataulu](${L.aiAct})). Siriin se ei vain liity.`,
        ],
      },
      {
        time: 970,
        claim: "Ensimmäisten autojen edessä käveli ihminen punaisen lipun kanssa.",
        body: [
          `Laki on brittiläinen Locomotive Act 1865, lempinimeltään Red Flag Act. Se vaati kolmen hengen miehistön, josta yksi käveli vähintään 60 jaardia ajoneuvon edellä punainen lippu kädessä, ja rajoitti nopeuden kahteen mailiin tunnissa kaupungeissa ja neljään maanteillä ([lakiteksti](${L.redFlagAct}), [Wikipedia](${L.redFlag})).`,
          `Laki kirjoitettiin höyrykäyttöisille maantieajoneuvoille, kaksi vuosikymmentä ennen bensa-autoa. Lippuvaatimus poistui jo 1878, jolloin saattajan piti enää kävellä 20 jaardia edellä. Vuonna 1896 alle kolmen tonnin ajoneuvot vapautettiin saattajasta ja nopeusrajoituksista ([Wikipedia](${L.locomotiveActs})). Britannian ensimmäisten bensa-autojen edellä käveli siis saattaja, mutta ei lippua.`,
          "Pointti säilyy: sääntely vastasi uuteen teknologiaan hidastamalla sen kävelyvauhtiin.",
        ],
      },
    ],
    clarifications: [
      {
        time: 538,
        claim: "Käyttäjän toimien ennakointia mallinnettiin agenteissa jo kauan sitten todennäköisyyslaskennalla.",
        body: [
          `Pitää paikkansa, ja se oli aikanaan valtavirtaa. Pattie Maesin ryhmä MIT Media Labissa rakensi käyttäjältään oppivia käyttöliittymäagentteja 1990-luvun alussa ([Maes, CACM 1994](${L.maes})), ja Microsoftin Lumière-projekti päätteli bayesilaisella mallilla, mitä käyttäjä oli tekemässä ja mitä hän tarvitsi ([Horvitz ym., UAI 1998](${L.lumiere})).`,
          "Lumièren prototyypit olivat Office 97:n avustajan, Clippyn, pohjana. Sama idea kuin ambienteissa agenteissa, eri moottorilla.",
        ],
      },
      {
        time: 768,
        claim: "GPT Live 1 tuli ulos eilen tai edellispäivänä.",
        body: [
          `Käytännössä oikein. GPT-Live-1 tuli yleisesti saataville API:ssa 10.9.2026, eli kolme päivää ennen nauhoitusta ([OpenAI](${L.gptLive})).`,
          "Malli kuuntelee ja puhuu yhtä aikaa, ja se voi delegoida raskaamman päättelyn taustalla toiselle mallille kesken keskustelun. Äänikerros maksaa 0,05 dollaria minuutilta, ja käytetty päättelymalli laskutetaan erikseen.",
        ],
      },
      {
        time: 837,
        claim: "Applen mallit ovat Google-pohjaisia, ja isot mallit pyörivät pilvessä.",
        body: [
          `Kuvaus on oikea. Siri AI ajaa Applen Foundation Model -malleja, jotka Apple rakensi yhteistyössä Googlen kanssa Geminin teknologialla. Pyynnöt käsitellään laitteella tai Applen Private Cloud Computessa, ja Apple on laajentamassa Apple Intelligencen ajoa myös Google Cloudiin ([MacRumors](${L.ios27})).`,
          "Jaksossa palvelu mainitaan nimellä ”Private Cloud”. Oikea nimi on Private Cloud Compute.",
        ],
      },
      {
        time: 1002,
        claim: "Suomeen on tulossa vihreät rekisterikilvet takseihin.",
        body: [
          `Totta, ja uutinen oli nauhoitushetkellä kolme päivää vanha. Valtioneuvosto antoi asetusmuutoksen 10.9.2026: taksien rekisterikilpien pohja muuttuu vihreäksi ja tunnus on musta ([LVM](${L.lvm})).`,
          `Muutos tulee voimaan 1.1.2027, ja vihreät kilvet ovat takseissa pakollisia 1.7.2027 ([Yle](${L.yleTaxi})).`,
        ],
      },
      {
        time: 1095,
        claim: "Tietotyö on ihmiskunnan historiassa uusi ilmiö.",
        body: [
          `Pitää paikkansa, kun mittakaavana on koko ihmiskunnan historia. Nykyihminen on ollut olemassa noin 300 000 vuotta ([Wikipedia](${L.sapiens})). Vanhimmat kirjanpitomerkinnät Mesopotamiasta ovat yli 7 000 vuotta vanhoja ([Wikipedia](${L.accounting})), ja käsite knowledge worker on peräisin Peter Druckerin kirjasta The Landmarks of Tomorrow vuodelta 1959 ([Wikipedia](${L.drucker})).`,
          "Jos nykyihmisen historia olisi yksi vuorokausi, kirjanpito olisi alkanut noin puoli tuntia sitten ja tietokoneen ääressä tehtävä tietotyö, johon jakso itse tarkentaa, vasta viimeisten 20 sekunnin aikana.",
        ],
      },
    ],
    glossary: [
      {
        term: "Ambientti agentti",
        text: "Agentti, jota ei käynnistetä kehotteella, vaan se reagoi itse johonkin tapahtumaan tai datavirtaan. Useimmat nykyiset agentit ovat joko ajastettuja tai käsin käynnistettyjä.",
      },
      {
        term: "App Intents",
        text: `Applen rajapinta, jolla sovellus kuvaa toimintonsa järjestelmälle, jolloin Siri ja Pikakomennot voivat käyttää niitä ([Apple Developer](${L.appIntents})).`,
      },
      {
        term: "Beta-jakauma",
        text: `Todennäköisyysjakauma välillä 0–1, jolla mallinnetaan epävarmuutta jostakin osuudesta tai todennäköisyydestä, esimerkiksi siitä, kuinka todennäköisesti käyttäjä tekee jotain tiettyyn aikaan ([Wikipedia](${L.beta})).`,
      },
      {
        term: "DMA",
        text: `EU:n digimarkkinasäädös, joka velvoittaa suuret alustayhtiöt avaamaan järjestelmiään kilpailijoille. Eri säädös kuin tekoälyasetus AI Act ([Euroopan komissio](${L.dma})).`,
      },
      {
        term: "Full-duplex",
        text: `Puhemalli kuuntelee ja puhuu yhtä aikaa, kuten ihminen puhelimessa, eikä odota vuoroaan. GPT-Live on tällainen malli ([OpenAI](${L.gptLive})).`,
      },
      {
        term: "Private Cloud Compute",
        text: `Applen oma palvelinympäristö niille Apple Intelligence -pyynnöille, jotka eivät mahdu laitteelle. Applen mukaan dataa ei säilytetä vastauksen jälkeen eikä se ole Applen saatavilla, ja ulkopuoliset tutkijat voivat tarkastaa järjestelmän ([Apple Security Research](${L.pcc})).`,
      },
    ],
    sources: [
      `[How much energy does Google's AI use? We did the math](${L.googleEnergy}), Google Cloud, 21.8.2025`,
      `[How much energy does ChatGPT use?](${L.epoch}), Epoch AI, 7.2.2025`,
      `[GPT-Live-1 in the API](${L.gptLive}), OpenAI, 10.9.2026`,
      `[Due to DMA, Siri AI delayed in EU for iOS 27 and iPadOS 27](${L.siriDma}), Apple Newsroom, kesäkuu 2026`,
      `[iOS 27: Everything We Know](${L.ios27}), MacRumors`,
      `[App Intents](${L.appIntents}), Apple Developer`,
      `[Private Cloud Compute](${L.pcc}), Apple Security Research`,
      `[EU AI Act -aikataulu](${L.aiAct})`,
      `[Digital Markets Act](${L.dma}), Euroopan komissio`,
      `[Locomotive Act 1865](${L.redFlagAct}), legislation.gov.uk; [Red flag traffic laws](${L.redFlag}) ja [Locomotive Acts](${L.locomotiveActs}), Wikipedia`,
      `Taksien vihreät rekisterikilvet: [LVM](${L.lvm}), 10.9.2026, ja [Yle](${L.yleTaxi})`,
      `Maes, [”Agents that reduce work and information overload”](${L.maes}), Communications of the ACM 37(7), 1994`,
      `Horvitz ym., [”The Lumière Project: Bayesian User Modeling for Inferring the Goals and Needs of Software Users”](${L.lumiere}), UAI 1998`,
      `[Homo sapiens](${L.sapiens}), [History of accounting](${L.accounting}) ja [The Landmarks of Tomorrow](${L.drucker}), Wikipedia`,
    ],
  },
  3: {
    corrections: [
      {
        time: 664,
        claim: "Jevin tasolle on päästy 32 miljardin parametrin Qwen 3.5:llä.",
        body: [
          `Qwen 3.5 -perheessä ei ole 32 miljardin parametrin mallia. Alibaba julkaisi helmikuussa 2026 keskikokoiset avoimet mallit kokoina 27B, 35B-A3B ja 122B-A10B ([VentureBeat](${L.qwen35})). Kuvausta lähimpänä on Baseten Labsin Mammoth-1, joka on rakennettu Qwen3.5-27B:n päälle. Se ohitti Basetenin omassa Jev Decision Index -vertailussa sekä Jev 1.14:n että Perplexityn Decider-mallin ([KDnuggets](${L.kdnuggetsJev})). Mittari on Basetenin oma, joten tulosta kannattaa lukea sen valossa.`,
          `Kaikki avoimet Jev-vaihtoehdot eivät myöskään ole Qwenin päällä. Laya rakentuu ModernBERTin varaan ja on vain muutaman sadan miljoonan parametrin kokoinen, ja Nimble käyttää pohjanaan Qwen3.5-9B:tä ([DataCamp](${L.datacampJevAlts})). Jakson huoli siitä, ettei näitä aja ihan joka koneella, koskee siis isoja versioita. Pienimmät pyörivät lähes missä tahansa.`,
        ],
      },
      {
        time: 769,
        claim: "Uber on julkaissut uuden New Yorkin datasetin, jota käytetään big data -benchmarkina.",
        body: [
          `New Yorkin kyytidata ei ole Uberin julkaisema. Aineiston julkaisee kaupungin taksi- ja vuokra-autolautakunta NYC Taxi & Limousine Commission (TLC), ja se kattaa keltaiset ja vihreät taksit sekä Uberin ja Lyftin kaltaiset kyytipalvelut vuodesta 2009 alkaen ([NBER](${L.nberFhv})). Uber- ja Lyft-matkat ovat omana ”High Volume FHV” -aineistonaan, jota päivitetään edelleen ([data.gov](${L.fhvData}), [TLC:n kenttäkuvaus](${L.tlcDictionary})).`,
          `Uberin matkat päätyvät julkiseksi juuri siksi, että kaupunki velvoitti yhtiön toimittamaan matkatietonsa TLC:lle ([amNY](${L.amnyUber})). Uberin datassa siis ollaan, mutta julkaisija on kaupunki.`,
        ],
      },
      {
        time: 1503,
        claim: "OpenAI:n DevDayssä julkaistun Ultrafast-tilan tulostetokenit maksavat jotain 80 dollaria miljoonalta.",
        body: [
          `Hinta ei ollut 80 dollaria. DevDayssä 29.9.2026 Ultrafast tuli aluksi vain GPT-6 Astralle, kuusi kertaa nopeampana kuusinkertaiseen hintaan ([Apidog](${L.devday})). Astran Ultrafast-tulostetokenit maksavat 300 dollaria miljoonalta, ja jo välissä oleva Fast mode maksaa 100 dollaria ([Mixed](${L.astraUltrafast})). Lokakuun 8. päivänä Ultrafast laajeni GPT-6.1 Solille hintaan 12 dollaria sisään ja 60 dollaria ulos miljoonalta tokenilta ([FourWeekMBA](${L.solUltrafast})).`,
          "Pointti siis vahvistuu. Jos Astran Ultrafast unohtuu päälle, tili tyhjenee lähes nelinkertaista vauhtia jakson arvioon verrattuna.",
        ],
      },
      {
        time: 1940,
        claim: "Aardmanin vahaukkeleista otettiin 24 kuvaa sekunnissa.",
        body: [
          `Elokuva pyörii 24 ruutua sekunnissa, mutta Aardman liikuttaa hahmoja vain joka toisessa ruudussa. Jokainen otettu kuva tallentuu kahdeksi ruuduksi, joten sekunnissa syntyy 12 eri asentoa ([Yahoo](${L.aardmanShaun})). Kameran liikkeet tehdään silti 24 ruudun tahdissa, ja tyyli on Aardmanin tietoinen valinta ([Post Magazine](${L.aardmanWallace})).`,
          "Vertailu selaimen 60 ruutuun sekunnissa on siis vielä jyrkempi kuin jaksossa: Aardmanin animaattori tekee viidenneksen siitä, mitä headless-selain kuvaa.",
        ],
      },
      {
        time: 2144,
        claim: "Remotionin tiimilisenssi koskee editorin käyttöä, joten jos editoria ei tarvitse, ei tarvita lisenssiäkään.",
        body: [
          `Remotionin lisenssi ei riipu editorista vaan organisaation koosta. Ilmaislisenssi kattaa yksityishenkilöt ja enintään kolmen hengen yritykset kaikkine ominaisuuksineen, ja neljän hengen tai suurempi yritys tarvitsee yrityslisenssin ([Remotion](${L.remotionLicense})). Yrityslisenssissä on kaksi osaa: käyttäjäkohtainen paikka videoiden tekemiseen myös agenttien ja Remotion Studion kanssa, ja Remotion for Automators koodilla tai promptaamalla tehtävään renderöintiin. Jälkimmäinen maksaa sentin per renderöinti, vähintään 100 dollaria kuussa ([Remotion pricing](${L.remotionPricing})). Varsinainen Editor Starter -pohja kuuluu vasta Enterprise-lisenssiin.`,
          `Clauden tekemä Remotion-video on siis Remotionin käyttöä, oli editoria tai ei. Oma React-kohtaukset + headless Chrome + ffmpeg -putki on eri asia, koska siinä ei käytetä Remotionia lainkaan. Remotion on lisäksi ilmoittanut, että lisenssi muuttuu hieman versiossa 5.0 ([LICENSE.md](${L.remotionLicenseMd})).`,
        ],
      },
    ],
    clarifications: [
      {
        time: 339,
        claim: "Kyllä/ei-vastaus eli ”noul” tulee Bernoulli-sanasta.",
        body: [
          `Jevin kyllä/ei-kysymystyyppi on nimeltään Noul, ja se palauttaa yhden luvun nollan ja yhden väliltä: todennäköisyyden sille, että vastaus on kyllä ([Requesty](${L.requestyDecisions})). Nimi on TypeSafen keksimä, eikä sen alkuperää kerrota julkisissa ohjeissa ([DataCamp](${L.datacampJevApi})). Bernoulli on silti osuva arvaus: koe, jossa on kaksi lopputulosta ja todennäköisyys, on Bernoulli-koe, joka on nimetty Jakob Bernoullin (1654–1705) mukaan ([Wikipedia](${L.bernoulli})).`,
          `Samaan liittyy kohdan 09:10 pohdinta siitä, puhutaanko confidencesta vai probabilitystä. Molemmista. Choice-vastauksessa on valitun vaihtoehdon confidence ja kaikkien vaihtoehtojen probabilities, mutta Noul palauttaa pelkän todennäköisyyden ilman confidence-kenttää ([Requesty](${L.requestyDecisions}), [DataCamp](${L.datacampJevApi})).`,
        ],
      },
      {
        time: 565,
        claim: "Jev ei ymmärrä kuvia, ja sen konteksti on 32 000 tokenia.",
        body: [
          `Nauhoitushetkellä totta, ja konteksti on edelleen 32 000 tokenia oletuksena ([Cloudflare](${L.cloudflareJev})). Pari viikkoa myöhemmin, 14.10.2026, julkaistu Jev 1.14 toi kokeellisen kuvasyötteen, uuden Box-kysymystyypin kohteen rajauslaatikolle ja erikseen avattavan nelinkertaisen kontekstin ([AlphaSignal](${L.jev114})). TypeSafe paljasti samalla, että jo Jev 1.13 osasi käsitellä kuvia, joten kuvat toimivat molemmissa versioissa ([AlternativeTo](${L.jev114Alt})).`,
          `TypeSafe ei suosittele näitä ominaisuuksia vielä tuotantoon ([Remio](${L.jev114Remio})). Jaksossa kuvattu kierto, jossa kielimalli ensin purkaa kuvan tekstiksi Jeville, ei siis ole enää ainoa tapa, mutta virallisesti tuettu kuvasyöte on edelleen Decisions API:n etu.`,
        ],
      },
      {
        time: 590,
        claim: "Decisions API on tehty GPT-6 Lunan päälle, jossa on miljoonan tokenin konteksti.",
        body: [
          `Pitää paikkansa. OpenAI julkisti Decisions API:n DevDayssä 29.9.2026 ([NYU Shanghai RITS](${L.decisionsRits})), ja ainoa tuettu malli on gpt-6-luna ([OpenAI API reference](${L.decisionsApi})). GPT-6 Lunan konteksti-ikkuna on 1 050 000 tokenia ([OpenAI](${L.gpt6Luna})).`,
          `API-viite ei kuitenkaan anna Decisions API:lle omaa kontekstirajaa. Rajat on asetettu kenttäkohtaisesti, ja yhdessä pyynnössä voi olla enintään 400 kysymystä ([OpenAI API reference](${L.decisionsApi})). Kysymys siitä, onko käytössä koko Lunan ikkuna, on siis yhä auki.`,
        ],
      },
      {
        time: 1030,
        claim: "Reflection AI:n Beam on avoimien painojen malli Yhdysvalloista.",
        body: [
          `Kyllä, mutta nauhoitushetkellä painoja ei vielä ollut jaossa. Reflection julkisti Beamin 5.10.2026 ([TechCrunch](${L.beamTechcrunch})) ja julkaisi painot Apache 2.0 -lisenssillä 16.10. ([Unite.AI](${L.beamWeights})). Malli on 501 miljardin parametrin MoE, josta kerrallaan aktiivisena on 23 miljardia ([Silicon UK](${L.beamSilicon})).`,
          `Artificial Analysisin indeksissä Beam sijoittui toiseksi Yhdysvalloissa tehdyistä avoimista malleista Metan Muse Spark Openin jälkeen ([DeepLearning.AI](${L.batchBeam})).`,
        ],
      },
      {
        time: 1139,
        claim: "Mistral Large 4 pärjää benchmarkeissa hyvin kiinalaisille malleille, ja painot tulevat muutaman viikon sisällä.",
        body: [
          `Painot tulivat 29.10.2026 Mistral Ecosystem Open-Weight -lisenssillä, joka on muokattu MIT-lisenssi yhdellä lisäehdolla ([Digital Applied](${L.large4Weights})). Benchmarkit ovat tulkinnanvaraisempia. Mistral vertaa itseään nimenomaan kiinalaisiin avoimiin malleihin ja sanoo olevansa vahvin yhdysvaltalainen tai eurooppalainen avoin malli ([Decrypt](${L.large4Decrypt})). Riippumattomassa vertailussa se jäi kyvykkyydessä viidenneksi kahdeksasta avoimesta mallista ([Capital & Compute](${L.large4Benchmarks})), ja Mistralin omankin luvun mukaan se on koodausagenttivertailussa käytännössä tasoissa kiinalaisen GLM-5.3:n kanssa ([Let's Data Science](${L.large4Lds})).`,
          `Le Chaton Fat -meemin ja mallin yhteys on todellinen: Large 4:n lempinimi Le Chonk on suora jatko kesäkuun meemille, ja Mistralin tieteellinen johtaja Guillaume Lample kertoi VentureBeatille, että yhtiö piti vitsistä ([VentureBeat](${L.large4VentureBeat})).`,
        ],
      },
      {
        time: 1187,
        claim: "Mindtrek oli tämän viikon keskiviikkona, ja kyseessä oli 29. kerta.",
        body: [
          `Mindtrek Conference pidettiin tiistaina 6.10.2026 Tampereen Finnkino Cine Atlasissa, ja teemana oli Euroopan digitaalinen suvereniteetti ([Mindtrek](${L.mindtrek})). 29. kerta on tieteellinen Academic Mindtrek, joka järjestettiin erikseen 27.–30.10. ([Mindtrek](${L.academicMindtrek})). Koko tapahtuma sai alkunsa jo 1997 nimellä Tampere Multimedia Competition ([Mindtrek](${L.mindtrekAbout})).`,
        ],
      },
      {
        time: 1417,
        claim: "Legendaarinen Hacker News -kommentti tuli, kun Dropboxin perustaja postasi ensimmäisen version.",
        body: [
          `Pitää paikkansa. Drew Houston julkaisi huhtikuussa 2007 ketjun ”My YC app: Dropbox”, ja käyttäjä BrandonM vastasi, että Linux-käyttäjä rakentaa saman FTP-tilillä, curlftpfs:llä ja SVN:llä ([Hacker News](${L.hnDropbox})).`,
          `Yksi yksityiskohta jää yleensä kertomatta. ”App” tarkoitti tuolloin Y Combinatorin hakemusta eikä sovellusta, ja kommentista tuli kuuluisa vasta vuosia myöhemmin, kun Dropbox oli jo menestynyt ([Hacker News](${L.hnDang})).`,
        ],
      },
      {
        time: 1461,
        claim: "Mistral Large 4 maksaa vähän yli dollarin per miljoona syötetokenia ja noin neljä dollaria tulosteesta. Opuksen tuloste maksaa 15 tai 20 dollaria.",
        body: [
          `Listahinta julkaisussa oli 1,36 dollaria sisään ja 4,18 dollaria ulos, mutta lanseeraus myytiin puoleen hintaan ([Usage Pricing](${L.large4Launch})). Painojen julkaisun yhteydessä Mistral asetti suoraksi API-hinnaksi 0,70 ja 2,10 dollaria ([Digital Applied](${L.large4Weights})).`,
          `Opus 5.5 maksaa 4 dollaria sisään ja 20 dollaria ulos miljoonalta tokenilta ([BetaNews](${L.opus55Price})), joten keskustelun lopulta päätymä 20 dollaria osui oikeaan.`,
        ],
      },
      {
        time: 1995,
        claim: "En muista, onko DOM-puun piirtäminen WebGL-tekstuuriksi jo julkisissa selainversioissa.",
        body: [
          `Nauhoitushetkellä ei vielä vakaana. HTML-in-Canvas oli Chromessa origin trial -vaiheessa ([Chrome for Developers](${L.htmlCanvasTrial})), ja se tuli vakaaseen Chrome 157:ään 26.10.2026 ([Chrome for Developers](${L.htmlCanvas})). Rajapinta piirtää DOM-sisällön 2D-kanvaasiin tai WebGL- ja WebGPU-tekstuuriksi niin, että käyttöliittymä pysyy interaktiivisena ja saavutettavana ([Chrome for Developers](${L.htmlCanvasTrial})).`,
        ],
      },
      {
        time: 2316,
        claim: "Tuomiokirkkosilta ja Aurasilta menevät kiinni. Eikö tätä ole mallinnettu?",
        body: [
          `Tuomiokirkkosilta suljetaan kaikelta liikenteeltä huhtikuusta 2027 marraskuuhun 2028, koska silta on käyttöikänsä lopussa. Aurasilta ei mene kiinni, vaan se varataan samaksi ajaksi joukkoliikenteelle, pyöräilylle ja jalankulkijoille ([Turun kaupunki](${L.cathedralBridge})). Aurasillalla on lisäksi ollut yksityisautoilun läpiajokielto jo tammikuusta 2020 ([Turun kaupunki](${L.aurasilta})).`,
          `Mallinnus on tehty. Kaupungin liikennemallin mukaan autoliikenne siirtyy Martinsillalle, Myllysillalle ja Tuomaansillalle, ja selvityksissä osittaiset ajorajoitukset todettiin toimimattomiksi ([Turun kaupunki](${L.cathedralBridge})). Jos jakson SUMO-simulaatio julkaistaan, vertailu kaupungin malliin olisi kiinnostava.`,
        ],
      },
      {
        time: 2584,
        claim: "Tutkimuksessa agentit eivät valinneet Mailgunia kertaakaan, vaikka se tuli tutkalle.",
        body: [
          `Pitää paikkansa, kunhan tarkennetaan, että kyse oli Claude Codesta. Amplifyingin vertailussa Claude Code valitsi sähköpostipalveluksi Resendin 62,7 prosentissa 102 vastauksesta. Mailgun mainittiin vaihtoehtona 15 kertaa ja sivumennen 10 kertaa, mutta ensisijaiseksi valinnaksi se ei noussut kertaakaan ([Amplifying](${L.amplifyingEmail})).`,
          `Jatkoanalyysi selittää ilmiötä koulutusdatalla: Next.js-projektissa Resend on ilmeinen valinta, koska sama yhtiö tekee React Email -kirjastoa ([Akshay Chugh](${L.chughClaudeCode})).`,
        ],
      },
    ],
    glossary: [
      {
        term: "Päätösmalli (System One -malli)",
        text: `Malli, joka ei kirjoita tekstiä vaan vastaa ennalta määriteltyihin kysymyksiin tyypitetyillä vastauksilla ja todennäköisyyksillä. Ensimmäinen laatuaan oli TypeSafen Jev, joka julkaistiin 15.9.2026 ([Sanity](${L.sanityJev})).`,
      },
      {
        term: "Noul, Choice ja Score",
        text: `Jevin kolme kysymystyyppiä: kyllä/ei-todennäköisyys, yhden vaihtoehdon valinta ja arvio järjestetyllä asteikolla ([Requesty](${L.requestyDecisions})).`,
      },
      {
        term: "Decisions API",
        text: `OpenAI:n päätösmallirajapinta, joka valitsee vastauksen kehittäjän antamista vaihtoehdoista GPT-6 Lunalla ja ymmärtää myös kuvia ([OpenAI](${L.decisionsApi})).`,
      },
      {
        term: "ICP",
        text: "Ideal customer profile eli ihanneasiakkaan profiili. Rekrytoinnissa sama lyhenne tarkoittaa ideal candidate profilea.",
      },
      {
        term: "ZDR",
        text: `Zero Data Retention. Palveluntarjoaja ei säilytä kehotteita eikä vastauksia sen jälkeen, kun pyyntö on käsitelty ([OpenAI](${L.zdr})).`,
      },
      {
        term: "Avoimet painot",
        text: `Mallin painot ovat ladattavissa, joten mallia voi ajaa omalla raudalla ([The Next Web](${L.beamTnw})). Avoimet painot eivät tarkoita, että koulutusdata tai -resepti olisi julkinen.`,
      },
      {
        term: "MoE",
        text: `Mixture of experts. Malli ohjaa jokaisen kysymyksen muutamalle erikoistuneelle osaverkolle, joten vain osa parametreista on kerrallaan käytössä ([Decrypt](${L.large4Decrypt})).`,
      },
      {
        term: "Le Chaton Fat",
        text: `Kesäkuussa 2026 levinnyt meemi olemattomasta jättimäisestä Mistral-mallista. Mistralin toimitusjohtaja lähti vitsiin mukaan ([Qiaeru](${L.chatonFat})).`,
      },
      {
        term: "Fast mode ja Ultrafast",
        text: `OpenAI:n nopeampia palvelutasoja, joissa tokenit maksavat enemmän kuin tavallisessa käsittelyssä ([OpenAI](${L.fastMode})).`,
      },
      {
        term: "Headless-selain",
        text: "Selain ilman näkyvää ikkunaa. Sitä ohjataan koodilla esimerkiksi ruutukaappauksia tai automaattitestejä varten.",
      },
      {
        term: "HTML-in-Canvas",
        text: `Selainrajapinta, jolla HTML-elementin voi piirtää kanvaasiin tai 3D-tekstuuriksi niin, että se pysyy interaktiivisena ([Chrome for Developers](${L.htmlCanvas})).`,
      },
      {
        term: "Remotion",
        text: `React-kirjasto videoiden tekemiseen koodilla. Ilmainen enintään kolmen hengen yrityksille ([Remotion](${L.remotionLicense})).`,
      },
      {
        term: "SUMO",
        text: `Simulation of Urban MObility, Saksan ilmailu- ja avaruuskeskuksen DLR:n vuonna 2001 aloittama avoin liikennesimulaattori ([Eclipse SUMO](${L.sumo})).`,
      },
      {
        term: "GTFS",
        text: `General Transit Feed Specification. Avoin standardi joukkoliikenteen aikatauluille ja pysäkeille ([gtfs.org](${L.gtfs})).`,
      },
      {
        term: "Caveman-skilli",
        text: `Claude Coden ja muiden koodausagenttien skilli, joka saa agentin vastaamaan luolamiesmäisen lyhyesti tokenien säästämiseksi ([GitHub](${L.caveman})). Riippumattomissa testeissä säästö on jäänyt luvattua pienemmäksi, koska koodi ja työkalukutsut eivät lyhene ([The New Stack](${L.cavemanTns})).`,
      },
      {
        term: "Bernoulli-jakauma",
        text: `Todennäköisyysjakauma kokeelle, jolla on kaksi lopputulosta, kuten kyllä ja ei ([Wikipedia](${L.bernoulli})).`,
      },
    ],
    sources: [
      `[A new kind of AI model from a ChatGPT inventor is thrilling developers](${L.jevTechcrunch}), TechCrunch, 18.9.2026`,
      `[TypeSafe Jev](${L.cloudflareJev}), Cloudflare Developers`,
      `[Decisions](${L.requestyDecisions}), Requesty Docs`,
      `[Jev API Tutorial](${L.datacampJevApi}), DataCamp`,
      `[Top 7 Open-Source TypeSafe Jev Alternatives](${L.datacampJevAlts}), DataCamp, 23.9.2026`,
      `[5 Free Open-Source Alternatives to Jev](${L.kdnuggetsJev}), KDnuggets`,
      `[TypeSafe AI's Jev 1.14 Brings Vision and 256K Context to Typed Decisions](${L.jev114}), AlphaSignal`,
      `[TypeSafe AI ships Jev 1.14](${L.jev114Alt}), AlternativeTo, 10/2026`,
      `[Jev 1.14.0 Release Expands What Jev Can See](${L.jev114Remio}), Remio`,
      `[Decisions API reference](${L.decisionsApi}), OpenAI`,
      `[GPT-6 Luna](${L.gpt6Luna}), OpenAI`,
      `[OpenAI's Decisions API Picks Answers Instead of Writing Them](${L.decisionsRits}), NYU Shanghai RITS`,
      `[Our commitment to zero data retention](${L.zdr}), OpenAI`,
      `[Alibaba's new open source Qwen3.5 medium models](${L.qwen35}), VentureBeat, 2/2026`,
      `[Reflection debuts Beam](${L.beamTechcrunch}), TechCrunch, 5.10.2026`,
      `[Reflection Releases Beam's Open Weights Under Apache 2.0 License](${L.beamWeights}), Unite.AI`,
      `[Reflection Beam open-weight model](${L.beamSilicon}), Silicon UK`,
      `[Nvidia Courts A New Partner](${L.batchBeam}), DeepLearning.AI`,
      `[Mistral debuts Large 4 ”Le Chonk”](${L.large4VentureBeat}), VentureBeat, 10/2026`,
      `[Mistral AI Drops 'Le Chonk'](${L.large4Decrypt}), Decrypt, 10/2026`,
      `[Mistral Large 4: Pricing, Benchmarks, Open Weights](${L.large4Benchmarks}), Capital & Compute, 8.10.2026`,
      `[Mistral Large 4 weights out](${L.large4Lds}), Let's Data Science`,
      `[Mistral Large 4 Goes Open: Price vs DeepSeek, Kimi, GLM](${L.large4Weights}), Digital Applied, 29.10.2026`,
      `[Mistral Large 4 launch pricing](${L.large4Launch}), Usage Pricing`,
      `[Le Chaton Fat, the model too fat to be true](${L.chatonFat}), Qiaeru, 16.6.2026`,
      `[Claude Opus 5.5 launch price cut](${L.opus55Price}), BetaNews`,
      `[OpenAI DevDay 2026 for API developers](${L.devday}), Apidog, 30.9.2026`,
      `[GPT-6 Astra's Ultrafast tier costs $300 per million output tokens](${L.astraUltrafast}), Mixed`,
      `[OpenAI Brings Ultrafast to GPT-6.1 Sol at $12 In, $60 Out](${L.solUltrafast}), FourWeekMBA`,
      `[Fast mode for API customers](${L.fastMode}), OpenAI`,
      `[License & Pricing](${L.remotionLicense}) ja [Pricing](${L.remotionPricing}), Remotion; [LICENSE.md](${L.remotionLicenseMd}), GitHub`,
      `[HTML-in-Canvas origin trial](${L.htmlCanvasTrial}) ja [HTML-in-Canvas in Chrome 157](${L.htmlCanvas}), Chrome for Developers, 26.10.2026`,
      `[caveman](${L.caveman}), GitHub; [Getting Claude Code to grunt in Caveman-speak might not save as many tokens as you think](${L.cavemanTns}), The New Stack`,
      `[Email tools: Claude Code benchmark](${L.amplifyingEmail}), Amplifying; [How Claude Code Chooses](${L.chughClaudeCode}), Akshay Chugh, 28.2.2026`,
      `[TLC Trip Record Data](${L.tlcTrips}), NYC TLC; [2025 High Volume FHV Trip Data](${L.fhvData}), data.gov; [NYC hire vehicle data](${L.nberFhv}), NBER`,
      `[Uber ride-hails to give NYC trip data after TLC passes amendment](${L.amnyUber}), amNY`,
      `[Refurbishment of Turku Cathedral Bridge will alter city centre traffic in 2027–2028](${L.cathedralBridge}), Turun kaupunki, 10.9.2026`,
      `[Prohibition of driving motor vehicles on the Aurasilta Bridge](${L.aurasilta}), Turun kaupunki, 9.1.2020`,
      `[About Eclipse SUMO](${L.sumo}), DLR; [GTFS Schedule](${L.gtfs}), gtfs.org`,
      `[Mindtrek 2026](${L.mindtrek}), [Academic Mindtrek 2026](${L.academicMindtrek}) ja [About](${L.mindtrekAbout}), Mindtrek`,
      `[My YC app: Dropbox](${L.hnDropbox}), Hacker News, 4.4.2007; [Moderaattori dang kommentin taustasta](${L.hnDang}), Hacker News`,
      `[A Shaun the Sheep Movie: Farmageddon set visit](${L.aardmanShaun}), Yahoo; [Wallace & Gromit: Vengeance Most Fowl](${L.aardmanWallace}), Post Magazine`,
      `[Jacob Bernoulli](${L.bernoulli}), Wikipedia`,
    ],
  },
  4: {
    corrections: [
      {
        time: 402,
        claim: "DHH tekee nykyään kaiken Rustilla, eikä Rails-äppejä enää tehdä.",
        body: [
          `Liioiteltu. DHH kertoi, että HEY-sähköpostin taustajärjestelmä kirjoitetaan uudelleen tekoälyagenttien tuottamalla Rustilla, jota hän ei itse lue ([Global Nerdy](${L.globalNerdyDhh})). Railsia hän kuvasi edelleen hyväksi valinnaksi Basecampin kaltaisiin web-sovelluksiin ja tekoälyn kanssa rakentamiseen ([Jardo.dev](${L.jardoRails})).`,
          `Ydinviesti oli toinen: 37signals ei enää kirjoita koodia käsin oletuksena, vaan agentit tuottavat sen ja ihminen puuttuu peliin tarvittaessa ([DevOps.com](${L.devopsDhh})).`,
        ],
      },
      {
        time: 412,
        claim: "DHH:n keynote oli RubyConfissa tai RailsConfissa.",
        body: [
          `Ei ollut. Puhe oli Rails World 2026 -konferenssin avauskeynote, ja se pidettiin Austinissa, Texasissa, 23.9.2026 ([AI Pulse](${L.aipulseDhh}), [Jardo.dev](${L.jardoRails})).`,
        ],
      },
      {
        time: 939,
        claim: "Yann LeCun määritteli älykkyyden kyvyksi etsiä ideoita.",
        body: [
          `Tällaista määritelmää ei löytynyt. LeCunin oma perusmääritelmä on neljän ominaisuuden lista: fyysisen maailman ymmärtäminen, pysyvä muisti, päättely ja hierarkkinen suunnittelu. Hänen mukaansa nykyisiltä kielimalleilta puuttuvat nämä ([Business Insider / AOL](${L.lecun})).`,
          "Ajatus on silti lähellä LeCunin kritiikkiä: hänen mielestään päättelyn pitäisi olla ratkaisun hakemista eikä tokenien ennustamista yksi kerrallaan. Puhuja varautui tähän itse (”fact-checkit paukkuu”).",
        ],
      },
      {
        time: 1441,
        claim: "COBOL oli ensimmäinen olio-ohjelmointikieli.",
        body: [
          `Ei ollut. COBOL on vuodelta 1959 ja proseduraalinen kieli. Ensimmäisenä oliokielenä pidetään norjalaista Simulaa (Simula 67), ja termin ”object-oriented” teki tunnetuksi Smalltalk 1970-luvulla. COBOL sai olio-ominaisuudet vasta vuoden 2002 standardissa ([Wikipedia: COBOL](${L.cobol}), [Wikipedia: Simula](${L.simula})).`,
          "Samassa kohdassa sanottu ”business-oriented language on se BOL” pitää paikkansa: COBOL on Common Business-Oriented Language.",
        ],
      },
    ],
    clarifications: [
      {
        time: 422,
        claim: "DHH sanoi, että ohjelmistokehityksen aika on ohi.",
        body: [
          `Ei aivan. Ohi on hänen mukaansa koodin käsin kirjoittamisen aika, ei ohjelmistojen tekeminen. Keynoten iskulause oli ”pencils down”, ja DHH sanoi jääneensä eläkkeelle ammattiohjelmoijan roolista ([Medium](${L.mediumDhh}), [Global Nerdy](${L.globalNerdyDhh})).`,
        ],
      },
      {
        time: 477,
        claim: "37signals on DHH:n firma, ja siltä tuli hyviä kirjoja työelämästä.",
        body: [
          `Osittain. 37signalsin perustivat vuonna 1999 Jason Fried, Carlos Segura ja Ernest Kim. DHH tuli mukaan myöhemmin, rakensi Basecampin ja irrotti siitä Ruby on Railsin, ja on nykyään yhtiön osaomistaja ja teknologiajohtaja ([Wikipedia](${L.signals37})).`,
          "Mainitut työelämäkirjat ovat Friedin ja DHH:n yhteisiä: Getting Real, Rework, Remote ja It Doesn't Have to Be Crazy at Work.",
        ],
      },
      {
        time: 523,
        claim: "Luvussa on Wodehousen Thank You, Jeeves, ja siitä on sarja, jossa ovat Hugh Laurie ja Stephen Fry.",
        body: [
          `Thank You, Jeeves (1934) on ensimmäinen kokopitkä Jeeves-romaani ([Wikipedia](${L.thankYouJeeves})). Sarja on ITV:n Jeeves and Wooster (1990–1993), jossa Hugh Laurie on Bertie Wooster ja Stephen Fry Jeeves ([Wikipedia](${L.jeevesWooster})).`,
        ],
      },
      {
        time: 559,
        claim: "Dungeon Crawler Carl on helppoa viihdettä scifin ja actionin ystäville.",
        body: [
          `Matt Dinnimanin kirjasarja. Lajityyppi on LitRPG: scifiä ja fantasiaa, jossa tarina etenee pelimekaniikalla ([Wikipedia](${L.dcc})).`,
        ],
      },
      {
        time: 649,
        claim: "Culinary Class Wars on korealainen kokkausohjelma, jossa eliminoidaan kokkeja.",
        body: [
          `Pitää paikkansa. Netflixin eteläkorealaisessa kokkikilpailussa tuntemattomat kokit kisaavat tähtikokkeja vastaan ([Wikipedia](${L.culinaryClassWars})).`,
        ],
      },
      {
        time: 691,
        claim: "Teppanyaki-kokki toi mieleen Kummelin Koistisen.",
        body: [
          `Viittaus on Koistinen kikkailee -sketseihin (1993–1994). Timo Kahilaisen esittämä Juha Koistinen temppuilee verstaalla, työkaverit toteavat, että ”kohta napsahtaa”, ja lopuksi ”nyt sattu muuten Juhaa leukaan” ([Yle](${L.koistinenYle}), [Wikipedia](${L.kummeliSketsit})).`,
        ],
      },
      {
        time: 714,
        claim: "Salmiakkimaksalaatikko näyttää niin rajulta, että sitä luultiin AI-slopiksi.",
        body: [
          `Tuote on oikea. Saarioinen toi sen kauppoihin lokakuussa 2026 rajoitettuna eränä kymmenennen maksalaatikkopäivän kunniaksi ([MTV Uutiset](${L.salmiakkiMtv}), [Aamuset](${L.salmiakkiAamuset})).`,
          `Tumma väri tulee salmiakkirouheesta ja kasvihiilestä (E 153). Rusinat ovat mukana ([K-Ruoka](${L.salmiakkiKruoka})).`,
        ],
      },
      {
        time: 984,
        claim: "Amerikassa puhutaan nyt vain SI:stä, ja se tuli korkeimmalta taholta.",
        body: [
          `Vain liittovaltion virastoissa. Presidentti Trump allekirjoitti 29.9.2026 määräyksen 14434, joka ohjaa virastot käyttämään termiä Super Intelligence (SI) tekoälyn sijaan. Määräys ei koske yrityksiä ([Tech Insider](${L.spacexsiTechInsider})).`,
          `”SpaceX SI” viittaa Elon Muskin 4.10.2026 ilmoitukseen, että SpaceXAI (entinen xAI) nimetään SpaceXSI:ksi ([The Next Web](${L.spacexsiTnw})).`,
        ],
      },
      {
        time: 1119,
        claim: "Djangoon tuli uusi Django REST Frameworkin korvaaja.",
        body: [
          `Jaksosta ei selviä, mitä kirjastoa tarkoitetaan. Todennäköiset ehdokkaat ovat [django-modern-rest](${L.djangoModernRest}) ja [Django Ninja](${L.djangoNinja}), jonka Wagtail valitsi uuden rajapintansa pohjaksi ([Wagtail](${L.wagtailNinja})). Kumpikaan ei ole osa Djangoa itseään, vaan erillinen kirjasto.`,
        ],
      },
      {
        time: 1240,
        claim: "Common Lisp on koottu muutamaan eri standardin implementaatioon.",
        body: [
          `Standardeja on yksi, toteutuksia monta. Common Lisp on ANSI-standardi vuodelta 1994, ja sitä toteuttavat muun muassa SBCL, Clozure CL, ECL ja ABCL ([Wikipedia](${L.commonLisp})).`,
          `Lispin kehitti John McCarthy MIT:ssä 1958 tekoälytutkimuksen tarpeisiin, kuten jaksossa sanotaan ([Wikipedia](${L.lisp})).`,
        ],
      },
      {
        time: 1261,
        claim: "Joku väitti, että Common Lisp on nyt maailman paras ohjelmointikieli kielimallien kanssa.",
        body: [
          `Väite on artikkelista ”Why Common Lisp is now the best programming language” ([vivienhenz.com](${L.lispArticle})), joka oli Hacker Newsin etusivulla lokakuun 2026 alussa ([Hacker News](${L.lispHn})).`,
          "Artikkelin perustelut ovat samat kuin jaksossa: makrot tiivistävät koodia, lyhyempi koodi on vähemmän tokeneita, ja DSL:t syntyvät helposti. CLOS on puhujan oma lisäys.",
        ],
      },
      {
        time: 1495,
        claim: "Koska Claude osaa COBOLia, se osaa myös kääntää COBOLia Rustiksi.",
        body: [
          `Osaa lukea ja kirjoittaa molempia, mutta modernisointi ei ole pelkkää kääntämistä. Anthropicin oma kirjoitus (23.2.2026) korostaa, että Claude Code automatisoi ennen kaikkea vanhan koodin kartoituksen ja analyysin ([Anthropic](${L.cobolAnthropic})).`,
          `Thoughtworksin mukaan koodin generointi on pieni osa ongelmaa, eikä kielestä toiseen kääntäminen yksin riitä ([Thoughtworks](${L.cobolThoughtworks})). Kirjoituksen jälkeen IBM:n osake laski 13,2 prosenttia ([ITPro](${L.cobolItpro})).`,
          "Jakson loppu päätyy samaan: ensin testikattavuus rakennustelineiksi, sitten vasta korvaaminen.",
        ],
      },
      {
        time: 1500,
        claim: "Rust on ihan kiva kieli, jos sitä ei tarvitse itse katsoa.",
        body: [
          `Heitto on lähes suoraan DHH:lta. Hän on aiemmin pitänyt Rustin kirjoituttamista ihmisillä epäinhimillisenä, ja keynotessa hän sanoi sen olevan hyvä kieli niin kauan kuin sitä ei tarvitse itse lukea ([Global Nerdy](${L.globalNerdyDhh}), [Fireship-videon tiivistelmä](${L.fireshipDhh})).`,
        ],
      },
    ],
    glossary: [
      { term: "CRUD", text: "Create, Read, Update, Delete. Neljä perusoperaatiota, joista suurin osa liiketoimintasovelluksista koostuu." },
      { term: "SaaS", text: "Software as a Service. Selaimessa käytettävä ohjelmisto, josta maksetaan kuukausi- tai käyttömaksua." },
      { term: "DHH", text: `David Heinemeier Hansson. Tanskalainen ohjelmoija, Ruby on Railsin tekijä ja 37signalsin osakas. Tunnettu kärkkäistä mielipiteistään ([Wikipedia](${L.dhhWiki})).` },
      { term: "Rails World", text: "Rails Foundationin vuotuinen Ruby on Rails -konferenssi. Vuonna 2026 Austinissa." },
      { term: "AI-slop", text: "Tekoälyllä tuotettu heikkolaatuinen massasisältö. Jaksossa myös epäily kaikesta, mikä näyttää liian oudolta ollakseen totta." },
      { term: "Kontekstin vaihtaminen", text: "Context switching. Tehtävästä toiseen hyppääminen, jonka on vanhastaan katsottu syövän ohjelmoijan keskittymistä." },
      { term: "tmux", text: "Pääteikkunoiden jakaja. Yhdessä terminaalissa voi pitää monta istuntoa rinnakkain, esimerkiksi useita Claude Code -instansseja." },
      { term: "Side quest", text: "Pelitermi sivutehtävälle. Jaksossa erillinen ikkuna tutkimukselle ja kokeiluille päätyön rinnalla." },
      { term: "Hakuavaruus", text: "Kaikkien mahdollisten ratkaisujen joukko, josta parasta etsitään." },
      { term: "AGI, ASI ja SI", text: "Yleistekoäly, supertekoäly ja Yhdysvaltain hallinnon syksyllä 2026 käyttöön ottama Super Intelligence." },
      { term: "DRF", text: "Django REST Framework. Djangon yleisin kirjasto REST-rajapintojen rakentamiseen." },
      { term: "Bloat", text: "Turha paino. Tässä iso riippuvuus, josta tarvitaan vain pieni siivu." },
      { term: "Common Lisp", text: `Lisp-kielten standardoitu yleismurre (ANSI 1994). Tunnettu makroistaan ja interaktiivisesta kehityksestä ([Wikipedia](${L.commonLisp})).` },
      { term: "Koodi on dataa", text: "Homoikonisuus. Lisp-ohjelma on itse Lispin listarakennetta, joten ohjelma voi käsitellä ja muokata ohjelmia kuin mitä tahansa dataa." },
      { term: "CLOS", text: `Common Lisp Object System. Common Lispin oliojärjestelmä ([Wikipedia](${L.clos})).` },
      { term: "DSL", text: "Domain-Specific Language. Yhtä ongelma-aluetta varten tehty pienoiskieli." },
      { term: "ERP", text: "Toiminnanohjausjärjestelmä. Yrityksen tilaukset, laskutus, varasto ja talous samassa järjestelmässä." },
      { term: "Legacy", text: "Vanha järjestelmä, joka on yhä tuotannossa ja johon kukaan ei mielellään koske." },
      { term: "COBOL", text: `Common Business-Oriented Language (1959). Pankkien ja julkishallinnon taustajärjestelmien kieli ([Wikipedia](${L.cobol})).` },
      { term: "COBOL on Cogs", text: `Ruby on Railsia parodioiva vitsisivusto 2000-luvulta ([coboloncogs.org](${L.cobolOnCogs})).` },
      { term: "Zig", text: "Matalan tason järjestelmäohjelmointikieli, Rustin ja C:n kilpailija." },
      { term: "API, MCP ja CLI", text: "Kolme tapaa, joilla kielimalli pääsee käsiksi järjestelmään: ohjelmointirajapinta, Model Context Protocol ja komentorivityökalu." },
      { term: "Testikattavuus", text: "Kuinka suuren osan järjestelmän toiminnasta automaattiset testit varmistavat. Jaksossa uudelleenkirjoituksen rakennustelineet." },
    ],
    sources: [
      `[Rails World 2026 Opening Keynote](${L.railsWorldYt}), YouTube`,
      `[What About Rails?](${L.jardoRails}), Jardo.dev, 24.9.2026`,
      `[DHH's opening keynote at Rails World 2026](${L.globalNerdyDhh}), Global Nerdy, 27.9.2026`,
      `[DHH Declares End of Hand-Writing Code at Rails World 2026](${L.devopsDhh}), DevOps.com`,
      `[DHH Declares 'Pencils Down' on Hand-Written Code](${L.aipulseDhh}), AI Pulse`,
      `[Pencils Down: DHH Says the Age of Writing Code Is Ending](${L.mediumDhh}), Medium`,
      `[Long Live Rails](${L.longLiveRails}), DEV Community`,
      `[David Heinemeier Hansson](${L.dhhWiki}) ja [37signals](${L.signals37}), Wikipedia`,
      `[Thank You, Jeeves](${L.thankYouJeeves}), [Jeeves and Wooster](${L.jeevesWooster}), [Dungeon Crawler Carl](${L.dcc}) ja [Culinary Class Wars](${L.culinaryClassWars}), Wikipedia`,
      `[”Nyt sattu muuten Juhaa leukaan”: Kummelin Koistisen kootut kikkailut](${L.koistinenYle}), Yle; [Luettelo Kummelin sketseistä](${L.kummeliSketsit}), Wikipedia`,
      `Salmiakkimaksalaatikko: [MTV Uutiset](${L.salmiakkiMtv}), [Aamuset](${L.salmiakkiAamuset}), [Tamperelainen](${L.salmiakkiTamperelainen}) ja [K-Ruoka](${L.salmiakkiKruoka})`,
      `[Meta chief AI scientist Yann LeCun says current AI models lack 4 key human traits](${L.lecun}), Business Insider / AOL`,
      `[Elon Musk says SpaceXAI will be renamed SpaceXSI after Trump's AI order](${L.spacexsiTnw}), The Next Web; [SpaceXSI Rename](${L.spacexsiTechInsider}), Tech Insider; [SpaceXAI](${L.spacexaiWiki}), Wikipedia`,
      `[django-modern-rest](${L.djangoModernRest}), GitHub; [Django Ninja](${L.djangoNinja}); [DRF vs. Django Ninja: Wagtail 8.1's API schema](${L.wagtailNinja}), Wagtail`,
      `[Why Common Lisp is now the best programming language](${L.lispArticle}), vivienhenz.com, ja [keskustelu](${L.lispHn}), Hacker News`,
      `[From Tool Calling to Symbolic Thinking: LLMs in a Persistent Lisp Metaprogramming Loop](${L.lispLoop}), arXiv`,
      `[Common Lisp](${L.commonLisp}), [Lisp](${L.lisp}) ja [Common Lisp Object System](${L.clos}), Wikipedia`,
      `[COBOL modernization with AI: breaking the cost barrier](${L.cobolAnthropic}), Anthropic, 23.2.2026`,
      `[Claude Code and COBOL modernization: What's the reality?](${L.cobolThoughtworks}), Thoughtworks`,
      `[Anthropic says Claude Code can help streamline COBOL modernization, but IBM says it's not that simple](${L.cobolItpro}), ITPro`,
      `[COBOL](${L.cobol}) ja [Simula](${L.simula}), Wikipedia; [COBOL on Cogs](${L.cobolOnCogs})`,
    ],
  },
};

/** Text with inline Markdown links, as parts to render. */
export function inline(text: string): { text: string; href?: string }[] {
  const parts: { text: string; href?: string }[] = [];
  let last = 0;
  for (const m of text.matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)) {
    if (m.index > last) parts.push({ text: text.slice(last, m.index) });
    parts.push({ text: m[1], href: m[2] });
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push({ text: text.slice(last) });
  return parts;
}
