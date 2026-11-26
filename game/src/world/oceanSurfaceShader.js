import * as THREE from '../../vendor/three.module.min.js';

export function createOceanSurface(scene) {
  const uniforms = {
    uTime: { value: 0 },
    uDeepColor: { value: new THREE.Color(0x0b3b54) },
    uShallowColor: { value: new THREE.Color(0x16697a) },
    uSunColor: { value: new THREE.Color(0xfbd38d) },
    uSunDir: { value: new THREE.Vector3(0.62, 0.28, 0.38).normalize() },
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    vertexShader: `
      uniform float uTime;
      varying vec3 vWorldPos;
      void main() {
        vec3 p = position;
        p.y += sin(p.x * 0.04 + uTime * 1.4) * 0.22 + cos(p.z * 0.05 + uTime * 1.1) * 0.18;
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      varying vec3 vWorldPos;
      void main() {
        float wave = sin(vWorldPos.x * 0.09 + uTime * 1.8) * cos(vWorldPos.z * 0.08 - uTime * 1.3);
        vec3 n = normalize(vec3(wave * 0.14, 1.0, cos(vWorldPos.x * 0.07 + uTime) * 0.12));
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        float fresnel = pow(1.0 - max(dot(viewDir, n), 0.0), 3.0);
        vec3 halfV = normalize(normalize(uSunDir) + viewDir);
        float spec = pow(max(dot(n, halfV), 0.0), 64.0);
        vec3 col = mix(uDeepColor, uShallowColor, 0.35 + wave * 0.15 + fresnel * 0.35);
        col += uSunColor * (spec * 0.85 + fresnel * 0.2);
        gl_FragColor = vec4(col, 1.0);
      }
    `,
  });

  const geo = new THREE.PlaneGeometry(8000, 8000, 72, 72);
  geo.rotateX(-Math.PI / 2);
  const ocean = new THREE.Mesh(geo, mat);
  ocean.position.y = 0;
  scene.add(ocean);

  function update(elapsed, timeMode) {
    uniforms.uTime.value = elapsed;
    if (timeMode === 'twilight') {
      uniforms.uDeepColor.value.setHex(0x0a1c36);
      uniforms.uShallowColor.value.setHex(0x16395c);
      uniforms.uSunColor.value.setHex(0xe07a3f);
      uniforms.uSunDir.value.set(-0.65, 0.14, -0.45).normalize();
    } else if (timeMode === 'squall') {
      uniforms.uDeepColor.value.setHex(0x0f2030);
      uniforms.uShallowColor.value.setHex(0x213a4f);
      uniforms.uSunColor.value.setHex(0x94a3b8);
    } else {
      uniforms.uDeepColor.value.setHex(0x0b3b54);
      uniforms.uShallowColor.value.setHex(0x17697d);
      uniforms.uSunColor.value.setHex(0xfed788);
      uniforms.uSunDir.value.set(0.62, 0.28, 0.38).normalize();
    }
  }

  return { update };
}
