import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sky, Stars, Environment, Lightformer, Cloud, Clouds } from '@react-three/drei';
import { Color, FogExp2, MeshBasicMaterial } from 'three';
import { useGameStore } from '@/store/useGameStore';

const DAY_BG = new Color('#8ec5ff');
const NIGHT_BG = new Color('#050914');
const DAY_FOG = new Color('#bcd8ff');
const NIGHT_FOG = new Color('#0a1024');

/**
 * Sky, stars, clouds, fog and image-based lighting. The environment map is
 * built procedurally from <Lightformer>s so there is no external HDRI to fetch —
 * keeping the site self-contained and CSP-friendly on static hosts.
 */
export function SceneEnvironment() {
  const timeOfDay = useGameStore((s) => s.timeOfDay);
  const reducedMotion = useGameStore((s) => s.reducedMotion);
  const isDay = timeOfDay === 'day';

  const bg = useMemo(() => new Color(isDay ? DAY_BG : NIGHT_BG), []); // eslint-disable-line react-hooks/exhaustive-deps
  const fog = useMemo(() => new FogExp2(isDay ? DAY_FOG.getHex() : NIGHT_FOG.getHex(), 0.014), []); // eslint-disable-line react-hooks/exhaustive-deps

  useFrame((state, dt) => {
    const t = Math.min(1, dt * 2.5);
    bg.lerp(isDay ? DAY_BG : NIGHT_BG, t);
    fog.color.lerp(isDay ? DAY_FOG : NIGHT_FOG, t);
    fog.density += (( isDay ? 0.01 : 0.016) - fog.density) * t;
    state.scene.background = bg;
    state.scene.fog = fog;
  });

  return (
    <>
      {isDay ? (
        <Sky sunPosition={[40, 30, 20]} turbidity={6} rayleigh={1.2} mieCoefficient={0.02} />
      ) : (
        <Stars radius={180} depth={60} count={reducedMotion ? 1200 : 3500} factor={5} saturation={0} fade speed={reducedMotion ? 0 : 0.6} />
      )}

      {!reducedMotion && (
        <Clouds material={MeshBasicMaterial} limit={40} range={120}>
          <Cloud
            seed={7}
            segments={24}
            bounds={[120, 8, 120]}
            volume={9}
            position={[0, 42, -20]}
            opacity={isDay ? 0.5 : 0.16}
            color={isDay ? '#ffffff' : '#6b7db8'}
            growth={6}
            speed={0.14}
          />
        </Clouds>
      )}

      <Environment resolution={128} frames={1}>
        <Lightformer form="rect" intensity={isDay ? 2 : 0.6} position={[0, 12, -12]} scale={[30, 12, 1]} color="#bfe3ff" />
        <Lightformer form="rect" intensity={isDay ? 1 : 1.4} position={[-14, 6, 8]} scale={[12, 8, 1]} color="#22d3ee" />
        <Lightformer form="rect" intensity={isDay ? 1 : 1.4} position={[14, 6, 8]} scale={[12, 8, 1]} color="#8b5cf6" />
        <Lightformer form="ring" intensity={isDay ? 0.6 : 1} position={[0, 6, 14]} scale={6} color="#ec4899" />
      </Environment>
    </>
  );
}
