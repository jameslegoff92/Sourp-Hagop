"use client";

import { useMemo, useState } from "react";
import styled from "@emotion/styled";
import { Search } from "lucide-react";
import { useTranslations } from "next-intl";
import Header from "../ui/Header";
import Footer from "../ui/Footer";
import CustomButton from "../inputs/Button";
import Eyebrow from "../display/Eyebrow";
import HeroTitle from "../display/HeroTitle";
import ArticleCard from "./ArticleCard";

const PAGE_SIZE = 6;
// Same keys as studio/schemaTypes/article.ts; labels in messages News.categories.
const CATEGORIES = ["vieScolaire", "evenements", "sorties", "artsCulture", "sports", "communaute"];

// Case- and accent-insensitive ("evenement" finds "Événement").
const normalize = (s = "") => s.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();

const Page = styled.main`
  background: var(--surface-muted);
  padding: var(--spacing-8) 0 var(--spacing-12);
  font-family: var(--primary-ff);
`;

const Container = styled.div`
  width: min(1200px, 90%);
  margin: 0 auto;
`;

const Intro = styled.div`
  text-align: center;
  margin-bottom: var(--spacing-5);

  p {
    max-width: 760px;
    margin: var(--spacing-2) auto 0;
    color: var(--text-body);
    font-size: clamp(1rem, 1.5vw, 1.15rem);
    line-height: 1.7;
  }
`;

const Toolbar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-4);
`;

const Pills = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const Pill = styled.button`
  padding: 10px 20px;
  border-radius: 999px;
  border: 1.5px solid ${(p) => (p["aria-pressed"] ? "var(--secondary-darkcolor)" : "var(--border-subtle)")};
  background: ${(p) => (p["aria-pressed"] ? "var(--secondary-darkcolor)" : "var(--white)")};
  color: ${(p) => (p["aria-pressed"] ? "var(--white)" : "var(--secondary-darkcolor)")};
  font: 600 0.95rem var(--primary-ff);
  cursor: pointer;
  transition: border-color 0.2s, background 0.2s;

  &:hover { border-color: var(--secondary-darkcolor); }
  &:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
`;

const SearchBox = styled.label`
  position: relative;
  flex: 0 1 280px;
  color: var(--text-muted);

  svg { position: absolute; left: 16px; top: 50%; transform: translateY(-50%); }
  input {
    width: 100%;
    padding: 11px 16px 11px 44px;
    border: 1.5px solid var(--border-subtle);
    border-radius: 999px;
    background: var(--white);
    font: 0.95rem var(--primary-ff);
    color: var(--text-heading);
  }
  input:focus { outline: none; border-color: var(--primary-color); }

  @media (max-width: 700px) { flex-basis: 100%; }
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 320px), 1fr));
  gap: var(--spacing-4);
  margin-top: var(--spacing-4);
`;

const Empty = styled.p`
  text-align: center;
  color: var(--text-muted);
  padding: var(--spacing-6) 0;
`;

const LoadMore = styled.div`
  text-align: center;
  margin-top: var(--spacing-7);
`;

export default function Nouveautes({ data }) {
  const t = useTranslations("News");
  const page = data?.page ?? {};
  const articles = data?.articles ?? [];
  const [category, setCategory] = useState(null);
  const [query, setQuery] = useState("");
  const [visible, setVisible] = useState(PAGE_SIZE);

  // The lead (big) card is the newest "À la une" article of the current
  // results, or simply the newest one; everything else goes in the grid.
  const { lead, rest } = useMemo(() => {
    const q = normalize(query.trim());
    const results = articles.filter(
      (a) => (!category || a.category === category) && (!q || normalize(`${a.title} ${a.excerpt}`).includes(q))
    );
    const lead = results.find((a) => a.featured) ?? results[0];
    return { lead, rest: results.filter((a) => a !== lead) };
  }, [articles, category, query]);

  const filterBy = (value) => {
    setCategory(value);
    setVisible(PAGE_SIZE);
  };

  return (
    <>
      <Header imageSrc={page.headerImageUrl} headerText={<HeroTitle>{page.headerText}</HeroTitle>} headerTextTop="60%" mobileTop="55%" />
      <Page>
        <Container>
          {(page.eyebrow || page.intro) && (
            <Intro>
              {page.eyebrow && <Eyebrow>{page.eyebrow}</Eyebrow>}
              {page.intro && <p>{page.intro}</p>}
            </Intro>
          )}

          <Toolbar>
            <Pills role="group" aria-label={t("filterLabel")}>
              {[null, ...CATEGORIES].map((value) => (
                <Pill key={value ?? "all"} type="button" aria-pressed={category === value} onClick={() => filterBy(value)}>
                  {value ? t(`categories.${value}`) : t("all")}
                </Pill>
              ))}
            </Pills>
            <SearchBox>
              <Search size={18} aria-hidden />
              <input
                type="search"
                value={query}
                placeholder={t("searchPlaceholder")}
                aria-label={t("searchPlaceholder")}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setVisible(PAGE_SIZE);
                }}
              />
            </SearchBox>
          </Toolbar>

          <div aria-live="polite">
            {lead ? <ArticleCard article={lead} featured /> : <Empty>{t("noResults")}</Empty>}
          </div>

          {rest.length > 0 && (
            <Grid>
              {rest.slice(0, visible).map((article) => (
                <ArticleCard key={article._id} article={article} />
              ))}
            </Grid>
          )}

          {rest.length > visible && (
            <LoadMore>
              <CustomButton sx={{ textTransform: "none", fontWeight: 600 }} onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                {t("loadMore")}
              </CustomButton>
            </LoadMore>
          )}
        </Container>
      </Page>
      <Footer />
    </>
  );
}
