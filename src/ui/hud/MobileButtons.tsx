import { inputState } from '@/game/input';
import { useGameStore } from '@/store/useGameStore';
import { audio } from '@/audio/AudioManager';
import { Icon } from '../Icon';

/** Jump / sprint / interact buttons for touch play (bottom-right cluster). */
export function MobileButtons() {
  const nearestZoneId = useGameStore((s) => s.nearestZoneId);
  const activeZone = useGameStore((s) => s.activeZone);

  const canInteract = Boolean(nearestZoneId) && !activeZone;

  return (
    <div className="pointer-events-auto absolute bottom-6 right-6 flex flex-col items-end gap-3">
      {canInteract && (
        <button
          onClick={() => {
            const s = useGameStore.getState();
            if (s.nearestZoneId) {
              s.openZone(s.nearestZoneId);
              audio.play('open');
            }
          }}
          className="btn btn-primary h-14 rounded-full px-5 text-sm shadow-glow"
        >
          Enter
        </button>
      )}
      <div className="flex items-end gap-3">
        <button
          aria-label="Sprint"
          onPointerDown={() => {
            inputState.sprint = true;
          }}
          onPointerUp={() => {
            inputState.sprint = false;
          }}
          onPointerCancel={() => {
            inputState.sprint = false;
          }}
          className="glass grid h-14 w-14 place-items-center rounded-full text-neon-cyan"
        >
          <Icon name="bolt" size={22} />
        </button>
        <button
          aria-label="Jump"
          onPointerDown={() => {
            inputState.jumpQueued = true;
          }}
          className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-neon-cyan to-neon-violet text-ink-900 shadow-glow active:scale-95"
        >
          <Icon name="arrow-up" size={26} />
        </button>
      </div>
    </div>
  );
}
