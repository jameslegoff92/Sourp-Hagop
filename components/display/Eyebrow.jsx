"use client";

import styled from "@emotion/styled";
import { motion } from "framer-motion";

// Small uppercase section label with a centred underline (Secondaire,
// Nouveautés). Animatable: accepts framer-motion props.
const Eyebrow = styled(motion.span)`
  display: inline-block;
  font-family: var(--primary-ff), sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: var(--primary-color);
  margin-bottom: 1.5rem;
  position: relative;

  &::after {
    content: "";
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 40px;
    height: 2px;
    background: var(--primary-color);
  }
`;

export default Eyebrow;
