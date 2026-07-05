import { create } from 'zustand';
import type { Zone } from '@/types';
import { zones } from '@/config/world';
import { TOTAL_ZONES, getAchievement } from '@/config/achievements';

export type GamePhase = 'loading' | 'intro' | 'playing';
export type TimeOfDay = 'day' | 'night';
export type Quality = 'low' | 'high';

/** A toast queued by an achievement unlock. */
export interface Toast {
  key: number;
  achievementId: string;
  title: string;
  description: string;
  icon: string;
}

/** A pending navigation request from the AI assistant. */
export interface NavTarget {
  zoneId: string;
  /** Monotonic token so the Player effect re-fires even for the same zone. */
  token: number;
}

interface GameState {
  // ---- lifecycle -----------------------------------------------------------
  phase: GamePhase;
  loadingProgress: number;
  setPhase: (phase: GamePhase) => void;
  setLoadingProgress: (n: number) => void;
  startGame: () => void;

  // ---- proximity / interaction --------------------------------------------
  /** Zone the player is currently close enough to interact with. */
  nearestZoneId: string | null;
  setNearestZone: (id: string | null) => void;
  /** Zone whose detail panel is open (null = none). */
  activeZone: Zone | null;
  openZone: (id: string) => void;
  closeZone: () => void;

  // ---- navigation (AI assistant / minimap) --------------------------------
  navTarget: NavTarget | null;
  navigateTo: (zoneId: string) => void;
  clearNav: () => void;

  // ---- player telemetry (throttled writes for the minimap) ----------------
  playerPos: [number, number, number];
  setPlayerPos: (p: [number, number, number]) => void;

  // ---- achievements --------------------------------------------------------
  unlocked: Record<string, true>;
  visitedZones: Record<string, true>;
  toasts: Toast[];
  unlock: (id: string) => void;
  markVisited: (zoneId: string) => void;
  dismissToast: (key: number) => void;

  // ---- speedrun timer ------------------------------------------------------
  runStartedAt: number | null;
  runFinishedMs: number | null;

  // ---- settings ------------------------------------------------------------
  muted: boolean;
  timeOfDay: TimeOfDay;
  quality: Quality;
  reducedMotion: boolean;
  showHelp: boolean;
  assistantOpen: boolean;
  toggleMute: () => void;
  toggleTimeOfDay: () => void;
  setQuality: (q: Quality) => void;
  setReducedMotion: (v: boolean) => void;
  toggleHelp: () => void;
  setAssistantOpen: (v: boolean) => void;
}

let toastKey = 0;

export const useGameStore = create<GameState>((set, get) => ({
  phase: 'loading',
  loadingProgress: 0,
  setPhase: (phase) => set({ phase }),
  setLoadingProgress: (n) => set({ loadingProgress: Math.max(get().loadingProgress, n) }),
  startGame: () => set({ phase: 'playing', runStartedAt: performance.now() }),

  nearestZoneId: null,
  setNearestZone: (id) => {
    if (get().nearestZoneId !== id) set({ nearestZoneId: id });
  },
  activeZone: null,
  openZone: (id) => {
    const zone = zones.find((z) => z.id === id) ?? null;
    if (!zone) return;
    set({ activeZone: zone, assistantOpen: false });
    get().markVisited(id);
  },
  closeZone: () => set({ activeZone: null }),

  navTarget: null,
  navigateTo: (zoneId) => set({ navTarget: { zoneId, token: Date.now() }, assistantOpen: false }),
  clearNav: () => set({ navTarget: null }),

  playerPos: [0, 1, 14],
  setPlayerPos: (p) => set({ playerPos: p }),

  unlocked: {},
  visitedZones: {},
  toasts: [],
  unlock: (id) => {
    if (get().unlocked[id]) return;
    const def = getAchievement(id);
    if (!def) return;
    set((s) => ({
      unlocked: { ...s.unlocked, [id]: true },
      toasts: [
        ...s.toasts,
        { key: ++toastKey, achievementId: id, title: def.title, description: def.description, icon: def.icon },
      ],
    }));
  },
  markVisited: (zoneId) => {
    if (get().visitedZones[zoneId]) return;
    set((s) => ({ visitedZones: { ...s.visitedZones, [zoneId]: true } }));
    get().unlock(`visit:${zoneId}`);

    const visitedCount = Object.keys(get().visitedZones).length;
    if (visitedCount >= TOTAL_ZONES) {
      get().unlock('explorer');
      const startedAt = get().runStartedAt;
      if (startedAt != null && get().runFinishedMs == null) {
        const elapsed = performance.now() - startedAt;
        set({ runFinishedMs: elapsed });
        if (elapsed <= 90_000) get().unlock('speedrun');
      }
    }
  },
  dismissToast: (key) => set((s) => ({ toasts: s.toasts.filter((t) => t.key !== key) })),

  runStartedAt: null,
  runFinishedMs: null,

  muted: false,
  timeOfDay: 'night',
  quality: 'high',
  reducedMotion:
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true,
  showHelp: false,
  assistantOpen: false,
  toggleMute: () => set((s) => ({ muted: !s.muted })),
  toggleTimeOfDay: () => set((s) => ({ timeOfDay: s.timeOfDay === 'day' ? 'night' : 'day' })),
  setQuality: (quality) => set({ quality }),
  setReducedMotion: (reducedMotion) => set({ reducedMotion }),
  toggleHelp: () => set((s) => ({ showHelp: !s.showHelp })),
  setAssistantOpen: (assistantOpen) => set({ assistantOpen }),
}));
