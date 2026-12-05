// Tutte le immagini delle Persona (gioco, scheda finale, Compendium) passano SOLO
// dal proxy immagini di DuckDuckGo: il browser non contatta mai gli host originali
// (wiki e siti di fan) né altri proxy. Se il proxy non risponde si mostra
// "image unavailable". La CSP in vercel.json ammette solo questo host per le immagini.
export const IMAGE_PROXY_ORIGIN = "https://proxy.duckduckgo.com";

export function proxiedImageUrl(originalUrl: string): string {
  return `${IMAGE_PROXY_ORIGIN}/iu/?u=${encodeURIComponent(originalUrl)}`;
}
