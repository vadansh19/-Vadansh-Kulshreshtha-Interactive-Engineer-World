import { SceneEnvironment } from './SceneEnvironment';
import { Lights } from './Lights';
import { Effects } from './Effects';
import { Ground } from './world/Ground';
import { Plaza } from './world/Plaza';
import { Zones } from './world/Zones';
import { Drones } from './world/Drones';
import { AmbientParticles } from './world/AmbientParticles';
import { Player } from './player/Player';
import { FollowCamera } from './camera/FollowCamera';

/**
 * The composed 3D scene. Everything that lives in the world is assembled here.
 * Physics is provided by the <Physics> wrapper one level up.
 */
export function Experience() {
  return (
    <>
      <SceneEnvironment />
      <Lights />

      {/* Static world */}
      <Ground />
      <Plaza />
      <Zones />

      {/* Living world */}
      <Drones />
      <AmbientParticles />

      {/* Player + camera */}
      <Player />
      <FollowCamera />

      {/* Post-processing */}
      <Effects />
    </>
  );
}
