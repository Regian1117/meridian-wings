import * as THREE from '../../vendor/three.module.min.js';

export function createWeatherSquallSystem(scene) {
  const count = 360;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 90;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 60;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 90;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xbae6fd, size: 0.45, transparent: true, opacity: 0.55,
  });
  const rain = new THREE.Points(geo, mat);
  rain.visible = false;
  scene.add(rain);

  function update(ac, squallIntensity, dt) {
    rain.visible = squallIntensity > 0.1;
    if (!rain.visible) return;
    rain.position.set(ac.x, ac.y, ac.z);
    const pos = geo.attributes.position;
    for (let i = 0; i < count; i++) {
      let y = pos.getY(i) - 55 * dt;
      if (y < -30) y += 60;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
  }

  return { update };
}
