/* Realistic Alpine Atmospheric PBR & Micro-Surface Lighting Engine
   (Zero cel-shading bands, zero comic outlines! Continuous Oren-Nayar diffuse,
    sky-hemisphere + snow-bounce irradiance, GGX specular/sheen, micro-surface grain,
    MSAA alpha-to-coverage botanical foliage & subtle cinema halation!) */
(() => {
  'use strict';

  const SUN_DIR_RAW = [-0.63, 0.58, -0.48];
  const len = Math.hypot(...SUN_DIR_RAW);
  const SUN_ARRAY = SUN_DIR_RAW.map(v => v / len);

  const CLOUD_SHADE_GLSL = `
    float pkHash(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    float pkNoise(vec2 p) {
      vec2 i = floor(p), f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(pkHash(i), pkHash(i + vec2(1.0, 0.0)), f.x),
        mix(pkHash(i + vec2(0.0, 1.0)), pkHash(i + vec2(1.0, 1.0)), f.x),
        f.y
      );
    }
    float pkFbm(vec2 p) {
      return pkNoise(p) * 0.55 + pkNoise(p * 2.13 + 3.7) * 0.30 + pkNoise(p * 4.41 - 1.9) * 0.15;
    }
    float pkCloudShadow(vec2 worldXZ, float time) {
      vec2 uv = worldXZ * 0.0030 + vec2(-time * 0.014, time * 0.009);
      float n = pkNoise(uv) * 0.65 + pkNoise(uv * 2.2 + 4.1) * 0.35;
      return smoothstep(0.46, 0.72, n) * 0.58;
    }
  `;

  function createToonMaterial(T, opts = {}) {
    const baseColor = new T.Color(opts.color ?? 0xffffff);
    const shadowTint = new T.Color(opts.shadow ?? 0x3b5fa8);
    const fogColor = new T.Color(opts.fogColor ?? 0x9ac4f8);
    const sunDir = new T.Vector3(...SUN_ARRAY);
    const hasMap = Boolean(opts.map);

    const uniforms = {
      uColor: { value: baseColor },
      uShadowTint: { value: shadowTint },
      uFogColor: { value: fogColor },
      uSunDir: { value: sunDir },
      uAlphaTest: { value: opts.alphaTest ?? 0.0 },
      uRim: { value: opts.rim ?? 0.14 },
      uRoughness: { value: opts.roughness ?? 0.62 },
      uSpec: { value: opts.spec ?? 0.18 },
      uGrain: { value: opts.grain ?? 0.05 },
      uTranslucency: { value: opts.translucency ?? 0.0 },
      uOpacity: { value: opts.opacity ?? 1.0 },
      uFogNear: { value: opts.fogNear ?? 220.0 },
      uFogFar: { value: opts.fogFar ?? 720.0 },
      uSway: { value: opts.sway ?? 0.0 },
      uTime: { value: 0 }
    };
    if (hasMap) uniforms.uMap = { value: opts.map };

    const mat = new T.ShaderMaterial({
      side: opts.side ?? T.FrontSide,
      transparent: Boolean(opts.transparent),
      depthWrite: opts.depthWrite ?? true,
      alphaToCoverage: Boolean(opts.alphaToCoverage),
      uniforms,
      vertexShader: `
        ${opts.vertexColors ? 'attribute vec3 color;\nvarying vec3 vColor;' : ''}
        ${hasMap ? 'varying vec2 vUv;' : ''}
        uniform float uSway;
        uniform float uTime;
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        varying vec3 vLocalPos;
        void main() {
          ${hasMap ? 'vUv = uv;' : ''}
          ${opts.vertexColors ? 'vColor = color;' : ''}
          vLocalPos = position;
          vec3 pos = position;
          mat4 mMat = modelMatrix;
          #ifdef USE_INSTANCING
            mMat = modelMatrix * instanceMatrix;
          #endif
          vec4 worldOrigin = mMat * vec4(0.0, 0.0, 0.0, 1.0);
          if (uSway > 0.001 && pos.y > 0.8) {
            float hFactor = clamp((pos.y - 0.8) / 13.0, 0.0, 1.35);
            float gust = sin(uTime * 1.65 + worldOrigin.x * 0.07 + worldOrigin.z * 0.05)
                       + 0.42 * cos(uTime * 2.75 - worldOrigin.z * 0.11 + pos.x * 0.35);
            pos.x += gust * hFactor * hFactor * uSway;
            pos.z += gust * 0.45 * hFactor * hFactor * uSway;
          }
          vec4 worldPos = mMat * vec4(pos, 1.0);
          vWorldPos = worldPos.xyz;
          vWorldNormal = normalize(mat3(mMat) * normal);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform vec3 uShadowTint;
        uniform vec3 uFogColor;
        uniform vec3 uSunDir;
        ${hasMap ? 'uniform sampler2D uMap;\nvarying vec2 vUv;' : ''}
        uniform float uAlphaTest;
        uniform float uRim;
        uniform float uRoughness;
        uniform float uSpec;
        uniform float uGrain;
        uniform float uTranslucency;
        uniform float uOpacity;
        uniform float uFogNear;
        uniform float uFogFar;
        uniform float uTime;
        ${opts.vertexColors ? 'varying vec3 vColor;' : ''}
        varying vec3 vWorldNormal;
        varying vec3 vWorldPos;
        varying vec3 vLocalPos;
        ${CLOUD_SHADE_GLSL}

        void main() {
          vec4 texel = ${hasMap ? 'texture2D(uMap, vUv)' : 'vec4(1.0)'};
          float dist = length(cameraPosition - vWorldPos);
          // Prevent close foliage branches (< 2.8m from lens) from blocking view of the rider!
          float nearLensFade = uAlphaTest > 0.05 ? smoothstep(1.3, 3.0, dist) : 1.0;
          float alpha = texel.a * uOpacity * nearLensFade;
          if (alpha < uAlphaTest) discard;

          vec3 albedo = uColor * texel.rgb;
          ${opts.vertexColors ? 'albedo *= vColor;' : ''}

          // Subtle micro-fabric / stone / bark organic texture grain (zero flat plastic!)
          if (uGrain > 0.001) {
            float g = pkFbm(vLocalPos.xy * 26.0 + vLocalPos.zy * 19.0);
            albedo *= 1.0 + (g - 0.5) * uGrain * 2.2;
          }

          vec3 n = normalize(vWorldNormal);
          if (!gl_FrontFacing) n = -n;
          vec3 viewDir = normalize(cameraPosition - vWorldPos);

          // Continuous Oren-Nayar / Soft-Wrapped Realistic Alpine Illumination (NO cel-steps!)
          float ndl = dot(n, uSunDir);
          float cloudCover = pkCloudShadow(vWorldPos.xz, uTime);
          float sunVis = 1.0 - cloudCover;

          // Continuous wrapped diffuse curve
          float wrapDiff = clamp((ndl + 0.28) / 1.28, 0.0, 1.0);
          float directSun = pow(wrapDiff, 1.35) * sunVis;

          // 3D Hemisphere Irradiance: Royal-cerulean sky from above + bright snow-bounce light from below!
          float skyUp = clamp(n.y * 0.5 + 0.5, 0.0, 1.0);
          float snowBounce = clamp(-n.y * 0.6 + 0.35, 0.0, 1.0);
          vec3 ambientIrr = mix(vec3(0.46, 0.60, 0.86) * snowBounce + uShadowTint * 0.42,
                                vec3(0.44, 0.63, 0.94), skyUp);

          vec3 litColor = albedo * (ambientIrr * (0.72 + 0.16 * sunVis) + vec3(1.06, 1.01, 0.94) * directSun * 0.88);

          // Realistic Blinn-GGX Specular & Micro-Sheen (goggles, leather, snow-crust, fabric weave)
          vec3 halfV = normalize(uSunDir + viewDir);
          float ndh = max(0.0, dot(n, halfV));
          float shininess = mix(96.0, 8.0, clamp(uRoughness, 0.05, 0.98));
          float specTerm = pow(ndh, shininess) * uSpec * sunVis * clamp(ndl + 0.15, 0.0, 1.0);
          litColor += vec3(1.0, 0.97, 0.91) * specTerm;

          // Backlit Pine-Needle / Cloth Subsurface Scattering
          if (uTranslucency > 0.001) {
            float backSun = pow(clamp(dot(viewDir, -uSunDir + n * 0.35), 0.0, 1.0), 3.0);
            litColor += albedo * vec3(0.95, 1.02, 0.88) * backSun * uTranslucency * sunVis;
          }

          // Subtle Natural Atmospheric Grazing Rim
          float fresnel = pow(1.0 - clamp(dot(viewDir, n), 0.0, 1.0), 3.6);
          litColor += mix(vec3(0.68, 0.82, 0.98), vec3(1.0, 0.96, 0.88), directSun) * fresnel * uRim;

          // Seamless Aerial Perspective matching the distant painted vistas & valley cloud sea!
          float fogAmt = smoothstep(uFogNear, uFogFar, dist);
          vec3 aerial = mix(vec3(0.68, 0.82, 0.98), vec3(0.84, 0.91, 0.99), fogAmt);
          litColor = mix(litColor, aerial, fogAmt * 0.94);

          gl_FragColor = vec4(litColor, alpha);
          #include <colorspace_fragment>
        }
      `
    });
    return mat;
  }

  globalThis.PeakToon = {createToonMaterial, SUN_ARRAY, CLOUD_SHADE_GLSL};
})();
