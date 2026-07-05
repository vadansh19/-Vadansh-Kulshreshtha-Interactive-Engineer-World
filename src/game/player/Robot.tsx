import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group, Mesh } from 'three';
import { playerState } from '@/game/playerState';
import { useGameStore } from '@/store/useGameStore';

/**
 * The player's avatar — a small hovering engineer-bot assembled from
 * primitives. It bobs while idle, leans into movement, and its visor + antenna
 * glow. Modelled facing +Z so the Player can yaw it toward its heading.
 */
export function Robot() {
  const root = useRef<Group>(null);
  const antenna = useRef<Mesh>(null);
  const ringRef = useRef<Mesh>(null);
  const reduced = useGameStore((s) => s.reducedMotion);

  useFrame((state, dt) => {
    if (reduced) return;
    const t = state.clock.elapsedTime;
    const moving = playerState.moving;

    if (root.current) {
      // Hover bob (faster + higher while moving).
      const bob = Math.sin(t * (moving ? 12 : 3)) * (moving ? 0.06 : 0.04);
      root.current.position.y = 0.05 + bob;
      // Lean forward slightly when moving.
      root.current.rotation.x += ((moving ? 0.12 : 0) - root.current.rotation.x) * Math.min(1, dt * 8);
    }
    if (antenna.current) {
      antenna.current.rotation.z = Math.sin(t * 4) * 0.18;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z += dt * 1.6;
    }
  });

  const accent = '#22d3ee';

  return (
    <group ref={root} scale={0.95}>
      {/* Hover ring / base */}
      <mesh ref={ringRef} position={[0, 0.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.5, 0.06, 10, 32]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.6} toneMapped={false} />
      </mesh>

      {/* Body */}
      <mesh position={[0, 0.85, 0]} castShadow>
        <capsuleGeometry args={[0.42, 0.5, 8, 16]} />
        <meshStandardMaterial color="#dbe4f0" metalness={0.7} roughness={0.35} />
      </mesh>
      {/* Chest core */}
      <mesh position={[0, 0.9, 0.38]}>
        <circleGeometry args={[0.13, 20]} />
        <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={1.8} toneMapped={false} />
      </mesh>

      {/* Head */}
      <mesh position={[0, 1.55, 0]} castShadow>
        <boxGeometry args={[0.62, 0.5, 0.55]} />
        <meshStandardMaterial color="#eef3fa" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Visor (front = +Z) */}
      <mesh position={[0, 1.57, 0.29]}>
        <boxGeometry args={[0.5, 0.22, 0.04]} />
        <meshStandardMaterial color="#0a0f1e" metalness={0.4} roughness={0.2} />
      </mesh>
      {/* Eyes */}
      {[-0.13, 0.13].map((x) => (
        <mesh key={x} position={[x, 1.57, 0.32]}>
          <sphereGeometry args={[0.055, 12, 12]} />
          <meshStandardMaterial color={accent} emissive={accent} emissiveIntensity={2.4} toneMapped={false} />
        </mesh>
      ))}

      {/* Antenna */}
      <mesh ref={antenna} position={[0, 1.85, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.3, 6]} />
        <meshStandardMaterial color="#9fb3c8" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0, 2.02, 0]}>
        <sphereGeometry args={[0.06, 12, 12]} />
        <meshStandardMaterial color="#a3e635" emissive="#a3e635" emissiveIntensity={2.2} toneMapped={false} />
      </mesh>

      {/* Arms */}
      {[-0.55, 0.55].map((x) => (
        <mesh key={x} position={[x, 0.95, 0]} castShadow>
          <capsuleGeometry args={[0.1, 0.4, 6, 10]} />
          <meshStandardMaterial color="#c3cfdd" metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}
