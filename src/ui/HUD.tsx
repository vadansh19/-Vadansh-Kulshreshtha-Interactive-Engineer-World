import { useIsMobile } from '@/hooks/useIsMobile';
import { TopBar } from './hud/TopBar';
import { Minimap } from './hud/Minimap';
import { Joystick } from './hud/Joystick';
import { MobileButtons } from './hud/MobileButtons';
import { ControlsHint } from './hud/ControlsHint';
import { InteractionPrompt } from './hud/InteractionPrompt';
import { RunStatus } from './hud/RunStatus';

/**
 * Heads-up display shown while playing. Pointer events are disabled on the
 * container so the 3D canvas stays draggable; individual controls re-enable
 * them where needed.
 */
export function HUD() {
  const isMobile = useIsMobile();

  return (
    <div className="pointer-events-none fixed inset-0 z-30">
      <RunStatus />
      <TopBar />
      <Minimap />
      <InteractionPrompt />
      {isMobile ? (
        <>
          <Joystick />
          <MobileButtons />
        </>
      ) : (
        <ControlsHint />
      )}
    </div>
  );
}
