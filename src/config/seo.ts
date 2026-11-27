export const CANONICAL_ORIGIN = 'https://bomberomadridcue.bastelar.com';
export const CANONICAL_URL = `${CANONICAL_ORIGIN}/`;

export const AMAZON_AFFILIATE_TAG = 'bastelar-21';

/**
 * Construye o normaliza cualquier enlace hacia Amazon España forzando
 * exclusivamente el dominio https://www.amazon.es y el parámetro tag=bastelar-21.
 */
export function buildAmazonAffiliateUrl(searchQueryOrUrl: string): string {
  const trimmed = searchQueryOrUrl.trim();
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    try {
      const parsed = new URL(trimmed);
      const amazonUrl = new URL('https://www.amazon.es');
      amazonUrl.pathname = parsed.pathname || '/s';
      parsed.searchParams.forEach((value, key) => {
        if (key.toLowerCase() !== 'tag') {
          amazonUrl.searchParams.set(key, value);
        }
      });
      amazonUrl.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
      return amazonUrl.toString();
    } catch {
      // Fallback seguro a búsqueda en amazon.es si la URL no es válida
    }
  }

  const url = new URL('https://www.amazon.es/s');
  url.searchParams.set('k', trimmed);
  url.searchParams.set('tag', AMAZON_AFFILIATE_TAG);
  return url.toString();
}
