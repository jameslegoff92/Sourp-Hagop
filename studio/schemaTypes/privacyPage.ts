import {defineType, defineField, defineArrayMember} from 'sanity'

// Singleton (see structure.js). Linked from the cookie notice and the footer.
export default defineType({
  name: 'privacyPage',
  title: 'Politique de confidentialité',
  type: 'document',
  fields: [
    defineField({name: 'headerImage', title: "Image d'entête", type: 'image', options: {hotspot: true}}),
    defineField({name: 'headerText', title: "Texte d'entête", type: 'localizedString'}),
    defineField({name: 'lastUpdated', title: 'Dernière mise à jour', type: 'date'}),
    defineField({name: 'intro', title: "Texte d'introduction", type: 'localizedText'}),
    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'policySection',
          fields: [
            defineField({name: 'title', title: 'Titre', type: 'localizedString', validation: (r) => r.required()}),
            defineField({name: 'content', title: 'Contenu', type: 'localizedBlock'}),
          ],
          preview: {select: {title: 'title.fr'}},
        }),
      ],
    }),
    defineField({
      name: 'contact',
      title: 'Responsable de la protection des renseignements personnels',
      type: 'object',
      fields: [
        defineField({name: 'title', title: 'Titre de l’encadré', type: 'localizedString'}),
        defineField({name: 'name', title: 'Nom', type: 'string'}),
        defineField({name: 'role', title: 'Fonction', type: 'localizedString'}),
        defineField({name: 'email', title: 'Courriel', type: 'string', validation: (r) => r.email()}),
        defineField({name: 'note', title: 'Note', type: 'localizedText'}),
      ],
    }),
  ],
  preview: {
    prepare: () => ({title: 'Politique de confidentialité'}),
  },
})
