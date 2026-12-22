import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemaTypes'
import structure, {SINGLETON_TYPES} from './structure'

export default defineConfig({
  name: 'default',
  title: 'Sourp Hagop',

  projectId: process.env.SANITY_STUDIO_PROJECT_ID || 'col2tg5g',
  dataset: process.env.SANITY_STUDIO_DATASET || 'production',

  plugins: [
    structureTool({
      structure: structure,
    }),
    visionTool()
  ],
  schema: {
    types: schemaTypes,
    templates: (templates) => templates.filter(({schemaType}) => !SINGLETON_TYPES.includes(schemaType)),
  },
  document: {
    actions: (actions, {schemaType}) =>
      SINGLETON_TYPES.includes(schemaType)
        ? actions.filter(({action}) => !['duplicate', 'delete', 'unpublish'].includes(action ?? ''))
        : actions,
  },
})
