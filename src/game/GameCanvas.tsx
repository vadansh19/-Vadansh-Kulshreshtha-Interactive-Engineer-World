import { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Physics } from '@react-three/rapier';
import { AdaptiveDpr, Preload } from '@react-three/drei';
import { Experience } from './Experience';
import { useGameStore } from '@/store/useGameStore';

/**
 * The persistent WebGL surface. Everything 3D lives inside this <Canvas>.
 * The canvas is fixed behind the UI layer and spans the viewport.
 */
export function GameCanvas() {
  const quality = useGameStore((s) => s.quality);

  return (
    <div className="fixed inset-0">
      <Canvas
        shadows={quality === 'high'}
        dpr={[1, quality === 'high' ? 2 : 1.25]}
        gl={{
          antialias: quality === 'high',
          powerPreference: 'high-performance',
          alpha: false,
          stencil: false,
        }}
        camera={{ fov: 55, near: 0.1, far: 600, position: [0, 18, 34] }}
      >
        <Suspense fallback={null}>
          <Physics gravity={[0, -30, 0]} timeStep="vary">
            <Experience />
          </Physics>
          <Preload all />
        </Suspense>
        <AdaptiveDpr pixelated />
      </Canvas>
    </div>
  );
}
