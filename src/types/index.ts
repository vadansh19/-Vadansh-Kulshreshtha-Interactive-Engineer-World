/**
 * Core domain types for the interactive portfolio.
 *
 * The entire 3D world is generated from a single {@link Portfolio} object
 * (see `src/data/portfolio.ts`), which is produced by parsing the resume PDF.
 * Nothing about the resume is hardcoded inside components — they read from here.
 */

export type Vec3 = [number, number, number];

export interface ContactLink {
  id: string;
  label: string;
  /** Full href (mailto:, tel:, or https://). */
  href: string;
  /** Value shown / copied to clipboard (e.g. the raw email). */
  value: string;
  /** Icon key resolved by the UI icon map. */
  icon: 'email' | 'phone' | 'linkedin' | 'github' | 'leetcode' | 'resume' | 'link';
  /** Whether the value can be copied to the clipboard. */
  copyable?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location: string;
  /** Approximate year used to order the career timeline. */
  startYear: number;
  highlights: string[];
  /** Short technologies / keywords surfaced on the timeline stop. */
  tags: string[];
}

export interface ProjectItem {
  id: string;
  name: string;
  tagline: string;
  stack: string[];
  problem: string;
  solution: string;
  highlights: string[];
  impact: string[];
  github?: string;
  demo?: string;
}

export interface SkillCategory {
  id: string;
  /** Category name, e.g. "Programming Languages". */
  name: string;
  /** 0–100 proficiency used to size the Skills Tower floor. */
  level: number;
  skills: string[];
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  period: string;
  location: string;
  detail?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  detail: string;
  /** Optional single big number for the counting-up animation. */
  metric?: { value: number; suffix?: string; prefix?: string; label: string };
}

/** A quantified résumé metric surfaced as animated statistics. */
export interface Stat {
  id: string;
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
}

export interface Portfolio {
  name: string;
  title: string;
  tagline: string;
  summary: string;
  location: string;
  contacts: ContactLink[];
  stats: Stat[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillCategory[];
  education: EducationItem[];
  achievements: AchievementItem[];
  languages: string[];
}

/** The kinds of interactive locations in the world. */
export type ZoneKind =
  | 'about'
  | 'experience'
  | 'projects'
  | 'skills'
  | 'education'
  | 'achievements'
  | 'contact'
  | 'interview';

/** A discoverable building / area in the world. */
export interface Zone {
  id: string;
  kind: ZoneKind;
  title: string;
  subtitle: string;
  /** World-space position of the building centre. */
  position: Vec3;
  /** Rotation (radians) around Y so entrances face the plaza. */
  rotationY?: number;
  /** Distance at which the "press E" prompt appears. */
  radius: number;
  /** Accent colour (hex) for lights, signage and UI. */
  color: string;
  /** Short hint shown in the HUD zone list. */
  hint: string;
  /** Icon key for HUD / minimap. */
  icon: string;
}
