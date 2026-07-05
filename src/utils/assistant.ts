import { portfolio } from '@/data/portfolio';
import { zones } from '@/config/world';
import type { ZoneKind } from '@/types';

/**
 * A tiny, fully client-side "AI" navigator. It scores the visitor's question
 * against a keyword index for each zone and returns the best destination plus a
 * short spoken-style reply. No network / API key required — perfect for a
 * static deploy.
 */

interface AssistantResult {
  zoneId: string;
  reply: string;
  /** Suggested follow-up chips to render as buttons. */
  suggestions?: string[];
}

const KEYWORDS: Record<ZoneKind, string[]> = {
  about: ['who', 'about', 'summary', 'intro', 'yourself', 'you', 'bio', 'overview', 'vadansh'],
  experience: [
    'experience',
    'work',
    'job',
    'career',
    'company',
    'companies',
    'role',
    'hyland',
    'einnosys',
    'remotasks',
    'timeline',
    'history',
    'sde',
    'engineer',
    'japan',
    'secs',
    'gem',
    'multithreading',
    'healthcare',
    'hl7',
    'dicom',
    'fhir',
  ],
  projects: [
    'project',
    'projects',
    'built',
    'build',
    'rag',
    'ocr',
    'document',
    'textract',
    'openai',
    'llm',
    'embedding',
    'pgvector',
    'api',
    'system',
    'ai',
    'ml',
  ],
  skills: [
    'skill',
    'skills',
    'tech',
    'stack',
    'language',
    'languages',
    'c++',
    'cpp',
    'c#',
    'csharp',
    'python',
    'javascript',
    'java',
    'sql',
    '.net',
    'dotnet',
    'aws',
    'docker',
    'database',
    'backend',
    'frontend',
    'proficiency',
    'know',
    'expertise',
  ],
  education: [
    'education',
    'study',
    'college',
    'university',
    'degree',
    'cgpa',
    'gpa',
    'school',
    'graduate',
    'gandhinagar',
    'engineering',
    'ece',
  ],
  achievements: [
    'achievement',
    'achievements',
    'award',
    'awards',
    'trophy',
    'recognition',
    'certification',
    'certified',
    'onbase',
    'platinum',
    'leetcode',
    'honor',
    'accomplishment',
  ],
  contact: [
    'contact',
    'email',
    'reach',
    'hire',
    'linkedin',
    'github',
    'phone',
    'connect',
    'message',
    'get in touch',
    'social',
  ],
  interview: ['interview', 'recruiter', 'resume', 'cv', 'download', 'fast', 'quick', 'hiring', 'pdf'],
};

const REPLIES: Record<ZoneKind, string> = {
  about: `Heading to the Orientation Hub — that's where ${portfolio.name}'s summary and headline stats live.`,
  experience: `Taking you down the Career Timeline. ${portfolio.experience.length} roles across ${portfolio.experience
    .map((e) => e.company)
    .join(', ')}.`,
  projects: `Routing to the Project District — including "${portfolio.projects[0]?.name}".`,
  skills: 'Off to the Skills Tower — floors are stacked by proficiency.',
  education: `Navigating to the Education Campus — ${portfolio.education[0]?.institution}.`,
  achievements: `Opening the Achievement Hall — ${portfolio.achievements.length} awards & honors to explore.`,
  contact: 'Warping to the Contact Station — email, links and résumé download.',
  interview: 'Entering the Interview Room — the recruiter fast-track with everything in one place.',
};

const SUGGESTIONS = [
  'Show me the AI / RAG projects',
  'What C++ experience does he have?',
  'Tell me about OCR work',
  'Show backend & skills',
  'How do I contact him?',
];

export function getSuggestions(): string[] {
  return SUGGESTIONS;
}

export function queryAssistant(raw: string): AssistantResult {
  const q = raw.toLowerCase().trim();
  if (!q) {
    return {
      zoneId: 'about',
      reply: 'Ask me anything — try one of these:',
      suggestions: SUGGESTIONS,
    };
  }

  const scores = new Map<ZoneKind, number>();
  for (const zone of zones) {
    const kws = KEYWORDS[zone.kind] ?? [];
    let score = 0;
    for (const kw of kws) {
      if (q.includes(kw)) score += kw.length > 3 ? 2 : 1;
    }
    scores.set(zone.kind, (scores.get(zone.kind) ?? 0) + score);
  }

  let bestKind: ZoneKind = 'about';
  let bestScore = 0;
  for (const [kind, score] of scores) {
    if (score > bestScore) {
      bestScore = score;
      bestKind = kind;
    }
  }

  const targetZone = zones.find((z) => z.kind === bestKind) ?? zones[0]!;

  if (bestScore === 0) {
    return {
      zoneId: 'about',
      reply: `I couldn't find a perfect match for "${raw}". Starting you at the Orientation Hub — or try a suggestion:`,
      suggestions: SUGGESTIONS,
    };
  }

  return { zoneId: targetZone.id, reply: REPLIES[bestKind] };
}
