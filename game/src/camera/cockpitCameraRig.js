export function createCockpitCameraRig() {
  const fov = 62;
  function update(cam, grp, ac, sk) {
    grp.updateMatrixWorld(true);
    const eX = sk.x * .05;
    const eY = .92 + sk.y * .08;
    const eZ = -.32;
    const lX = sk.x * .15;
    const lY = .76 - ac.pitch * .42;
    const lZ = -28;
    cam.position.set(eX, eY, eZ).applyMatrix4(grp.matrixWorld);
    const lw = cam.position.clone().set(lX, lY, lZ).applyMatrix4(grp.matrixWorld);
    const up = cam.up.set(0, 1, 0).applyQuaternion(grp.quaternion);
    cam.fov = fov;
    cam.updateProjectionMatrix();
    cam.up.copy(up);
    cam.lookAt(lw);
  }
  function resetUp(cam) {
    cam.up.set(0, 1, 0);
  }
  function getFov() {
    return fov;
  }
  return {
    update,
    resetUp,
    getFov,
  };
}
