// Generates responsive srcset for WebP images (-sm.webp 640w, -md.webp 960w, .webp 1376w)
export function getWebpSrcSet(src) {
  if (!src || !src.endsWith('.webp')) return undefined
  const base = src.slice(0, -5)
  return `${base}-sm.webp 640w, ${base}-md.webp 960w, ${src} 1376w`
}
