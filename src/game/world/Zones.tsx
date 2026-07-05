import { useFrame } from '@react-three/fiber';
import { Zone } from './Zone';
import { zones } from '@/config/world';
import { useGameStore } from '@/store/useGameStore';
import { playerState } from '@/game/playerState';

/**
 * Renders every zone and runs a single proximity check per frame to decide
 * which zone (if any) the player can currently interact with. Centralising the
 * check here avoids races between multiple zones fighting over the store.
 */
export function Zones() {
  useFrame(() => {
    const p = playerState.position;
    let nearestId: string | null = null;
    let nearestDist = Infinity;

    for (const z of zones) {
      const dx = p.x - z.position[0];
      const dz = p.z - z.position[2];
      const dist = Math.hypot(dx, dz);
      if (dist < z.radius && dist < nearestDist) {
        nearestDist = dist;
        nearestId = z.id;
      }
    }

    useGameStore.getState().setNearestZone(nearestId);
  });

  return (
    <group>
      {zones.map((z) => (
        <Zone key={z.id} zone={z} />
      ))}
    </group>
  );
}
