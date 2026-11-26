import * as THREE from '../../vendor/three.module.min.js';

export function buildNavStrobeLights() {
  const group = new THREE.Group();
  const sphere = new THREE.SphereGeometry(0.14, 8, 8);

  const portLight = new THREE.Mesh(sphere, new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  portLight.position.set(-6.35, 0.54, -0.1);

  const stbdLight = new THREE.Mesh(sphere, new THREE.MeshBasicMaterial({ color: 0x22c55e }));
  stbdLight.position.set(6.35, 0.54, -0.1);

  const strobeMat = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  const tailStrobe = new THREE.Mesh(sphere, strobeMat);
  tailStrobe.position.set(0, 1.82, 4.45);

  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a, transparent: true, opacity: 0.14, depthWrite: false, side: THREE.DoubleSide,
  });
  const landingBeam = new THREE.Mesh(new THREE.ConeGeometry(2.6, 18, 12, 1, true), beamMat);
  landingBeam.rotation.x = Math.PI / 2;
  landingBeam.position.set(0, -0.45, -12.5);

  group.add(portLight, stbdLight, tailStrobe, landingBeam);

  function update(elapsed, gearDown, timeMode) {
    const flash = (elapsed % 1.1) < 0.12 ? 1.8 : 0.35;
    tailStrobe.scale.setScalar(flash);
    landingBeam.visible = gearDown && timeMode !== 'golden';
    beamMat.opacity = timeMode === 'twilight' ? 0.18 : 0.12;
  }

  return { group, update };
}
