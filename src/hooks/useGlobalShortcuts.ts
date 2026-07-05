import { useEffect } from 'react';
import { useGameStore } from '@/store/useGameStore';
import { audio } from '@/audio/AudioManager';

const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'KeyB',
  'KeyA',
];

/**
 * Global keyboard shortcuts available while playing:
 *  M — mute · N — day/night · H — help · / — assistant · Esc — close · ↑↑↓↓←→←→BA
 */
export function useGlobalShortcuts() {
  useEffect(() => {
    let konamiIndex = 0;

    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      const store = useGameStore.getState();

      // Konami easter egg (works even off the game surface, unless typing).
      if (!typing) {
        if (e.code === KONAMI[konamiIndex]) {
          konamiIndex += 1;
          if (konamiIndex === KONAMI.length) {
            store.unlock('konami');
            audio.play('achievement');
            konamiIndex = 0;
          }
        } else {
          konamiIndex = e.code === KONAMI[0] ? 1 : 0;
        }
      }

      if (typing) {
        if (e.key === 'Escape') (target as HTMLElement).blur();
        return;
      }

      switch (e.key) {
        case 'm':
        case 'M':
          store.toggleMute();
          audio.setMuted(!store.muted);
          break;
        case 'n':
        case 'N':
          store.toggleTimeOfDay();
          audio.play('click');
          break;
        case 'h':
        case 'H':
        case '?':
          store.toggleHelp();
          audio.play('click');
          break;
        case '/':
          e.preventDefault();
          store.setAssistantOpen(true);
          audio.play('nav');
          break;
        case 'e':
        case 'E':
        case 'f':
        case 'F':
        case 'Enter':
          if (!store.activeZone && !store.assistantOpen && store.nearestZoneId) {
            store.openZone(store.nearestZoneId);
            audio.play('open');
          }
          break;
        case 'Escape':
          if (store.activeZone) {
            store.closeZone();
            audio.play('close');
          } else if (store.assistantOpen) store.setAssistantOpen(false);
          else if (store.showHelp) store.toggleHelp();
          break;
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
}
