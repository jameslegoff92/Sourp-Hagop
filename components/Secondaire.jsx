"use client";

import Header from "./ui/Header";
import Footer from "./ui/Footer";
import Typography from "./display/Typography";
import Eyebrow from "./display/Eyebrow";
import Badge from "./display/Badge";
import { useState } from "react";
import styled from "@emotion/styled";
import { motion, AnimatePresence } from "framer-motion";

// ═══════════════════════════════════════════════════════════════
// STYLES
// ═══════════════════════════════════════════════════════════════
const TYPE_COLORS = {
  sciences: "#28a745",
  humanities: "#dc3545",
  arts: "#fd7e14",
  math: "#6f42c1",
  languages: "#007bff",
  default: "#007bff",
};

const StyledDiv = styled.div`
  padding: 10px 0 150px;
`;

const Container = styled.div`
  display: flex;
  flex-direction: column;
  gap: 110px;
  margin: 50px auto 0;
  width: 70%;

  @media (max-width: 1300px) {
    width: 85%;
  }

  @media (max-width: 768px) {
    width: 90%;
    gap: 80px;
  }
`;

const SectionHeader = styled.div`
  text-align: center;
  margin-bottom: 2.5rem;
`;

const TitleWrapper = styled(motion.div)`
  margin-top: 1.5rem;
`;

const IntroText = styled(motion.div)`
  max-width: 760px;
  margin: 1.25rem auto 0;
`;

const SubTitle = styled.div`
  margin: 50px 0 20px;
  display: flex;
  align-items: center;
  gap: 15px;

  &::after {
    content: "";
    flex: 1;
    height: 1px;
    background: #e9ecef;
  }
`;

const Split = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 50px;
  align-items: center;

  @media (max-width: 1000px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const ImageBox = styled(motion.div, {
  shouldForwardProp: (prop) => prop !== "bgImage" && prop !== "reverse",
})`
  min-height: 420px;
  height: 100%;
  border-radius: 8px;
  background: url(${(p) => p.bgImage}) center / cover;
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.1);
  order: ${(p) => (p.reverse ? 2 : 0)};

  @media (max-width: 1000px) {
    min-height: 260px;
    order: 0;
  }
`;

const PillarsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); /* 5 pillars on one row from ~1300px */
  gap: 20px;
`;

const PillarCard = styled(motion.div)`
  background: white;
  padding: 25px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border-top: 3px solid var(--primary-color);
`;

const PillarNumber = styled.span`
  display: block;
  font-family: var(--primary-ff), sans-serif;
  font-size: 1.75rem;
  font-weight: 700;
  color: rgba(0, 125, 195, 0.25);
  margin-bottom: 10px;
`;

const HighlightBox = styled(motion.div)`
  background-color: rgba(0, 125, 195, 0.04);
  border-left: 4px solid var(--primary-color);
  padding: 30px;
  border-radius: 0 8px 8px 0;
`;

const CheckList = styled.ul`
  list-style: none;
  padding: 0;
  margin: 20px 0 0;
  display: grid;
  gap: 15px;

  li {
    display: flex;
    gap: 12px;
  }

  li::before {
    content: "✓";
    color: var(--primary-color);
    font-weight: 700;
  }
`;

const CycleRow = styled.div`
  & + & {
    margin-top: 70px;
  }
`;

const CycleBlock = styled(motion.div)`
  background: white;
  padding: 20px 25px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  margin-top: 15px;
`;

const CardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${(p) => p.min || 260}px, 1fr));
  gap: 20px;
`;

const ColorCard = styled(motion.div, {
  shouldForwardProp: (prop) => prop !== "program",
})`
  background: white;
  padding: 25px;
  border-radius: 10px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-left: 4px solid ${(p) => TYPE_COLORS[p.program] || TYPE_COLORS.default};
`;

const Tabs = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 40px;
`;

const Tab = styled("button", {
  shouldForwardProp: (prop) => prop !== "active",
})`
  font-family: var(--primary-ff), sans-serif;
  font-size: 0.9rem;
  font-weight: 600;
  width: 160px;
  padding: 12px 0;
  text-align: center;
  border-radius: 999px;
  border: 2px solid var(--primary-color);
  cursor: pointer;
  transition: all 0.3s ease;
  background: ${(p) => (p.active ? "var(--primary-color)" : "white")};
  color: ${(p) => (p.active ? "white" : "var(--primary-color)")};

  &:hover {
    background: ${(p) => (p.active ? "var(--primary-color)" : "rgba(0, 125, 195, 0.08)")};
  }
`;

const CourseItem = styled(motion.div, {
  shouldForwardProp: (prop) => prop !== "program",
})`
  background: white;
  padding: 20px 25px;
  border-radius: 0 8px 8px 0;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  border-left: 4px solid ${(p) => TYPE_COLORS[p.program] || TYPE_COLORS.default};

  & + & {
    margin-top: 15px;
  }
`;

const CourseHead = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 6px;
`;

const ExamList = styled.div`
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const ExamRow = styled(motion.div)`
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 15px;
  align-items: center;
  padding: 20px 25px;

  & + & {
    border-top: 1px solid #e9ecef;
  }

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const TableNote = styled.div`
  background-color: #f8f9fa;
  padding: 20px;
  border-radius: 8px;
  margin-top: 20px;
  border-left: 4px solid #ffc107;
`;

// ═══════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════
const reveal = (delay = 0, from = { y: 30 }) => ({
  initial: { opacity: 0, ...from },
  whileInView: { opacity: 1, x: 0, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay },
});

function SectionHeading({ eyebrow, title, intro, level = "h2" }) {
  return (
    <SectionHeader>
      <Eyebrow {...reveal(0, { y: -10 })}>{eyebrow}</Eyebrow>
      <TitleWrapper {...reveal(0.1, { y: -20 })}>
        <Typography as={level} type={level} color="primary">
          {title}
        </Typography>
      </TitleWrapper>
      {intro && (
        <IntroText {...reveal(0.2)}>
          <Typography as="p" type="p" color="dark">
            {intro}
          </Typography>
        </IntroText>
      )}
    </SectionHeader>
  );
}

function GroupTitle({ children }) {
  return (
    <SubTitle>
      <Typography as="h3" type="h4" color="primary">
        {children}
      </Typography>
    </SubTitle>
  );
}

// ═══════════════════════════════════════════════════════════════
// PAGE
// ═══════════════════════════════════════════════════════════════
// Content comes from Sanity (getSecondairePage), placeholder text filling any blank field.
export default function Secondaire({ data }) {
  const { approach, structure, options, courses, exams, maquette } = data;
  const [activeCourse, setActiveCourse] = useState(0);
  const courseGroup = courses.groups[activeCourse];

  return (
    <>
      <Header animate={false} imageSrc={data.headerImageUrl} headerText={data.headerText} headerTextTop="70%" />

      <StyledDiv>
        <Container>
          {/* Introduction */}
          <section>
            <SectionHeading eyebrow={data.eyebrow} title={data.pageTitle} level="h1" />
            <motion.div {...reveal(0.2)} style={{ textAlign: "center", maxWidth: 900, margin: "0 auto" }}>
              <Typography as="p" type="h6" color="dark">
                {data.introText}
              </Typography>
            </motion.div>
          </section>

          {/* Notre approche */}
          <section>
            <SectionHeading eyebrow={approach.eyebrow} title={approach.title} intro={approach.intro} />

            <GroupTitle>{approach.pillarsTitle}</GroupTitle>
            <PillarsGrid>
              {approach.pillars.map((pillar, i) => (
                <PillarCard key={i} {...reveal(i * 0.1)}>
                  <PillarNumber>{String(i + 1).padStart(2, "0")}</PillarNumber>
                  <Typography as="h4" type="h5" color="primary" style={{ marginBottom: "10px" }}>
                    {pillar.title}
                  </Typography>
                  <Typography as="p" type="p" color="dark">
                    {pillar.text}
                  </Typography>
                </PillarCard>
              ))}
            </PillarsGrid>

            <GroupTitle>{approach.actionTitle}</GroupTitle>
            <Split>
              <ImageBox bgImage={approach.image} {...reveal(0, { x: -40 })} />
              <HighlightBox {...reveal(0.1, { x: 40 })}>
                <Typography as="p" type="p" color="dark" style={{ fontWeight: 600 }}>
                  {approach.actionIntro}
                </Typography>
                <CheckList>
                  {approach.actions.map((action, i) => (
                    <li key={i}>
                      <Typography as="span" type="p" color="dark">
                        {action}
                      </Typography>
                    </li>
                  ))}
                </CheckList>
              </HighlightBox>
            </Split>
          </section>

          {/* Structure du programme */}
          <section>
            <SectionHeading eyebrow={structure.eyebrow} title={structure.title} />

            {structure.cycles.map((cycle, i) => (
              <CycleRow key={i}>
                <Split>
                  <ImageBox bgImage={cycle.image} reverse={i % 2 === 1} {...reveal(0, { x: i % 2 ? 40 : -40 })} />
                  <motion.div {...reveal(0.1)}>
                    <Badge>{cycle.grades}</Badge>
                    <Typography as="h3" type="h3" color="primary" style={{ margin: "10px 0" }}>
                      {cycle.name}
                    </Typography>
                    {cycle.intro && (
                      <Typography as="p" type="p" color="dark">
                        {cycle.intro}
                      </Typography>
                    )}
                    {cycle.blocks?.map((block, j) => (
                      <CycleBlock key={j} {...reveal(0.15 + j * 0.1)}>
                        <Typography as="h4" type="h5" color="primary" style={{ marginBottom: "8px" }}>
                          {block.title}
                        </Typography>
                        <Typography as="p" type="p" color="dark">
                          {block.text}
                        </Typography>
                        {block.tags?.length > 0 && (
                          <div style={{ marginTop: "12px" }}>
                            {block.tags.map((tag, k) => (
                              <Badge key={k}>{tag}</Badge>
                            ))}
                          </div>
                        )}
                      </CycleBlock>
                    ))}
                  </motion.div>
                </Split>
              </CycleRow>
            ))}
          </section>

          {/* Parcours 5e secondaire */}
          <section>
            <SectionHeading eyebrow={options.eyebrow} title={options.title} intro={options.intro} />
            <CardGrid min={300}>
              {options.items.map((option, i) => (
                <ColorCard key={i} program={option.type} {...reveal(i * 0.15)}>
                  <Typography as="h3" type="h5" color="primary" style={{ marginBottom: "15px" }}>
                    {option.title}
                  </Typography>
                  <Typography as="p" type="p" color="dark" style={{ marginBottom: "10px" }}>
                    {option.description}
                  </Typography>
                  <Typography as="p" type="p" color="secondaryDark" style={{ fontStyle: "italic" }}>
                    {option.target}
                  </Typography>
                </ColorCard>
              ))}
            </CardGrid>
          </section>

          {/* Nos cours */}
          <section>
            <SectionHeading eyebrow={courses.eyebrow} title={courses.title} />

            <Tabs>
              {courses.groups.map((group, i) => (
                <Tab key={i} active={i === activeCourse} onClick={() => setActiveCourse(i)}>
                  {group.label}
                </Tab>
              ))}
            </Tabs>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCourse}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.35 }}
              >
                <Split>
                  <ImageBox bgImage={courseGroup.image} />
                  <div>
                    <Typography as="h3" type="h4" color="primary" style={{ marginBottom: "20px" }}>
                      {courseGroup.title}
                    </Typography>
                    {courseGroup.intro && (
                      <Typography as="p" type="p" color="dark" style={{ marginBottom: "25px" }}>
                        {courseGroup.intro}
                      </Typography>
                    )}
                    {courseGroup.items?.map((course, i) => (
                      <CourseItem key={i} program={course.type}>
                        <CourseHead>
                          <Typography as="h4" type="h5" color="primary">
                            {course.subject}
                          </Typography>
                          {course.levels && <Badge style={{ margin: 0 }}>{course.levels}</Badge>}
                        </CourseHead>
                        <Typography as="p" type="p" color="dark">
                          {course.description}
                        </Typography>
                      </CourseItem>
                    ))}
                  </div>
                </Split>
              </motion.div>
            </AnimatePresence>
          </section>

          {/* Examens ministériels */}
          <section>
            <SectionHeading eyebrow={exams.eyebrow} title={exams.title} intro={exams.intro} />
            <ExamList>
              {exams.items.map((exam, i) => (
                <ExamRow key={i} {...reveal(i * 0.08, { x: -20 })}>
                  <div>
                    <Typography as="h4" type="h5" color="primary">
                      {exam.subject}
                    </Typography>
                    {exam.competency && (
                      <Typography as="p" type="p" color="secondaryDark" style={{ marginTop: "4px" }}>
                        {exam.competency}
                      </Typography>
                    )}
                    {exam.tags?.length > 0 && (
                      <div style={{ marginTop: "8px" }}>
                        {exam.tags.map((tag, k) => (
                          <Badge key={k}>{tag}</Badge>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    {exam.levels?.map((level, j) => (
                      <Badge key={j}>{level}</Badge>
                    ))}
                  </div>
                </ExamRow>
              ))}
            </ExamList>
          </section>

          {/* Grille-matières */}
          <HighlightBox {...reveal()}>
            <SectionHeading eyebrow={maquette.eyebrow} title={maquette.title} level="h3" />
            <Typography as="p" type="p" color="dark" style={{ textAlign: "center" }}>
              {maquette.content}
            </Typography>
            <TableNote>
              <Typography as="p" type="p" color="dark">
                📊 {maquette.note}
              </Typography>
            </TableNote>
          </HighlightBox>
        </Container>
      </StyledDiv>
      <Footer />
    </>
  );
}