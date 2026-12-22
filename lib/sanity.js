import { createClient } from '@sanity/client'
import imageUrlBuilder from '@sanity/image-url'
import { runLocalQuery } from './placeholders'

const sanityClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'col2tg5g',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  useCdn: false,
  apiVersion: '2023-05-03',
  ignoreBrowserTokenWarning: true,
  perspective: 'published'
})

// E2E only (see playwright.config.ts): SANITY_FIXTURES=1 swaps Sanity for an
// empty local dataset, so test runs make zero API requests and every page
// shows the placeholder content (lib/placeholders.js) - the same content a
// fresh, unfilled Studio produces in production.
const emptyClient = { fetch: (query, params) => runLocalQuery(query, params, []) }

export const client = process.env.SANITY_FIXTURES === '1' ? emptyClient : sanityClient

const builder = imageUrlBuilder(sanityClient)
export const urlFor = (source) => builder.image(source)
