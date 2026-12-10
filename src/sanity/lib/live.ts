// Querying with "sanityFetch" will keep content automatically updated
// Before using it, import and render "<SanityLive />" in your layout, see
// https://github.com/sanity-io/next-sanity#live-content-api for more information.
import { defineLive, type DefinedFetchType } from "next-sanity/live";
import { client } from './client'

export const { sanityFetch, SanityLive } = defineLive({
  client,
});

// With `cacheComponents: true`, sanityFetch calls cacheTag()/cacheLife() internally,
// which only works inside a 'use cache' boundary. This wrapper is that one shared boundary:
// fetch data in pages via `cachedSanity`, not via `sanityFetch` directly.
export const cachedSanity: DefinedFetchType = async (options) => {
  'use cache'
  return sanityFetch(options)
}
