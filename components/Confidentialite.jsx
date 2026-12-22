"use client";

import styled from "@emotion/styled";
import { CalendarDays } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Header from "./ui/Header";
import Footer from "./ui/Footer";
import HeroTitle from "./display/HeroTitle";
import RichText from "./display/RichText";
import { formatDate } from "@/lib/formatDate";

const Main = styled.main`
  max-width: 820px;
  margin: 0 auto;
  padding: var(--spacing-6) var(--spacing-3) var(--spacing-12);
  font-family: var(--primary-ff);
`;

const Updated = styled.p`
  display: flex;
  align-items: center;
  gap: var(--spacing-1);
  color: var(--text-muted);
  font-size: 0.9rem;
  margin-bottom: var(--spacing-3);
`;

const Intro = styled.p`
  color: var(--text-heading);
  font-size: clamp(1.05rem, 1.6vw, 1.2rem);
  line-height: 1.7;
`;

const Section = styled.section`
  margin-top: var(--spacing-6);

  h2 {
    color: var(--primary-color);
    font-size: clamp(1.3rem, 2.2vw, 1.6rem);
    font-weight: 700;
    margin-bottom: var(--spacing-2);
  }
`;

const ContactCard = styled.aside`
  margin-top: var(--spacing-8);
  padding: var(--spacing-4);
  border-radius: 16px;
  background: var(--secondary-color);
  color: var(--text-heading);
  line-height: 1.7;

  h2 { font-size: 1.25rem; font-weight: 700; margin-bottom: var(--spacing-1-5); }
  a { color: var(--secondary-darkcolor); font-weight: 700; text-decoration: underline; }
  small { display: block; margin-top: var(--spacing-1-5); color: var(--text-body); font-size: 0.85rem; }
`;

export default function Confidentialite({ data }) {
  const t = useTranslations("Privacy");
  const locale = useLocale();
  const { headerImageUrl, headerText, lastUpdated, intro, sections = [], contact } = data ?? {};

  return (
    <>
      <Header imageSrc={headerImageUrl} headerText={<HeroTitle>{headerText}</HeroTitle>} headerTextTop="60%" mobileTop="55%" />
      <Main>
        {lastUpdated && (
          <Updated>
            <CalendarDays size={16} aria-hidden />
            {t("lastUpdated", { date: formatDate(lastUpdated, locale) })}
          </Updated>
        )}
        {intro && <Intro>{intro}</Intro>}

        {sections.map((section) => (
          <Section key={section._key}>
            <h2>{section.title}</h2>
            <RichText value={section.content} />
          </Section>
        ))}

        {contact?.title && (
          <ContactCard>
            <h2>{contact.title}</h2>
            <p>
              <strong>{contact.name}</strong>
              {contact.role && `, ${contact.role}`}
            </p>
            {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
            {contact.note && <small>{contact.note}</small>}
          </ContactCard>
        )}
      </Main>
      <Footer />
    </>
  );
}
