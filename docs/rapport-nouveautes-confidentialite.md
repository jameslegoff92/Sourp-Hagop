# Implementation report: Nouveautés + Politique de confidentialité

**Date:** 2026-12-21 · **Branch:** `secondairePage` (uncommitted)

## 1. What was built

| Page | Route | Sanity document | Component |
|---|---|---|---|
| Politique de confidentialité | `/confidentialite` | `privacyPage` (singleton) | `components/Confidentialite.jsx` |
| Nouveautés (list) | `/nouveautes` | `newsPage` (singleton) + `article` | `components/news/Nouveautes.jsx` |
| Article | `/nouveautes/[slug]` | `article` | `components/news/Article.jsx` |

**Where the pages are linked:**
- **Cookie notice:** links to the policy, keeping the locale (`/hy/confidentialite` from an Armenian page).
- **Footer:** links to the policy, under the tagline.
- **Secondary menu:** "Nouveautés" is the first item, desktop and mobile.

**Reused instead of rebuilt:**
- `Header` and `Footer`.
- The MUI `CustomButton`.
- `Eyebrow` and `Badge`, moved out of `Secondaire.jsx` into `components/display/`. Secondaire now imports them.

**New shared pieces** (each is used by at least two of the three pages):

| Component | What it does |
|---|---|
| `RichText` | Portable Text renderer with prose styles. Article media blocks plug in through `types`. |
| `HeroTitle` | Real `<h1>` passed into `Header`. |
| `ArticleCard` | One component, two layouts: featured and grid. |
| `ArticleImage` | Sized Sanity CDN image, honours the hotspot, light-blue placeholder when there's no image. |
| `lib/formatDate.js` | Date formatting. |
| `lib/sanityImage.js` | Image URL sizing. |

**Article body:** Portable Text, with two editor-insertable blocks:
- **Image row:** 1 to 3 captioned images, wider than the text column.
- **Video:** a YouTube or Vimeo link, shown as a full-width dark band.

**Gallery:** first photo large; any number of extra photos flow into rows of 4.

**UX additions the maquettes imply but don't show:**
- **Listing:** accent-insensitive search; empty-results message; "load more" in steps of 6.
- **Article:** copy-link confirmation; click-to-load video (nothing from YouTube loads before play).
- **All three pages:** keyboard focus styles and a responsive layout, checked at 320, 375, 768, 1024, 1440 and 1920px (see §8).

## 2. Verification

All checks below ran locally, with **zero Sanity API requests** (see §4).

| Check | Result |
|---|---|
| `npx playwright test e2e/{confidentialite,nouveautes,article,secondaire,responsive}.spec.ts --project=chromium` | **34 passed** |
| `npx jest lib/placeholders.test.js lib/localizedFieldQuery.test.js` | **21 passed** (the run also picked up a copy of `localizedFieldQuery.test.js` under `.claude/worktrees/feat-cookie-notice/`) |
| `npm run check:strings` (0 hardcoded strings allowed) | OK, 0. `/confidentialite` is no longer excluded. |
| `npm run check:messages` (fr/hy key parity) | OK, 368 keys |
| `cd studio && npx sanity schema validate` | 0 errors, 0 warnings |
| `next build` (production, fixture mode) | OK: `/nouveautes`, `/confidentialite` and `/secondaire` are static; articles render per request |

- **Browsers:** Firefox and WebKit were not run, only Chromium.
- **Console errors:** every spec fails on any browser console error, so a page that renders but throws is caught.

**Screenshots** (regenerated on every run, gitignored), in `e2e/screenshots/`:
- `confidentialite-desktop.png`, `nouveautes-desktop.png`, `article-desktop.png`, `secondaire-desktop.png`
- `<page>-320.png`, `<page>-768.png`, `<page>-1440.png` for each of the four pages (`responsive.spec.ts`)

**How the e2e server works:**
- `playwright.config.ts` starts its own dev server on **:3100** with `SANITY_FIXTURES=1`.
- It builds into `.next-e2e/`, so it never clashes with a normal `npm run dev` on :3000.
- In that mode, `lib/sanity.js` replaces Sanity with an **empty local dataset**, so every page shows the placeholder content (§8). That is exactly what production shows while Studio is empty.
- The **real GROQ queries** run locally with `groq-js` against `lib/placeholderContent.js`, which holds documents stored exactly as Sanity stores them.
- So the projections, image dereferences and the hy→fr fallback are all exercised for real.

**Bugs the tests caught during the work:**
- `count()` on a missing field returns `null`, not `false`, which broke the "Vidéo"/"Galerie" badges. Fixed with `defined(...[0])`.
- Bullet markers were invisible because Tailwind's preflight removes `list-style`.
- The video band wasn't actually full-bleed. The test now checks its position as well as its width.

## 3. Before this goes live (action needed)

1. **Deploy the Studio schema:** `cd studio && npm run deploy`. I didn't deploy anything.
2. **Create the content in Studio.**
   - Top navigation → Nouveautés → *Page Nouveautés*, then *Articles*.
   - *Politique de confidentialité* (a top-level item).
   - *Programme éducatif au secondaire*: the existing document, now with the new layout's fields (§8).
   - Until a document or field is filled, the site shows lorem ipsum placeholder content (§8). Nothing is blank any more, but the placeholder privacy policy is not a legal text: replace it before announcing the page.
3. **Legal review is still needed.** `docs/chaines-a-traduire.md` already flagged that the policy needs it. The page is now editable, but the text that goes into it still needs a reviewed source.
4. **Armenian UI strings:** the 30 new keys in `messages/hy.json` currently hold French, the same practice as `CookieNotice.*`. They're listed for the translator at the end of `docs/chaines-a-traduire.md`.

## 4. Sanity cost decisions

- **Development and tests made no API calls, apart from one read query on 21 December.** That query checked which documents exist in production before the Secondaire schema changed (§8). Everything else ran against local data, including the Jest test, unlike `sanity-locale-fallback.test.js`, which needs the live `staging` dataset.
- **The placeholder fallback costs nothing:** it evaluates the same query locally, with no second request.
- **One request per page render:**
  - Listing: page copy and every article's card fields in a single query.
  - Article: content, previous and next in a single query. `generateMetadata` shares it via React `cache()`.
- **Filtering, search and "load more" run in the browser** over that one list, so visitors clicking around cost nothing.
- **The new queries revalidate every 60s**, not the 10s used elsewhere. News and legal text don't need near-real-time updates, and each revalidation is a billed request (see §6-H).
- **Images are requested resized** (`?w=…&auto=format`, so WebP/AVIF), not as full-resolution originals.

## 5. Inconsistencies: maquettes vs. design system

1. **Type scale doesn't match.** `Typography` renders `p` at about 1.3rem and `h2` at 2.5rem on desktop. The maquettes use about 16px body text and about 25px section titles. I matched the maquettes with the site's font and colour tokens, and didn't use `Typography` on these pages.
2. **Colours missing from the palette:** navy headings, body grey, muted grey, page background, image placeholder, dark video band, borders. I added them as tokens in `app/globals.css` (`--text-heading`, `--surface-dark`, …) instead of hardcoding them per file.
3. **The three heroes differ in height** (about 340, 420 and 640px at 1440 wide). I kept the site's standard `Header` ratio so the new pages look like the rest of the site.
4. **The hero blue looks like a placeholder.** The listing maquette labels it "Image d'en-tête (Sanity)". All three heroes take an image from Sanity and fall back to the maquette's blue (`--hero-fallback`) when there isn't one. The article hero uses the article's main image.
5. **Button case.** The site's `CustomButton` is uppercase (MUI default) and the maquette uses "Voir plus d'articles" in sentence case. I overrode it on this button only, so button case is now mixed across the site. It needs a site-wide decision.
6. **Eyebrow underline.** The maquette's underline spans the label's width; the site's `Eyebrow` uses a 40px line. I kept the design system's version.
7. **Unspecified behaviours I decided:**
   - The featured card shows the newest "À la une" article, or the newest article if none is marked.
   - "Précédent" means older and "suivant" means newer.
   - The article's opening paragraph reuses the card **summary** (one field, `excerpt`). The maquette shows different lorem in each place; if they should differ, add a field.
8. **Video poster.** The maquette shows a plain box, so no thumbnail is fetched from YouTube. That also keeps the cookie notice's "no third-party" statement true until play is pressed.
9. **Pills, search field and copy button have no existing equivalent**, so they were built in place. If they reappear elsewhere, promote them to `components/ui`.

## 6. Inconsistencies: existing codebase (found while working)

Fixed because the new pages needed it:
- **A. Top-nav spacing.** `topNav.module.css` gave the links a fixed width sized for exactly 5 items. A 6th made them run together ("NouveautésCarrièresCalendrier…" at 1280px). Replaced with a `gap`; screenshots confirm the spacing.
- **B. `Header` hero text isn't a heading.** It renders the title in a `<div>`, so pages have no `<h1>`. The new pages pass a real `<h1>` (`HeroTitle`); existing pages are unchanged.
- **C. No hero fallback colour.** With no image, `Header` showed a grey overlay over white. It now falls back to the brand blue (affects any page without an image).

Not fixed, for you to decide:
- **D. `npm run lint` can't run.** `.eslintrc.json` extends `next/babel`, which doesn't exist ("Failed to load config"). No file in the repo is currently being linted.
- **E. Links drop the Armenian locale.** `topNav.jsx` (next/link) and `Footer.jsx` (plain `<a>`) aren't locale-aware: from `/hy/...` they send visitors to the French page. The e2e snapshot of `/hy/nouveautes` shows this. Every link I added uses next-intl's `Link`.
- **F. Broken quick link.** In `Nav.jsx`, the mobile quick link "Calendrier" points to `/about`, which doesn't exist.
- **G. The root layout's `generateMetadata` calls `headers()`. Consequences:**
  - **Reproduced in a production build:** an article page rendered on demand (ISR) crashed with **500 "Page changed from static to dynamic"**. The article route is therefore `force-dynamic`. Sanity cost stays bounded because the query's fetch cache (60s) still deduplicates.
  - **Suspected, not verified:** ISR regeneration of the existing SSG pages may hit the same error, which would mean content edits stop showing up. Proving it would have cost real Sanity requests. **How to check:** on a preview deploy, edit a page in Studio, wait for the revalidate period, reload twice, and look for `app-static-to-dynamic-error` in the Vercel logs.
  - **Unknown article slugs return HTTP 200 (a "soft 404").** Next's 404 page renders, but the status can't change once streaming has started. Mitigated with `noindex`. The real fix belongs in the layout.
- **H. Every query is billed in full.** The Sanity client uses `useCdn: false` with 10s revalidation almost everywhere, so each regeneration is an uncached, billed API request. Images are fetched as full-size `asset->url` originals. Options:
  - `useCdn: true` (fine with the `published` perspective).
  - On-demand revalidation through a Sanity webhook instead of timers.
  - `?w=` sizing on images.
- **I. Duplicate titles and placeholder SEO.** The root layout hardcodes `<title>` and `<meta description="Generated by create next app">` and also returns a title from `generateMetadata`. So pages get duplicate `<title>` tags, and articles can't have their own title or description.
- **J. Studio pages aren't singletons.** It lists single pages with `documentTypeListItem`, so editors can create duplicates while the queries read `[0]`. The two new singletons use a fixed document id and hide "new / duplicate / delete".
- **K. Emotion component selectors don't work.** Selectors like `${Badge}` need the Babel plugin, which isn't configured. Worth knowing for anyone styling with Emotion.
- **L. Multiple lockfiles.** A stray `C:\Users\Anayees\package-lock.json` makes Next infer the wrong workspace root (a warning on every build).
- **M. The sitemap lacks articles.** It's a static route list, so article URLs (`/nouveautes/[slug]`) aren't included. Adding them costs one small query per sitemap generation.
- **N. Unexplained hero artefact.** With the fallback colour, a faint lighter rectangle shows at the top-left of the hero. I didn't investigate it; it's barely visible with a real image.

## 7. Files touched

- **New:**
  - `studio/schemaTypes/{article,newsPage,privacyPage}.ts`
  - `app/[locale]/nouveautes/**`
  - `components/news/*`
  - `components/Confidentialite.jsx`
  - `components/display/{Badge,Eyebrow,HeroTitle,RichText}.jsx`
  - `lib/{sanityImage,formatDate,placeholders,placeholderContent}.js`, `lib/placeholders.test.js`
  - `e2e/{helpers,confidentialite.spec,nouveautes.spec,article.spec,secondaire.spec,responsive.spec}.ts`
- **Changed:**
  - Studio: `studio/{structure.js,sanity.config.ts,schemaTypes/index.ts,schemaTypes/localized.ts,schemaTypes/projetSecondairePage.ts}`. `localized.ts` adds H2/H3 styles and the article body type.
  - Data layer: `lib/sanity.js` (fixture switch), `lib/sanity-queries.js`, `lib/routes.js`.
  - Pages and UI: `app/[locale]/confidentialite/page.jsx`, `CookieNotice`, `Footer` (+ `Footer.module.css`), `Header`, `topNav`, `Nav`, `Secondaire`.
  - Config and strings: `globals.css`, `messages/*.json`, `package.json` (`groq-js` is now a runtime dependency), `playwright.config.ts`, `next.config.mjs` (`distDir` from an env variable), `tsconfig.json`, `.gitignore`.
  - Scripts and docs: `scripts/*`, `docs/chaines-a-traduire.md`.
  - `package.json`: `groq-js` declared as a devDependency (it was already installed).

## 8. Update of 21 December 2026: placeholder content, Secondaire in Sanity, responsive pass

### Placeholder content until editors write the real text
- **What visitors see:** any page or field that is still empty in Sanity shows lorem ipsum placeholder content. This covers Nouveautés, the articles, the privacy policy and Secondaire, in production too, so you can see each page with content right away.
- **How it works:**
  - The defaults live in `lib/placeholderContent.js`, stored as Sanity documents. They are also the e2e and unit-test data, so there is a single copy.
  - `fetchWithPlaceholders()` in `lib/sanity-queries.js` runs the same GROQ query locally against them. `fillBlanks()` in `lib/placeholders.js` then uses the placeholder wherever Sanity returned nothing.
- **Rules:**
  - Fields are filled one by one. A list that has at least one real item (sections, cycles, courses…) is shown as is and never mixed with lorem items.
  - **Articles are all or nothing.** The 8 placeholder articles exist only while Sanity has no published article. As soon as the first real one is published, they disappear from the listing, and their URLs (`/nouveautes/article-1` …) become 404s.
- **Things to know:**
  - **An optional field left empty on purpose still shows lorem** while placeholders are active, for example the contact note or the news page intro. Once all content is written, delete the placeholder documents (or the `fetchWithPlaceholders` call) to stop that.
  - **The placeholder pages can be indexed by search engines** while they are live.
  - **The placeholder privacy contact uses the school's real address** (`info@ecolesourphagop.com`). The first version used `courriel@sourphagop.com`, which isn't the school's domain.

### Secondaire is now edited in Sanity
- **Schema rewritten.** `studio/schemaTypes/projetSecondairePage.ts` described the *old* layout. Commit 7f0a4ae had made the page static and it no longer read Sanity at all. The schema now mirrors the new layout section by section, one tab per section: header and intro, approach, cycles, options in 5e, courses, exams, course grid.
- **Component:** `components/Secondaire.jsx` now renders `getSecondairePage()` instead of its hardcoded `content` object.
- **The text is now lorem ipsum, as asked.** The real French copy that was hardcoded (pillars, cycles, courses, exams…) is still in git (commit 7f0a4ae, `components/Secondaire.jsx`) if editors want to paste it into Studio. Section titles, course and exam names and the SN/CST tags were kept as they were.
- **Placeholder images are local** files from `public/images`. The static version loaded them from picsum.photos, a third-party site.
- **⚠ Existing production document.** One read query (the only Sanity request in this task) showed that the `secondaire` document exists, with a header image, the header text "PROGRAMME SECONDAIRE", an intro, 2 cycles and 4 enriched courses.
  - `headerImage`, `headerText` and `introText` keep their names, so **once the schema is deployed, the live page shows that header image, header text and intro** instead of the placeholders.
  - The other old fields (`cycles`, `enrichedCourses`, `programOptions`, `activities`, …) no longer match anything. Studio will list them as "unknown fields". They stay in the document until an editor removes them.
- **Not a singleton:** Secondaire stays a document list in Studio, like the other existing pages (§6-J). A fixed id would have created a second, empty document next to the existing one.

### Responsive pass
- **New test:** `e2e/responsive.spec.ts` loads the four pages at 320, 375, 768, 1024, 1440 and 1920px. It fails on sideways scrolling, on any heading, text, link, image or iframe that runs past the screen edge, and on console errors. It replaces the three single 390px checks.
- **Fixed:**
  - **Footer (every page), legal text cut off.** The legal text ran 8px past the right edge at 768px and below, so its last letters were clipped (mobile rule `left: 52%` instead of `50%`).
  - **Footer (every page), unreadable legal text.** It shrank with the screen to about **4.5px** on a phone. It now has a 10px minimum.
    - At that size it had to move: the phone footer is now 720px tall instead of 580px (image, then menu, line, icons and legal text stacked in pixels).
    - On desktop the text wraps before the social icons.
    - That text holds the privacy policy link, which is why I fixed it.
  - **Article hero on phones.** The site's hero image is a fixed strip, 160px tall at 320px wide, too short for the badge, title and date (the date was cut off). From 616px up the block still sits over the image. On phones it moves below the image as normal text, so a title of any length fits.
  - **Secondaire pillars:** the 5 cards wrapped 4 + 1 on desktop. They now fit on one row from about 1300px.
- **Still there, not fixed** (outside these pages):
  - **Tiny footer address.** The address and phone block over the footer image still scales with the screen, to about 6px on phones.
  - **Footer social icons at 320px.** The icons are spaced with percentage margins and only just fit.
- **Tested in Chromium only**, like the rest.

### Homepage: "Nouveautés" carousel after the calendar
- **What:** `components/news/NewsCarousel.jsx` shows the 6 latest articles (`getLatestArticles()`, same placeholder rule as the listing). It reuses the listing's `ArticleCard`, the shared `Eyebrow` and `Typography`, so it looks like the rest of the site.
- **How many cards:** 3 visible on desktop, 2 on tablets, and 1 on phones, where the next card peeks in to show it can be swiped.
- **Scrolling:** native horizontal scroll with snap, so swipe, trackpad and keyboard focus work without extra code.
- **Turns on its own:** one card every 6 seconds, looping back to the start.
- **When it stops** (WCAG 2.2.2):
  - on mouse hover or keyboard focus inside it;
  - in a background tab;
  - with the visible pause button;
  - always, for visitors whose system asks for reduced motion. They get no autoplay and no pause button.
- **Accessibility:** screen readers hear position changes only when the visitor drives them, following the WAI-ARIA carousel pattern.
- **Controls:** previous/next arrows (they wrap), position dots (hidden below 480px, where they don't fit beside the arrows), and "Voir toutes les nouveautés" → `/nouveautes`.
- **Cost:** one extra Sanity query on the homepage. It is cached for 60s, like the other news queries, and is part of the page's existing static build.
- **Also changed:** the date on article cards now wraps under the category badge on narrow cards instead of being squeezed into a column. This also affects the listing.
- **Tests:** `e2e/home-news.spec.ts` checks that it comes right after the calendar, shows 6 cards, advances by itself (with a mocked clock), and pauses. It also covers the reduced-motion case and 320, 768 and 1440px screens. A unit test covers `getLatestArticles()`.
- **Inconsistency noticed:** `Calendar.jsx` defines its own copies of the eyebrow, round buttons and link styles, with hardcoded colours. The carousel matches them visually with the shared components and tokens, but the calendar wasn't refactored.
