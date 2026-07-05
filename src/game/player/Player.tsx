import { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RigidBody, CapsuleCollider, useRapier, type RapierRigidBody } from '@react-three/rapier';
import { Group, Vector3 } from 'three';
import { Robot } from './Robot';
import { playerState } from '@/game/playerState';
import { inputState, attachKeyboard, resetInput } from '@/game/input';
import { getZone, PLAYER_START } from '@/config/world';
import { useGameStore } from '@/store/useGameStore';
import { audio } from '@/audio/AudioManager';

const WALK_SPEED = 7;
const SPRINT_SPEED = 12;
const JUMP_VELOCITY = 12;
const ACCEL = 12; // how quickly horizontal velocity approaches its target

const _forward = new Vector3();
const _right = new Vector3();
const _move = new Vector3();
const _rayOrigin = new Vector3();

/**
 * The player robot: a dynamic Rapier body with camera-relative movement,
 * ground-checked jumping, sprinting, and automatic "walk-to" navigation used by
 * the AI assistant and minimap.
 */
export function Player() {
  const body = useRef<RapierRigidBody>(null);
  const visual = useRef<Group>(null);
  const { rapier, world } = useRapier();

  const targetYaw = useRef(0);
  const posThrottle = useRef(0);
  const lastNavToken = useRef(0);

  // Attach keyboard listeners once.
  useEffect(() => {
    const detach = attachKeyboard(() => useGameStore.getState().unlock('first-move'));
    return () => {
      detach();
      resetInput();
    };
  }, []);

  useFrame((_, dtRaw) => {
    const rb = body.current;
    if (!rb) return;
    if (playerState.rb !== rb) playerState.rb = rb;
    const dt = Math.min(dtRaw, 1 / 30); // clamp large frame gaps
    const store = useGameStore.getState();

    // Current translation → shared state (for camera + minimap + proximity).
    const t = rb.translation();
    playerState.position.set(t.x, t.y, t.z);

    // ---- ground check via downward ray ------------------------------------
    _rayOrigin.set(t.x, t.y, t.z);
    const ray = new rapier.Ray(_rayOrigin, { x: 0, y: -1, z: 0 });
    const hit = world.castRay(ray, 1.35, true, undefined, undefined, undefined, rb);
    const grounded = hit !== null;
    playerState.grounded = grounded;

    // Freeze movement unless we're actively playing.
    if (store.phase !== 'playing') {
      rb.setLinvel({ x: 0, y: rb.linvel().y, z: 0 }, true);
      playerState.moving = false;
      return;
    }

    // ---- resolve desired movement direction -------------------------------
    _forward.copy(playerState.cameraForward).setY(0).normalize();
    _right.set(-_forward.z, 0, _forward.x);

    const moveF = (inputState.forward ? 1 : 0) - (inputState.backward ? 1 : 0) + inputState.joystick.y;
    const moveS = (inputState.right ? 1 : 0) - (inputState.left ? 1 : 0) + inputState.joystick.x;

    _move.set(0, 0, 0);

    // AI-assistant / minimap navigation overrides manual input.
    const nav = store.navTarget;
    if (nav) {
      const zone = getZone(nav.zoneId);
      if (zone) {
        const dx = zone.position[0] - t.x;
        const dz = zone.position[2] - t.z;
        const dist = Math.hypot(dx, dz);
        if (dist <= zone.radius - 1.5) {
          // Arrived — stop, open, and (once) announce.
          store.clearNav();
          if (nav.token !== lastNavToken.current) {
            lastNavToken.current = nav.token;
            store.openZone(zone.id);
            audio.play('open');
          }
        } else {
          // Drive straight toward the target in world space.
          _move.set(dx, 0, dz).normalize();
        }
      }
    } else {
      _move.copy(_forward).multiplyScalar(moveF).addScaledVector(_right, moveS);
    }

    const hasInput = _move.lengthSq() > 0.0001;
    if (hasInput) _move.normalize();

    const sprinting = inputState.sprint && !nav;
    const speed = sprinting ? SPRINT_SPEED : WALK_SPEED;

    // Smoothly approach the target horizontal velocity.
    const vel = rb.linvel();
    const targetX = hasInput ? _move.x * speed : 0;
    const targetZ = hasInput ? _move.z * speed : 0;
    const blend = 1 - Math.exp(-ACCEL * dt);
    const newX = vel.x + (targetX - vel.x) * blend;
    const newZ = vel.z + (targetZ - vel.z) * blend;

    // ---- jump --------------------------------------------------------------
    let newY = vel.y;
    if (inputState.jumpQueued) {
      inputState.jumpQueued = false;
      if (grounded) {
        newY = JUMP_VELOCITY;
        audio.play('jump');
        store.unlock('jump');
      }
    }

    rb.setLinvel({ x: newX, y: newY, z: newZ }, true);

    // ---- face the movement direction & bob --------------------------------
    playerState.moving = hasInput;
    if (hasInput && visual.current) {
      targetYaw.current = Math.atan2(_move.x, _move.z);
      audio.play('footstep');
    }
    if (visual.current) {
      // Shortest-path yaw interpolation.
      let diff = targetYaw.current - visual.current.rotation.y;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      visual.current.rotation.y += diff * Math.min(1, dt * 12);
    }

    // ---- throttled store write for the minimap ----------------------------
    posThrottle.current += dt;
    if (posThrottle.current > 0.12) {
      posThrottle.current = 0;
      store.setPlayerPos([t.x, t.y, t.z]);
    }

    // Safety net: if the robot somehow falls through the world, respawn.
    if (t.y < -20) {
      rb.setTranslation({ x: PLAYER_START[0], y: PLAYER_START[1], z: PLAYER_START[2] }, true);
      rb.setLinvel({ x: 0, y: 0, z: 0 }, true);
    }
  });

  return (
    <RigidBody
      ref={body}
      colliders={false}
      position={PLAYER_START}
      enabledRotations={[false, false, false]}
      linearDamping={0.4}
      canSleep={false}
      ccd
    >
      <CapsuleCollider args={[0.45, 0.5]} position={[0, 0.95, 0]} friction={0.6} />
      <group ref={visual}>
        <Robot />
      </group>
    </RigidBody>
  );
}
