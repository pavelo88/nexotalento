import { jsPDF } from 'jspdf';

type RGB = readonly [number, number, number];

export type PdfAccentTheme = 'navy' | 'emerald' | 'charcoal' | 'terracotta';

interface ThemePalette {
  primary: RGB;
  accent: RGB;
  headerBg: RGB;
  sidebarBg: RGB;
  photoRing: RGB;
}

export interface ProfileContact {
  location?: string;
  phone?: string;
  email?: string;
  website?: string;
  linkedin?: string;
}

export interface ProfileLink {
  label: string;
  url: string;
}

export interface ProfileEducation {
  title: string;
  institution?: string;
  period?: string;
  details?: string;
}

export interface ProfileExperience {
  role: string;
  company?: string;
  period?: string;
  description?: string;
  bullets?: string[];
}

export interface ProfileReference {
  name: string;
  role?: string;
  organization?: string;
  contact?: string;
}

export interface GenericProfile {
  name: string;
  title?: string;
  summary?: string;
  contact?: ProfileContact;
  photo?: string | Blob;
  specialties?: string[];
  education?: ProfileEducation[];
  experience?: ProfileExperience[];
  references?: ProfileReference[];
  links?: ProfileLink[];
}

/** Modelo compatible con el editor de perfil; se normaliza al modelo genérico. */
export interface ProfilePdfData {
  name: string;
  email?: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  headline?: string;
  summary?: string;
  experience?: string;
  education?: string;
  skills?: string;
  references?: string | ProfileReference[];
  photoDataUrl?: string | null;
}

export interface ProfilePdfOptions {
  fileName?: string;
  accentTheme?: PdfAccentTheme;
}

const NEUTRALS: Record<'slate' | 'muted' | 'white' | 'rule', RGB> = {
  slate: [36, 49, 66],
  muted: [91, 110, 133],
  white: [255, 255, 255],
  rule: [203, 213, 225],
};

const THEMES: Record<PdfAccentTheme, ThemePalette> = {
  navy: {
    primary: [31, 59, 98],
    accent: [31, 59, 98],
    headerBg: [202, 216, 233],
    sidebarBg: [234, 242, 253],
    photoRing: [31, 59, 98],
  },
  emerald: {
    primary: [16, 86, 66],
    accent: [13, 110, 84],
    headerBg: [204, 232, 222],
    sidebarBg: [236, 247, 243],
    photoRing: [13, 110, 84],
  },
  charcoal: {
    primary: [31, 41, 55],
    accent: [55, 65, 81],
    headerBg: [214, 219, 226],
    sidebarBg: [241, 243, 246],
    photoRing: [55, 65, 81],
  },
  terracotta: {
    primary: [142, 58, 38],
    accent: [168, 70, 46],
    headerBg: [238, 214, 206],
    sidebarBg: [250, 241, 238],
    photoRing: [168, 70, 46],
  },
};

const PAGE_WIDTH = 612;
const PAGE_HEIGHT = 792;
const SIDEBAR_WIDTH = 190;
const HEADER_HEIGHT = 164;
const MAIN_X = SIDEBAR_WIDTH + 30;
const MAIN_WIDTH = PAGE_WIDTH - MAIN_X - 42;
const BODY_SIZE = 8.7;
const BODY_LINE = 12;

function clean(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function safeFileName(name: string): string {
  const base = clean(name).replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
  return `${base || 'perfil-profesional'}.pdf`;
}

function resolveTheme(accentTheme?: PdfAccentTheme): ThemePalette {
  return (accentTheme && THEMES[accentTheme]) || THEMES.navy;
}

function isRemoteHttpUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}

async function fetchImageBlob(source: string): Promise<Blob> {
  if (isRemoteHttpUrl(source)) {
    const proxyUrl = `/api/image-proxy?url=${encodeURIComponent(source)}`;
    const proxied = await fetch(proxyUrl);
    if (proxied.ok) return proxied.blob();
  }
  const direct = await fetch(source);
  if (!direct.ok) throw new Error(`No se pudo cargar la foto (${direct.status})`);
  return direct.blob();
}

async function toDataUrl(source: string | Blob): Promise<string> {
  const blob = typeof source === 'string'
    ? source.startsWith('data:')
      ? undefined
      : await fetchImageBlob(source)
    : source;

  const rawDataUrl = blob
    ? await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(reader.error ?? new Error('No se pudo leer la foto'));
        reader.readAsDataURL(blob);
      })
    : String(source);

  return new Promise((resolve, reject) => {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.onload = () => {
      const natW = image.naturalWidth || image.width;
      const natH = image.naturalHeight || image.height;
      const crop = Math.min(natW, natH);
      const outSize = Math.min(crop, 420);
      const canvas = document.createElement('canvas');
      canvas.width = outSize;
      canvas.height = outSize;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.beginPath();
        ctx.arc(outSize / 2, outSize / 2, outSize / 2, 0, Math.PI * 2);
        ctx.closePath();
        ctx.clip();
        const sx = (natW - crop) / 2;
        const sy = (natH - crop) / 2;
        ctx.drawImage(image, sx, sy, crop, crop, 0, 0, outSize, outSize);
      }
      try {
        resolve(canvas.toDataURL('image/png'));
      } catch (error) {
        reject(error);
      }
    };
    image.onerror = () => reject(new Error('No se pudo convertir la foto a un formato compatible'));
    image.src = rawDataUrl;
  });
}

function linesFor(doc: jsPDF, value: string, width: number, maxLines: number): string[] {
  const lines = doc.splitTextToSize(clean(value) || '—', width) as string[];
  if (lines.length <= maxLines) return lines;
  const shortened = lines.slice(0, maxLines);
  shortened[maxLines - 1] = `${shortened[maxLines - 1].replace(/[.,;:!?\s]+$/u, '')}…`;
  return shortened;
}

function textBlock(
  doc: jsPDF,
  value: string,
  x: number,
  y: number,
  width: number,
  options: {
    size?: number;
    color?: RGB;
    style?: 'normal' | 'bold';
    line?: number;
    maxLines?: number;
    align?: 'left' | 'center' | 'right' | 'justify';
    url?: string;
  } = {},
): number {
  const size = options.size ?? BODY_SIZE;
  const line = options.line ?? BODY_LINE;
  const color = options.color ?? NEUTRALS.slate;
  const align = options.align ?? 'left';

  doc.setFont('helvetica', options.style ?? 'normal');
  doc.setFontSize(size);
  doc.setTextColor(...color);
  const lines = linesFor(doc, value, width, options.maxLines ?? 14);
  const textX = align === 'center' ? x + width / 2 : x;

  if (align === 'justify') {
    lines.forEach((lineText, index) => {
      const lineY = y + index * line;
      const words = lineText.trim().split(/\s+/u);
      const isLastLine = index === lines.length - 1;
      if (isLastLine || words.length < 2) {
        doc.text(lineText, x, lineY, { lineHeightFactor: line / size });
        return;
      }
      const wordsWidth = words.reduce((total, word) => total + doc.getTextWidth(word), 0);
      const gap = (width - wordsWidth) / (words.length - 1);
      let cursor = x;
      words.forEach((word) => {
        doc.text(word, cursor, lineY, { lineHeightFactor: line / size });
        cursor += doc.getTextWidth(word) + gap;
      });
    });
  } else {
    doc.text(lines, textX, y, { align, lineHeightFactor: line / size });
  }

  if (options.url) {
    lines.forEach((lineText, index) => {
      const lineWidth = Math.min(width, doc.getTextWidth(lineText));
      const lineX = align === 'center' ? textX - lineWidth / 2 : textX;
      doc.link(lineX, y - size + index * line, lineWidth, line, { url: options.url });
    });
  }

  return y + lines.length * line;
}

function sectionTitle(doc: jsPDF, title: string, x: number, y: number, theme: ThemePalette): number {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...theme.primary);
  doc.text(title.toUpperCase(), x, y);
  doc.setDrawColor(...theme.primary);
  doc.setLineWidth(1.3);
  doc.line(x, y + 7, x + 28, y + 7);
  return y + 24;
}

function sidebarTitle(doc: jsPDF, title: string, y: number, theme: ThemePalette): void {
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...theme.accent);
  doc.text(title.toUpperCase(), 20, y);
  doc.setDrawColor(...theme.accent);
  doc.setLineWidth(1.1);
  doc.line(20, y + 5, SIDEBAR_WIDTH - 20, y + 5);
}

function contactUrl(type: 'phone' | 'email', value: string): string | undefined {
  if (type === 'email') return `mailto:${value}`;
  const digits = value.replace(/[^\d+]/gu, '');
  return digits ? `https://wa.me/${digits.replace(/^\+/u, '')}` : undefined;
}

function normalizeLinkedin(raw?: string): ProfileLink | undefined {
  const value = clean(raw);
  if (!value) return undefined;
  const url = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  const label = value.replace(/^https?:\/\/(www\.)?/i, '').replace(/\/+$/u, '');
  return { label, url };
}

function isLegacyProfile(profile: GenericProfile | ProfilePdfData): profile is ProfilePdfData {
  return (
    'headline' in profile
    || 'photoDataUrl' in profile
    || 'phone' in profile
    || 'location' in profile
    || 'linkedin' in profile
    || typeof profile.experience === 'string'
  );
}

function cleanBulletItem(item: string): string {
  return item.replace(/^[\s•·\-–—]+/u, '').trim();
}

function parseReferencesString(raw: string): ProfileReference[] {
  return raw
    .split(/[•\n]/u)
    .map(cleanBulletItem)
    .filter(Boolean)
    .map((item) => {
      const [name, ...rest] = item.split(/[—–-]/u);
      return { name: clean(name), role: clean(rest.join(' — ')) };
    })
    .filter((ref) => ref.name);
}

function normalizeProfile(profile: GenericProfile | ProfilePdfData): GenericProfile {
  if (!isLegacyProfile(profile)) return profile;

  const rawSkills = clean(profile.skills);
  const specialties = rawSkills
    ? rawSkills
        .split(/[•\n]/u)
        .flatMap((chunk) => (chunk.includes(',') && !rawSkills.includes('•') ? chunk.split(',') : [chunk]))
        .map(cleanBulletItem)
        .filter(Boolean)
    : [];

  const rawEducation = clean(profile.education);
  const [eduPart, embeddedRefPart] = rawEducation.split(/\bREFERENCIAS\b/iu);
  const education = eduPart
    ? eduPart.split(/[•\n]/u).map(cleanBulletItem).filter(Boolean).map((title) => ({ title }))
    : [];

  let references: ProfileReference[] = [];
  if (Array.isArray(profile.references)) {
    references = profile.references.filter((r) => clean(r.name));
  } else if (typeof profile.references === 'string' && clean(profile.references)) {
    references = parseReferencesString(profile.references);
  } else if (embeddedRefPart) {
    references = parseReferencesString(embeddedRefPart);
  }

  const rawExp = clean(profile.experience);
  const cleanedExp = rawExp.replace(/^.*?\bEXPERIENCIA RELEVANTE\b\s*/iu, '').trim();
  const expRegex = /([A-ZÁÉÍÓÚÑ][A-Za-zÁÉÍÓÚÑáéíóúñ\s.,&/-]{3,75})\|\s*(\d{4}(?:\s*[–-]\s*(?:\d{4}|Actualidad|Presente))?)\s*/gu;
  const matches = [...cleanedExp.matchAll(expRegex)];
  const experience: ProfileExperience[] = matches.length
    ? matches.map((m, idx) => {
        const startDesc = (m.index ?? 0) + m[0].length;
        const endDesc = idx + 1 < matches.length ? (matches[idx + 1].index ?? cleanedExp.length) : cleanedExp.length;
        return {
          role: clean(m[1]),
          period: clean(m[2]),
          description: clean(cleanedExp.slice(startDesc, endDesc)),
        };
      })
    : cleanedExp
      ? [{ role: 'Experiencia profesional', description: cleanedExp }]
      : [];

  const linkedinLink = normalizeLinkedin(profile.linkedin);

  return {
    name: profile.name,
    title: profile.headline,
    summary: profile.summary,
    contact: {
      location: clean(profile.location) || undefined,
      phone: clean(profile.phone) || undefined,
      email: clean(profile.email) || undefined,
      linkedin: clean(profile.linkedin) || undefined,
    },
    photo: profile.photoDataUrl ?? undefined,
    specialties,
    education,
    experience,
    references,
    links: linkedinLink ? [linkedinLink] : [],
  };
}

function splitHeaderName(doc: jsPDF, rawName: string, width: number): string[] {
  const normalized = (clean(rawName) || 'PERFIL PROFESIONAL').toUpperCase();
  const words = normalized.split(/\s+/u).filter(Boolean);
  if (words.length === 4) {
    return [`${words[0]} ${words[1]}`, `${words[2]} ${words[3]}`];
  }
  return linesFor(doc, normalized, width, 2);
}

function drawSidebar(
  doc: jsPDF,
  profile: GenericProfile,
  theme: ThemePalette,
  photoDataUrl?: string,
): void {
  doc.setFillColor(...NEUTRALS.white);
  doc.rect(0, 0, PAGE_WIDTH, PAGE_HEIGHT, 'F');
  doc.setFillColor(...theme.sidebarBg);
  doc.rect(0, HEADER_HEIGHT, SIDEBAR_WIDTH, PAGE_HEIGHT - HEADER_HEIGHT, 'F');
  doc.setFillColor(...theme.headerBg);
  doc.rect(0, 0, PAGE_WIDTH, HEADER_HEIGHT, 'F');

  const photoSize = 104;
  const photoX = (SIDEBAR_WIDTH - photoSize) / 2;
  const photoY = 30;
  const centerX = photoX + photoSize / 2;
  const centerY = photoY + photoSize / 2;

  if (photoDataUrl) {
    doc.addImage(photoDataUrl, 'PNG', photoX, photoY, photoSize, photoSize);
  } else {
    doc.setFillColor(...theme.sidebarBg);
    doc.circle(centerX, centerY, photoSize / 2, 'F');
  }
  doc.setDrawColor(...theme.photoRing);
  doc.setLineWidth(3.5);
  doc.circle(centerX, centerY, photoSize / 2 + 1.5, 'S');

  let y = 195;
  sidebarTitle(doc, 'Contacto directo', y, theme);
  y += 21;

  const contact = profile.contact ?? {};
  const linkedinFromContact = normalizeLinkedin(contact.linkedin);
  const existingLinks = (profile.links ?? []).filter((link) => clean(link.label) && clean(link.url));
  const hasLinkedinInLinks = existingLinks.some((l) => /linkedin/i.test(l.url) || /linkedin/i.test(l.label));

  const contactItems: Array<{ value: string; url?: string; size?: number }> = [
    { value: clean(contact.location) },
    { value: clean(contact.phone), url: contact.phone ? contactUrl('phone', contact.phone) : undefined },
    { value: clean(contact.email), url: contact.email ? contactUrl('email', contact.email) : undefined, size: 7.6 },
    ...(contact.website ? [{ value: clean(contact.website), url: clean(contact.website), size: 7.4 }] : []),
    ...(!hasLinkedinInLinks && linkedinFromContact ? [{ value: linkedinFromContact.label, url: linkedinFromContact.url, size: 6.8 }] : []),
    ...existingLinks.map((link) => ({ value: clean(link.label), url: clean(link.url), size: 6.8 })),
  ].filter((item) => item.value);

  contactItems.slice(0, 6).forEach((item) => {
    y = textBlock(doc, item.value, 20, y, SIDEBAR_WIDTH - 38, {
      size: item.size ?? 8,
      color: NEUTRALS.slate,
      line: 11,
      maxLines: 2,
      url: item.url,
    });
    y += 2;
  });

  y = Math.max(y + 16, 268);
  sidebarTitle(doc, 'Especialidades', y, theme);
  y += 21;
  (profile.specialties ?? []).filter(Boolean).slice(0, 10).forEach((specialty) => {
    y = textBlock(doc, `• ${specialty}`, 20, y, SIDEBAR_WIDTH - 38, {
      size: 7.8,
      color: NEUTRALS.slate,
      line: 12.2,
      maxLines: 2,
    });
  });

  y = Math.max(y + 16, 435);
  sidebarTitle(doc, 'Formación', y, theme);
  y += 21;
  (profile.education ?? []).slice(0, 4).forEach((education) => {
    const heading = [education.title, education.institution].filter(Boolean).join(' · ');
    y = textBlock(doc, `• ${heading}`, 20, y, SIDEBAR_WIDTH - 38, {
      size: 7.8,
      color: NEUTRALS.slate,
      line: 10.8,
      maxLines: 4,
    });
    const detail = [education.period, education.details].filter(Boolean).join(' · ');
    if (detail) {
      y = textBlock(doc, detail, 27, y + 1, SIDEBAR_WIDTH - 45, {
        size: 7.1,
        color: NEUTRALS.muted,
        line: 9.2,
        maxLines: 2,
      });
    }
    y += 5;
  });

  const references = (profile.references ?? []).filter((ref) => clean(ref.name));
  if (references.length > 0 && y < PAGE_HEIGHT - 55) {
    y += 12;
    sidebarTitle(doc, 'Referencias', y, theme);
    y += 20;
    references.slice(0, 3).forEach((reference) => {
      if (y > PAGE_HEIGHT - 20) return;
      const heading = [reference.name, reference.role].filter(Boolean).join(' — ');
      y = textBlock(doc, `• ${heading}`, 20, y, SIDEBAR_WIDTH - 38, {
        size: 7.1,
        color: NEUTRALS.slate,
        line: 9.5,
        maxLines: 3,
      });
      const detail = [reference.organization, reference.contact].filter(Boolean).join(' · ');
      if (detail) {
        y = textBlock(doc, detail, 27, y + 1, SIDEBAR_WIDTH - 45, {
          size: 6.9,
          color: NEUTRALS.muted,
          line: 9,
          maxLines: 2,
        });
      }
      y += 5;
    });
  }
}

function drawExperience(
  doc: jsPDF,
  experiences: ProfileExperience[],
  x: number,
  y: number,
  theme: ThemePalette,
): number {
  experiences.slice(0, 4).forEach((experience) => {
    if (y > PAGE_HEIGHT - 70) return;
    const heading = [experience.role, experience.company, experience.period].filter(Boolean).join(' | ');
    y = textBlock(doc, heading, x, y, MAIN_WIDTH, {
      size: 9,
      color: theme.primary,
      style: 'bold',
      line: 12.8,
      maxLines: 2,
    });
    const detail = [experience.description, ...(experience.bullets ?? [])].filter(Boolean).join(' ');
    if (detail) {
      y = textBlock(doc, detail, x, y + 1, MAIN_WIDTH, {
        size: 8.6,
        color: NEUTRALS.slate,
        line: 11.8,
        maxLines: 14,
        align: 'justify',
      });
    }
    y += 10;
  });
  return y;
}

export async function generateProfilePdf(
  profile: GenericProfile | ProfilePdfData,
  options: ProfilePdfOptions = {},
): Promise<jsPDF> {
  const normalizedProfile = normalizeProfile(profile);
  const theme = resolveTheme(options.accentTheme);
  const doc = new jsPDF({ unit: 'pt', format: 'letter' });
  doc.setProperties({
    title: clean(normalizedProfile.name) || 'Perfil profesional',
    subject: 'Perfil profesional',
  });

  let photoDataUrl: string | undefined;
  if (normalizedProfile.photo) {
    try {
      photoDataUrl = await toDataUrl(normalizedProfile.photo);
    } catch (error) {
      console.warn('No se pudo cargar la foto del perfil:', error);
    }
  }
  drawSidebar(doc, normalizedProfile, theme, photoDataUrl);

  let y = 62;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(24);
  const nameLines = splitHeaderName(doc, normalizedProfile.name || 'Perfil profesional', MAIN_WIDTH);
  nameLines.forEach((lineText, idx) => {
    doc.setTextColor(...(idx === 0 ? theme.primary : NEUTRALS.slate));
    doc.text(lineText, MAIN_X, y);
    y += 27;
  });

  y = textBlock(doc, normalizedProfile.title || 'Perfil profesional', MAIN_X, y + 2, MAIN_WIDTH, {
    size: 8.8,
    color: theme.accent,
    style: 'bold',
    line: 11.5,
    maxLines: 2,
  });

  y = 195;
  y = sectionTitle(doc, 'Perfil profesional', MAIN_X, y, theme);
  y = textBlock(
    doc,
    normalizedProfile.summary || 'Información profesional pendiente de completar.',
    MAIN_X,
    y,
    MAIN_WIDTH,
    { size: 8.8, color: NEUTRALS.slate, line: 12.4, maxLines: 12, align: 'justify' },
  ) + 14;

  y = sectionTitle(doc, 'Experiencia relevante', MAIN_X, y, theme);
  drawExperience(doc, normalizedProfile.experience ?? [], MAIN_X, y, theme);

  doc.setDrawColor(...NEUTRALS.rule);
  doc.setLineWidth(0.8);
  doc.line(MAIN_X, PAGE_HEIGHT - 44, PAGE_WIDTH - 28, PAGE_HEIGHT - 44);
  const footerText = [clean(normalizedProfile.name), clean(normalizedProfile.contact?.location)]
    .filter(Boolean)
    .join('  |  ') || 'Perfil profesional · Nexotalento';
  textBlock(doc, footerText, MAIN_X, PAGE_HEIGHT - 28, MAIN_WIDTH, {
    size: 8,
    color: NEUTRALS.muted,
    line: 9,
    maxLines: 1,
    align: 'center',
  });
  return doc;
}

export async function generateProfilePdfBlobUrl(
  profile: GenericProfile | ProfilePdfData,
  options: ProfilePdfOptions = {},
): Promise<string> {
  const doc = await generateProfilePdf(profile, options);
  return URL.createObjectURL(doc.output('blob'));
}

export async function downloadProfilePdf(
  profile: GenericProfile | ProfilePdfData,
  options: ProfilePdfOptions = {},
): Promise<void> {
  const doc = await generateProfilePdf(profile, options);
  doc.save(
    options.fileName
      ? safeFileName(options.fileName.replace(/\.pdf$/iu, ''))
      : safeFileName(profile.name),
  );
}
