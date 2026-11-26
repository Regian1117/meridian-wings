import { clamp, damp } from '../core/mathUtils.js';

export function createChaseCameraRig() {
  const pos = { x: 1000, y: 120, z: 40 }, tgt = { x: 950, y: 112, z: 32 };
  function update(cam, ac, sk, dt, imm = false) {
    const fX = -Math.sin(ac.yaw), fZ = -Math.cos(ac.yaw);
    const rX = Math.cos(ac.yaw), rZ = -Math.sin(ac.yaw);
    const d = 13.6 + clamp(ac.airspeed - 45, 0, 40) * .08;
    const dX = ac.x - fX * d - rX * 2.3 + sk.x * .4;
    const dY = ac.y + 3.4 - Math.sin(ac.pitch) * 2.5 + sk.y * .4;
    const dZ = ac.z - fZ * d - rZ * 2.3;
    const lX = ac.x + fX * 38, lY = ac.y + .4 + Math.sin(ac.pitch) * 14, lZ = ac.z + fZ * 38;
    if (imm) {
      pos.x = dX; pos.y = dY; pos.z = dZ;
      tgt.x = lX; tgt.y = lY; tgt.z = lZ;
    } else {
      pos.x = damp(pos.x, dX, 6.5, dt);
      pos.y = damp(pos.y, dY, 5.5, dt);
      pos.z = damp(pos.z, dZ, 6.5, dt);
      tgt.x = damp(tgt.x, lX, 9, dt);
      tgt.y = damp(tgt.y, lY, 9, dt);
      tgt.z = damp(tgt.z, lZ, 9, dt);
    }
    cam.fov = damp(cam.fov, 54 + clamp(ac.airspeed - 40, 0, 45) * .14, 4, dt);
    cam.updateProjectionMatrix();
    cam.position.set(pos.x, pos.y, pos.z);
    cam.lookAt(tgt.x, tgt.y, tgt.z);
  }
  return {
    update,
  };
}
