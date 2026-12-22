// Sized, format-negotiated (WebP/AVIF) URL from Sanity's image CDN - see
// https://www.sanity.io/docs/image-urls. Accepts a URL string or an
// { url, hotspot } object as returned by lib/sanity-queries.js. Kept free of
// @sanity/client so client components can import it without bundling it.
export function sanityImageUrl(image, width) {
  const url = typeof image === "string" ? image : image?.url;
  return url ? `${url}?w=${width}&auto=format&fit=max` : undefined;
}

// Honours the editor's hotspot when the image is cropped with object-fit.
export function hotspotPosition(image) {
  const h = image?.hotspot;
  return h ? `${h.x * 100}% ${h.y * 100}%` : "center";
}
