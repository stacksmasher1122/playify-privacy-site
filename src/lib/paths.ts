/**
 * Base path helper for GitHub Pages subpath deployments.
 * NEXT_PUBLIC_BASE_PATH is injected at build time (e.g. "/playify").
 */
export function getBasePath(): string {
  const raw = (process.env.NEXT_PUBLIC_BASE_PATH ?? '').trim();
  if (!raw || raw === '/') return '';
  const withLeading = raw.startsWith('/') ? raw : `/${raw}`;
  return withLeading.replace(/\/+$/, '');
}

/**
 * Prefix a root-relative asset path with the configured basePath.
 */
export function withBasePath(path: string): string {
  const base = getBasePath();
  if (!path) return base || '/';
  if (/^https?:\/\//i.test(path) || path.startsWith('data:')) {
    return path;
  }
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}
