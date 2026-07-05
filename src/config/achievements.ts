import { zones } from './world';

export interface AchievementDef {
  id: string;
  title: string;
  description: string;
  icon: string;
}

/**
 * In-game achievements the visitor can unlock. Most are awarded for visiting
 * zones (generated below); a few are special / easter-egg unlocks.
 */
const zoneAchievements: AchievementDef[] = zones.map((z) => ({
  id: `visit:${z.id}`,
  title: `Discovered: ${z.title}`,
  description: z.subtitle,
  icon: z.icon,
}));

export const achievements: AchievementDef[] = [
  { id: 'first-move', title: 'Systems Online', description: 'You took your first steps.', icon: 'bolt' },
  ...zoneAchievements,
  {
    id: 'explorer',
    title: 'World Explorer',
    description: 'Visited every location in the world.',
    icon: 'compass',
  },
  { id: 'jump', title: 'To Infinity', description: 'Caught some air.', icon: 'arrow-up' },
  {
    id: 'konami',
    title: 'Secret Uplink',
    description: 'You found the hidden developer code.',
    icon: 'sparkles',
  },
  {
    id: 'speedrun',
    title: 'Speedrunner',
    description: 'Visited every zone in under 90 seconds.',
    icon: 'timer',
  },
];

export const TOTAL_ZONES = zones.length;

export function getAchievement(id: string): AchievementDef | undefined {
  return achievements.find((a) => a.id === id);
}
