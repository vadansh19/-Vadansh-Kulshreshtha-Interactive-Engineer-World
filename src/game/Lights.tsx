import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import type { DirectionalLight } from 'three';
import { useGameStore } from '@/store/useGameStore';
import { damp } from '@/utils/math';

/**
 * Scene lighting that smoothly transitions between a bright day and a moody,
 * neon-lit night. A single shadow-casting key light tracks the sun/moon.
 */
export function Lights() {
  const timeOfDay = useGameStore((s) => s.timeOfDay);
  const quality = useGameStore((s) => s.quality);
  const isDay = timeOfDay === 'day';

  const keyRef = useRef<DirectionalLight>(null);
  const ambientRef = useRef<{ intensity: number }>(null);

  // Smoothly interpolate light intensities on day/night toggle.
  useFrame((_, dt) => {
    if (keyRef.current) {
      keyRef.current.intensity = damp(keyRef.current.intensity, isDay ? 2.6 : 0.5, 3, dt);
    }
    if (ambientRef.current) {
      ambientRef.current.intensity = damp(ambientRef.current.intensity, isDay ? 0.7 : 0.18, 3, dt);
    }
  });

  return (
    <>
      <ambientLight ref={ambientRef as never} intensity={isDay ? 0.7 : 0.18} />
      <hemisphereLight
        intensity={isDay ? 0.8 : 0.3}
        color={isDay ? '#bfe3ff' : '#2a3a66'}
        groundColor={isDay ? '#4a5a3a' : '#0a1024'}
      />
      <directionalLight
        ref={keyRef}
        position={isDay ? [40, 60, 20] : [-30, 45, -25]}
        intensity={isDay ? 2.6 : 0.5}
        color={isDay ? '#fff4e0' : '#8bb4ff'}
        castShadow={quality === 'high'}
        shadow-mapSize={[2048, 2048]}
        shadow-camera-near={1}
        shadow-camera-far={200}
        shadow-camera-left={-90}
        shadow-camera-right={90}
        shadow-camera-top={90}
        shadow-camera-bottom={-90}
        shadow-bias={-0.0004}
      />
      {/* Neon plaza fill lights (mostly felt at night). */}
      <pointLight position={[0, 8, 0]} intensity={isDay ? 6 : 22} color="#22d3ee" distance={70} decay={1.6} />
      <pointLight position={[-40, 6, -10]} intensity={isDay ? 0 : 16} color="#8b5cf6" distance={60} decay={1.8} />
      <pointLight position={[40, 6, -10]} intensity={isDay ? 0 : 16} color="#ec4899" distance={60} decay={1.8} />
    </>
  );
}
