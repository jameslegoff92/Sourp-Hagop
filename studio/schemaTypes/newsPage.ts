import {defineType, defineField} from 'sanity'

// Singleton (see structure.js): the listing page's own copy. The articles
// themselves are separate `article` documents.
export default defineType({
  name: 'newsPage',
  title: 'Nouveautés',
  type: 'document',
  fields: [
    defineField({name: 'headerImage', title: "Image d'entête", type: 'image', options: {hotspot: true}}),
    defineField({name: 'headerText', title: "Texte d'entête", type: 'localizedString'}),
    defineField({name: 'eyebrow', title: 'Surtitre (ex. « La vie à l’école »)', type: 'localizedString'}),
    defineField({name: 'intro', title: "Texte d'introduction", type: 'localizedText'}),
  ],
  preview: {
    prepare: () => ({title: 'Nouveautés'}),
  },
})
