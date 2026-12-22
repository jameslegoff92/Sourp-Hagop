// Default (placeholder) content, stored exactly as Sanity stores documents:
// localized { fr } objects, image references, Portable Text. lib/placeholders.js
// runs the real GROQ queries against it to fill whatever Sanity leaves empty,
// and the e2e/unit tests use it as their only dataset (zero API requests).
// Images point at files already in /public.
let key = 0;
const k = () => `k${++key}`;
const span = (text) => ({ _type: "span", _key: k(), text, marks: [] });
const block = (text, style = "normal", extra = {}) => ({
  _type: "block", _key: k(), style, markDefs: [], children: [span(text)], ...extra,
});
const p = (text) => block(text);
const bullets = (items) => items.map((t) => block(t, "normal", { listItem: "bullet", level: 1 }));
const asset = (file) => ({ _type: "image", asset: { _type: "reference", _ref: `image-${file}` } });

const IMAGES = [
  "blogimg1.jpg", "blogimg2.jpg", "blogimg3.jpg", "timeline1.jpg", "timeline2.jpg", "timeline3.jpg",
  "value4.jpg", "value5.jpg", "value6.jpg", "header/projet-educatif-header.jpg",
  "projet-educatif/photo1.jpg", "projet-educatif/photo2.jpg", "projet-educatif/photo3.jpg",
  "pourquoi/photo1.jpg", "pourquoi/photo2.jpg",
];
const assets = IMAGES.map((file) => ({ _id: `image-${file}`, _type: "sanity.imageAsset", url: `/images/${file}` }));

const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";
const CARD = "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam.";
const LIST = ["Lorem ipsum dolor sit amet", "Consectetur adipiscing elit", "Sed do eiusmod tempor incididunt"];

// ─── Politique de confidentialité ─────────────────────────────────────
const privacyPage = {
  _id: "privacyPage",
  _type: "privacyPage",
  headerText: { fr: "Politique de confidentialité" },
  lastUpdated: "2026-12-01",
  intro: { fr: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation." },
  sections: ["Renseignements recueillis", "Utilisation des renseignements", "Témoins (cookies)", "Conservation et sécurité", "Communication à des tiers", "Vos droits"].map(
    (title) => ({ _key: k(), _type: "policySection", title: { fr: title }, content: { fr: [p(LOREM), ...bullets(LIST)] } })
  ),
  contact: {
    title: { fr: "Responsable de la protection des renseignements personnels" },
    name: "[Nom]",
    role: { fr: "[Fonction]" },
    email: "info@ecolesourphagop.com",
    note: { fr: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor." },
  },
};

// ─── Nouveautés ───────────────────────────────────────────────────────
const newsPage = {
  _id: "newsPage",
  _type: "newsPage",
  headerImage: asset("blogimg1.jpg"),
  headerText: { fr: "Nouveautés" },
  eyebrow: { fr: "La vie à l'école" },
  intro: { fr: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
};

const article = (n, category, publishedAt, extra = {}) => ({
  _id: `article-${n}`,
  _type: "article",
  _createdAt: `${publishedAt}T00:00:00Z`,
  slug: { current: `article-${n}` },
  title: { fr: "Lorem ipsum dolor sit amet, consectetur adipiscing" },
  excerpt: { fr: CARD },
  category,
  publishedAt,
  ...extra,
});

const video = { _type: "videoEmbed", _key: k(), url: "https://www.youtube.com/watch?v=aqz-KE-bpKQ", caption: "Lorem ipsum dolor sit amet, consectetur" };

// Newest first: article-1 is the featured one (with the full maquette body).
const articles = [
  article(1, "evenements", "2026-12-15", {
    featured: true,
    author: "[Auteur]",
    title: { fr: "Lorem ipsum dolor sit amet, consectetur adipiscing elit" },
    excerpt: { fr: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
    mainImage: { ...asset("timeline1.jpg"), alt: "Élèves en activité" },
    body: {
      fr: [
        p("Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur."),
        p("Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum."),
        { _type: "imageRow", _key: k(), images: [
          { ...asset("blogimg2.jpg"), _key: k(), alt: "", caption: "Lorem ipsum dolor sit amet" },
          { ...asset("blogimg3.jpg"), _key: k(), alt: "", caption: "Lorem ipsum dolor sit amet" },
        ] },
        block("Lorem ipsum dolor sit", "h2"),
        p("Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis."),
        video,
        p("Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt."),
      ],
    },
    gallery: ["timeline2", "timeline3", "value4", "value5", "value6"].map((n) => ({ ...asset(`${n}.jpg`), _key: k() })),
  }),
  article(2, "sorties", "2026-12-10", { gallery: [{ ...asset("value4.jpg"), _key: k() }], mainImage: asset("value4.jpg") }),
  article(3, "artsCulture", "2026-12-05", { body: { fr: [video] } }),
  article(4, "vieScolaire", "2026-11-28", { mainImage: asset("value5.jpg") }),
  article(5, "sports", "2026-11-20", { body: { fr: [video] } }),
  article(6, "communaute", "2026-11-12", { gallery: [{ ...asset("value6.jpg"), _key: k() }] }),
  article(7, "vieScolaire", "2026-11-02"),
  // Beyond the first page of 6 cards - only shown after "Voir plus d'articles".
  // Accented on purpose: the e2e search test types it without accents.
  article(8, "sports", "2026-10-20", { title: { fr: "Lorem ipsum : édition spéciale" } }),
];

// ─── Programme éducatif au secondaire ─────────────────────────────────
// Written as plain French for readability; localize() wraps every string in
// { fr } except the keys that aren't localized in the schema.
const RAW_KEYS = new Set(["_id", "_type", "headerImage", "image", "type", "tags"]);
const localize = (value, field) =>
  RAW_KEYS.has(field) ? value
  : typeof value === "string" ? { fr: value }
  : Array.isArray(value) ? value.map((item) => localize(item))
  : value && typeof value === "object" ? Object.fromEntries(Object.entries(value).map(([f, v]) => [f, localize(v, f)]))
  : value;

const secondaire = localize({
  _id: "secondaire",
  _type: "secondaire",
  headerImage: asset("header/projet-educatif-header.jpg"),
  headerText: "Programme éducatif au secondaire",
  eyebrow: "Secondaire",
  pageTitle: "Programme éducatif au secondaire",
  introText: LOREM,
  approach: {
    eyebrow: "Notre approche",
    title: "Notre approche pédagogique",
    intro: LOREM,
    image: asset("projet-educatif/photo1.jpg"),
    pillarsTitle: "Nos piliers d’apprentissage",
    pillars: ["Lorem ipsum dolor", "Consectetur adipiscing", "Sed do eiusmod", "Tempor incididunt", "Ut labore et dolore"].map(
      (title) => ({ title, text: CARD })
    ),
    actionTitle: "L’approche en action",
    actionIntro: "Lorem ipsum dolor sit amet, consectetur adipiscing elit :",
    actions: Array(6).fill(CARD),
  },
  structure: {
    eyebrow: "Structure du programme",
    title: "Les deux cycles du secondaire",
    cycles: [
      {
        name: "1er cycle",
        grades: "1re et 2e secondaire",
        image: asset("projet-educatif/photo2.jpg"),
        intro: CARD,
        blocks: [{ title: "Groupes réguliers", text: LOREM }, { title: "Groupes enrichis", text: LOREM }],
      },
      {
        name: "2e cycle",
        grades: "3e à 5e secondaire",
        image: asset("projet-educatif/photo3.jpg"),
        blocks: [{ title: "3e secondaire", text: LOREM }, { title: "4e et 5e secondaire", text: LOREM, tags: ["SN", "CST"] }],
      },
    ],
  },
  options: {
    eyebrow: "Parcours disponibles",
    title: "En 5e secondaire",
    intro: CARD,
    items: [
      { title: "Programme Sciences", description: CARD, target: "Lorem ipsum dolor sit amet", type: "sciences" },
      { title: "Programme Sciences humaines", description: CARD, target: "Lorem ipsum dolor sit amet", type: "humanities" },
    ],
  },
  courses: {
    eyebrow: "Nos cours",
    title: "Un curriculum riche et diversifié",
    groups: [
      {
        label: "Enrichi",
        title: "Curriculum enrichi",
        intro: CARD,
        image: asset("pourquoi/photo1.jpg"),
        items: [
          { subject: "Anglais enrichi", levels: "Tous les niveaux", description: CARD, type: "languages" },
          { subject: "Sciences enrichies", levels: "4e secondaire", description: CARD, type: "sciences" },
          { subject: "Mathématiques enrichies", levels: "4e et 5e secondaire", description: CARD, type: "math" },
        ],
      },
      {
        label: "Artistique",
        title: "Curriculum artistique",
        image: asset("pourquoi/photo2.jpg"),
        items: [
          { subject: "Arts plastiques", levels: "1re à 4e secondaire", description: CARD, type: "arts" },
          { subject: "Art dramatique", levels: "5e secondaire", description: CARD, type: "arts" },
        ],
      },
      {
        label: "Langues",
        title: "Apprentissage des langues",
        image: asset("blogimg2.jpg"),
        items: ["Français", "Anglais", "Arménien"].map((subject) => ({ subject, description: CARD, type: "languages" })),
      },
    ],
  },
  exams: {
    eyebrow: "Examens ministériels",
    title: "Préparés pour réussir",
    intro: LOREM,
    items: [
      { subject: "Français, langue d’enseignement", competency: "Lorem ipsum dolor sit amet", levels: ["2e secondaire", "5e secondaire"] },
      { subject: "Mathématiques", competency: "Lorem ipsum dolor sit amet", levels: ["4e secondaire"], tags: ["SN", "CST"] },
      { subject: "Histoire du Québec et du Canada", levels: ["4e secondaire"] },
      { subject: "Science et technologie", competency: "Lorem ipsum dolor sit amet", levels: ["4e secondaire"] },
      { subject: "Anglais, langue seconde, programme enrichi", competency: "Lorem ipsum dolor sit amet", levels: ["5e secondaire"] },
    ],
  },
  maquette: {
    eyebrow: "Grille-matières",
    title: "Maquette de cours au secondaire",
    content: CARD,
    note: "Lorem ipsum dolor sit amet, consectetur adipiscing elit",
  },
});

export const placeholderDataset = [...assets, privacyPage, newsPage, ...articles, secondaire];
