export function createHangarOrbitCam() {
  let ang = .78;
  const cx = -95;
  const cy = 16.4;
  const cz = -36;
  const r = 15.5;
  function resetAngle(v = .78) {
    ang = v;
  }
  function update(cam, dt, fixed = null) {
    ang = fixed !== null ? fixed : ang + dt * .18;
    cam.up.set(0, 1, 0);
    cam.fov = 48;
    cam.updateProjectionMatrix();
    cam.position.set(
      cx + Math.cos(ang) * r,
      cy + 4.2,
      cz + Math.sin(ang) * r,
    );
    cam.lookAt(cx - 1.5, cy + .6, cz);
  }
  return {
    update,
    resetAngle,
  };
}
