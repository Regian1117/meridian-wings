export function createTouchdownCrashCam() {
  const offset = { x: -16, y: 3.2, z: 18 };

  function setOffset(x, y, z) {
    offset.x = x;
    offset.y = y;
    offset.z = z;
  }

  function update(camera, ac) {
    camera.up.set(0, 1, 0);
    camera.fov = 46;
    camera.updateProjectionMatrix();

    // Frame aircraft on left-midground so right-side Debrief card stays clear
    const camX = ac.x + offset.x;
    const camY = Math.max(17.2, ac.y + offset.y);
    const camZ = ac.z + offset.z;
    camera.position.set(camX, camY, camZ);

    const lookX = ac.x + 8;
    const lookY = ac.y + 1.2;
    const lookZ = ac.z + 4;
    camera.lookAt(lookX, lookY, lookZ);
  }

  function getOffset() {
    return { ...offset };
  }

  return { update, setOffset, getOffset };
}
