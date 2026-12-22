"use client";

import { useState } from "react";
import styled from "@emotion/styled";
import { Play } from "lucide-react";
import { useTranslations } from "next-intl";
import ArticleImage from "./ArticleImage";

const Caption = styled.figcaption`
  margin-top: var(--spacing-1);
  font-size: 0.8rem;
  color: var(--text-muted);
`;

// ── Row of 1-3 captioned images (wider than the text column) ─────────────
const Row = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
  gap: var(--spacing-2);
  margin-block: var(--spacing-5);

  figure { margin: 0; }
  figure > div { aspect-ratio: 3 / 2; border-radius: 16px; overflow: hidden; }
`;

export function ImageRow({ value }) {
  return (
    <Row className="wide">
      {value.images?.map((image) => (
        <figure key={image._key ?? image.url}>
          <div><ArticleImage image={image} width={800} /></div>
          {image.caption && <Caption>{image.caption}</Caption>}
        </figure>
      ))}
    </Row>
  );
}

// ── Video: click-to-load facade ──────────────────────────────────────────
// Nothing from YouTube/Vimeo loads (no requests, no cookies) until the
// visitor presses play - consistent with the cookie notice's promise.
export function toEmbedUrl(url = "") {
  const youtube = url.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/);
  if (youtube) return `https://www.youtube-nocookie.com/embed/${youtube[1]}?autoplay=1&rel=0`;
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}?autoplay=1&dnt=1`;
  return null;
}

const VideoBand = styled.figure`
  /* Full-bleed dark band, breaking out of the article column */
  width: 100vw;
  margin-block: var(--spacing-6); /* horizontal break-out set by the article column (Article.jsx) */
  padding: var(--spacing-6) 5%;
  background: var(--surface-dark);
  text-align: center;

  figcaption { color: rgba(255, 255, 255, 0.8); }
`;

const Frame = styled.div`
  position: relative;
  max-width: 1040px;
  margin: 0 auto;
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  overflow: hidden;
  background: #1e3d55;

  iframe { position: absolute; inset: 0; width: 100%; height: 100%; border: 0; }
`;

const PlayButton = styled.button`
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  width: 100%;
  border: 0;
  background: transparent;
  cursor: pointer;

  span {
    display: grid;
    place-items: center;
    width: 76px;
    height: 76px;
    border-radius: 50%;
    background: var(--white);
    color: var(--secondary-darkcolor);
    transition: transform 0.2s;
  }
  &:hover span, &:focus-visible span { transform: scale(1.08); }
  &:focus-visible { outline: 3px solid var(--white); outline-offset: -6px; }
`;

export function VideoEmbed({ value }) {
  const t = useTranslations("News");
  const [playing, setPlaying] = useState(false);
  const src = toEmbedUrl(value.url);
  if (!src) return null;

  return (
    <VideoBand className="bleed">
      <Frame>
        {playing ? (
          <iframe src={src} title={value.caption || t("video")} allow="autoplay; fullscreen; picture-in-picture" allowFullScreen />
        ) : (
          <PlayButton type="button" onClick={() => setPlaying(true)} aria-label={t("playVideo")}>
            <span><Play size={28} fill="currentColor" aria-hidden /></span>
          </PlayButton>
        )}
      </Frame>
      {value.caption && <Caption>{value.caption}</Caption>}
    </VideoBand>
  );
}

// ── Gallery: first photo large (2×2), the rest in a 4-column grid ────────
// Works for any number of photos - extra ones simply flow into new rows.
const Mosaic = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  grid-auto-rows: clamp(120px, 15vw, 200px);
  gap: var(--spacing-1-5);

  & > div { border-radius: 16px; overflow: hidden; }
  & > div:first-of-type { grid-column: span 2; grid-row: span 2; }

  @media (max-width: 700px) { grid-template-columns: repeat(2, 1fr); }
`;

export function Gallery({ images }) {
  return (
    <Mosaic>
      {images.map((image, i) => (
        <div key={image.url + i}><ArticleImage image={image} width={i === 0 ? 900 : 500} /></div>
      ))}
    </Mosaic>
  );
}
