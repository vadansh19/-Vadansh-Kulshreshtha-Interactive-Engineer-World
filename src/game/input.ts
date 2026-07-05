/**
 * Shared movement-input state.
 *
 * Both the keyboard listener and the on-screen mobile joystick write into this
 * single mutable object; the Player reads it every frame. Keeping it outside of
 * React state avoids re-rendering the component tree 60×/second.
 */
export interface InputState {
  forward: boolean;
  backward: boolean;
  left: boolean;
  right: boolean;
  sprint: boolean;
  /** Analog joystick vector, each axis in [-1, 1]. y > 0 means forward. */
  joystick: { x: number; y: number };
  /** Edge-triggered jump request; the Player consumes and resets it. */
  jumpQueued: boolean;
}

export const inputState: InputState = {
  forward: false,
  backward: false,
  left: false,
  right: false,
  sprint: false,
  joystick: { x: 0, y: 0 },
  jumpQueued: false,
};

const KEY_MAP: Record<string, keyof Omit<InputState, 'joystick' | 'jumpQueued'>> = {
  KeyW: 'forward',
  ArrowUp: 'forward',
  KeyS: 'backward',
  ArrowDown: 'backward',
  KeyA: 'left',
  ArrowLeft: 'left',
  KeyD: 'right',
  ArrowRight: 'right',
  ShiftLeft: 'sprint',
  ShiftRight: 'sprint',
};

/** Registers keyboard movement listeners. Returns a cleanup function. */
export function attachKeyboard(onFirstMove?: () => void): () => void {
  let moved = false;

  const setKey = (code: string, value: boolean) => {
    const action = KEY_MAP[code];
    if (action) {
      inputState[action] = value;
      if (value && !moved && (action === 'forward' || action === 'backward' || action === 'left' || action === 'right')) {
        moved = true;
        onFirstMove?.();
      }
    }
    if ((code === 'Space') && value) {
      inputState.jumpQueued = true;
    }
  };

  const isTypingTarget = (el: EventTarget | null) => {
    const node = el as HTMLElement | null;
    if (!node) return false;
    const tag = node.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || node.isContentEditable;
  };

  const onDown = (e: KeyboardEvent) => {
    if (isTypingTarget(e.target)) return;
    if (e.code in KEY_MAP || e.code === 'Space') {
      // Prevent the page from scrolling on Space / arrows.
      e.preventDefault();
      setKey(e.code, true);
    }
  };
  const onUp = (e: KeyboardEvent) => {
    if (e.code in KEY_MAP || e.code === 'Space') setKey(e.code, false);
  };
  // Reset when the window loses focus so keys don't get "stuck".
  const onBlur = () => resetInput();

  window.addEventListener('keydown', onDown);
  window.addEventListener('keyup', onUp);
  window.addEventListener('blur', onBlur);

  return () => {
    window.removeEventListener('keydown', onDown);
    window.removeEventListener('keyup', onUp);
    window.removeEventListener('blur', onBlur);
  };
}

export function resetInput() {
  inputState.forward = false;
  inputState.backward = false;
  inputState.left = false;
  inputState.right = false;
  inputState.sprint = false;
  inputState.joystick.x = 0;
  inputState.joystick.y = 0;
}
