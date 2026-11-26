export function createHangarOrbitCam() {
  let angle = 0.78;
  const cx = -95;
  const cy = 16.4;
  const cz = -36;
  const radius = 15.5;

  function resetAngle(val = 0.78) {
    angle = val;
  }

  function update(camera, dt, fixedAngle = null) {
    if (fixedAngle !== null) {
      angle = fixedAngle;
    } else {
      angle += dt * 0.18;
    }

    camera.up.set(0, 1, 0);
    camera.fov = 48;
    camera.updateProjectionMatrix();
    camera.position.set(
      cx + Math.cos(angle) * radius,
      cy + 4.2,
      cz + Math.sin(angle) * radius,
    );
    camera.lookAt(cx - 1.5, cy + 0.6, cz);
  }

  return { update, resetAngle };
}
