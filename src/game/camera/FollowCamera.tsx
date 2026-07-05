import { useEffect, useRef } from 'react';
import { useThree, useFrame } from '@react-three/fiber';
import { useRapier } from '@react-three/rapier';
import { Vector3 } from 'three';
import { playerState } from '@/game/playerState';
import { useGameStore } from '@/store/useGameStore';
import { clamp, damp } from '@/utils/math';

const MIN_DIST = 5;
const MAX_DIST = 34;
const MIN_PITCH = 0.14;
const MAX_PITCH = 1.25;

const _focus = new Vector3();
const _desiredFocus = new Vector3();
const _camPos = new Vector3();
const _dir = new Vector3();

/**
 * Smooth third-person follow camera with:
 *  - drag-to-orbit (pointer / touch) and wheel zoom,
 *  - dynamic framing when a zone panel is open,
 *  - a cinematic auto-orbit during the intro,
 *  - raycast collision so the camera never clips through geometry.
 */
export function FollowCamera() {
  const { camera, gl } = useThree();
  const { rapier, world } = useRapier();

  // User-controlled targets (updated by pointer/wheel).
  const userYaw = useRef(0);
  const userPitch = useRef(0.5);
  const userDist = useRef(15);

  // Actual, damped values used to place the camera.
  const yaw = useRef(0);
  const pitch = useRef(0.5);
  const dist = useRef(15);
  const inited = useRef(false);

  // ---- input: drag to orbit, wheel to zoom --------------------------------
  useEffect(() => {
    const el = gl.domElement;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onDown = (e: PointerEvent) => {
      // Ignore secondary buttons; allow left / touch.
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      userYaw.current -= dx * 0.005;
      userPitch.current = clamp(userPitch.current - dy * 0.005, MIN_PITCH, MAX_PITCH);
    };
    const onUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      userDist.current = clamp(userDist.current + e.deltaY * 0.02, MIN_DIST, MAX_DIST);
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      el.removeEventListener('wheel', onWheel);
    };
  }, [gl]);

  useFrame((_, dtRaw) => {
    const dt = Math.min(dtRaw, 1 / 30);
    const store = useGameStore.getState();
    const phase = store.phase;

    let desiredYaw = userYaw.current;
    let desiredPitch = userPitch.current;
    let desiredDist = userDist.current;

    if (phase !== 'playing') {
      // Cinematic slow orbit around the plaza during loading / intro.
      userYaw.current += dt * 0.12;
      desiredYaw = userYaw.current;
      desiredPitch = 0.5;
      desiredDist = 44;
      _desiredFocus.set(0, 4, 0);
    } else if (store.activeZone) {
      // Frame the building whose panel is open.
      const z = store.activeZone;
      desiredPitch = 0.5;
      desiredDist = 20;
      _desiredFocus.set(z.position[0], 4, z.position[2]);
    } else {
      // Follow the player; nudge in a touch when near an interactable zone.
      if (store.nearestZoneId) desiredDist = userDist.current * 0.86;
      _desiredFocus.copy(playerState.position);
      _desiredFocus.y += 1.3;
    }

    if (!inited.current) {
      // Snap on first frame to avoid a fly-in from the origin.
      _focus.copy(_desiredFocus);
      yaw.current = desiredYaw;
      pitch.current = desiredPitch;
      dist.current = desiredDist;
      inited.current = true;
    }

    const foc = phase === 'playing' && !store.activeZone ? 14 : 5;
    _focus.lerp(_desiredFocus, 1 - Math.exp(-foc * dt));
    yaw.current = damp(yaw.current, desiredYaw, 8, dt);
    pitch.current = damp(pitch.current, desiredPitch, 8, dt);
    dist.current = damp(dist.current, desiredDist, 6, dt);

    // Spherical placement around the focus point.
    const cp = Math.cos(pitch.current);
    _camPos.set(
      _focus.x + Math.sin(yaw.current) * cp * dist.current,
      _focus.y + Math.sin(pitch.current) * dist.current,
      _focus.z + Math.cos(yaw.current) * cp * dist.current,
    );

    // ---- collision: don't let the camera clip through walls ---------------
    _dir.copy(_camPos).sub(_focus);
    const len = _dir.length();
    if (len > 0.001) {
      _dir.multiplyScalar(1 / len);
      const ray = new rapier.Ray(_focus, _dir);
      const hit = world.castRay(
        ray,
        len,
        true,
        undefined,
        undefined,
        undefined,
        playerState.rb ?? undefined,
      );
      if (hit) {
        const toi = (hit as { timeOfImpact?: number; toi?: number }).timeOfImpact ?? (hit as { toi?: number }).toi ?? len;
        const clamped = Math.max(MIN_DIST * 0.6, toi - 0.4);
        if (clamped < len) _camPos.copy(_focus).addScaledVector(_dir, clamped);
      }
    }

    camera.position.copy(_camPos);
    camera.lookAt(_focus);

    // Publish camera forward (XZ) so movement can be camera-relative.
    playerState.cameraForward.set(_focus.x - camera.position.x, 0, _focus.z - camera.position.z);
    if (playerState.cameraForward.lengthSq() > 0.0001) playerState.cameraForward.normalize();
  });

  return null;
}
