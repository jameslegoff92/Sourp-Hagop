import { defineType, defineField, defineArrayMember } from 'sanity'

// Mirrors components/Secondaire.jsx section by section. Any field left empty
// shows placeholder text on the site (lib/placeholderContent.js) until filled.
// headerImage / headerText / introText keep their pre-redesign names so the
// existing document's values carry over.

const str = (name: string, title: string) => defineField({ name, title, type: 'localizedString' })
const txt = (name: string, title: string) => defineField({ name, title, type: 'localizedText' })
const img = (name = 'image', title = 'Image') => defineField({ name, title, type: 'image', options: { hotspot: true } })
const list = (name: string, title: string, fields: ReturnType<typeof defineField>[]) =>
  defineField({
    name,
    title,
    type: 'array',
    of: [defineArrayMember({
      type: 'object',
      fields,
      preview: {
        select: { title: `${fields[0].name}.fr`, media: 'image' },
        prepare: ({ title, media }) => ({ title: title || 'Sans titre', media }),
      },
    })],
  })
const tags = defineField({ name: 'tags', title: 'Étiquettes (ex. SN, CST)', type: 'array', of: [{ type: 'string' }], options: { layout: 'tags' } })
const colorType = (choices: [string, string][]) =>
  defineField({
    name: 'type',
    title: 'Couleur de la bordure',
    type: 'string',
    options: { list: choices.map(([value, title]) => ({ value, title })) },
    initialValue: 'default',
  })
const heading = [str('eyebrow', 'Surtitre'), str('title', 'Titre')]
const section = (name: string, title: string, fields: ReturnType<typeof defineField>[]) =>
  defineField({ name, title, type: 'object', group: name, options: { collapsible: false }, fields })

export default defineType({
  name: 'secondaire',
  title: 'Programme Secondaire',
  type: 'document',
  groups: [
    { name: 'intro', title: 'En-tête et introduction', default: true },
    { name: 'approach', title: 'Approche' },
    { name: 'structure', title: 'Cycles' },
    { name: 'options', title: 'Parcours 5e' },
    { name: 'courses', title: 'Cours' },
    { name: 'exams', title: 'Examens' },
    { name: 'maquette', title: 'Grille-matières' },
  ],
  fields: [
    { ...img('headerImage', "Image d'en-tête"), group: 'intro' },
    { ...str('headerText', "Titre de l'en-tête"), group: 'intro' },
    { ...str('eyebrow', 'Surtitre'), group: 'intro' },
    { ...str('pageTitle', 'Titre de la page'), group: 'intro' },
    { ...txt('introText', "Texte d'introduction"), group: 'intro' },

    section('approach', 'Notre approche', [
      ...heading,
      txt('intro', 'Introduction'),
      str('pillarsTitle', 'Titre des piliers'),
      list('pillars', 'Piliers', [str('title', 'Titre'), txt('text', 'Texte')]),
      str('actionTitle', "Titre « L'approche en action »"),
      img(),
      txt('actionIntro', 'Phrase d’introduction de la liste'),
      defineField({ name: 'actions', title: 'Exemples (liste à cocher)', type: 'array', of: [{ type: 'localizedString' }] }),
    ]),

    section('structure', 'Structure du programme', [
      ...heading,
      list('cycles', 'Cycles', [
        str('name', 'Nom du cycle'),
        str('grades', 'Niveaux'),
        img(),
        txt('intro', 'Introduction (facultatif)'),
        list('blocks', 'Blocs', [str('title', 'Titre'), txt('text', 'Texte'), tags]),
      ]),
    ]),

    section('options', 'Parcours en 5e secondaire', [
      ...heading,
      txt('intro', 'Introduction'),
      list('items', 'Options', [
        str('title', 'Titre'),
        txt('description', 'Description'),
        str('target', 'Public cible'),
        colorType([['sciences', 'Sciences (vert)'], ['humanities', 'Sciences humaines (rouge)'], ['arts', 'Arts (orange)'], ['default', 'Défaut (bleu)']]),
      ]),
    ]),

    section('courses', 'Nos cours', [
      ...heading,
      list('groups', 'Onglets', [
        str('label', "Libellé de l'onglet"),
        str('title', 'Titre'),
        txt('intro', 'Introduction (facultatif)'),
        img(),
        list('items', 'Cours', [
          str('subject', 'Matière'),
          str('levels', 'Niveaux (facultatif)'),
          txt('description', 'Description'),
          colorType([['languages', 'Langues (bleu)'], ['sciences', 'Sciences (vert)'], ['math', 'Mathématiques (violet)'], ['arts', 'Arts (orange)'], ['default', 'Défaut (bleu)']]),
        ]),
      ]),
    ]),

    section('exams', 'Examens ministériels', [
      ...heading,
      txt('intro', 'Introduction'),
      list('items', 'Examens', [
        str('subject', 'Matière'),
        str('competency', 'Compétence (facultatif)'),
        defineField({ name: 'levels', title: 'Niveaux', type: 'array', of: [{ type: 'localizedString' }] }),
        tags,
      ]),
    ]),

    section('maquette', 'Grille-matières', [...heading, txt('content', 'Texte'), str('note', 'Note')]),
  ],
  preview: { prepare: () => ({ title: 'Programme éducatif au secondaire' }) },
})
