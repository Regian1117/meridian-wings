import * as THREE from '../../vendor/three.module.min.js';

export function createTimeOfDayLighting(scene) {
  const hemi = new THREE.HemisphereLight(0xfbe0c4, 0x253b4d, 1.1);
  const sun = new THREE.DirectionalLight(0xffe0b5, 2.2);
  sun.position.set(-520, 125, 165); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 20; sun.shadow.camera.far = 1100;
  Object.assign(sun.shadow.camera, { left: -300, right: 300, top: 300, bottom: -300 });
  const rim = new THREE.DirectionalLight(0x88adc7, .6); rim.position.set(320, 150, -280);
  scene.add(hemi, sun, rim); scene.fog = new THREE.FogExp2(0xe6b992, .00038);
  const P = {
    golden: { skyTop: 0x2a5482, skyMid: 0x7ea2b8, skyHorizon: 0xf7c598, sc: 0xffe0b5, si: 2.2, hs: 0xfbe0c4, hg: 0x253b4d, hi: 1.1, fc: 0xe6b992, fd: .00038, emissiveBoost: .08 },
    twilight: { skyTop: 0x152b52, skyMid: 0x3b598a, skyHorizon: 0xe89462, sc: 0xfb923c, si: 1.05, hs: 0x5c7db8, hg: 0x15233b, hi: 1, fc: 0x38527a, fd: .00038, emissiveBoost: .55 },
    squall: { skyTop: 0x253e59, skyMid: 0x4b6b88, skyHorizon: 0x8ea6ba, sc: 0xcbd5e1, si: 1.25, hs: 0x9ab3c9, hg: 0x1b2b3d, hi: 1.05, fc: 0x5c768e, fd: .00050, emissiveBoost: .45 },
  };
  return {
    sun,
    hemi,
    applyPreset(m) {
      const p = P[m] || P.golden, g = m === 'golden';
      sun.color.setHex(p.sc); sun.intensity = p.si;
      sun.position.set(g ? -520 : -520, g ? 125 : 95, g ? 165 : -360);
      hemi.color.setHex(p.hs); hemi.groundColor.setHex(p.hg); hemi.intensity = p.hi;
      scene.fog.color.setHex(p.fc); scene.fog.density = p.fd;
      return p;
    },
  };
}
