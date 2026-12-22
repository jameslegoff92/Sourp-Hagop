/**
 * @jest-environment node
 */
// Runs the real queries locally with groq-js: "Sanity" is mockLive (empty
// unless a test adds documents), the defaults come from placeholderContent.js.
// Zero Sanity API requests, unlike sanity-locale-fallback.test.js.
import { runLocalQuery, fillBlanks } from "./placeholders";
import { getNewsPage, getArticle, getPrivacyPage, getSecondairePage, getLatestArticles } from "./sanity-queries";

let mockLive = [];
jest.mock("./sanity", () => ({ client: { fetch: (query, params) => runLocalQuery(query, params, mockLive) } }));
afterEach(() => (mockLive = []));

test("fillBlanks fills blank fields recursively and keeps non-empty arrays whole", () => {
  const live = { title: "Réel", intro: "", contact: { name: "Réel", note: null }, items: ["réel"], none: [] };
  const placeholder = { title: "Lorem", intro: "Lorem", contact: { name: "Lorem", note: "Lorem" }, items: ["a", "b"], none: ["a"] };
  expect(fillBlanks(live, placeholder)).toEqual({
    title: "Réel", intro: "Lorem", contact: { name: "Réel", note: "Lorem" }, items: ["réel"], none: ["a"],
  });
  expect(fillBlanks(null, null)).toBeNull();
});

test("empty Sanity: news page shows the placeholder page and articles, newest first", async () => {
  const { page, articles } = await getNewsPage("fr");
  expect(page.headerText).toBe("Nouveautés");
  expect(articles.map((a) => a.slug)).toEqual([1, 2, 3, 4, 5, 6, 7, 8].map((n) => `article-${n}`));
  expect(articles[0]).toMatchObject({ featured: true, category: "evenements", hasVideo: true, hasGallery: true });
  expect(articles[1]).toMatchObject({ hasVideo: false, hasGallery: true });
  expect(articles[6]).toMatchObject({ hasVideo: false, hasGallery: false, image: null });
});

test("hy falls back to French when a localized field is empty", async () => {
  const { page } = await getNewsPage("hy");
  expect(page.eyebrow).toBe("La vie à l'école");
});

test("placeholder article resolves body media, gallery and neighbours", async () => {
  const article = await getArticle("article-2", "fr");
  expect(article.previous.slug).toBe("article-3");
  expect(article.next.slug).toBe("article-1");
  const featured = await getArticle("article-1", "fr");
  const row = featured.body.find((b) => b._type === "imageRow");
  expect(row.images[0]).toMatchObject({ url: "/images/blogimg2.jpg", caption: "Lorem ipsum dolor sit amet" });
  expect(featured.gallery).toHaveLength(5);
  expect(featured.next).toBeNull();
  expect(await getArticle("does-not-exist", "fr")).toBeNull();
});

test("one real article replaces every placeholder article", async () => {
  mockLive = [{ _id: "a", _type: "article", slug: { current: "vraie-nouvelle" }, publishedAt: "2027-01-10", title: { fr: "Vraie nouvelle" } }];
  const { articles } = await getNewsPage("fr");
  expect(articles.map((a) => a.title)).toEqual(["Vraie nouvelle"]);
  expect(await getArticle("article-1", "fr")).toBeNull();
  expect((await getArticle("vraie-nouvelle", "fr")).title).toBe("Vraie nouvelle");
});

test("homepage carousel gets the 6 latest articles, real ones replacing the placeholders", async () => {
  expect((await getLatestArticles("fr")).map((a) => a.slug)).toEqual([1, 2, 3, 4, 5, 6].map((n) => `article-${n}`));
  mockLive = [{ _id: "a", _type: "article", slug: { current: "vraie" }, publishedAt: "2027-01-10", title: { fr: "Vraie" } }];
  expect((await getLatestArticles("fr")).map((a) => a.slug)).toEqual(["vraie"]);
});

test("privacy page: real fields win, blank ones show the placeholder", async () => {
  mockLive = [{ _id: "privacyPage", _type: "privacyPage", headerText: { fr: "Vie privée" }, contact: { email: "x@ecole.com" } }];
  const privacy = await getPrivacyPage("fr");
  expect(privacy.headerText).toBe("Vie privée");
  expect(privacy.contact).toMatchObject({ email: "x@ecole.com", name: "[Nom]" });
  expect(privacy.sections).toHaveLength(6);
  expect(privacy.sections[0].content[1].listItem).toBe("bullet");
});

test("secondaire page returns every section of the layout", async () => {
  const page = await getSecondairePage("fr");
  expect(page.headerImageUrl).toBe("/images/header/projet-educatif-header.jpg");
  expect(page.approach.pillars).toHaveLength(5);
  expect(page.approach.actions).toHaveLength(6);
  expect(page.structure.cycles[1].blocks[1].tags).toEqual(["SN", "CST"]);
  expect(page.courses.groups.map((g) => g.label)).toEqual(["Enrichi", "Artistique", "Langues"]);
  expect(page.exams.items[0].levels).toEqual(["2e secondaire", "5e secondaire"]);
  expect(page.maquette.title).toBe("Maquette de cours au secondaire");
});
