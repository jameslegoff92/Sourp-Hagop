"use client";

import styled from "@emotion/styled";
import { ImageIcon } from "lucide-react";
import { sanityImageUrl, hotspotPosition } from "@/lib/sanityImage";

// Fills its box (set size/aspect-ratio on the parent). Without an image it
// shows the maquettes' light-blue placeholder instead of an empty hole.
const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
`;

const Placeholder = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  background: var(--surface-placeholder);
  color: var(--text-muted);
`;

export default function ArticleImage({ image, width = 800, alt = "", priority = false }) {
  if (!image?.url) {
    return (
      <Placeholder aria-hidden>
        <ImageIcon size={36} strokeWidth={1.25} />
      </Placeholder>
    );
  }
  return (
    <Img
      src={sanityImageUrl(image, width)}
      srcSet={`${sanityImageUrl(image, width)} 1x, ${sanityImageUrl(image, width * 2)} 2x`}
      style={{ objectPosition: hotspotPosition(image) }}
      alt={image.alt ?? alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
    />
  );
}
