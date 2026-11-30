/* Soft Painterly Snow-Trench Groove & Billowing Powder-Mist Sprites
   (Replaces hard polygon icosahedrons with soft radial powder-vapor clouds!) */
(() => {
  'use strict';

  function makePowderMistTexture(T) {
    const c = document.createElement('canvas');
    c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(60, 56, 6, 64, 64, 60);
    g.addColorStop(0.0, 'rgba(250, 252, 253, 0.71)');
    g.addColorStop(0.42, 'rgba(232, 242, 249, 0.48)');
    g.addColorStop(0.75, 'rgba(203, 219, 238, 0.15)');
    g.addColorStop(1.0, 'rgba(165, 196, 242, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 128, 128);
    const tex = new T.CanvasTexture(c);
    tex.colorSpace = T.SRGBColorSpace;
    return tex;
  }

  function create(T, scene, heightAt) {
    // 1. Soft Feather-Edged Carved Snow Groove Ribbon
    const MAX_RINGS = 440;
    const trailPos = new Float32Array(MAX_RINGS * 4 * 3); // 4 verts per cross-section for soft feathered outer edges!
    const trailCol = new Float32Array(MAX_RINGS * 4 * 4);
    const indices = [];
    for (let i = 0; i < MAX_RINGS - 1; i++) {
      for (let s = 0; s < 3; s++) {
        const a = i * 4 + s, b = a + 1, c = a + 4, d = c + 1;
        indices.push(a, b, c, b, d, c);
      }
    }

    const trailGeo = new T.BufferGeometry();
    trailGeo.setAttribute('position', new T.BufferAttribute(trailPos, 3));
    trailGeo.setAttribute('color', new T.BufferAttribute(trailCol, 4));
    trailGeo.setIndex(indices);

    const trailMat = new T.MeshBasicMaterial({
      vertexColors: true,
      transparent: true,
      side: T.DoubleSide,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2
    });

    const trailMesh = new T.Mesh(trailGeo, trailMat);
    trailMesh.frustumCulled = false;
    scene.add(trailMesh);

    let head = 0;
    let lastStampX = 0, lastStampZ = 0, wasGrounded = false;

    function setSlice(ringIdx, cx, cz, nx, nz, halfW, alpha) {
      const offsets = [-halfW * 1.45, -halfW * 0.65, halfW * 0.65, halfW * 1.45];
      const alphas = [0.0, alpha, alpha, 0.0];
      for (let k = 0; k < 4; k++) {
        const px = cx + nx * offsets[k];
        const pz = cz + nz * offsets[k];
        const py = heightAt(px, pz) + 0.068;
        const v = (ringIdx * 4 + k) * 3;
        const c = (ringIdx * 4 + k) * 4;
        trailPos[v] = px; trailPos[v + 1] = py; trailPos[v + 2] = pz;
        trailCol[c] = k===2?.85:.31; trailCol[c + 1] = k===2?.92:.50; trailCol[c + 2] = k===2?.97:.72; trailCol[c + 3] = alphas[k];
      }
    }

    function pushRibbonSlice(cx, cz, nx, nz, halfW, alpha) {
      const r0 = head % MAX_RINGS;
      setSlice(r0, cx, cz, nx, nz, halfW, alpha);
      const seam = (head + 1) % MAX_RINGS;
      setSlice(seam, cx, cz, nx, nz, 0.001, 0.0);
      head++;
      trailGeo.attributes.position.needsUpdate = true;
      trailGeo.attributes.color.needsUpdate = true;
    }

    function clearTrail(x, y, z) {
      for (let i = 0; i < MAX_RINGS; i++) setSlice(i, x, z, 1, 0, 0.001, 0.0);
      trailGeo.attributes.position.needsUpdate = true;
      trailGeo.attributes.color.needsUpdate = true;
      wasGrounded = false;
    }

    // 2. Soft Painterly Powder-Vapor Billboards (Camera-facing instanced mist quads!)
    const MAX_PUFFS = 260;
    const puffGeo = new T.PlaneGeometry(1, 1);
    const puffMat = new T.MeshBasicMaterial({
      map: makePowderMistTexture(T),
      transparent: true,
      opacity: 0.82,
      depthWrite: false
    });
    const puffMesh = new T.InstancedMesh(puffGeo, puffMat, MAX_PUFFS);
    puffMesh.frustumCulled = false;
    scene.add(puffMesh);

    const puffs = Array.from({ length: MAX_PUFFS }, () => ({
      life: 0, maxLife: 1, x: 0, y: -9999, z: 0, vx: 0, vy: 0, vz: 0, size: 0.3
    }));
    let puffCursor = 0;
    const dummy = new T.Object3D();

    function spawnPuff(x, y, z, vx, vy, vz, size, maxLife) {
      const p = puffs[puffCursor++ % MAX_PUFFS];
      p.x = x; p.y = y; p.z = z;
      p.vx = vx; p.vy = vy; p.vz = vz;
      p.size = size;
      p.life = maxLife;
      p.maxLife = maxLife;
    }

    function burst(x, y, z, count, speedScale = 1.0, sizeScale = 1.0, carryVx = 0, carryVz = 0) {
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + Math.random() * 0.5;
        const spd = (1.4 + Math.random() * 2.6) * speedScale;
        spawnPuff(
          x + (Math.random() - 0.5) * 0.5,
          y + 0.14 + Math.random() * 0.2,
          z + (Math.random() - 0.5) * 0.5,
          carryVx + Math.cos(a) * spd,
          (0.9 + Math.random() * 1.9) * speedScale,
          carryVz + Math.sin(a) * spd,
          (0.45 + Math.random() * 0.45) * sizeScale,
          0.34 + Math.random() * 0.22
        );
      }
    }

    let sprayAccum = 0;

    function update(dt, state, cameraPos, cameraQuat) {
      const grounded = state.phase === 'carve' || state.phase === 'tumble' || state.phase === 'recover';
      const skid = state.brakeSlide || 0;

      if (grounded) {
        const dist = Math.hypot(state.x - lastStampX, state.z - lastStampZ);
        const nx = Math.cos(state.heading), nz = -Math.sin(state.heading);
        if (!wasGrounded) {
          pushRibbonSlice(state.x, state.z, nx, nz, 0.01, 0.0);
          lastStampX = state.x; lastStampZ = state.z;
          wasGrounded = true;
        } else if (dist > 0.50) {
          const halfW = state.phase === 'tumble'
            ? 0.48 + Math.sin(state.tumblePhase * 9) * 0.12
            : .09 + (1-Math.min(1,Math.abs(state.lean)*1.45))*.065 + skid*.45;
          const alpha = (state.phase === 'tumble' || skid > 0.4) ? 0.52 : 0.42;
          pushRibbonSlice(state.x, state.z, nx, nz, halfW, alpha);
          lastStampX = state.x; lastStampZ = state.z;
        }
      } else if (wasGrounded) {
        pushRibbonSlice(lastStampX, lastStampZ, 1, 0, 0.01, 0.0);
        wasGrounded = false;
      }

      if (state.phase === 'carve' && state.speed > 2.8 && (Math.abs(state.lean) > 0.03 || skid > 0.20)) {
        const intensity = (Math.abs(state.lean) * 4.5 + skid * 3.4) * Math.max(0.55, state.speed / 18);
        sprayAccum += dt * 44 * intensity;
        const fwdVx = -Math.sin(state.heading) * state.speed * (skid > 0.3 ? 0.88 : 0.65);
        const fwdVz = -Math.cos(state.heading) * state.speed * (skid > 0.3 ? 0.88 : 0.65);
        const fwdVy = Math.min(0, state.vy || -state.speed * 0.36) * 0.72;

        while (sprayAccum >= 1) {
          sprayAccum -= 1;
          if (skid > 0.3) {
            const across = (Math.random() - 0.5) * 1.55;
            const rx = Math.cos(state.heading), rz = -Math.sin(state.heading);
            spawnPuff(
              state.x + rx * across,
              state.y + 0.16,
              state.z + rz * across - 0.18,
              fwdVx - Math.sin(state.heading) * (2.0 + Math.random() * 2.5),
              fwdVy + 0.85 + Math.random() * 1.45,
              fwdVz - Math.cos(state.heading) * (2.0 + Math.random() * 2.5),
              0.55 + Math.random() * 0.55,
              0.34 + Math.random() * 0.20
            );
          } else {
            const side = state.lean >= 0 ? 1 : -1;
            const rx = Math.cos(state.heading) * side;
            const rz = -Math.sin(state.heading) * side;
            const spread = 1.15 + Math.abs(state.lean) * 2.5;
            spawnPuff(
              state.x + rx * 0.24 + (Math.random() - 0.5) * 0.16,
              state.y + 0.14,
              state.z + rz * 0.24 + (Math.random() - 0.5) * 0.20,
              fwdVx + rx * spread + (Math.random() - 0.5) * 0.6,
              fwdVy + 0.75 + Math.random() * 1.15 * Math.min(1.3, intensity),
              fwdVz + rz * spread + (Math.random() - 0.5) * 0.6,
              0.46 + Math.random() * 0.44 * Math.min(1.3, intensity),
              0.30 + Math.random() * 0.18
            );
          }
        }
      }

      let visible = 0;
      for (let i = 0; i < MAX_PUFFS; i++) {
        const p = puffs[i];
        if (p.life <= 0) continue;
        p.life -= dt;
        p.vy -= 6.2 * dt; // Buoyant powder mist floats softly!
        p.vx *= Math.exp(-1.8 * dt);
        p.vz *= Math.exp(-1.8 * dt);
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.z += p.vz * dt;
        const t = Math.max(0, p.life / p.maxLife);
        let camFade = 1.0;
        if (cameraPos) {
          const cd = Math.hypot(p.x - cameraPos.x, p.y - cameraPos.y, p.z - cameraPos.z);
          camFade = Math.min(1, Math.max(0, (cd - 2.0) / 2.4));
        }
        // Billow expand & dissolve smoothly!
        const s = p.size * (0.45 + 0.85 * (1 - t)) * Math.sin(t * Math.PI * 0.9) * camFade;
        dummy.position.set(p.x, p.y, p.z);
        if (cameraQuat) dummy.quaternion.copy(cameraQuat);
        dummy.scale.setScalar(Math.max(0.001, s));
        dummy.updateMatrix();
        puffMesh.setMatrixAt(visible++, dummy.matrix);
      }
      puffMesh.count = visible;
      puffMesh.instanceMatrix.needsUpdate = true;
    }

    function shift(delta){
      for(let i=0;i<trailPos.length;i+=3){trailPos[i+1]+=delta*.33;trailPos[i+2]+=delta;}
      lastStampZ+=delta;trailGeo.attributes.position.needsUpdate=true;
      for(const p of puffs)if(p.life>0){p.y+=delta*.33;p.z+=delta;}
    }
    return { update, burst, clearTrail, shift };
  }

  globalThis.PeakEffects = { create };
})();
