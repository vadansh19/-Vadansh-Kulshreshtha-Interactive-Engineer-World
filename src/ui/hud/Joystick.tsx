import { useRef, useState } from 'react';
import { inputState } from '@/game/input';
import { useGameStore } from '@/store/useGameStore';

const RADIUS = 52; // px travel of the knob

/** On-screen analog joystick for touch devices. Writes into the shared input. */
export function Joystick() {
  const baseRef = useRef<HTMLDivElement>(null);
  const [knob, setKnob] = useState({ x: 0, y: 0 });
  const activeId = useRef<number | null>(null);

  const update = (clientX: number, clientY: number) => {
    const base = baseRef.current;
    if (!base) return;
    const rect = base.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let dx = clientX - cx;
    let dy = clientY - cy;
    const dist = Math.hypot(dx, dy);
    if (dist > RADIUS) {
      dx = (dx / dist) * RADIUS;
      dy = (dy / dist) * RADIUS;
    }
    setKnob({ x: dx, y: dy });
    inputState.joystick.x = dx / RADIUS;
    inputState.joystick.y = -dy / RADIUS; // up = forward
    if (dist > 6) useGameStore.getState().unlock('first-move');
  };

  const end = () => {
    activeId.current = null;
    setKnob({ x: 0, y: 0 });
    inputState.joystick.x = 0;
    inputState.joystick.y = 0;
  };

  return (
    <div className="pointer-events-auto absolute bottom-6 left-6 touch-none select-none">
      <div
        ref={baseRef}
        onPointerDown={(e) => {
          activeId.current = e.pointerId;
          (e.target as HTMLElement).setPointerCapture(e.pointerId);
          update(e.clientX, e.clientY);
        }}
        onPointerMove={(e) => {
          if (activeId.current === e.pointerId) update(e.clientX, e.clientY);
        }}
        onPointerUp={end}
        onPointerCancel={end}
        className="glass relative grid h-32 w-32 place-items-center rounded-full"
      >
        <span className="absolute h-24 w-24 rounded-full border border-white/10" />
        <span
          className="h-14 w-14 rounded-full bg-gradient-to-br from-neon-cyan to-neon-violet shadow-glow"
          style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }}
        />
      </div>
    </div>
  );
}
