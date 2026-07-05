import { Vector3 } from 'three';
import type { RapierRigidBody } from '@react-three/rapier';

/**
 * Shared, mutable player/camera state.
 *
 * The Player writes its world position and grounded flag here every frame; the
 * FollowCamera writes back the camera's forward vector (so movement is
 * camera-relative). Reading these avoids React re-renders in the hot path.
 */
export const playerState = {
  position: new Vector3(0, 1, 14),
  /** Camera-relative forward direction on the XZ plane (normalized, y = 0). */
  cameraForward: new Vector3(0, 0, -1),
  grounded: false,
  moving: false,
  /** The player's Rapier body, exposed so the camera can exclude it from rays. */
  rb: null as RapierRigidBody | null,
};
