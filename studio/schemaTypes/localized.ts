import { defineType, defineField, defineArrayMember } from 'sanity'

export const localizedString = defineType({
  name: 'localizedString',
  title: 'Texte localisé',
  type: 'object',
  options: { columns: 2 },
  fields: [
    defineField({ name: 'fr', title: 'Français 🇫🇷', type: 'string' }),
    defineField({ name: 'hy', title: 'Հայերէն 🇦🇲', type: 'string' }),
  ],
  preview: {
    select: { title: 'fr' }
  }
})

export const localizedText = defineType({
  name: 'localizedText',
  title: 'Texte long localisé',
  type: 'object',
  fields: [
    defineField({ name: 'fr', title: 'Français 🇫🇷', type: 'text' }),
    defineField({ name: 'hy', title: 'Հայերէն 🇦🇲', type: 'text' }),
  ],
  preview: {
    select: { title: 'fr' }
  }
})

// Block config is the union of every rich-text config already in use across
// the schema - bullet/numbered lists, bold/italic/superscript, a link
// annotation, and Heading 4/5 styles. The heading styles come from
// careerPage/teamPage content authored under main's own pre-existing
// localizedBlock (deployed to production directly, May 2026) - phase 5A's
// original inventory was repo-only and couldn't see that content, so it
// missed them; found and added 2026-09-09 via a direct production-data
// audit. A field that never needed lists, links, or headings simply won't
// use them; this is a capability ceiling, not a requirement. See
// docs/adr/0001-architecture-i18n.md, section 7.
const richBlockMember = defineArrayMember({
  type: 'block',
  styles: [
    { title: 'Normal', value: 'normal' },
    { title: 'Heading 2', value: 'h2' },
    { title: 'Heading 3', value: 'h3' },
    { title: 'Heading 4', value: 'h4' },
    { title: 'Heading 5', value: 'h5' }
  ],
  lists: [
    { title: 'Bullet', value: 'bullet' },
    { title: 'Numbered', value: 'number' }
  ],
  marks: {
    decorators: [
      { title: 'Bold', value: 'strong' },
      { title: 'Italic', value: 'em' },
      { title: 'Superscript', value: 'sup' }
    ],
    annotations: [
      {
        name: 'link',
        type: 'object',
        title: 'Link',
        fields: [
          { name: 'href', type: 'url', title: 'URL', validation: (rule) => rule.uri({ scheme: ['http', 'https', 'mailto', 'tel'] }) }
        ]
      }
    ]
  }
})

export const localizedBlock = defineType({
  name: 'localizedBlock',
  title: 'Contenu riche localisé',
  type: 'object',
  fields: [
    defineField({
      name: 'fr',
      title: 'Français 🇫🇷',
      type: 'array',
      of: [richBlockMember]
    }),
    defineField({
      name: 'hy',
      title: 'Հայերէն 🇦🇲',
      type: 'array',
      of: [richBlockMember]
    }),
  ]
})

// Article body: the same rich text as localizedBlock, plus two media blocks
// placed between paragraphs (a row of captioned images and a video). Media
// is per-locale like the text around it; an empty `hy` body falls back to
// `fr` as a whole (lib/localizedFieldQuery.js#localizedBlock), so editors
// only need to fill the French body.
const captionedImage = defineArrayMember({
  type: 'image',
  options: {hotspot: true},
  fields: [
    defineField({name: 'alt', title: 'Texte alternatif', type: 'string'}),
    defineField({name: 'caption', title: 'Légende', type: 'string'}),
  ],
})

const articleBodyMembers = [
  richBlockMember,
  defineArrayMember({
    name: 'imageRow',
    title: "Rangée d'images",
    type: 'object',
    fields: [
      defineField({
        name: 'images',
        title: 'Images (1 à 3)',
        type: 'array',
        of: [captionedImage],
        validation: (rule) => rule.required().min(1).max(3),
      }),
    ],
    preview: {
      select: {media: 'images.0', caption: 'images.0.caption'},
      prepare: ({media, caption}) => ({title: "Rangée d'images", subtitle: caption, media}),
    },
  }),
  defineArrayMember({
    name: 'videoEmbed',
    title: 'Vidéo (YouTube ou Vimeo)',
    type: 'object',
    fields: [
      defineField({
        name: 'url',
        title: 'Lien de la vidéo',
        type: 'url',
        validation: (rule) =>
          rule.required().custom((url?: string) =>
            !url || /youtu\.?be|vimeo\.com/.test(url) ? true : 'Lien YouTube ou Vimeo seulement'
          ),
      }),
      defineField({name: 'caption', title: 'Légende', type: 'string'}),
    ],
    preview: {
      select: {title: 'caption', subtitle: 'url'},
      prepare: ({title, subtitle}) => ({title: title || 'Vidéo', subtitle}),
    },
  }),
]

export const localizedArticleBody = defineType({
  name: 'localizedArticleBody',
  title: "Corps de l'article localisé",
  type: 'object',
  fields: [
    defineField({name: 'fr', title: 'Français 🇫🇷', type: 'array', of: articleBodyMembers}),
    defineField({name: 'hy', title: 'Հայերէն 🇦🇲', type: 'array', of: articleBodyMembers}),
  ],
})