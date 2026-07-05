import { Sparkles } from '@react-three/drei';
import { useGameStore } from '@/store/useGameStore';
import { WORLD_SIZE } from '@/config/world';

/**
 * Soft floating "data motes" drifting across the world for atmosphere.
 * Count is reduced for the low-quality tier and reduced-motion users.
 */
export function AmbientParticles() {
  const quality = useGameStore((s) => s.quality);
  const reduced = useGameStore((s) => s.reducedMotion);

  const count = reduced ? 0 : quality === 'high' ? 220 : 90;
  if (count === 0) return null;

  return (
    <Sparkles
      count={count}
      scale={[WORLD_SIZE * 0.8, 26, WORLD_SIZE * 0.8]}
      position={[0, 13, 0]}
      size={4}
      speed={0.35}
      opacity={0.5}
      color="#7dd3fc"
    />
  );
}
