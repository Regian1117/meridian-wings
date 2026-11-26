import * as THREE from '../../vendor/three.module.min.js';

export function createRunwayPapiLights(scene) {
  const papiMeshes = [];
  const edgeMeshes = [];
  const lampGeo = new THREE.BoxGeometry(1.8, 1.1, 1.8);

  // 4-lamp PAPI array at X = +240, Z = +24..+36
  for (let i = 0; i < 4; i++) {
    const mat = new THREE.MeshBasicMaterial({ color: i < 2 ? 0xf8fafc : 0xff3b30 });
    const lamp = new THREE.Mesh(lampGeo, mat);
    lamp.position.set(240, 14.8, 25 + i * 3.6);
    scene.add(lamp);
    papiMeshes.push(lamp);
  }

  // Runway edge & threshold lights
  const edgeGeo = new THREE.SphereGeometry(0.65, 6, 6);
  const edgeMat = new THREE.MeshBasicMaterial({ color: 0xfde68a });
  const threshMat = new THREE.MeshBasicMaterial({ color: 0x34d399 });
  for (let x = -360; x <= 310; x += 55) {
    for (const z of [-19.5, 19.5]) {
      const m = new THREE.Mesh(edgeGeo, x > 285 ? threshMat : edgeMat);
      m.position.set(x, 14.6, z);
      scene.add(m);
      edgeMeshes.push(m);
    }
  }

  function update(lamps, timeMode) {
    for (let i = 0; i < 4; i++) {
      const isWhite = (lamps[i] || 'W') === 'W';
      papiMeshes[i].material.color.setHex(isWhite ? 0xf8fafc : 0xff3b30);
    }
    const scale = timeMode === 'golden' ? 0.85 : 1.35;
    for (const m of edgeMeshes) m.scale.setScalar(scale);
  }

  return { update };
}
