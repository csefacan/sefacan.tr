/**
 * Cloudflare Pages Middleware
 * Dahili dokümantasyon, bilgi bankası ham dosyası, gizli dosyalar ve eski yedeklerin
 * canlı web sitesinden doğrudan (veya URL-encoded bypass ile) okunmasını engeller (404).
 */
const BLOCKED_EXACT = new Set(['/agents.md', '/readme.md']);
const BLOCKED_PREFIXES = ['/backups', '/knowledge', '/functions', '/.', '/_'];

export async function onRequest(context) {
  const { pathname } = new URL(context.request.url);

  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return new Response('Bad Request', { status: 400 });
  }

  // Çoklu slash'ları ve sondaki slash'ı normalize et (//backups/ -> /backups)
  const normalized = decoded.replace(/\/+/g, '/').replace(/\/$/, '').toLowerCase() || '/';

  const isBlocked =
    BLOCKED_EXACT.has(normalized) ||
    BLOCKED_PREFIXES.some((prefix) => normalized === prefix || normalized.startsWith(prefix + '/') || normalized.startsWith(prefix));

  if (isBlocked) {
    return new Response('Not Found', {
      status: 404,
      headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' }
    });
  }

  return context.next();
}
