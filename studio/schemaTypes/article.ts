import {defineType, defineField, defineArrayMember} from 'sanity'

// Values are stable keys; their visible labels (fr/hy) live in the site's
// messages/*.json under News.categories, next to the rest of the UI chrome.
// Adding a category means adding it here AND in both message files.
const CATEGORIES = [
  {title: 'Vie scolaire', value: 'vieScolaire'},
  {title: 'Événements', value: 'evenements'},
  {title: 'Sorties', value: 'sorties'},
  {title: 'Arts et culture', value: 'artsCulture'},
  {title: 'Sports', value: 'sports'},
  {title: 'Communauté', value: 'communaute'},
]

export default defineType({
  name: 'article',
  title: 'Article',
  type: 'document',
  fields: [
    defineField({name: 'title', title: 'Titre', type: 'localizedString', validation: (r) => r.required()}),
    defineField({
      name: 'slug',
      title: 'Adresse (URL)',
      type: 'slug',
      options: {source: (doc: any) => doc.title?.fr, maxLength: 96},
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'publishedAt',
      title: 'Date de publication',
      type: 'date',
      initialValue: () => new Date().toISOString().slice(0, 10),
      validation: (r) => r.required(),
    }),
    defineField({
      name: 'category',
      title: 'Catégorie',
      type: 'string',
      options: {list: CATEGORIES, layout: 'radio', direction: 'horizontal'},
      validation: (r) => r.required(),
    }),
    defineField({name: 'author', title: 'Auteur', type: 'string'}),
    defineField({
      name: 'featured',
      title: 'À la une',
      description: "L'article à la une le plus récent est mis en vedette en haut de la page Nouveautés.",
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'mainImage',
      title: 'Image principale',
      type: 'image',
      options: {hotspot: true},
      fields: [defineField({name: 'alt', title: 'Texte alternatif', type: 'string'})],
    }),
    defineField({
      name: 'excerpt',
      title: 'Résumé',
      description: "Affiché sur les cartes et en chapeau (texte d'ouverture) de l'article.",
      type: 'localizedText',
      validation: (r) => r.required(),
    }),
    defineField({name: 'body', title: "Corps de l'article", type: 'localizedArticleBody'}),
    defineField({
      name: 'gallery',
      title: 'Galerie photos',
      type: 'array',
      options: {layout: 'grid'},
      of: [
        defineArrayMember({
          type: 'image',
          options: {hotspot: true},
          fields: [defineField({name: 'alt', title: 'Texte alternatif', type: 'string'})],
        }),
      ],
    }),
  ],
  orderings: [
    {title: 'Date de publication (récent)', name: 'publishedAtDesc', by: [{field: 'publishedAt', direction: 'desc'}]},
  ],
  preview: {
    select: {title: 'title.fr', date: 'publishedAt', category: 'category', featured: 'featured', media: 'mainImage'},
    prepare: ({title, date, category, featured, media}) => ({
      title: `${featured ? '★ ' : ''}${title || 'Sans titre'}`,
      subtitle: [date, CATEGORIES.find((c) => c.value === category)?.title].filter(Boolean).join(' · '),
      media,
    }),
  },
})
