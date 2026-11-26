import { clamp, damp } from '../core/mathUtils.js';

export function createChaseCameraRig() {
  const pos = { x: 1000, y: 120, z: 40 };
  const target = { x: 950, y: 112, z: 32 };

  function update(camera, ac, shake, dt, immediate = false) {
    const fwdX = -Math.sin(ac.yaw);
    const fwdZ = -Math.cos(ac.yaw);
    const dist = 16.5 + clamp(ac.airspeed - 45, 0, 40) * 0.1;
    const desiredX = ac.x - fwdX * dist + shake.x * 0.4;
    const desiredY = ac.y + 4.4 - Math.sin(ac.pitch) * 3.5 + shake.y * 0.4;
    const desiredZ = ac.z - fwdZ * dist;

    const lookX = ac.x + fwdX * 26;
    const lookY = ac.y + 1.4 + Math.sin(ac.pitch) * 14;
    const lookZ = ac.z + fwdZ * 26;

    if (immediate) {
      pos.x = desiredX; pos.y = desiredY; pos.z = desiredZ;
      target.x = lookX; target.y = lookY; target.z = lookZ;
    } else {
      pos.x = damp(pos.x, desiredX, 6.5, dt);
      pos.y = damp(pos.y, desiredY, 5.5, dt);
      pos.z = damp(pos.z, desiredZ, 6.5, dt);
      target.x = damp(target.x, lookX, 9, dt);
      target.y = damp(target.y, lookY, 9, dt);
      target.z = damp(target.z, lookZ, 9, dt);
    }

    camera.fov = damp(camera.fov, 54 + clamp(ac.airspeed - 40, 0, 45) * 0.16, 4, dt);
    camera.updateProjectionMatrix();
    camera.position.set(pos.x, pos.y, pos.z);
    camera.lookAt(target.x, target.y, target.z);
  }

  return { update };
}
