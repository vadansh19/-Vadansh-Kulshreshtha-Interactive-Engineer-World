import { Suspense, useEffect } from 'react';
import { GameCanvas } from '@/game/GameCanvas';
import { LoadingScreen } from '@/ui/LoadingScreen';
import { Intro } from '@/ui/Intro';
import { HUD } from '@/ui/HUD';
import { InfoPanel } from '@/ui/InfoPanel';
import { AchievementToasts } from '@/ui/AchievementToasts';
import { Assistant } from '@/ui/Assistant';
import { HelpOverlay } from '@/ui/HelpOverlay';
import { useGlobalShortcuts } from '@/hooks/useGlobalShortcuts';
import { useGameStore } from '@/store/useGameStore';
import { audio } from '@/audio/AudioManager';

/**
 * Root application. Renders the persistent 3D canvas with a stack of 2D UI
 * overlays whose visibility is driven by the game phase.
 */
export default function App() {
  useGlobalShortcuts();

  const phase = useGameStore((s) => s.phase);
  const muted = useGameStore((s) => s.muted);

  // Keep the audio engine's mute flag in sync with the store.
  useEffect(() => {
    audio.setMuted(muted);
  }, [muted]);

  // Start ambient music once the player enters the world.
  useEffect(() => {
    if (phase === 'playing') audio.startMusic();
  }, [phase]);

  return (
    <div className="relative h-full w-full select-none overflow-hidden bg-ink-900">
      {/* The 3D world is always mounted so it is ready by the time we play. */}
      <Suspense fallback={null}>
        <GameCanvas />
      </Suspense>

      {/* 2D UI overlays */}
      <AchievementToasts />
      {phase === 'playing' && (
        <>
          <HUD />
          <InfoPanel />
          <Assistant />
          <HelpOverlay />
        </>
      )}
      {phase === 'intro' && <Intro />}
      {phase === 'loading' && <LoadingScreen />}
    </div>
  );
}
