import { client } from './sanity'
import { runLocalQuery, fillBlanks } from './placeholders'
import { localizedString, localizedText, localizedBlock, localizedStringArray } from './localizedFieldQuery'

// Alert Banner
export async function getAlertBanner(locale) {
  return client.fetch(
    `*[_type == "alertBanner" && isActive == true][0]{
      type,
      "title": ${localizedString('title')},
      "message": ${localizedText('message')},
      "link": {
        "text": ${localizedString('link.text')},
        "url": link.url
      },
      startDate,
      endDate
    }`,
    { locale },
    { next: { revalidate: 60 } }
  )
}

// Home Page
export async function getHomePage(locale) {
  return client.fetch(
    `*[_type == "homePage"][0] {
      heroVideo{ asset->{ url } },
      introSection { "title": ${localizedString('title')}, "content": ${localizedText('content')} },
      valuesSection {
        values[] {
          _id,
          "title": ${localizedString('title')},
          "text": ${localizedText('text')},
          "imageUrl": image.asset->url
        }
      },
      strengthsSection {
        sectionTitle,
        strengths[] {
          _id,
          "title": ${localizedString('title')},
          "text": ${localizedText('text')},
          "imageUrl": image.asset->url
        }
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// History Page
export async function getHistoryPage(locale) {
  return client.fetch(
    `*[_type == "historyPage"][0] {
      pageHeader { "headerImageUrl": headerImage.asset->url },
      timelineEvents[] | order(displayOrder asc) {
        _id,
        date,
        "title": ${localizedString('title')},
        "description": ${localizedText('description')},
        "imageUrl": image.asset->url,
        displayOrder
      },
      timelineSettings {
        progressBarColor,
        circleColor,
        dateTextColor
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Team Page
export async function getTeamPage(locale) {
  return client.fetch(
    `*[_type == "teamPage"][0] {
      headerImage {
        asset->{
          url
        }
      },
      "headerText": ${localizedString('headerText')},
      "introText": ${localizedText('introText')},
      categories[] {
        "title": ${localizedString('title')},
        staff[] {
          "name": ${localizedString('name')},
          "title": ${localizedString('title')},
          "imageUrl": image.asset->url
        }
      },
      "messageText": ${localizedBlock('messageText')},
      "joinUsText": ${localizedBlock('joinUsText')}
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Administration
export async function getAdministrationPage(locale) {
  return client.fetch(
    `*[_type == "administrationPage"][0]{
      pageHeader{
        "headerImageUrl": headerImage.asset->url,
        "headerText": ${localizedString('headerText')},
      },
      roleSection{
        "title": ${localizedString('title')},
        "content": ${localizedText('content')}
      },
      members[]{
        "name": ${localizedString('name')},
        "title": ${localizedString('title')},
        "imageUrl": image.asset->url
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Projet Educatif
export async function getProjetEducatifPage(locale) {
  return client.fetch(
    `*[_type == "projetEducatifPage"][0]{
      pageHeader{
        "headerImageUrl": headerImage.asset->url,
        "headerText": ${localizedString('headerText')}
      },
      missionSection{
        "title": ${localizedString('title')},
        "text": ${localizedText('text')}
      },
      visionSection{
        "title": ${localizedString('title')},
        "introText": ${localizedText('introText')},
        items[]{
          "imageUrl": image.asset->url,
          "label": ${localizedString('label')},
          "text": ${localizedText('text')}
        }
      },
      engagementsSection{
        "title": ${localizedString('title')},
        items[]{
          "title": ${localizedString('title')},
          "text": ${localizedText('text')},
          iconSize,
          "iconUrl": icon.asset->url
        }
      },
      orientationsSection{
        "title": ${localizedString('title')},
        "introText": ${localizedText('introText')},
        items[]{
          "text": ${localizedText('text')}
        }
      },
      sloganSection{
        "label": ${localizedString('label')},
        "line1": ${localizedString('line1')},
        "line2": ${localizedString('line2')}
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Comité des Parents Page
export async function getComiteParentsPage(locale) {
  return client.fetch(
    `*[_type == "comiteParentsPage"][0]{
      "pageTitle": ${localizedString('pageTitle')},
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      sections[]{
        "title": ${localizedString('title')},
        "content": ${localizedText('content')},
        "imageUrl": image.asset->url,
        imagePosition
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Anciens Page
export async function getAnciensPage(locale) {
  return client.fetch(
    `*[_type == "anciensPage"][0]{
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      "mainTitle": ${localizedString('mainTitle')},
      "mainContent": ${localizedText('mainContent')},
      "missionTitle": ${localizedString('missionTitle')},
      "missionContent": ${localizedText('missionContent')},
      galleryImages[]{
        "url": asset->url
      },
      "callToActionTitle": ${localizedString('callToActionTitle')},
      "callToActionTextPart1": ${localizedString('callToActionTextPart1')},
      "formLinkText": ${localizedString('formLinkText')},
      formLink,
      "callToActionTextPart2": ${localizedString('callToActionTextPart2')},
      socialMedia{
        facebook,
        instagram,
        linkedin
      },
      "backgroundLogoUrl": backgroundLogo.asset->url
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Protecteur National Page
export async function getProtecteurNationalPage(locale) {
  return client.fetch(
    `*[_type == "protecteurNationalPage"][0]{
      pageHeader{
        "headerImageUrl": headerImage.asset->url,
        "headerText": ${localizedString('headerText')}
      },
      "mainTitle": ${localizedString('mainTitle')},
      "introText": ${localizedText('introText')},
      infoSections[]{
        "title": ${localizedString('title')},
        "content": ${localizedBlock('content')}
      },
      "stepsTitle": ${localizedString('stepsTitle')},
      "stepsIntro": ${localizedBlock('stepsIntro')},
      etapes[]{
        stepNumber,
        "title": ${localizedString('title')},
        paragraphs[]{
          "text": ${localizedBlock('text')}
        },
        contactPerson{
          "name": ${localizedString('name')},
          "role": ${localizedString('role')},
          email
        }
      },
      formButton{
        "text": ${localizedString('text')},
        link
      },
      "processImageUrl": processImage.asset->url,
      additionalSections[]{
        "title": ${localizedBlock('title')},
        paragraphs[]{
          "text": ${localizedBlock('text')},
          isHighlighted
        }
      },
      contactInfo{
        formUrl,
        phone,
        email
      },
      "footnote": ${localizedBlock('footnote')}
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Prescolaire Page
export async function getPrescolairePage(locale) {
  return client.fetch(
    `*[_type == "prescolaire"][0]{
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      "introText": ${localizedText('introText')},
      "activitiesTitle": ${localizedString('activitiesTitle')},
      "activitiesDescription": ${localizedText('activitiesDescription')},
      activities[] { "iconUrl": icon.asset->url, "title": ${localizedString('title')} },
      "coursesTitle": ${localizedString('coursesTitle')},
      "coursesDescription": ${localizedText('coursesDescription')},
      specializedCourses[] { "iconUrl": icon.asset->url, "title": ${localizedString('title')}, "hours": ${localizedString('hours')}, color },
      "evaluationTitle": ${localizedString('evaluationTitle')},
      "evaluationDescription": ${localizedText('evaluationDescription')},
      grades[] { letter, "description": ${localizedString('description')} },
      "competenciesTitle": ${localizedString('competenciesTitle')},
      "competenciesSubtitle": ${localizedString('competenciesSubtitle')},
      competencies[] { number, "title": ${localizedString('title')}, "items": ${localizedStringArray('items')} },
      "scheduleTitle": ${localizedString('scheduleTitle')},
      "scheduleDescription": ${localizedText('scheduleDescription')},
      scheduleItems[] { time, "label": ${localizedString('label')}, type },
      "contactTitle": ${localizedString('contactTitle')},
      "contactDescription": ${localizedString('contactDescription')}
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Primaire Page
export async function getPrimairePage(locale) {
  return client.fetch(
    `*[_type == "primaire"][0]{
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      "introText": ${localizedText('introText')},
      cycles[] {
        "name": ${localizedString('name')},
        "grades": ${localizedString('grades')},
        "description": ${localizedText('description')},
        "imageUrl": image.asset->url
      },
      languages[] {
        "language": ${localizedString('language')},
        type,
        "description": ${localizedText('description')},
        "imageUrl": image.asset->url
      },
      "enrichmentTitle": ${localizedString('enrichmentTitle')},
      "enrichmentContent": ${localizedBlock('enrichmentContent')},
      "subjectAreasTitle": ${localizedString('subjectAreasTitle')},
      "subjectAreasText": ${localizedText('subjectAreasText')},
      "subjectAreas": ${localizedStringArray('subjectAreas')},
      "artsTitle": ${localizedString('artsTitle')},
      "artsContent": ${localizedBlock('artsContent')},
      "maquetteTitle": ${localizedString('maquetteTitle')},
      "maquetteContent": ${localizedBlock('maquetteContent')},
      horaireTitle
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Secondaire Page - same shape as components/Secondaire.jsx renders. Every
// localized field is listed by name through loc() to keep the query short.
const loc = (...fields) => fields.map((f) => `"${f}": ${localizedString(f)}`).join(', ')

export async function getSecondairePage(locale) {
  return fetchWithPlaceholders(
    `*[_type == "secondaire"][0]{
      "headerImageUrl": headerImage.asset->url,
      ${loc('headerText', 'eyebrow', 'pageTitle', 'introText')},
      approach{
        ${loc('eyebrow', 'title', 'intro', 'pillarsTitle', 'actionTitle', 'actionIntro')},
        "image": image.asset->url,
        pillars[]{ ${loc('title', 'text')} },
        "actions": ${localizedStringArray('actions')}
      },
      structure{
        ${loc('eyebrow', 'title')},
        cycles[]{ ${loc('name', 'grades', 'intro')}, "image": image.asset->url, blocks[]{ ${loc('title', 'text')}, tags } }
      },
      options{ ${loc('eyebrow', 'title', 'intro')}, items[]{ ${loc('title', 'description', 'target')}, type } },
      courses{
        ${loc('eyebrow', 'title')},
        groups[]{ ${loc('label', 'title', 'intro')}, "image": image.asset->url, items[]{ ${loc('subject', 'levels', 'description')}, type } }
      },
      exams{ ${loc('eyebrow', 'title', 'intro')}, items[]{ ${loc('subject', 'competency')}, "levels": ${localizedStringArray('levels')}, tags } },
      maquette{ ${loc('eyebrow', 'title', 'content', 'note')} }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Career Page
export async function getCareerPage(locale) {
  return client.fetch(
    `*[_type=="careerPage"][0]{
      "headerImage": headerImage{ asset->{ url } },
      "headerText": ${localizedString('headerText')},
      "introText": ${localizedBlock('introText')},
      "applicationNote": ${localizedString('applicationNote')},
      jobs[isVisible != false] {
        _key,
        "title": ${localizedString('title')},
        level,
        type,
        location,
        deadline,
        postsAvailable,
        "shortDescription": ${localizedBlock('shortDescription')},
        sections[] {
          _key,
          sectionType,
          "customTitle": ${localizedString('customTitle')},
          "content": ${localizedBlock('content')}
        },
        "image": image{ asset->{ url } }
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Uniform Page
export async function getUniformePage(locale) {
  return client.fetch(
    `*[_type == "uniformPage"][0] {
      headerImage{asset->{url}},
      headerText,
      "title": ${localizedString('title')},
      "introText": ${localizedText('introText')},
      partner {
        name,
        "logoUrl": logo.asset->url,
        website,
        phone,
        email
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Student Council Page
export async function getStudentCouncilPage(locale) {
  return client.fetch(
    `*[_type == "studentCouncilPage"][0] {
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      "introTitle": ${localizedString('introTitle')},
      "introText": ${localizedText('introText')},
      images[] { "url": asset->url }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Aigle Page
export async function getAiglePage(locale) {
  return client.fetch(
    `*[_type == "aiglePage"][0] {
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      "introTitle": ${localizedString('introTitle')},
      "introText": ${localizedText('introText')},
      images[] { "url": asset->url }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Trips Page
export async function getTripsPage(locale) {
  return client.fetch(
    `*[_type == "tripsPage"][0] {
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      "introTitle": ${localizedString('introTitle')},
      "introText": ${localizedText('introText')},
      images[] { "url": asset->url }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Soutien Page
export async function getSoutienPage(locale) {
  return client.fetch(
    `*[_type == "soutienPage"][0]{
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      "mainTitle": ${localizedString('mainTitle')},
      "introText": ${localizedText('introText')},
      accordionItems[]{
        "title": ${localizedString('title')},
        "content": ${localizedText('content')}
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Agora Page
export async function getAgoraPage(locale) {
  return client.fetch(
    `*[_type == "agoraPage"][0]{
      "headerVideoUrl": headerVideo.asset->url,
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      "mainTitle": ${localizedString('mainTitle')},
      "introText": ${localizedText('introText')},
      "menuCallToAction": ${localizedString('menuCallToAction')},
      "dessertNotePrimaire": ${localizedText('dessertNotePrimaire')},
      "dessertNoteSecondaire": ${localizedText('dessertNoteSecondaire')},
      "primaireWeeks": primaireWeeks[] | order(weekNumber asc) {
        weekNumber,
        "meals": meals[]{
          day,
          "description": ${localizedString('description')},
          "imageUrl": image.asset->url
        }
      },
      "secondaireWeeks": secondaireWeeks[] | order(weekNumber asc) {
        weekNumber,
        "meals": meals[]{
          day,
          "description": ${localizedString('description')},
          "imageUrl": image.asset->url
        }
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Jardin Littéraire Page
export async function getJardinLitterairePage(locale) {
  return client.fetch(
    `*[_type == "jardinLitterairePage"][0] {
      heroVideo{ asset->{ url } },
      "headerText": ${localizedString('headerText')},
      "introTitle": ${localizedString('introTitle')},
      "introText": ${localizedText('introText')},
      images[] { "url": asset->url }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Créalab Page
export async function getCrealabPage(locale) {
  return client.fetch(
    `*[_type == "crealabPage"][0] {
      heroVideo{ asset->{ url } },
      "headerText": ${localizedString('headerText')},
      "introTitle": ${localizedString('introTitle')},
      "introText": ${localizedText('introText')},
      images[] { "url": asset->url },
      imageLayout,
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Service de Garde Page
export async function getServiceDeGardePage(locale) {
  return client.fetch(
    `*[_type == "serviceDeGardePage"][0]{
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      sections[]{
        sectionType,
        "title": ${localizedString('title')},
        "content": ${localizedText('content')},
        "imageUrl": image.asset->url,
        imagePosition,
        pricingItems[]{
          price,
          "description": ${localizedString('description')}
        },
        "pricingNote": ${localizedText('pricingNote')},
        processSteps[]{
          stepNumber,
          "stepContent": ${localizedText('stepContent')}
        },
        contactInfo{
          email,
          phone
        }
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

export async function getTransportPage(locale) {
  return client.fetch(
    `*[_type == "transportPage"][0] {
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      "mapTitle": ${localizedString('mapTitle')},
      "introText": ${localizedText('introText')},
      "contactTitle": ${localizedString('contactTitle')},
      "contactName": ${localizedString('contactName')},
      contactPhone,
      contactExtension
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Library Page
/* export async function getLibraryPage() {
  return client.fetch(
    `*[_type == "libraryPage"][0] {
      "headerImageUrl": headerImage.asset->url,
      headerText,
      introTitle,
      introText,
      images[] { "url": asset->url }
    }`,
    {},
    { next: { revalidate: 10 } }
  )
} */

export async function getLibraryPage() {
  return client.fetch(
    `*[_type == "libraryPage"][0]{
      headerImage,
      headerText,
      introText
    }`
  )
}

// Rental spaces page
export async function getRentalSpacesPage(locale) {
  return client.fetch(
    `*[_type == "rentalSpacesPage"][0] {
      "headerText": ${localizedString('headerText')},
      "headerImageUrl": headerImage.asset->url,
        "introText": ${localizedText('introText')},
        spaces[] {
        "title": ${localizedString('title')},
        "description": ${localizedText('description')},
        "imageUrl": image.asset->url,
        images[] { "url": asset->url },
        details[] { "label": ${localizedString('label')}, "value": ${localizedString('value')} }
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Pourquoi Sourp Hagop Page
export async function getPourquoiPage(locale) {
  return client.fetch(
    `*[_type == "pourquoiPage"][0]{
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      popupEnabled,
      "popupTitle": ${localizedString('popupTitle')},
      "popupText": ${localizedText('popupText')},
      "popupDateStart": ${localizedString('popupDateStart')},
      "popupDateEnd": ${localizedString('popupDateEnd')},
      popupButtonLink,
      "introText": ${localizedText('introText')},
      sections[] {
        "title": ${localizedString('title')},
        "description": ${localizedText('description')},
        "imageUrl": image.asset->url,
        imagePosition
      },
      "footerText": ${localizedText('footerText')},
      "footerDateStart": ${localizedString('footerDateStart')},
      "footerDateEnd": ${localizedString('footerDateEnd')},
      "footerLinkText": ${localizedString('footerLinkText')},
      footerLink
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Admissions Page
export async function getAdmissionsPage(locale) {
  return client.fetch(
    `*[_type == "admissionsPage"][0] {
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      "prescolairePrimaire": {
        "title": ${localizedString('prescolairePrimaireTitle')},
        "subtitle": ${localizedString('prescolairePrimaireSubtitle')},
        "text": ${localizedText('prescolairePrimaireText')},
        "buttonText": ${localizedString('prescolairePrimaireButtonText')},
        "link": prescolairePrimaireLink
      },
      "secondaire": {
        "title": ${localizedString('secondaireTitle')},
        "subtitle": ${localizedString('secondaireSubtitle')},
        "text": ${localizedText('secondaireText')},
        "buttonText": ${localizedString('secondaireButtonText')},
        "link": secondaireLink
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Tuition Fees Page
export async function getTuitionFeesPage(locale) {
  return client.fetch(
    `*[_type == "tuitionFeesPage"][0] {
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      "introText": ${localizedText('introText')},
      "tableTitle": ${localizedString('tableTitle')},
      "prescolaireLabel": ${localizedString('prescolaireLabel')},
      "primaireLabel": ${localizedString('primaireLabel')},
      "secondaireLabel": ${localizedString('secondaireLabel')},
      fees[] {
        "category": ${localizedString('category')},
        prescolaire,
        primaire,
        secondaire,
        rowType
      }
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}

// Calendar Page
export async function getCalendarPage(locale) {
  return client.fetch(
    `*[_type == "calendarPage"][0]{
      "pageTitle": ${localizedString('pageTitle')},
      "headerText": ${localizedString('headerText')},
      "headerImageUrl": headerImage.asset->url,
    }`,
    { locale },
    { next: { revalidate: 10 } }
  )
}


// ─── Nouveautés & privacy ────────────────────────────────────────────────
// These revalidate every 60s rather than the 10s used above: news and legal
// copy don't need near-real-time updates, and each revalidation is a billed
// API request (the client runs with useCdn: false).
const REVALIDATE_EDITORIAL = { next: { revalidate: 60 } }

// For pages that show placeholder lorem ipsum until editors fill them in
// Sanity (lib/placeholders.js): same query, any blank field gets the default.
async function fetchWithPlaceholders(query, params, options) {
  const [live, placeholder] = await Promise.all([client.fetch(query, params, options), runLocalQuery(query, params)])
  return fillBlanks(live, placeholder)
}

// Image fields come back as { url, hotspot, alt } - components size them via
// lib/sanityImage.js instead of downloading the full-resolution original.
const image = (field) => `${field}{ "url": asset->url, hotspot, alt }`

// Everything an article card needs, shared by the listing and by the
// previous/next links on an article page. Media flags drive the card badges.
const articleCard = `
  _id,
  "slug": slug.current,
  "title": ${localizedString('title')},
  "excerpt": ${localizedText('excerpt')},
  category,
  publishedAt,
  featured,
  "image": ${image('mainImage')},
  "hasVideo": defined(body.fr[_type == "videoEmbed"][0]),
  "hasGallery": defined(gallery[0])
`
const PUBLISHED_ARTICLES = `_type == "article" && defined(slug.current) && defined(publishedAt)`

// Nouveautés: page copy + every article's card fields in ONE request.
// Filtering, search and "load more" then run client-side over this list, so
// visitor interactions never hit Sanity. Bodies aren't fetched here.
export async function getNewsPage(locale) {
  return fetchWithPlaceholders(
    `{
      "page": *[_type == "newsPage"][0]{
        "headerImageUrl": headerImage.asset->url,
        "headerText": ${localizedString('headerText')},
        "eyebrow": ${localizedString('eyebrow')},
        "intro": ${localizedText('intro')}
      },
      "articles": *[${PUBLISHED_ARTICLES}] | order(publishedAt desc, _createdAt desc){ ${articleCard} }
    }`,
    { locale },
    REVALIDATE_EDITORIAL
  )
}

// Homepage carousel: the 6 latest article cards (placeholder ones while
// Sanity has no published article - same rule as the listing).
export async function getLatestArticles(locale) {
  return fetchWithPlaceholders(
    `*[${PUBLISHED_ARTICLES}] | order(publishedAt desc, _createdAt desc)[0...6]{ ${articleCard} }`,
    { locale },
    REVALIDATE_EDITORIAL
  )
}

// One article + its neighbours (by publication date) in a single request.
// Placeholder articles are all-or-nothing: they exist only while Sanity has
// no published article at all, so their URLs disappear with the first real one.
export async function getArticle(slug, locale) {
  const query = `{
    "hasArticles": defined(*[${PUBLISHED_ARTICLES}][0]._id),
    "article": *[${PUBLISHED_ARTICLES} && slug.current == $slug][0]{
        ${articleCard},
        author,
        "body": ${localizedBlock('body')}[]{
          ...,
          _type == "imageRow" => { images[]{ "url": asset->url, hotspot, alt, caption } }
        },
        "gallery": gallery[]{ "url": asset->url, hotspot, alt },
        "previous": *[${PUBLISHED_ARTICLES} && publishedAt < ^.publishedAt] | order(publishedAt desc)[0]{ "slug": slug.current, "title": ${localizedString('title')} },
        "next": *[${PUBLISHED_ARTICLES} && publishedAt > ^.publishedAt] | order(publishedAt asc)[0]{ "slug": slug.current, "title": ${localizedString('title')} }
      }
  }`
  const params = { slug, locale }
  const live = await client.fetch(query, params, REVALIDATE_EDITORIAL)
  return (live.hasArticles ? live : await runLocalQuery(query, params)).article
}

// Privacy policy (linked from the cookie notice and the footer)
export async function getPrivacyPage(locale) {
  return fetchWithPlaceholders(
    `*[_type == "privacyPage"][0]{
      "headerImageUrl": headerImage.asset->url,
      "headerText": ${localizedString('headerText')},
      lastUpdated,
      "intro": ${localizedText('intro')},
      sections[]{ _key, "title": ${localizedString('title')}, "content": ${localizedBlock('content')} },
      contact{
        "title": ${localizedString('title')},
        name,
        "role": ${localizedString('role')},
        email,
        "note": ${localizedText('note')}
      }
    }`,
    { locale },
    REVALIDATE_EDITORIAL
  )
}
