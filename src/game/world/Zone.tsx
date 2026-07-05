import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CuboidCollider } from '@react-three/rapier';
import { Html } from '@react-three/drei';
import type { Mesh } from 'three';
import type { Vec3, Zone as ZoneType } from '@/types';
import { Building } from './buildings';
import { useGameStore } from '@/store/useGameStore';
import { audio } from '@/audio/AudioManager';

/** Approximate physics footprint (half-extents) + label height per zone kind. */
const FOOTPRINT: Record<ZoneType['kind'], { half: Vec3; labelY: number }> = {
  about: { half: [2, 3, 2], labelY: 7 },
  experience: { half: [3.5, 4, 3], labelY: 8 },
  projects: { half: [3.2, 4, 3.2], labelY: 8.5 },
  skills: { half: [2, 6, 2], labelY: 12 },
  education: { half: [3.2, 2.6, 2.2], labelY: 6.5 },
  achievements: { half: [3.8, 2, 3.8], labelY: 5.5 },
  contact: { half: [1.2, 3, 1.2], labelY: 8 },
  interview: { half: [3.4, 2.4, 2.7], labelY: 6.5 },
};

interface ZoneProps {
  zone: ZoneType;
}

export function Zone({ zone }: ZoneProps) {
  const { half, labelY } = FOOTPRINT[zone.kind];
  const ringRef = useRef<Mesh>(null);

  const isNear = useGameStore((s) => s.nearestZoneId === zone.id);
  const visited = useGameStore((s) => Boolean(s.visitedZones[zone.id]));

  // Pulse the interaction ring while the player is in range.
  useFrame((state) => {
    if (!ringRef.current) return;
    const t = state.clock.elapsedTime;
    const target = isNear ? 1 : 0;
    const mat = ringRef.current.material as { opacity: number };
    mat.opacity += (target * (0.5 + Math.sin(t * 4) * 0.25) - mat.opacity) * 0.15;
    const s = 1 + (isNear ? Math.sin(t * 3) * 0.06 : 0);
    ringRef.current.scale.setScalar(s);
  });

  const handleClick = (e: { stopPropagation: () => void }) => {
    e.stopPropagation();
    const store = useGameStore.getState();
    if (store.nearestZoneId === zone.id) {
      store.openZone(zone.id);
      audio.play('open');
    } else {
      store.navigateTo(zone.id);
      audio.play('nav');
    }
  };

  return (
    <group
      position={zone.position}
      rotation={[0, zone.rotationY ?? 0, 0]}
      onClick={handleClick}
      onPointerOver={() => (document.body.style.cursor = 'pointer')}
      onPointerOut={() => (document.body.style.cursor = 'default')}
    >
      {/* Solid building with a physics collider so the player bumps into it. */}
      <RigidBody type="fixed" colliders={false}>
        <Building zone={zone} />
        <CuboidCollider args={half} position={[0, half[1], 0]} />
      </RigidBody>

      {/* Ground interaction ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.08, 0]}>
        <ringGeometry args={[zone.radius - 0.6, zone.radius, 64]} />
        <meshBasicMaterial color={zone.color} transparent opacity={0} toneMapped={false} />
      </mesh>

      {/* Beacon light beam + point light so zones are visible from afar */}
      <mesh position={[0, 16, 0]}>
        <cylinderGeometry args={[0.12, 0.12, 32, 8]} />
        <meshBasicMaterial color={zone.color} transparent opacity={0.28} toneMapped={false} />
      </mesh>
      <pointLight position={[0, labelY - 1, 0]} color={zone.color} intensity={isNear ? 14 : 6} distance={26} decay={2} />

      {/* Floating sign label */}
      <Html position={[0, labelY, 0]} center distanceFactor={22} zIndexRange={[20, 0]} pointerEvents="none">
        <div className="pointer-events-none flex flex-col items-center gap-1 text-center">
          <div
            className="glass-strong rounded-xl px-4 py-2 shadow-glow"
            style={{ borderColor: `${zone.color}66` }}
          >
            <div className="flex items-center gap-2">
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: zone.color, boxShadow: `0 0 10px ${zone.color}` }}
              />
              <span className="whitespace-nowrap text-base font-semibold text-white">{zone.title}</span>
              {visited && <span className="text-neon-lime">✓</span>}
            </div>
            <div className="whitespace-nowrap text-[11px] text-slate-300">{zone.subtitle}</div>
          </div>
          {isNear && (
            <div
              className="animate-float whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold text-ink-900"
              style={{ background: zone.color }}
            >
              Press E / tap to enter
            </div>
          )}
        </div>
      </Html>
    </group>
  );
}
