"use client";

import styled from "@emotion/styled";
import { motion } from "framer-motion";
import { CalendarDays, GalleryHorizontalEnd, Play, ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Badge from "../display/Badge";
import ArticleImage from "./ArticleImage";
import { formatDate } from "@/lib/formatDate";

// One card, two layouts: `featured` (image left, large title - "À la une")
// and the standard grid card. The title link is stretched over the whole
// card, so the card is clickable while keeping a single, labelled link.
const Card = styled(motion.article, { shouldForwardProp: (p) => p !== "featured" })`
  position: relative;
  display: grid;
  grid-template-columns: ${(p) => (p.featured ? "1.25fr 1fr" : "1fr")};
  grid-template-rows: ${(p) => (p.featured ? "1fr" : "auto 1fr")};
  background: var(--white);
  border: 1px solid var(--border-subtle);
  border-radius: 16px;
  overflow: hidden;
  font-family: var(--primary-ff);
  box-shadow: ${(p) => (p.featured ? "0 12px 32px rgba(22, 50, 79, 0.08)" : "none")};
  transition: box-shadow 0.25s, transform 0.25s;

  &:hover {
    box-shadow: 0 12px 32px rgba(22, 50, 79, 0.12);
    transform: translateY(-3px);
  }
  &:focus-within { outline: 2px solid var(--primary-color); outline-offset: 3px; }

  @media (max-width: 900px) {
    grid-template-columns: 1fr;
    grid-template-rows: auto 1fr;
  }
`;

const Media = styled.div`
  position: relative;
  aspect-ratio: 16 / 9;
  min-height: 100%;
`;

const MediaTag = styled.span`
  position: absolute;
  top: 14px;
  left: 14px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 11px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 700;
  color: var(--white);
  background: ${(p) => (p.accent ? "var(--secondary-darkcolor)" : "rgba(22, 50, 79, 0.85)")};
  ${(p) => p.accent && "text-transform: uppercase; letter-spacing: 0.1em;"}
`;

const Body = styled.div`
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1-5);
  padding: ${(p) => (p.featured ? "clamp(1.5rem, 4vw, 3rem)" : "1.6rem 1.75rem 1.75rem")};
  justify-content: ${(p) => (p.featured ? "center" : "flex-start")};
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap; /* narrow cards: date goes under the badge, not into a column */
  align-items: center;
  gap: var(--spacing-1-5);
  justify-content: ${(p) => (p.featured ? "flex-start" : "space-between")};
  color: var(--text-muted);
  font-size: 0.85rem;

  time { display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; }
`;

const Title = styled.h3`
  margin: 0;
  font-weight: 600;
  line-height: 1.3;
  color: ${(p) => (p.featured ? "var(--primary-color)" : "var(--text-heading)")};
  font-size: ${(p) => (p.featured ? "clamp(1.5rem, 2.6vw, 2.1rem)" : "1.3rem")};

  a { color: inherit; text-decoration: none; }
  a::after { content: ""; position: absolute; inset: 0; } /* stretched link */
  a:focus-visible { outline: none; }
`;

const Excerpt = styled.p`
  margin: 0;
  color: var(--text-body);
  line-height: 1.7;
  font-size: ${(p) => (p.featured ? "1rem" : "0.95rem")};
`;

const More = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-top: auto;
  padding-top: var(--spacing-1);
  color: var(--secondary-darkcolor);
  font-weight: 700;
  font-size: 0.95rem;
`;

export default function ArticleCard({ article, featured = false }) {
  const t = useTranslations("News");
  const locale = useLocale();
  const { slug, title, excerpt, category, publishedAt, image, hasVideo, hasGallery } = article;

  return (
    <Card
      featured={featured}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45 }}
    >
      <Media>
        <ArticleImage image={image} width={featured ? 900 : 600} priority={featured} />
        {featured && article.featured && <MediaTag accent>{t("featured")}</MediaTag>}
        {!featured && hasVideo && <MediaTag><Play size={11} fill="currentColor" aria-hidden />{t("video")}</MediaTag>}
        {!featured && !hasVideo && hasGallery && <MediaTag><GalleryHorizontalEnd size={12} aria-hidden />{t("gallery")}</MediaTag>}
      </Media>
      <Body featured={featured}>
        <Meta featured={featured}>
          <Badge style={{ margin: 0 }}>{t(`categories.${category}`)}</Badge>
          <time dateTime={publishedAt}>
            {featured && <CalendarDays size={15} aria-hidden />}
            {formatDate(publishedAt, locale)}
          </time>
        </Meta>
        <Title as={featured ? "h2" : "h3"} featured={featured}>
          <Link href={`/nouveautes/${slug}`}>{title}</Link>
        </Title>
        <Excerpt featured={featured}>{excerpt}</Excerpt>
        <More aria-hidden>
          {featured ? t("readArticle") : t("readMore")} <ArrowRight size={16} />
        </More>
      </Body>
    </Card>
  );
}
