const PLATFORM_HOSTS = new Set([
  'nexotalento.com',
  'www.nexotalento.com',
  'nexotalentos.com',
  'www.nexotalentos.com',
  'localhost',
]);

export const RESERVED_PLATFORM_ROUTES = new Set([
  'servicios',
  'por-que-elegirnos',
  'testimonios',
  'seleccion-de-personal',
  'proceso',
  'contacto',
  'vacantes',
  'jobhunting',
  'crear-perfil',
  'guia-salarial',
  'calculadora-roi',
  'agentes-ia',
  'ats-ia',
  'admin',
  'blog',
  'perfil',
  'api',
  'assets',
]);

const SLUG_REGEX = /^[a-z0-9]+(?:[-_][a-z0-9]+)*$/iu;

export function getPublicProfileSlug(
  hostname = window.location.hostname,
  pathname = window.location.pathname,
): string | null {
  const normalizedPath = pathname.split('#')[0].split('?')[0];

  // 1. Explicit /perfil/<slug> format
  const explicitRoute = normalizedPath.match(/^\/perfil\/([a-z0-9]+(?:[-_][a-z0-9]+)*)\/?$/iu);
  if (explicitRoute) {
    return explicitRoute[1].toLowerCase();
  }

  // 2. Direct root-level recruiter/talent link: nexotalento.com/nombre_recluta
  const rootRoute = normalizedPath.match(/^\/([a-z0-9]+(?:[-_][a-z0-9]+)*)\/?$/iu);
  if (rootRoute) {
    const candidateSlug = rootRoute[1].toLowerCase();
    if (!RESERVED_PLATFORM_ROUTES.has(candidateSlug) && !candidateSlug.includes('.')) {
      return candidateSlug;
    }
  }

  // 3. Subdomain format: <slug>.nexotalento.com
  const host = hostname.toLowerCase().split(':')[0];
  if (PLATFORM_HOSTS.has(host) || host.endsWith('.vercel.app')) return null;

  const suffix = host.endsWith('.nexotalentos.com') ? '.nexotalentos.com' : '.nexotalento.com';
  if (!host.endsWith(suffix)) return null;
  const slug = host.slice(0, -suffix.length);
  return SLUG_REGEX.test(slug) ? slug.toLowerCase() : null;
}
