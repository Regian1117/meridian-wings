export function createTouchdownCrashCam() {
  const o = { x: -17.5, y: 3.8, z: 23.5 };
  function setOffset(x, y, z) {
    o.x = x;
    o.y = y;
    o.z = z;
  }
  function update(cam, ac) {
    cam.up.set(0, 1, 0);
    cam.fov = 44;
    cam.updateProjectionMatrix();
    cam.position.set(
      ac.x + o.x,
      Math.max(17.5, ac.y + o.y),
      ac.z + o.z,
    );
    cam.lookAt(ac.x + 15.5, ac.y + 1.1, ac.z + 2.5);
  }
  function getOffset() {
    return { ...o };
  }
  return {
    update,
    setOffset,
    getOffset,
  };
}
