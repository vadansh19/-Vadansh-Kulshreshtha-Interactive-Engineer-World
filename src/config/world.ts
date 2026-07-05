import type { Zone } from '@/types';

/**
 * World layout. Zones are arranged around a central plaza so the player can
 * discover them by wandering outward. Positions are in world units (metres).
 *
 * Each {@link Zone} maps to a section of the résumé; the building geometry and
 * the info panel are both generated from the zone `kind`.
 */

export const WORLD_SIZE = 220; // ground plane is WORLD_SIZE x WORLD_SIZE
export const PLAYER_START: [number, number, number] = [0, 1.2, 14];

export const zones: Zone[] = [
  {
    id: 'about',
    kind: 'about',
    title: 'Orientation Hub',
    subtitle: 'Who is Vadansh?',
    position: [0, 0, -6],
    radius: 8,
    color: '#22d3ee',
    hint: 'Start here — the summary & headline stats',
    icon: 'user',
  },
  {
    id: 'experience',
    kind: 'experience',
    title: 'Career Timeline',
    subtitle: 'Companies · Roles · Impact',
    position: [-34, 0, -26],
    rotationY: Math.PI / 5,
    radius: 9,
    color: '#3b82f6',
    hint: 'Walk the road through each company',
    icon: 'route',
  },
  {
    id: 'projects',
    kind: 'projects',
    title: 'Project District',
    subtitle: 'What Vadansh has built',
    position: [34, 0, -26],
    rotationY: -Math.PI / 5,
    radius: 9,
    color: '#8b5cf6',
    hint: 'Enter buildings to inspect projects',
    icon: 'box',
  },
  {
    id: 'skills',
    kind: 'skills',
    title: 'Skills Tower',
    subtitle: 'Stacked by proficiency',
    position: [48, 0, 6],
    radius: 9,
    color: '#a3e635',
    hint: 'Higher floors = deeper expertise',
    icon: 'layers',
  },
  {
    id: 'achievements',
    kind: 'achievements',
    title: 'Achievement Hall',
    subtitle: 'Awards & recognition',
    position: [-48, 0, 6],
    radius: 9,
    color: '#fbbf24',
    hint: 'Interactive trophies & counters',
    icon: 'trophy',
  },
  {
    id: 'education',
    kind: 'education',
    title: 'Education Campus',
    subtitle: 'Where it started',
    position: [-30, 0, 34],
    rotationY: -Math.PI / 6,
    radius: 8,
    color: '#ec4899',
    hint: 'Degree, college & CGPA',
    icon: 'cap',
  },
  {
    id: 'contact',
    kind: 'contact',
    title: 'Contact Station',
    subtitle: 'Get in touch',
    position: [30, 0, 34],
    rotationY: Math.PI / 6,
    radius: 8,
    color: '#f472b6',
    hint: 'Terminal: email, links & résumé',
    icon: 'signal',
  },
  {
    id: 'interview',
    kind: 'interview',
    title: 'Interview Room',
    subtitle: 'Recruiter fast-track',
    position: [0, 0, 40],
    radius: 8,
    color: '#38bdf8',
    hint: 'Everything a recruiter needs, fast',
    icon: 'briefcase',
  },
];

export function getZone(id: string): Zone | undefined {
  return zones.find((z) => z.id === id);
}
