import * as THREE from '../../vendor/three.module.min.js';

export function createTargetRingGates(scene) {
  const pool = [], grp = new THREE.Group(); scene.add(grp);
  const actM = new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: .92 });
  const nxtM = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: .55 });
  const wp = new THREE.Mesh(new THREE.OctahedronGeometry(3.2, 0), new THREE.MeshBasicMaterial({ color: 0x38bdf8, wireframe: true, transparent: true, opacity: .78 }));
  wp.visible = false; grp.add(wp);
  function syncRings(rings, idx, t, wpOnly = false) {
    while (pool.length < rings.length) {
      const tor = new THREE.Mesh(new THREE.TorusGeometry(16, .36, 10, 36), nxtM.clone());
      const arr = new THREE.Mesh(new THREE.ConeGeometry(2.0, 4.8, 6), actM.clone());
      arr.position.y = 19; arr.rotation.x = Math.PI;
      const item = new THREE.Group(); item.add(tor, arr); grp.add(item); pool.push({ item, tor, arr });
    }
    if (wpOnly) {
      pool.forEach((s) => { s.item.visible = false; });
      const tgt = rings[idx] || { x: 345, y: 26, z: 0 };
      wp.visible = true; wp.position.set(tgt.x, tgt.y + 8 + Math.sin(t * 4) * 1.1, tgt.z); wp.rotation.y = t * 1.6;
      return;
    }
    wp.visible = false;
    pool.forEach((sl, i) => {
      if (i >= rings.length) { sl.item.visible = false; return; }
      const r = rings[i], n = rings[i + 1] || { x: 320, y: 14, z: 0 }, act = i === idx;
      sl.item.visible = !r.passed; sl.item.position.set(r.x, r.y, r.z); sl.item.lookAt(n.x, r.y, n.z);
      sl.tor.scale.setScalar((r.radius / 16) * (act ? 1 + Math.sin(t * 5) * .04 : 1));
      sl.tor.material = act ? actM : nxtM; sl.arr.visible = act;
    });
  }
  return { syncRings };
}
