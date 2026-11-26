import * as THREE from '../../vendor/three.module.min.js';

export function buildNavStrobeLights(tex) {
  const g = new THREE.Group(), sph = new THREE.SphereGeometry(.14, 8, 8);
  const mk = (x, y, z, col, sc) => {
    const m = new THREE.Mesh(sph, new THREE.MeshBasicMaterial({ color: col }));
    m.position.set(x, y, z);
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: tex?.halo || null, color: col, transparent: true, opacity: .78, blending: THREE.AdditiveBlending, depthWrite: false,
    }));
    sp.scale.set(sc, sc, 1); m.add(sp); g.add(m); return m;
  };
  mk(-6.35, .54, -.1, 0xef4444, 1.8);
  mk(6.35, .54, -.1, 0x22c55e, 1.8);
  const tail = mk(0, 1.82, 4.45, 0xf8fafc, 1.5);
  const bMat = new THREE.MeshBasicMaterial({
    color: 0xfef08a, transparent: true, opacity: .14, depthWrite: false, side: THREE.DoubleSide,
  });
  const beam = new THREE.Mesh(new THREE.ConeGeometry(2.6, 18, 12, 1, true), bMat);
  beam.rotation.x = Math.PI / 2; beam.position.set(0, -.45, -12.5);
  g.add(beam);
  return {
    group: g,
    update(t, gd, mode) {
      tail.scale.setScalar((t % 1.1) < .12 ? 1.7 : .4);
      beam.visible = gd && mode !== 'golden';
      bMat.opacity = mode === 'twilight' ? .18 : .12;
    },
  };
}
