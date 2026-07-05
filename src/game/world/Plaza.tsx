import { useMemo } from 'react';
import { zones } from '@/config/world';

/**
 * The central plaza and the glowing pathways that radiate out to every zone,
 * gently guiding the player toward things to discover.
 */
export function Plaza() {
  // Precompute a path strip from the plaza centre to each zone.
  const paths = useMemo(
    () =>
      zones.map((z) => {
        const [x, , zPos] = z.position;
        const length = Math.hypot(x, zPos);
        const angle = Math.atan2(x, zPos); // rotation about Y to point at the zone
        return { id: z.id, color: z.color, length, angle, mid: [x / 2, zPos / 2] as const };
      }),
    [],
  );

  return (
    <group>
      {/* Glowing pathways */}
      {paths.map((p) => (
        <mesh
          key={p.id}
          position={[p.mid[0], 0.03, p.mid[1]]}
          rotation={[-Math.PI / 2, 0, -p.angle]}
        >
          <planeGeometry args={[1.6, p.length]} />
          <meshStandardMaterial
            color={p.color}
            emissive={p.color}
            emissiveIntensity={0.7}
            transparent
            opacity={0.22}
            roughness={0.4}
          />
        </mesh>
      ))}

      {/* Central platform */}
      <mesh position={[0, 0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[7, 64]} />
        <meshStandardMaterial color="#0c1428" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Glowing ring */}
      <mesh position={[0, 0.06, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[6.4, 7, 64]} />
        <meshStandardMaterial color="#22d3ee" emissive="#22d3ee" emissiveIntensity={1.4} toneMapped={false} />
      </mesh>

      {/* Decorative corner pylons */}
      {(
        [
          [-5, -5],
          [5, -5],
          [-5, 5],
          [5, 5],
        ] as const
      ).map(([x, z], i) => (
        <mesh key={i} position={[x, 1.4, z]} castShadow>
          <cylinderGeometry args={[0.18, 0.28, 2.8, 8]} />
          <meshStandardMaterial color="#0f1a30" emissive="#22d3ee" emissiveIntensity={0.5} metalness={0.8} roughness={0.3} />
        </mesh>
      ))}
    </group>
  );
}
