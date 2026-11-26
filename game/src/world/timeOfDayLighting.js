import * as THREE from '../../vendor/three.module.min.js';

export function createTimeOfDayLighting(scene) {
  const hemi = new THREE.HemisphereLight(0xfde68a, 0x1e3a5f, 0.95);
  const sun = new THREE.DirectionalLight(0xffcf70, 2.2);
  sun.position.set(420, 210, 260);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1024, 1024);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 1200;
  const d = 320;
  sun.shadow.camera.left = -d;
  sun.shadow.camera.right = d;
  sun.shadow.camera.top = d;
  sun.shadow.camera.bottom = -d;

  const rim = new THREE.DirectionalLight(0x38bdf8, 0.55);
  rim.position.set(-300, 140, -320);

  scene.add(hemi, sun, rim);
  scene.fog = new THREE.FogExp2(0xd99b66, 0.00028);

  const PRESETS = {
    golden: {
      skyTop: 0x1e4e79, skyMid: 0x7c9eb2, skyHorizon: 0xf4a261,
      sunColor: 0xfef08a, sunIntensity: 2.3, hemiSky: 0xfde68a, hemiGround: 0x1d4e5f,
      hemiIntensity: 1.05, fogColor: 0xe3a876, fogDensity: 0.00026, emissiveBoost: 0.15,
    },
    twilight: {
      skyTop: 0x132447, skyMid: 0x284578, skyHorizon: 0xe07a3f,
      sunColor: 0xfb923c, sunIntensity: 1.05, hemiSky: 0x4f75b8, hemiGround: 0x172540,
      hemiIntensity: 1.0, fogColor: 0x253e6b, fogDensity: 0.00032, emissiveBoost: 1.25,
    },
    squall: {
      skyTop: 0x1e293b, skyMid: 0x334155, skyHorizon: 0x64748b,
      sunColor: 0x94a3b8, sunIntensity: 0.9, hemiSky: 0x64748b, hemiGround: 0x0f172a,
      hemiIntensity: 0.9, fogColor: 0x3b4d63, fogDensity: 0.00072, emissiveBoost: 1.05,
    },
  };

  function applyPreset(mode) {
    const p = PRESETS[mode] || PRESETS.golden;
    sun.color.setHex(p.sunColor);
    sun.intensity = p.sunIntensity;
    sun.position.set(mode === 'twilight' ? -520 : 420, mode === 'twilight' ? 95 : 210, mode === 'twilight' ? -360 : 260);
    hemi.color.setHex(p.hemiSky);
    hemi.groundColor.setHex(p.hemiGround);
    hemi.intensity = p.hemiIntensity;
    scene.fog.color.setHex(p.fogColor);
    scene.fog.density = p.fogDensity;
    return p;
  }

  return { applyPreset, sun, hemi };
}
