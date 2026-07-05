import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { Grid } from '@react-three/drei';
import { WORLD_SIZE } from '@/config/world';
import { useGameStore } from '@/store/useGameStore';

const HALF = WORLD_SIZE / 2;

/**
 * The world floor: a solid shadow-catching plane, a glowing tech grid, and
 * physics colliders (ground + invisible perimeter walls so the player can't
 * walk off the edge).
 */
export function Ground() {
  const isDay = useGameStore((s) => s.timeOfDay === 'day');

  return (
    <group>
      {/* Visual floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[WORLD_SIZE, WORLD_SIZE]} />
        <meshStandardMaterial
          color={isDay ? '#1a2438' : '#070c18'}
          metalness={0.4}
          roughness={0.75}
        />
      </mesh>

      {/* Neon tech grid */}
      <Grid
        position={[0, 0.02, 0]}
        args={[WORLD_SIZE, WORLD_SIZE]}
        cellSize={2}
        cellThickness={0.6}
        cellColor={isDay ? '#3a4a6a' : '#16324a'}
        sectionSize={10}
        sectionThickness={1.3}
        sectionColor={isDay ? '#4a6fa5' : '#22d3ee'}
        fadeDistance={150}
        fadeStrength={2}
        followCamera={false}
        infiniteGrid={false}
      />

      {/* Physics: ground + perimeter walls */}
      <RigidBody type="fixed" colliders={false} friction={1}>
        <CuboidCollider args={[HALF, 0.5, HALF]} position={[0, -0.5, 0]} />
        {/* Invisible walls (a bit inside the visible edge) */}
        <CuboidCollider args={[HALF, 6, 1]} position={[0, 6, -HALF + 2]} />
        <CuboidCollider args={[HALF, 6, 1]} position={[0, 6, HALF - 2]} />
        <CuboidCollider args={[1, 6, HALF]} position={[-HALF + 2, 6, 0]} />
        <CuboidCollider args={[1, 6, HALF]} position={[HALF - 2, 6, 0]} />
      </RigidBody>
    </group>
  );
}
