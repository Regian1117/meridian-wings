import * as THREE from '../../vendor/three.module.min.js';

export function createWeatherSquallSystem(scene) {
  const N = 260, p = new Float32Array(N * 6);
  for (let i = 0; i < N; i++) {
    const x = (Math.random() - .5) * 95, y = (Math.random() - .5) * 60, z = (Math.random() - .5) * 95;
    p[i * 6] = x; p[i * 6 + 1] = y; p[i * 6 + 2] = z; p[i * 6 + 3] = x - 1.1; p[i * 6 + 4] = y - 3.4; p[i * 6 + 5] = z - 1.4;
  }
  const g = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3));
  const rain = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0xe2e8f0, transparent: true, opacity: .62 }));
  rain.visible = false; scene.add(rain);
  const pts = [[530, 290, -180], [548, 232, -176], [526, 180, -172], [556, 126, -168], [534, 68, -166], [555, 10, -165]].map(([x, y, z]) => new THREE.Vector3(x, y, z));
  const bolt = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0xf8fafc, transparent: true, opacity: .98 }));
  const glow = new THREE.Mesh(new THREE.CylinderGeometry(2.0, .8, 280, 6), new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: .45 }));
  glow.position.set(542, 150, -172); bolt.visible = glow.visible = false; scene.add(bolt, glow);
  function update(ac, sq, dt, st) {
    const on = sq > .1; rain.visible = on;
    if (st && st.weather.frontEtaSec > 0) st.weather.frontEtaSec = Math.max(0, st.weather.frontEtaSec - dt);
    if (!on) { bolt.visible = glow.visible = false; return; }
    rain.position.set(ac.x, ac.y, ac.z);
    const a = g.attributes.position;
    for (let i = 0; i < N; i++) {
      let y = a.getY(i * 2) - 62 * dt; if (y < -30) y += 60;
      const x = a.getX(i * 2), z = a.getZ(i * 2);
      a.setXYZ(i * 2, x, y, z); a.setXYZ(i * 2 + 1, x - 1.1, y - 3.4, z - 1.4);
    }
    a.needsUpdate = true;
    bolt.visible = glow.visible = st ? (st.frameCount < 4 || (st.elapsed % 4.5) < .35) : true;
  }
  return { update };
}
