import * as THREE from '../../vendor/three.module.min.js';

export function buildCockpitInterior3D(mats) {
  const group = new THREE.Group();

  // Matte dark glare-shield placed neatly below horizon line
  const glareShield = new THREE.Mesh(
    new THREE.BoxGeometry(1.52, 0.18, 0.72),
    new THREE.MeshStandardMaterial({ color: 0x162238, roughness: 0.85, metalness: 0.2 }),
  );
  glareShield.position.set(0, 0.2, -1.12);

  // Animated pilot control yoke
  const yokePivot = new THREE.Group();
  yokePivot.position.set(0, 0.08, -0.78);
  const horn = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.025, 8, 18, Math.PI * 1.35), mats.gunmetal);
  horn.rotation.z = -Math.PI * 0.18;
  const hub = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.09, 0.06), mats.vermilion);
  yokePivot.add(horn, hub);

  // Canopy side pillars angled wide outside/below top HUD telemetry bar
  const strutMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.7 });
  const pillarL = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.68, 0.055), strutMat);
  pillarL.position.set(-0.82, 0.56, -0.82);
  pillarL.rotation.z = 0.34;
  pillarL.rotation.x = 0.28;

  const pillarR = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.68, 0.055), strutMat);
  pillarR.position.set(0.82, 0.56, -0.82);
  pillarR.rotation.z = -0.34;
  pillarR.rotation.x = 0.28;

  // Interior cowl visible over windshield
  const cowlTop = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.54, 1.45, 14), mats.navy);
  cowlTop.rotation.x = Math.PI / 2;
  cowlTop.position.set(0, -0.14, -2.6);

  group.add(glareShield, yokePivot, pillarL, pillarR, cowlTop);
  group.visible = false;

  function update(controls, visible) {
    group.visible = visible;
    if (!visible) return;
    yokePivot.rotation.z = -controls.roll * 0.65;
    yokePivot.rotation.x = controls.pitch * 0.22;
  }

  return { group, update };
}
