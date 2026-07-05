import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group } from 'three';
import { useGameStore } from '@/store/useGameStore';

interface DroneConfig {
  radius: number;
  height: number;
  speed: number;
  phase: number;
  color: string;
}

function Drone({ radius, height, speed, phase, color }: DroneConfig) {
  const ref = useRef<Group>(null);
  const rotor = useRef<Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + phase;
    if (ref.current) {
      ref.current.position.set(Math.cos(t) * radius, height + Math.sin(t * 2) * 1.2, Math.sin(t) * radius);
      ref.current.rotation.y = -t + Math.PI / 2;
    }
    if (rotor.current) rotor.current.rotation.y += 0.8;
  });

  return (
    <group ref={ref}>
      {/* Body */}
      <mesh castShadow>
        <boxGeometry args={[0.5, 0.2, 0.5]} />
        <meshStandardMaterial color="#1b2540" metalness={0.7} roughness={0.3} emissive={color} emissiveIntensity={0.4} />
      </mesh>
      {/* Under-glow */}
      <mesh position={[0, -0.16, 0]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={3} toneMapped={false} />
      </mesh>
      {/* Rotors */}
      <group ref={rotor}>
        {(
          [
            [0.35, 0.35],
            [-0.35, 0.35],
            [0.35, -0.35],
            [-0.35, -0.35],
          ] as const
        ).map(([x, z], i) => (
          <mesh key={i} position={[x, 0.12, z]}>
            <cylinderGeometry args={[0.22, 0.22, 0.02, 12]} />
            <meshStandardMaterial color={color} transparent opacity={0.3} emissive={color} emissiveIntensity={0.6} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/** A small fleet of drones patrolling above the world. */
export function Drones() {
  const reduced = useGameStore((s) => s.reducedMotion);

  const drones = useMemo<DroneConfig[]>(
    () => [
      { radius: 26, height: 14, speed: 0.18, phase: 0, color: '#22d3ee' },
      { radius: 40, height: 18, speed: -0.12, phase: 2, color: '#8b5cf6' },
      { radius: 33, height: 22, speed: 0.15, phase: 4, color: '#ec4899' },
      { radius: 52, height: 16, speed: -0.09, phase: 1, color: '#a3e635' },
    ],
    [],
  );

  if (reduced) return null;

  return (
    <group>
      {drones.map((d, i) => (
        <Drone key={i} {...d} />
      ))}
    </group>
  );
}
