import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { Group, Mesh } from 'three';
import type { Zone } from '@/types';
import { portfolio } from '@/data/portfolio';
import { useGameStore } from '@/store/useGameStore';

/**
 * Kind-specific building geometry. Each zone renders a visually distinct
 * structure built from primitives, with emissive accents in the zone colour.
 * Where it adds meaning, geometry is driven by the résumé data (e.g. the Skills
 * Tower has one floor per skill category, sized by proficiency).
 */

interface BuildingProps {
  zone: Zone;
}

function useSpin(speed = 0.4) {
  const ref = useRef<Mesh>(null);
  const reduced = useGameStore((s) => s.reducedMotion);
  useFrame((_, dt) => {
    if (ref.current && !reduced) ref.current.rotation.y += dt * speed;
  });
  return ref;
}

/* -------------------------------------------------------------------------- */

function AboutKiosk({ zone }: BuildingProps) {
  const ring = useSpin(0.5);
  return (
    <group>
      <mesh position={[0, 2.2, 0]} castShadow>
        <cylinderGeometry args={[1.6, 2, 4.4, 6]} />
        <meshStandardMaterial color="#0e1a30" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[0, 4.6, 0]} castShadow>
        <icosahedronGeometry args={[1.3, 0]} />
        <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={1.4} toneMapped={false} />
      </mesh>
      <mesh ref={ring} position={[0, 4.6, 0]} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[2.2, 0.06, 12, 60]} />
        <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={2} toneMapped={false} />
      </mesh>
    </group>
  );
}

function ExperienceGate({ zone }: BuildingProps) {
  const stops = portfolio.experience.length;
  return (
    <group>
      {/* Gateway arch */}
      {[-2.4, 2.4].map((x) => (
        <mesh key={x} position={[x, 3, 0]} castShadow>
          <boxGeometry args={[0.7, 6, 0.7]} />
          <meshStandardMaterial color="#0e1a30" metalness={0.8} roughness={0.3} emissive={zone.color} emissiveIntensity={0.3} />
        </mesh>
      ))}
      <mesh position={[0, 6.2, 0]} castShadow>
        <boxGeometry args={[6, 0.7, 0.7]} />
        <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={1} toneMapped={false} />
      </mesh>
      {/* Timeline pylons receding behind the gate — one per role */}
      {Array.from({ length: stops }).map((_, i) => (
        <mesh key={i} position={[i % 2 === 0 ? -1.8 : 1.8, 1 + i * 0.2, -3 - i * 3]} castShadow>
          <boxGeometry args={[1, 2 + i * 0.4, 1]} />
          <meshStandardMaterial color="#12213b" emissive={zone.color} emissiveIntensity={0.5} metalness={0.6} roughness={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function ProjectDistrict({ zone }: BuildingProps) {
  const count = Math.max(3, portfolio.projects.length + 2);
  const blocks = Array.from({ length: count }).map((_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const r = 2.6;
    return {
      x: Math.cos(angle) * r,
      z: Math.sin(angle) * r,
      h: 3 + ((i * 1.7) % 4),
    };
  });
  return (
    <group>
      {blocks.map((b, i) => (
        <mesh key={i} position={[b.x, b.h / 2, b.z]} castShadow>
          <boxGeometry args={[1.6, b.h, 1.6]} />
          <meshStandardMaterial color="#101c34" metalness={0.7} roughness={0.35} emissive={zone.color} emissiveIntensity={0.35} />
        </mesh>
      ))}
      <mesh position={[0, 3.4, 0]} castShadow>
        <boxGeometry args={[2.2, 6.8, 2.2]} />
        <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={0.9} metalness={0.5} roughness={0.3} />
      </mesh>
    </group>
  );
}

function SkillsTower({ zone }: BuildingProps) {
  const cats = portfolio.skills;
  let y = 0;
  const floors = cats.map((c) => {
    const h = 0.8 + (c.level / 100) * 1.8;
    const w = 3.4 - (c.level / 100) * 0.6;
    const item = { y: y + h / 2, h, w, level: c.level };
    y += h + 0.15;
    return item;
  });
  return (
    <group>
      {floors.map((f, i) => (
        <mesh key={i} position={[0, f.y, 0]} castShadow>
          <boxGeometry args={[f.w, f.h, f.w]} />
          <meshStandardMaterial
            color="#0d1730"
            emissive={zone.color}
            emissiveIntensity={0.3 + (f.level / 100) * 0.9}
            metalness={0.6}
            roughness={0.35}
          />
        </mesh>
      ))}
      <mesh position={[0, y + 0.6, 0]}>
        <coneGeometry args={[0.5, 1.4, 6]} />
        <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={1.6} toneMapped={false} />
      </mesh>
    </group>
  );
}

function EducationBuilding({ zone }: BuildingProps) {
  return (
    <group>
      <mesh position={[0, 2, 0]} castShadow>
        <boxGeometry args={[6, 4, 4]} />
        <meshStandardMaterial color="#101c34" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Columns */}
      {[-2.2, -0.7, 0.7, 2.2].map((x) => (
        <mesh key={x} position={[x, 1.6, 2.1]} castShadow>
          <cylinderGeometry args={[0.22, 0.22, 3.2, 12]} />
          <meshStandardMaterial color="#e2e8f0" metalness={0.2} roughness={0.6} />
        </mesh>
      ))}
      {/* Pediment / graduation cap */}
      <mesh position={[0, 4.6, 0]} castShadow>
        <boxGeometry args={[3, 0.2, 3]} />
        <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[0, 4.8, 0]} rotation={[0, Math.PI / 4, 0]}>
        <boxGeometry args={[3.4, 0.14, 3.4]} />
        <meshStandardMaterial color="#0e1a30" emissive={zone.color} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

function AchievementHall({ zone }: BuildingProps) {
  const trophy = useSpin(0.6);
  return (
    <group>
      <mesh position={[0, 0.4, 0]} receiveShadow>
        <cylinderGeometry args={[3.6, 3.8, 0.8, 32]} />
        <meshStandardMaterial color="#0e1a30" metalness={0.7} roughness={0.3} />
      </mesh>
      {/* Trophy */}
      <group position={[0, 2.4, 0]}>
        <mesh ref={trophy} castShadow>
          <cylinderGeometry args={[0.9, 0.3, 1.6, 16]} />
          <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={1.2} metalness={0.9} roughness={0.2} toneMapped={false} />
        </mesh>
        <mesh position={[0, -1.1, 0]}>
          <boxGeometry args={[0.9, 0.5, 0.9]} />
          <meshStandardMaterial color="#1b2540" metalness={0.6} roughness={0.4} />
        </mesh>
      </group>
      {/* Podium pillars */}
      {[-2.4, 0, 2.4].map((x, i) => (
        <mesh key={x} position={[x, 1 + i * 0, 0]} castShadow>
          <cylinderGeometry args={[0.4, 0.4, 2 + (i === 1 ? 1 : 0), 16]} />
          <meshStandardMaterial color="#12213b" emissive={zone.color} emissiveIntensity={0.4} />
        </mesh>
      ))}
    </group>
  );
}

function ContactStation({ zone }: BuildingProps) {
  const dish = useRef<Group>(null);
  const reduced = useGameStore((s) => s.reducedMotion);
  useFrame((state) => {
    if (dish.current && !reduced) {
      dish.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.6;
    }
  });
  return (
    <group>
      <mesh position={[0, 2.5, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.6, 5, 12]} />
        <meshStandardMaterial color="#0e1a30" metalness={0.8} roughness={0.3} />
      </mesh>
      <group ref={dish} position={[0, 5, 0]}>
        <mesh rotation={[Math.PI / 3, 0, 0]} castShadow>
          <sphereGeometry args={[1.6, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2.4]} />
          <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={0.6} side={2} metalness={0.5} roughness={0.3} />
        </mesh>
      </group>
      {/* Signal rings */}
      <mesh position={[0, 5.4, 0]}>
        <torusGeometry args={[2.4, 0.04, 8, 48]} />
        <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={2} toneMapped={false} />
      </mesh>
    </group>
  );
}

function InterviewRoom({ zone }: BuildingProps) {
  return (
    <group>
      <mesh position={[0, 2, 0]} castShadow>
        <boxGeometry args={[6.5, 4, 5]} />
        <meshStandardMaterial color="#0f1a30" metalness={0.5} roughness={0.45} />
      </mesh>
      {/* Big glowing screen on the facade */}
      <mesh position={[0, 2.4, 2.55]}>
        <planeGeometry args={[4.6, 2.6]} />
        <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={1.3} toneMapped={false} />
      </mesh>
      <mesh position={[0, 4.3, 0]} castShadow>
        <boxGeometry args={[7, 0.4, 5.4]} />
        <meshStandardMaterial color={zone.color} emissive={zone.color} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

const MODELS: Record<Zone['kind'], (p: BuildingProps) => JSX.Element> = {
  about: AboutKiosk,
  experience: ExperienceGate,
  projects: ProjectDistrict,
  skills: SkillsTower,
  education: EducationBuilding,
  achievements: AchievementHall,
  contact: ContactStation,
  interview: InterviewRoom,
};

export function Building({ zone }: BuildingProps) {
  const Model = MODELS[zone.kind];
  return <Model zone={zone} />;
}
