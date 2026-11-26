import * as THREE from '../../vendor/three.module.min.js';

export function createSkyAtmosphereDome(scene) {
  const uniforms = {
    uTopColor: { value: new THREE.Color(0x1e4e79) },
    uMidColor: { value: new THREE.Color(0x7c9eb2) },
    uHorizonColor: { value: new THREE.Color(0xf4a261) },
    uSunDir: { value: new THREE.Vector3(0.6, 0.3, 0.4).normalize() },
    uGlowStrength: { value: 1.0 },
  };

  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms,
    vertexShader: `
      varying vec3 vWorldPos;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uTopColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunDir;
      uniform float uGlowStrength;
      varying vec3 vWorldPos;
      void main() {
        vec3 dir = normalize(vWorldPos);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.24, h));
        col = mix(col, uTopColor, smoothstep(0.2, 0.85, h));
        float sunAmt = max(dot(dir, normalize(uSunDir)), 0.0);
        col += vec3(1.0, 0.78, 0.42) * pow(sunAmt, 24.0) * 0.45 * uGlowStrength;
        col += vec3(1.0, 0.94, 0.76) * smoothstep(0.996, 0.9994, sunAmt) * uGlowStrength;
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const dome = new THREE.Mesh(new THREE.SphereGeometry(4200, 32, 20), mat);
  scene.add(dome);

  function update(preset, timeMode, ac) {
    uniforms.uTopColor.value.setHex(preset.skyTop);
    uniforms.uMidColor.value.setHex(preset.skyMid);
    uniforms.uHorizonColor.value.setHex(preset.skyHorizon);
    uniforms.uGlowStrength.value = timeMode === 'squall' ? 0.25 : 1.0;
    uniforms.uSunDir.value.set(timeMode === 'twilight' ? -0.65 : 0.62, timeMode === 'twilight' ? 0.14 : 0.28, timeMode === 'twilight' ? -0.45 : 0.38).normalize();
    dome.position.set(ac.x, 0, ac.z);
  }

  return { update };
}
