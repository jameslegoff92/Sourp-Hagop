"use client";

import styled from "@emotion/styled";

// Light-blue pill for tags/levels/categories (Secondaire, Nouveautés).
// `solid` = white pill on dark backgrounds (e.g. a category over a hero).
const Badge = styled("span", { shouldForwardProp: (prop) => prop !== "solid" })`
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: ${(p) => (p.solid ? "var(--white)" : "var(--secondary-color)")};
  color: ${(p) => (p.solid ? "var(--secondary-darkcolor)" : "var(--primary-color)")};
  font-family: var(--primary-ff), sans-serif;
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.5;
  margin: 0 6px 6px 0;
`;

export default Badge;
