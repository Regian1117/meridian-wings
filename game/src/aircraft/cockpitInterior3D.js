import * as THREE from '../../vendor/three.module.min.js';

export function buildCockpitInterior3D(mats) {
  const grp = new THREE.Group(), sm = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: .6 });
  const gl = new THREE.Mesh(new THREE.BoxGeometry(1.56, .16, .72), new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: .65, metalness: .35 }));
  gl.position.set(0, .18, -1.12);
  const yk = new THREE.Group(); yk.position.set(0, .08, -.78);
  const hrn = new THREE.Mesh(new THREE.TorusGeometry(.18, .025, 8, 18, Math.PI * 1.35), mats.gunmetal);
  hrn.rotation.z = -Math.PI * .18;
  yk.add(hrn, new THREE.Mesh(new THREE.BoxGeometry(.16, .09, .06), mats.vermilion));
  const pG = new THREE.BoxGeometry(.05, .64, .05);
  const mkP = (x, rz) => {
    const p = new THREE.Mesh(pG, sm);
    p.position.set(x, .54, -.82);
    p.rotation.z = rz;
    p.rotation.x = .28;
    return p;
  };
  const cw = new THREE.Mesh(new THREE.CylinderGeometry(.32, .46, 1.45, 14), mats.navy);
  cw.rotation.x = Math.PI / 2; cw.position.set(0, -.22, -2.6);
  grp.add(gl, yk, mkP(-.84, .34), mkP(.84, -.34), cw);
  grp.visible = false;
  return {
    group: grp,
    update(c, vis) {
      grp.visible = vis;
      if (!vis) return;
      yk.rotation.z = -c.roll * .65;
      yk.rotation.x = c.pitch * .22;
    },
  };
}
