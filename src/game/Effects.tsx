import { EffectComposer, Bloom, Vignette, SMAA } from '@react-three/postprocessing';
import { useGameStore } from '@/store/useGameStore';

/**
 * Post-processing stack. Bloom gives the neon signage its glow; a subtle
 * vignette focuses attention on the plaza. Disabled on the "low" quality tier
 * (and implicitly cheaper for reduced-motion users) to protect frame-rate.
 */
export function Effects() {
  const quality = useGameStore((s) => s.quality);
  if (quality !== 'high') return null;

  return (
    <EffectComposer multisampling={0} enableNormalPass={false}>
      <Bloom
        intensity={0.9}
        luminanceThreshold={0.55}
        luminanceSmoothing={0.2}
        mipmapBlur
        radius={0.7}
      />
      <Vignette eskil={false} offset={0.25} darkness={0.75} />
      <SMAA />
    </EffectComposer>
  );
}
