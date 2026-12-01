const PLATFORM_HOSTS = new Set(['nexotalento.com', 'www.nexotalento.com', 'nexotalentos.com', 'www.nexotalentos.com', 'localhost']);

export function getPublicProfileSlug(hostname = window.location.hostname): string | null {
  const host = hostname.toLowerCase().split(':')[0];
  if (PLATFORM_HOSTS.has(host) || host.endsWith('.vercel.app')) return null;

  const suffix = host.endsWith('.nexotalentos.com') ? '.nexotalentos.com' : '.nexotalento.com';
  if (!host.endsWith(suffix)) return null;
  const slug = host.slice(0, -suffix.length);
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/u.test(slug) ? slug : null;
}

