"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styled from "@emotion/styled";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import Container from "../layout/Container";
import Typography from "../display/Typography";
import Eyebrow from "../display/Eyebrow";
import ArticleCard from "./ArticleCard";

// Homepage "Nouveautés" section (after the calendar): the latest articles in
// a carousel that advances by one card every INTERVAL. Built on native
// horizontal scroll + scroll-snap, so swipe, trackpad and keyboard focus all
// work without extra code; autoplay and the buttons only call scrollTo().
// Autoplay stops on hover/focus, in background tabs, for reduced-motion
// users, and with the pause button (WCAG 2.2.2).
const INTERVAL = 6000;

const Section = styled.section`
  padding: 4rem 0 5rem;
  font-family: var(--primary-ff);

  @media (min-width: 768px) {
    padding: 5rem 0 6rem;
  }
`;

const Heading = styled.div`
  text-align: center;
  margin-bottom: 2.5rem;

  @media (min-width: 768px) {
    margin-bottom: 3.5rem;
  }
`;

const Track = styled.ul`
  --gap: 1.5rem;
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: calc((100% - 2 * var(--gap)) / 3);
  gap: var(--gap);
  margin: 0;
  padding: 6px 3px 14px; /* room for the cards' hover lift and focus ring */
  list-style: none;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  scroll-behavior: smooth;
  scrollbar-width: none;

  &::-webkit-scrollbar { display: none; }
  & > li { display: grid; scroll-snap-align: start; }

  @media (max-width: 1024px) { grid-auto-columns: calc((100% - var(--gap)) / 2); }
  @media (max-width: 640px) { grid-auto-columns: 85%; } /* next card peeks in */
  @media (prefers-reduced-motion: reduce) { scroll-behavior: auto; }
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const Dots = styled.div`
  display: flex;
  gap: 4px;

  /* Six dots + three buttons don't fit on a phone; the peeking next card
     and the buttons are enough there. */
  @media (max-width: 480px) { display: none; }
`;

// 24px hit area around an 8px dot; the active one stretches into a pill.
const Dot = styled.button`
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  background: none;
  cursor: pointer;

  &::before {
    content: "";
    display: block;
    width: 8px;
    height: 8px;
    margin: auto;
    border-radius: 999px;
    background: var(--border-subtle);
    transition: width 0.25s, background 0.25s;
  }
  &[aria-current="true"]::before { width: 20px; background: var(--primary-color); }
  &:focus-visible { outline: 2px solid var(--primary-color); border-radius: 6px; }
`;

const Buttons = styled.div`
  display: flex;
  gap: 0.5rem;
  margin-left: auto;
`;

// Same round button as the calendar's week navigation.
const RoundButton = styled.button`
  width: 44px;
  height: 44px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--white);
  border: 1px solid rgba(0, 96, 150, 0.15);
  color: var(--secondary-darkcolor);
  cursor: pointer;
  transition: background 0.2s, color 0.2s;

  &:hover { background: var(--secondary-darkcolor); color: var(--white); }
  &:focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
`;

const SeeAll = styled(Link)`
  display: table;
  margin: 2.5rem auto 0;
  padding-bottom: 4px;
  color: var(--secondary-darkcolor);
  font-size: 0.9rem;
  font-weight: 600;
  text-decoration: none;
  border-bottom: 1px solid currentColor;

  &:hover { color: var(--primary-color); }
`;

export default function NewsCarousel({ articles }) {
  const t = useTranslations("HomeNews");
  const trackRef = useRef(null);
  const [position, setPosition] = useState(0);
  const [positions, setPositions] = useState(1); // scroll stops: cards - visible + 1
  const [paused, setPaused] = useState(false); // pause button
  const [holding, setHolding] = useState(false); // hover / keyboard focus
  const [reducedMotion, setReducedMotion] = useState(false);

  // Card-to-card distance and the number of scroll stops, from the layout.
  const measure = useCallback(() => {
    const track = trackRef.current;
    const [first, second] = track.children;
    const step = second ? second.offsetLeft - first.offsetLeft : track.clientWidth;
    const visible = Math.max(1, Math.round((track.clientWidth + 1) / step));
    return { track, step, stops: Math.max(1, track.children.length - visible + 1) };
  }, []);

  const goTo = useCallback((i) => {
    const { track, step, stops } = measure();
    track.scrollTo({ left: (((i % stops) + stops) % stops) * step }); // wraps both ways
  }, [measure]);

  useEffect(() => {
    const update = () => setPositions(measure().stops);
    update();
    window.addEventListener("resize", update);
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(query.matches);
    const onChange = (e) => setReducedMotion(e.matches);
    query.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("resize", update);
      query.removeEventListener("change", onChange);
    };
  }, [measure]);

  const autoplay = !paused && !holding && !reducedMotion && positions > 1;
  useEffect(() => {
    if (!autoplay) return;
    const id = setInterval(() => !document.hidden && goTo(position + 1), INTERVAL);
    return () => clearInterval(id);
  }, [autoplay, position, goTo]);

  if (!articles?.length) return null;

  const onScroll = () => {
    const { track, step } = measure();
    setPosition(Math.round(track.scrollLeft / step));
  };

  return (
    <Section aria-labelledby="home-news-title" aria-roledescription={t("carousel")}>
      <Container>
        <Heading>
          <Eyebrow>{t("subtitle")}</Eyebrow>
          <Typography as="h2" type="h2" color="primary" id="home-news-title">
            {t("title")}
          </Typography>
        </Heading>

        <div
          onMouseEnter={() => setHolding(true)}
          onMouseLeave={() => setHolding(false)}
          onFocus={() => setHolding(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHolding(false)}
        >
          {/* Announce changes only when the user drives them (WAI-ARIA carousel pattern). */}
          <Track ref={trackRef} onScroll={onScroll} aria-live={autoplay ? "off" : "polite"}>
            {articles.map((article) => (
              <li key={article._id}>
                <ArticleCard article={article} />
              </li>
            ))}
          </Track>

          <Controls>
            <Dots>
              {positions > 1 &&
                Array.from({ length: positions }, (_, i) => (
                  <Dot
                    key={i}
                    type="button"
                    aria-label={t("goTo", { n: i + 1, total: positions })}
                    aria-current={i === position}
                    onClick={() => goTo(i)}
                  />
                ))}
            </Dots>
            {positions > 1 && (
              <Buttons>
                <RoundButton type="button" aria-label={t("previous")} onClick={() => goTo(position - 1)}>
                  <ChevronLeft size={20} aria-hidden />
                </RoundButton>
                {!reducedMotion && (
                  <RoundButton type="button" aria-label={paused ? t("play") : t("pause")} onClick={() => setPaused(!paused)}>
                    {paused ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
                  </RoundButton>
                )}
                <RoundButton type="button" aria-label={t("next")} onClick={() => goTo(position + 1)}>
                  <ChevronRight size={20} aria-hidden />
                </RoundButton>
              </Buttons>
            )}
          </Controls>
        </div>

        <SeeAll href="/nouveautes">{t("viewAll")}</SeeAll>
      </Container>
    </Section>
  );
}
