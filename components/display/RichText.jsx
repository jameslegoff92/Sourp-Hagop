"use client";

import styled from "@emotion/styled";
import { PortableText } from "@portabletext/react";

// Shared prose styling for Sanity Portable Text (privacy policy, articles).
// `types` adds renderers for custom blocks (e.g. an article's images/video).
const Prose = styled.div`
  font-family: var(--primary-ff);
  color: var(--text-body);
  font-size: 1rem;
  line-height: 1.8;

  p, ul, ol { margin-block: 0 1rem; }
  ul, ol { padding-left: 1.25rem; }
  ul { list-style: disc; } /* Tailwind preflight resets list-style */
  ol { list-style: decimal; }
  li { margin-bottom: 0.35rem; }
  li::marker { color: var(--text-heading); }
  a { color: var(--secondary-darkcolor); text-decoration: underline; text-underline-offset: 2px; }
  strong { font-weight: 700; color: var(--text-heading); }

  h2, h3, h4, h5 {
    color: var(--text-heading);
    font-weight: 600;
    line-height: 1.3;
    margin-block: 0 0.75rem;
  }
  * + h2, * + h3, * + h4, * + h5 { margin-block-start: 2rem; }
  h2 { font-size: clamp(1.3rem, 2.2vw, 1.6rem); }
  h3 { font-size: clamp(1.15rem, 1.8vw, 1.35rem); }
  h4, h5 { font-size: 1.1rem; }`;

const marks = {
  link: ({ children, value }) => {
    const external = /^https?:/.test(value?.href ?? "");
    return (
      <a href={value?.href} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
        {children}
      </a>
    );
  },
};

export default function RichText({ value, types, className }) {
  if (!value?.length) return null;
  return (
    <Prose className={className}>
      <PortableText value={value} components={{ marks, types }} />
    </Prose>
  );
}
