"use client";

import { useState } from "react";
import styled from "@emotion/styled";
import { ArrowLeft, ArrowRight, Link2, Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Header from "../ui/Header";
import Footer from "../ui/Footer";
import Badge from "../display/Badge";
import HeroTitle from "../display/HeroTitle";
import RichText from "../display/RichText";
import { ImageRow, VideoEmbed, Gallery } from "./ArticleMedia";
import { formatDate } from "@/lib/formatDate";
import { sanityImageUrl } from "@/lib/sanityImage";

const TEXT_WIDTH = "720px";
const WIDE_WIDTH = "1200px";

// Over the hero image from 616px up. On phones the image is a fixed 2:1 strip
// (160px tall at 320px) that can't hold badge + title + date, so the same
// block drops below it as normal content - whatever the title's length.
const HeroWrap = styled.div`
  position: relative;
`;

const Hero = styled.div`
  position: absolute;
  right: clamp(20px, 4vw, 60px);
  bottom: 12%;
  z-index: 2;
  max-width: min(900px, 80vw);
  text-align: right;
  color: var(--white);

  h1 { font-size: clamp(1.75rem, 2.5vw, 3rem); }
  p { margin-top: 0.6rem; font-size: clamp(0.8rem, 1vw, 0.9rem); display: flex; flex-wrap: wrap; gap: 0.25rem 1.25rem; justify-content: flex-end; }

  @media (max-width: 615px) {
    position: static;
    max-width: none;
    padding: var(--spacing-6) 5% 0;
    text-align: left;
    color: var(--text-heading);

    h1 { font-size: 1.6rem; text-align: left; }
    p { justify-content: flex-start; color: var(--text-muted); }
    .category { background: var(--secondary-color); color: var(--primary-color); }
  }
`;

// Text blocks sit in a 720px column; `.wide` blocks (image rows, gallery,
// article nav) use 1200px; the video band breaks out full-bleed itself.
const Main = styled.main`
  padding: var(--spacing-8) 5% var(--spacing-10);
  font-family: var(--primary-ff);

  & > *, .body > * { max-width: ${TEXT_WIDTH}; margin-inline: auto; }
  & > .wide, .body > .wide { max-width: ${WIDE_WIDTH}; }
  & > .body, .body > .bleed { max-width: none; }
  .body > .bleed { margin-inline: calc(50% - 50vw); } /* full-bleed: edge to edge */
`;

const Lead = styled.p`
  margin-bottom: var(--spacing-3);
  color: var(--text-heading);
  font-size: clamp(1.05rem, 1.5vw, 1.2rem);
  font-weight: 600;
  line-height: 1.6;
`;

const GalleryTitle = styled.h2`
  margin-top: var(--spacing-6);
  margin-bottom: var(--spacing-2);
  color: var(--text-heading);
  font-size: 1.35rem;
  font-weight: 600;
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-2);
  margin-top: var(--spacing-6);
  padding-top: var(--spacing-3);
  border-top: 1px solid var(--border-subtle);

  a { display: inline-flex; align-items: center; gap: 6px; color: var(--secondary-darkcolor); font-weight: 700; text-decoration: none; }
  a:hover { text-decoration: underline; }
`;

const CopyButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 18px;
  border: 1.5px solid var(--border-subtle);
  border-radius: 999px;
  background: var(--white);
  color: var(--secondary-darkcolor);
  font: 700 0.85rem var(--primary-ff);
  cursor: pointer;

  &:hover { border-color: var(--secondary-darkcolor); }
`;

const Neighbours = styled.nav`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-2);
  margin-top: var(--spacing-5);

  @media (max-width: 700px) { grid-template-columns: 1fr; }
`;

const NeighbourLink = styled(Link, { shouldForwardProp: (p) => p !== "next" })`
  grid-column: ${(p) => (p.next ? 2 : 1)};
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 1.25rem 1.5rem;
  border-radius: 16px;
  background: var(--surface-muted);
  text-align: ${(p) => (p.next ? "right" : "left")};
  text-decoration: none;
  transition: background 0.2s;

  small { color: var(--secondary-darkcolor); font-size: 0.72rem; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; }
  span { color: var(--text-heading); font-weight: 600; }
  &:hover { background: var(--secondary-color); }

  @media (max-width: 700px) { grid-column: 1; }
`;

const bodyTypes = { imageRow: ImageRow, videoEmbed: VideoEmbed };

export default function Article({ article }) {
  const t = useTranslations("News");
  const locale = useLocale();
  const [copied, setCopied] = useState(false);
  const { title, category, publishedAt, author, image, excerpt, body, gallery, previous, next } = article;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked (permissions/insecure context): nothing to undo.
    }
  };

  return (
    <>
      <HeroWrap>
        <Header imageSrc={sanityImageUrl(image, 1920)} />
        <Hero>
          <Badge solid className="category">{t(`categories.${category}`)}</Badge>
          <HeroTitle>{title}</HeroTitle>
          <p>
            <time dateTime={publishedAt}>{formatDate(publishedAt, locale)}</time>
            {author && <span>{t("byAuthor", { author })}</span>}
          </p>
        </Hero>
      </HeroWrap>

      <Main>
        {excerpt && <Lead>{excerpt}</Lead>}
        <RichText className="body" value={body} types={bodyTypes} />

        {gallery?.length > 0 && (
          <section className="wide">
            <GalleryTitle>{t("galleryTitle")}</GalleryTitle>
            <Gallery images={gallery} />
          </section>
        )}

        <Actions>
          <Link href="/nouveautes"><ArrowLeft size={16} aria-hidden />{t("backToNews")}</Link>
          <CopyButton type="button" onClick={copyLink} aria-live="polite">
            {copied ? <Check size={15} aria-hidden /> : <Link2 size={15} aria-hidden />}
            {copied ? t("linkCopied") : t("copyLink")}
          </CopyButton>
        </Actions>

        {(previous || next) && (
          <Neighbours className="wide" aria-label={t("otherArticles")}>
            {previous && (
              <NeighbourLink href={`/nouveautes/${previous.slug}`}>
                <small>← {t("previous")}</small>
                <span>{previous.title}</span>
              </NeighbourLink>
            )}
            {next && (
              <NeighbourLink next href={`/nouveautes/${next.slug}`}>
                <small>{t("next")} →</small>
                <span>{next.title}</span>
              </NeighbourLink>
            )}
          </Neighbours>
        )}
      </Main>
      <Footer />
    </>
  );
}
