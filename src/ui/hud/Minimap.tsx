import { useGameStore } from '@/store/useGameStore';
import { zones, WORLD_SIZE } from '@/config/world';
import { audio } from '@/audio/AudioManager';

const HALF = WORLD_SIZE / 2;
/** Map a world coordinate to a 0–100% position on the minimap. */
const toPct = (v: number) => ((v + HALF) / WORLD_SIZE) * 100;

/** A top-down minimap. Zone markers are clickable to auto-navigate there. */
export function Minimap() {
  const player = useGameStore((s) => s.playerPos);
  const nearestZoneId = useGameStore((s) => s.nearestZoneId);
  const visitedZones = useGameStore((s) => s.visitedZones);
  const navigateTo = useGameStore((s) => s.navigateTo);

  return (
    <div className="pointer-events-auto absolute bottom-3 right-3 sm:bottom-4 sm:right-4">
      <div className="glass relative h-36 w-36 overflow-hidden rounded-2xl sm:h-44 sm:w-44">
        {/* Grid backdrop */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'linear-gradient(rgba(34,211,238,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(34,211,238,0.25) 1px, transparent 1px)',
            backgroundSize: '18px 18px',
          }}
        />

        {/* Zone markers */}
        {zones.map((z) => {
          const active = nearestZoneId === z.id;
          const visited = Boolean(visitedZones[z.id]);
          return (
            <button
              key={z.id}
              title={`Go to ${z.title}`}
              aria-label={`Navigate to ${z.title}`}
              onPointerEnter={() => audio.play('hover')}
              onClick={() => {
                audio.play('nav');
                navigateTo(z.id);
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2"
              style={{ left: `${toPct(z.position[0])}%`, top: `${toPct(z.position[2])}%` }}
            >
              <span
                className={`block rounded-full transition-all ${active ? 'h-3.5 w-3.5' : 'h-2.5 w-2.5'}`}
                style={{
                  background: z.color,
                  boxShadow: `0 0 ${active ? 12 : 6}px ${z.color}`,
                  opacity: visited ? 1 : 0.7,
                  outline: visited ? `1.5px solid ${z.color}` : 'none',
                  outlineOffset: '2px',
                }}
              />
            </button>
          );
        })}

        {/* Player dot */}
        <div
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={{ left: `${toPct(player[0])}%`, top: `${toPct(player[2])}%` }}
        >
          <span className="relative block h-3 w-3">
            <span className="absolute inset-0 animate-pulse-ring rounded-full bg-white/70" />
            <span className="absolute inset-0 rounded-full border-2 border-white bg-neon-cyan" />
          </span>
        </div>
      </div>
      <p className="mt-1 text-center font-mono text-[10px] text-slate-400">tap a node to travel</p>
    </div>
  );
}
