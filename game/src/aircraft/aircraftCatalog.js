import * as THREE from '../../vendor/three.module.min.js';

export const KESTREL_SPECS = {
  id: 'meridian-kestrel-t4',
  name: 'Meridian Kestrel T-4',
  wingspanM: 12.6,
  lengthM: 9.4,
  palette: {
    navy: 0x1b2b48,
    ivory: 0xf4f6f8,
    vermilion: 0xf04e23,
    canopy: 0x38bdf8,
    gunmetal: 0x1e293b,
    chrome: 0xcbd5e1,
  },
};

export function createAircraftMaterials() {
  const p = KESTREL_SPECS.palette;
  return {
    ivory: new THREE.MeshStandardMaterial({ color: p.ivory, roughness: 0.34, metalness: 0.18 }),
    navy: new THREE.MeshStandardMaterial({ color: p.navy, roughness: 0.38, metalness: 0.24 }),
    vermilion: new THREE.MeshStandardMaterial({ color: p.vermilion, roughness: 0.32, metalness: 0.2 }),
    gunmetal: new THREE.MeshStandardMaterial({ color: p.gunmetal, roughness: 0.55, metalness: 0.5 }),
    canopy: new THREE.MeshStandardMaterial({
      color: p.canopy, roughness: 0.12, metalness: 0.65, transparent: true, opacity: 0.72,
    }),
  };
}
