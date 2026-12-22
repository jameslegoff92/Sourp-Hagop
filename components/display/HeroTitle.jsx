"use client";

import styled from "@emotion/styled";

// Passed as Header's `headerText` so the hero title is the page's <h1>
// (Header itself renders it in a plain div). Size comes from Header.
const HeroTitle = styled.h1`
  margin: 0;
  font-weight: 700;
  line-height: 1.15;
  text-align: right;
  text-wrap: balance;
`;

export default HeroTitle;
