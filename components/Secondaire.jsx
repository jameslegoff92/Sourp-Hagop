"use client";

import Header from "./ui/Header";
import Footer from "./ui/Footer";
import Typography from "./display/Typography";
import { useState } from "react";
import styled from "@emotion/styled";
import { motion, AnimatePresence } from "framer-motion";

// ═══════════════════════════════════════════════════════════════
// STATIC CONTENT (to be moved to Sanity)
// ═══════════════════════════════════════════════════════════════
const img = (seed, w = 1200, h = 800) => `https://picsum.photos/seed/${seed}/${w}/${h}`;

const content = {
  headerImage: img("sh-secondaire-header", 1920, 1080),
  headerText: "PROGRAMME ÉDUCATIF AU SECONDAIRE",
  pageTitle: "PROGRAMME ÉDUCATIF AU SECONDAIRE",
  intro:
    "Au secondaire, notre enseignement s’adapte aux rythmes de développement et aux besoins spécifiques de chaque adolescent. Notre approche pédagogique est évolutive : elle accompagne l’élève de cycle en cycle pour favoriser une autonomie croissante et une maîtrise solide de la communication.",

  approach: {
    eyebrow: "Notre approche",
    title: "Notre approche pédagogique",
    intro:
      "Nous privilégions une pédagogie active et diversifiée qui place l’élève au cœur de son parcours. Nos programmes intègrent les meilleures pratiques actuelles pour stimuler l’engagement et la réussite de chacun.",
    image: img("sh-approche"),
    pillarsTitle: "Nos piliers d’apprentissage",
    pillars: [
      { title: "Résolution de problèmes et projets", text: "Développer l’esprit critique, l’analyse et la créativité à travers des défis concrets." },
      { title: "Enseignement explicite", text: "Un accompagnement structuré, allant du modelage à la pratique autonome, pour bâtir des bases solides." },
      { title: "Pédagogie différenciée", text: "Des méthodes et des outils ajustés pour répondre aux rythmes et aux talents de chaque élève." },
      { title: "Collaboration", text: "Le travail d’équipe pour apprendre à confronter ses idées et co-construire des solutions." },
      { title: "Développement de l’autonomie", text: "Soutenir l’élève dans l’organisation de son travail pour renforcer sa confiance." },
    ],
    actionTitle: "L’approche en action",
    actionIntro: "Pour concrétiser ces principes, nos élèves sont régulièrement amenés à :",
    actions: [
      "Résoudre des problèmes mathématiques complexes en structurant leur pensée et leur démarche.",
      "Entreprendre une démarche expérimentale rigoureuse en science et technologie pour tester des hypothèses.",
      "Réfléchir à des questions d’éthique ou à des enjeux de société pour affiner leur jugement critique.",
      "Relever des arguments pertinents et des preuves pour appuyer leurs écrits et convaincre leur auditoire.",
      "Collaborer à la réalisation d’un projet créatif ou technique, de la planification à la production finale.",
      "Analyser des sources historiques pour comprendre les causes et les conséquences d’un événement.",
    ],
  },

  structure: {
    eyebrow: "Structure du programme",
    title: "Les deux cycles du secondaire",
    cycles: [
      {
        name: "1er cycle",
        grades: "1re et 2e secondaire",
        image: img("sh-cycle1"),
        intro:
          "En 1re et 2e secondaire, nos élèves sont répartis selon deux profils, tout en suivant le même programme académique.",
        blocks: [
          {
            title: "Groupes réguliers",
            text: "Nos élèves bénéficient d’une heure supplémentaire de cours en français et en mathématiques afin de les accompagner dans leurs apprentissages et de renforcer les bases nécessaires au développement de leurs compétences. De plus, certains choix de romans sont différenciés selon le profil des élèves.",
          },
          {
            title: "Groupes enrichis",
            text: "Nos élèves des groupes enrichis ont un cours supplémentaire à leur horaire. Avec la robotique, les élèves sont initiés à la conception, à la construction et à la programmation de robots, développant ainsi leur raisonnement logique, leur créativité et leur esprit de résolution de problèmes.",
          },
        ],
      },
      {
        name: "2e cycle",
        grades: "3e à 5e secondaire",
        image: img("sh-cycle2"),
        blocks: [
          {
            title: "3e secondaire",
            text: "Marquée par le retour aux groupes mixtes, la 3e secondaire constitue une année charnière dans le parcours de nos élèves et vise à ancrer les acquis pour bien amorcer le 2e cycle.",
          },
          {
            title: "4e et 5e secondaire",
            text: "En 4e et 5e secondaire, nos élèves suivent le cours de mathématiques selon la séquence correspondant à leur profil. Les séquences offertes sont Sciences naturelles (SN) et Culture, société et technique (CST).",
            tags: ["SN", "CST"],
          },
        ],
      },
    ],
  },

  options: {
    eyebrow: "Parcours disponibles",
    title: "En 5e secondaire",
    intro: "En 5e secondaire, nous proposons deux choix d’options qui tiennent compte du profil de nos élèves :",
    items: [
      {
        title: "Programme Sciences",
        description: "Cours de chimie et physique pour les élèves de 5e secondaire",
        target: "Élèves orientés vers les sciences",
        type: "sciences",
      },
      {
        title: "Programme Sciences humaines",
        description: "Histoire du 20e siècle et cours de sensibilisation à l’entrepreneuriat",
        target: "Élèves orientés vers les sciences humaines",
        type: "humanities",
      },
    ],
  },

  courses: {
    eyebrow: "Nos cours",
    title: "Un curriculum riche et diversifié",
    groups: [
      {
        label: "Enrichi",
        title: "Curriculum enrichi",
        intro: "Notre curriculum prévoit des cours enrichis qui répondent aux besoins spécifiques de nos élèves :",
        image: img("sh-cours-enrichi"),
        items: [
          { subject: "Anglais enrichi", levels: "Tous les niveaux", description: "Adapté au niveau avancé de nos élèves", type: "languages" },
          { subject: "Sciences enrichies", levels: "4e secondaire", description: "Sciences et technologies de l’environnement (STE)", type: "sciences" },
          { subject: "Mathématiques enrichies", levels: "4e et 5e secondaire", description: "Séquence Sciences naturelles (SN)", type: "math" },
        ],
      },
      {
        label: "Artistique",
        title: "Curriculum artistique",
        image: img("sh-cours-arts"),
        items: [
          { subject: "Arts plastiques", levels: "1re à 4e secondaire", description: "Formation artistique complète", type: "arts" },
          { subject: "Art dramatique", levels: "5e secondaire", description: "Pour les finissants", type: "arts" },
        ],
      },
      {
        label: "Langues",
        title: "Apprentissage des langues",
        image: img("sh-cours-langues"),
        items: [
          {
            subject: "Français",
            description: "Au cœur de nos pratiques pédagogiques avec enrichissement du vocabulaire, stratégies de lecture et expression orale.",
            type: "languages",
          },
          {
            subject: "Anglais",
            description: "Maîtrise approfondie de la langue seconde à travers diverses activités communicatives.",
            type: "languages",
          },
          {
            subject: "Arménien",
            description: "Communication orale, compréhension de textes et productions écrites avec transmission culturelle.",
            type: "languages",
          },
        ],
      },
    ],
  },

  exams: {
    eyebrow: "Examens ministériels",
    title: "Préparés pour réussir",
    intro:
      "Notre équipe enseignante accompagne les élèves tout au long de l’année afin d’assurer leur réussite aux examens du ministère. Que ce soit par des exercices ciblés ou des simulations officielles, tous nos élèves bénéficient d’une préparation optimale pour aborder ces épreuves avec confiance.",
    items: [
      { subject: "Français, langue d’enseignement", competency: "Compétence Écrire des textes variés", levels: ["2e secondaire", "5e secondaire"] },
      {
        subject: "Mathématiques",
        competency: "Compétence Déployer un raisonnement mathématique",
        levels: ["4e secondaire"],
        tags: ["SN", "CST"],
      },
      { subject: "Histoire du Québec et du Canada", levels: ["4e secondaire"] },
      { subject: "Science et technologie", competency: "Volet théorique", levels: ["4e secondaire"] },
      {
        subject: "Anglais, langue seconde, programme enrichi",
        competency: "Compétences Réinvestir sa compréhension des textes et Écrire et produire des textes",
        levels: ["5e secondaire"],
      },
    ],
  },

  maquette: {
    eyebrow: "Grille-matières",
    title: "Maquette de cours au secondaire",
    content:
      "La grille-horaire du secondaire est conçue pour offrir une formation complète et équilibrée, incluant les cours obligatoires du ministère et nos cours enrichis.",
    note: "Grille-horaire détaillée et répartition des cours disponibles sur demande",
  },
};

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

const Eyebrow = styled(motion.span)`
  display: inline-block;
  font-family: var(--primary-ff), sans-serif;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.2em;
  text-transform: uppercase;
  color: #007dc3;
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
    background: #007dc3;
  }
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
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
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

const Badge = styled.span`
  display: inline-block;
  padding: 4px 12px;
  border-radius: 999px;
  background: rgba(0, 125, 195, 0.1);
  color: #007dc3;
  font-size: 0.8rem;
  font-weight: 600;
  margin: 0 6px 6px 0;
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
export default function Secondaire() {
  const { approach, structure, options, courses, exams, maquette } = content;
  const [activeCourse, setActiveCourse] = useState(0);
  const courseGroup = courses.groups[activeCourse];

  return (
    <>
      <Header animate={false} imageSrc={content.headerImage} headerText={content.headerText} headerTextTop="70%" />

      <StyledDiv>
        <Container>
          {/* Introduction */}
          <section>
            <SectionHeading eyebrow="Secondaire" title={content.pageTitle} level="h1" />
            <motion.div {...reveal(0.2)} style={{ textAlign: "center", maxWidth: 900, margin: "0 auto" }}>
              <Typography as="p" type="h6" color="dark">
                {content.intro}
              </Typography>
            </motion.div>
          </section>

          {/* Notre approche */}
          <section>
            <SectionHeading eyebrow={approach.eyebrow} title={approach.title} intro={approach.intro} />

            <GroupTitle>{approach.pillarsTitle}</GroupTitle>
            <PillarsGrid>
              {approach.pillars.map((pillar, i) => (
                <PillarCard key={pillar.title} {...reveal(i * 0.1)}>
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
              <CycleRow key={cycle.name}>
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
                    {cycle.blocks.map((block, j) => (
                      <CycleBlock key={block.title} {...reveal(0.15 + j * 0.1)}>
                        <Typography as="h4" type="h5" color="primary" style={{ marginBottom: "8px" }}>
                          {block.title}
                        </Typography>
                        <Typography as="p" type="p" color="dark">
                          {block.text}
                        </Typography>
                        {block.tags && (
                          <div style={{ marginTop: "12px" }}>
                            {block.tags.map((tag) => (
                              <Badge key={tag}>{tag}</Badge>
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
                <ColorCard key={option.title} program={option.type} {...reveal(i * 0.15)}>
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
                <Tab key={group.label} active={i === activeCourse} onClick={() => setActiveCourse(i)}>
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
                    {courseGroup.items.map((course) => (
                      <CourseItem key={course.subject} program={course.type}>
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
                <ExamRow key={exam.subject} {...reveal(i * 0.08, { x: -20 })}>
                  <div>
                    <Typography as="h4" type="h5" color="primary">
                      {exam.subject}
                    </Typography>
                    {exam.competency && (
                      <Typography as="p" type="p" color="secondaryDark" style={{ marginTop: "4px" }}>
                        {exam.competency}
                      </Typography>
                    )}
                    {exam.tags && (
                      <div style={{ marginTop: "8px" }}>
                        {exam.tags.map((tag) => (
                          <Badge key={tag}>{tag}</Badge>
                        ))}
                      </div>
                    )}
                  </div>
                  <div>
                    {exam.levels.map((level) => (
                      <Badge key={level}>{level}</Badge>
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