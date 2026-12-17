export interface ParsedCvProfile {
  candidateName: string;
  headline: string;
  executiveSummary: string;
  experience: string;
  education: string;
  skills: string;
  contact: { email?: string; phone?: string; location?: string };
}

export function profileDataScore(profile: ParsedCvProfile): number {
  return [
    profile.candidateName.length >= 5,
    profile.headline.length >= 8,
    profile.executiveSummary.length >= 80,
    profile.experience.length >= 80,
    profile.education.length >= 20,
    profile.skills.length >= 20,
    Boolean(profile.contact.email || profile.contact.phone || profile.contact.location),
  ].filter(Boolean).length;
}

export function hasEnoughLocalProfileData(profile: ParsedCvProfile): boolean {
  return profileDataScore(profile) >= 5 && Boolean(profile.candidateName && profile.executiveSummary);
}

const sectionNames = new Set([
  'CONTACTO', 'CONTACTO DIRECTO', 'ESPECIALIDADES', 'FORMACION', 'PERFIL PROFESIONAL',
  'ESPECIALIDADES & IA', 'IDIOMAS & FORMACION', 'PERFIL EJECUTIVO & INNOVACION',
  'EXPERIENCIA RELEVANTE', 'TRAYECTORIA INSTITUCIONAL', 'DECLARACION DE INTERES',
  'REFERENCIAS PROFESIONALES', 'REFERENCIAS INSTITUCIONALES', 'REFERENCIAS', 'ENLACES',
  'EDUCACION', 'EXPERIENCIA',
]);

const key = (value: string) => value
  .replace(/GARC�A/giu, 'GARCIA')
  .replace(/FORMACI�N/giu, 'FORMACION')
  .replace(/UBICACI�N/giu, 'UBICACION')
  .replace(/DURACI�N/giu, 'DURACION')
  .replace(/ADMINISTRACI�N/giu, 'ADMINISTRACION')
  .replace(/INNOVACI�N/giu, 'INNOVACION')
  .replace(/M�XICO/giu, 'MEXICO')
  .replace(/�/gu, '')
  .normalize('NFD').replace(/[\u0300-\u036f]/gu, '').toUpperCase().trim();

const displayText = (value: string) => value
  .replace(/GARC�A/giu, 'García')
  .replace(/ADMINISTRACI�N/giu, 'Administración')
  .replace(/FORMACI�N/giu, 'Formación')
  .replace(/UBICACI�N/giu, 'Ubicación')
  .replace(/DURACI�N/giu, 'Duración')
  .replace(/M�XICO/giu, 'México');

function linesOf(text: string): string[] {
  const headingPattern = '(?:CONTACTO DIRECTO|ESPECIALIDADES\\s*&\\s*IA|IDIOMAS\\s*&\\s*FORMACI[Ó�]N|PABLO FABRICIO|PERFIL\\s+(?:PROFESIONAL|EJECUTIVO\\s*&\\s*INNOVACI[Ó�]N)|TRAYECTORIA INSTITUCIONAL|EXPERIENCIA RELEVANTE|REFERENCIAS\\s+(?:PROFESIONALES|INSTITUCIONALES))';
  const structured = text.replace(new RegExp(`\\s+(?=${headingPattern}(?:\\s|\\(|$))`, 'giu'), '\n');
  return structured
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/gu, '')
    .split(/\r?\n/u)
    .map((line) => line.replace(/\s+/gu, ' ').trim())
    .filter(Boolean);
}

function isUppercaseLine(value: string): boolean {
  const letters = value.replace(/[^\p{L}]/gu, '');
  return letters.length > 1 && letters === letters.toUpperCase();
}

function looksLikeName(value: string): boolean {
  const clean = key(value);
  return clean.length >= 5 && clean.length <= 60 && /^[A-Z\u00D1]+(?:\s+[A-Z\u00D1]+){1,4}$/u.test(clean) && !sectionNames.has(clean);
}

function matchesSection(line: string, names: string[]): boolean {
  const normalized = key(line);
  return names.some((name) => normalized === name || normalized.startsWith(`${name} `) || normalized.startsWith(`${name}(`));
}

function findName(lines: string[], email: string): { name: string; index: number } {
  const emailKey = key(email.split('@')[0].replace(/[._+-]+/gu, ' '));
  const candidates: Array<{ name: string; index: number; score: number }> = [];
  lines.forEach((line, index) => {
    if (!looksLikeName(line)) return;
    const next = lines[index + 1];
    const combined = next && looksLikeName(next) ? `${line} ${next}` : line;
    if (combined === line && !emailKey.includes(key(line).split(' ')[0])) return;
    const words = key(combined).split(' ');
    const matchesEmail = words.filter((word) => word.length > 2 && emailKey.includes(word)).length;
    const following = lines[index + (combined === line ? 1 : 2)] || '';
    const score = matchesEmail * 6 + (isUppercaseLine(following) ? 3 : 0) + (combined.length <= 45 ? 1 : 0);
    candidates.push({ name: combined, index, score });
  });
  const best = candidates.sort((a, b) => b.score - a.score)[0];
  return best ? { name: displayText(best.name), index: best.index } : { name: '', index: -1 };
}

function section(lines: string[], startNames: string[], endNames: string[]): string {
  const start = lines.findIndex((line) => matchesSection(line, startNames));
  if (start < 0) return '';
  const end = lines.findIndex((line, index) => index > start && matchesSection(line, endNames));
  const startLine = lines[start];
  const normalizedStart = key(startLine);
  const inlineHeading = [...startNames].sort((a, b) => b.length - a.length).find((name) => normalizedStart.startsWith(`${name} `));
  const inlineContent = inlineHeading ? startLine.slice(inlineHeading.length).trim() : '';
  return [inlineContent, ...lines.slice(start + 1, end < 0 ? lines.length : end)]
    .filter(Boolean)
    .join(' ')
    .replace(/\s+(Pablo García Flores\s*[—-].*)$/iu, '')
    .trim();
}

export function parseCvText(text: string): ParsedCvProfile {
  const lines = linesOf(text);
  const email = text.match(/[\w.+-]+@[\w.-]+\.[A-Za-z]{2,}/u)?.[0] || '';
  const phone = text.match(/(?:\+?\d[\d\s().-]{7,}\d)/u)?.[0]?.replace(/\s+/gu, ' ').trim() || '';
  const linkedinMatch = text.match(/(?:https?:\/\/)?(?:www\.)?linkedin\.com\/in\/[^\s,;)]+/iu)?.[0] || '';
  const linkedin = linkedinMatch ? (linkedinMatch.startsWith('http') ? linkedinMatch : `https://${linkedinMatch}`) : '';
  const location = lines.find((line) => /\b(?:Quito|Guayaquil|Cuenca|Madrid|Barcelona|Ecuador|España)\b/iu.test(line) && line.length < 80) || '';
  const identity = findName(lines, email);
  const nameLineCount = lines[identity.index + 1] && looksLikeName(lines[identity.index + 1]) ? 2 : 1;
  const headlineIndex = identity.index + nameLineCount;
  const headlineLines: string[] = [];
  for (let index = headlineIndex; identity.index >= 0 && isUppercaseLine(lines[index] || '') && !sectionNames.has(key(lines[index])); index += 1) {
    headlineLines.push(lines[index]);
  }
  const headline = headlineLines.join(' ').trim();
  const summary = section(lines, ['PERFIL PROFESIONAL', 'PERFIL EJECUTIVO & INNOVACION'], ['EXPERIENCIA RELEVANTE', 'TRAYECTORIA INSTITUCIONAL', 'EXPERIENCIA', 'DECLARACION DE INTERES']);
  const experience = section(lines, ['EXPERIENCIA RELEVANTE', 'TRAYECTORIA INSTITUCIONAL', 'EXPERIENCIA'], ['DECLARACION DE INTERES', 'REFERENCIAS PROFESIONALES', 'REFERENCIAS INSTITUCIONALES', 'REFERENCIAS']);
  const education = section(lines, ['FORMACION', 'EDUCACION', 'IDIOMAS & FORMACION'], ['EXPERIENCIA RELEVANTE', 'TRAYECTORIA INSTITUCIONAL', 'EXPERIENCIA', 'DECLARACION DE INTERES', 'PABLO FABRICIO']);
  const skills = section(lines, ['ESPECIALIDADES', 'ESPECIALIDADES & IA'], ['FORMACION', 'EDUCACION', 'IDIOMAS & FORMACION', 'EXPERIENCIA RELEVANTE', 'TRAYECTORIA INSTITUCIONAL', 'EXPERIENCIA']);

  return {
    candidateName: identity.name,
    headline,
    executiveSummary: summary || lines.find((line) => line.length > 80 && !isUppercaseLine(line)) || '',
    experience,
    education,
    skills,
    contact: {
      email: email || undefined,
      phone: phone || undefined,
      location: location || undefined,
      ...(linkedin ? { linkedin } : {}),
    },
  };
}
