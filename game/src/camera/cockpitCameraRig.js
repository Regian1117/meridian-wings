export function createCockpitCameraRig() {
  const defaultFov = 62;

  function update(camera, aircraftGroup, ac, shake) {
    aircraftGroup.updateMatrixWorld(true);
    const eyeX = shake.x * 0.05;
    const eyeY = 0.92 + shake.y * 0.08;
    const eyeZ = -0.32;

    const lookX = shake.x * 0.15;
    const lookY = 0.76 - ac.pitch * 0.42;
    const lookZ = -28;

    camera.position.set(eyeX, eyeY, eyeZ).applyMatrix4(aircraftGroup.matrixWorld);
    const lookWorld = camera.position.clone();
    lookWorld.set(lookX, lookY, lookZ).applyMatrix4(aircraftGroup.matrixWorld);

    const upVec = camera.up.set(0, 1, 0).applyQuaternion(aircraftGroup.quaternion);
    camera.fov = defaultFov;
    camera.updateProjectionMatrix();
    camera.up.copy(upVec);
    camera.lookAt(lookWorld);
  }

  function resetUp(camera) {
    camera.up.set(0, 1, 0);
  }

  function getFov() {
    return defaultFov;
  }

  return { update, resetUp, getFov };
}
