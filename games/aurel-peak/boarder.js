/* Articulated snowboarder, edge stance and player-controlled aerial poses. */
(() => {
  'use strict';

  const { sin, cos, abs, min, max, sqrt, PI } = Math;
  const clamp = (v, a, b) => max(a, min(b, v));
  const smoothstep = (a, b, x) => {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  };
  const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));

  function sculptLoft(T, rings, slices = 26) {
    if (rings[0][0] > rings[rings.length-1][0]) rings = rings.slice().reverse();
    const pos=[],tex=[],idx=[],start=rings[0][0],length=rings[rings.length-1][0]-start;
    for(let j=0;j<rings.length;j++){
      const [y,rx,rz,cx=0,cz=0,sq=1]=rings[j];
      for(let k=0;k<=slices;k++){
        const angle=k/slices*2*PI,sa=sin(angle),ca=cos(angle);
        pos.push(Math.sign(ca)*abs(ca)**sq*rx+cx,y,Math.sign(sa)*abs(sa)**sq*rz+cz);
        tex.push(k/slices,(y-start)/length);
        if(j>0&&k<slices){const a=(j-1)*(slices+1)+k,b=a+slices+1;idx.push(a,b,b+1,a,b+1,a+1);}
      }
    }
    for(const j of [0,rings.length-1]){
      const ring=rings[j],c=pos.length/3;pos.push(ring[3]||0,ring[0],ring[4]||0);tex.push(.5,j?1:0);
      for(let k=0;k<slices;k++){const a=j*(slices+1)+k;if(j)idx.push(c,a+1,a);else idx.push(c,a,a+1);}
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(tex,2));g.setIndex(idx);g.computeVertexNormals();
    const normal=g.attributes.normal,vector=new T.Vector3();
    for(let j=0;j<rings.length;j++){const a=j*(slices+1),b=a+slices;vector.set(normal.getX(a)+normal.getX(b),normal.getY(a)+normal.getY(b),normal.getZ(a)+normal.getZ(b)).normalize();normal.setXYZ(a,vector.x,vector.y,vector.z);normal.setXYZ(b,vector.x,vector.y,vector.z);}
    return g;
  }
  function cord(T,parent,points,radius,material){
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    const m=new T.Mesh(new T.TubeGeometry(curve,Math.max(8,points.length*4),radius,6,false),material);parent.add(m);return m;
  }
  function oval(T,parent,xyz,scale,mat){
    const m=new T.Mesh(new T.SphereGeometry(1,20,13),mat);m.position.set(...xyz);m.scale.set(...scale);parent.add(m);return m;
  }

  function solveTwoBoneIK(T, rootPos, targetPos, poleDir, L1, L2, outMid, scratch, downAxis, upperMesh, lowerMesh, endGroup) {
    let dx = targetPos.x - rootPos.x;
    let dy = targetPos.y - rootPos.y;
    let dz = targetPos.z - rootPos.z;
    const rawDist = Math.hypot(dx, dy, dz) || 0.0001;
    const d = clamp(rawDist, abs(L1 - L2) + 0.02, (L1 + L2) * 0.992);
    dx /= rawDist; dy /= rawDist; dz /= rawDist;

    const dotP = poleDir.x * dx + poleDir.y * dy + poleDir.z * dz;
    let ox = poleDir.x - dx * dotP;
    let oy = poleDir.y - dy * dotP;
    let oz = poleDir.z - dz * dotP;
    const oLen = Math.hypot(ox, oy, oz) || 0.0001;
    ox /= oLen; oy /= oLen; oz /= oLen;

    const cosA = clamp((L1 * L1 + d * d - L2 * L2) / (2 * L1 * d), -1, 1);
    const sinA = sqrt(max(0, 1 - cosA * cosA));

    outMid.set(
      rootPos.x + (dx * cosA + ox * sinA) * L1,
      rootPos.y + (dy * cosA + oy * sinA) * L1,
      rootPos.z + (dz * cosA + oz * sinA) * L1
    );

    upperMesh.position.copy(rootPos);
    const uVec = scratch.direction.copy(outMid).sub(rootPos).normalize();
    upperMesh.quaternion.setFromUnitVectors(downAxis, uVec);

    lowerMesh.position.copy(outMid);
    const endActual = scratch.end.set(rootPos.x + dx * d, rootPos.y + dy * d, rootPos.z + dz * d);
    const lVec = scratch.direction.copy(endActual).sub(outMid).normalize();
    lowerMesh.quaternion.setFromUnitVectors(downAxis, lVec);

    if (endGroup) endGroup.position.copy(endActual);
  }

  function create(T, scene, height) {
    const root = new T.Group();
    scene.add(root);

    const slopePivot = new T.Group();
    const trickPivot = new T.Group();
    const leanPivot = new T.Group();
    root.add(slopePivot);
    slopePivot.add(trickPivot);
    trickPivot.add(leanPivot);

    // Realistic Continuous PBR-Style Backcountry Palette (weathered stone-ivory, slate-charcoal, nubuck, cedar & crimson-rust!)
    const matShellStone  = PeakToon.createToonMaterial(T, { color: 0xe46e38, shadow: 0x4a649c, roughness: 0.68, spec: 0.14, grain: 0.08, rim: 0.12 });
    const matShellSlate  = PeakToon.createToonMaterial(T, { color: 0x355553, shadow: 0x15223e, roughness: 0.66, spec: 0.16, grain: 0.08, rim: 0.10 });
    const matSkiPants    = PeakToon.createToonMaterial(T, { color: 0x244752, shadow: 0x18253c, roughness: 0.72, spec: 0.12, grain: 0.08, rim: 0.08 });
    const matCrimsonWool = PeakToon.createToonMaterial(T, { color: 0xb83824, shadow: 0x5c191c, roughness: 0.78, spec: 0.08, grain: 0.10, rim: 0.16 });
    const matCedarBoard  = PeakToon.createToonMaterial(T, { color: 0xe39844, shadow: 0x4b2a22, roughness: 0.34, spec: 0.42, grain: 0.07, rim: 0.12 });
    const matCarbonDeck  = PeakToon.createToonMaterial(T, { color: 0x14595b, shadow: 0x121826, roughness: 0.36, spec: 0.38, grain: 0.05, rim: 0.10 });
    const matNubuck      = PeakToon.createToonMaterial(T, { color: 0x4d382e, shadow: 0x241918, roughness: 0.75, spec: 0.14, grain: 0.07, rim: 0.08 });
    const matGloveDark   = PeakToon.createToonMaterial(T, { color: 0x282e38, shadow: 0x141824, roughness: 0.64, spec: 0.18, grain: 0.06, rim: 0.08 });
    const matBrass       = PeakToon.createToonMaterial(T, { color: 0xd4ad64, shadow: 0x6c5128, roughness: 0.28, spec: 0.62, grain: 0.02, rim: 0.14 });
    const matHelmet      = PeakToon.createToonMaterial(T, { color: 0xe0d7bf, shadow: 0x162034, roughness: 0.42, spec: 0.34, grain: 0.04, rim: 0.12 });
    const matGoggleLens = PeakKit.lens(T);
    const matSkin        = PeakToon.createToonMaterial(T, { color: 0xdca884, shadow: 0x8f5f54, roughness: 0.65, spec: 0.12, grain: 0.02, rim: 0.10 });

    const riderMats = [
      matShellStone, matShellSlate, matSkiPants, matCrimsonWool,
      matCedarBoard, matCarbonDeck, matNubuck, matGloveDark,
      matBrass, matHelmet, matSkin
    ];

    // 1. Realistic Wood-Core & Carbon Freeride Snowboard
    const boardRig = new T.Group();
    leanPivot.add(boardRig);

    boardRig.add(PeakKit.deck(T));

    for(const z of [-.34,.34]){
      const bind=new T.Group();bind.position.set(0,.037,z);bind.rotation.y=z<0?.34:-.19;boardRig.add(bind);
      oval(T,bind,[.004,.012,0],[.151,.021,.078],matGloveDark);
      oval(T,bind,[-.093,.085,0],[.029,.089,.073],matCarbonDeck).rotation.z=-.14;
      const boot=new T.Group();boot.position.set(0,.101,0);bind.add(boot);
      oval(T,boot,[.033,-.047,0],[.127,.052,.061],matNubuck);
      oval(T,boot,[-.042,.026,0],[.073,.107,.061],matNubuck);
      oval(T,boot,[.027,-.078,0],[.138,.019,.065],matGloveDark);
      for(const [x,y] of [[-.035,.021],[.068,-.041]]){
        cord(T,boot,[[x-.022,y-.024,-.061],[x,y+.026,-.058],[x+.014,y+.045,0],[x,y+.025,.057],[x-.012,y-.019,.060]],.013,matShellSlate);
        oval(T,boot,[x,y+.002,.061],[.023,.012,.007],matBrass);
      }
    }
    const pelvis = new T.Group();
    pelvis.position.set(0, 0.64, 0);
    leanPivot.add(pelvis);

    const hipHemGeo = sculptLoft(T, [
      [-0.07, 0.132, 0.175, 0, 0, 0.92],
      [ 0.00, 0.136, 0.182, 0, 0, 0.92],
      [ 0.07, 0.126, 0.168, 0, 0, 0.95],
      [ 0.12, 0.112, 0.150, 0, 0, 0.98]
    ], 24);
    pelvis.add(new T.Mesh(hipHemGeo, matShellSlate));

    const chest = new T.Group();
    chest.position.set(0, 0.09, 0);
    pelvis.add(chest);

    const jacket=new T.Mesh(sculptLoft(T,[
      [-.025,.141,.181,-.005,0,.86],[.002,.161,.199,-.006,0,.87],[.033,.160,.196,-.008,0,.88],
      [.055,.149,.189,-.009],[.086,.157,.197,-.014,.004],[.12,.148,.188,-.009,-.003],
      [.18,.150,.183,-.008],[.25,.163,.203,-.012],[.34,.167,.219,-.010],[.404,.157,.224,-.005],
      [.449,.140,.210,0],[.475,.114,.163,.002],[.497,.096,.123,0]],36),
      new T.MeshStandardMaterial({map:PeakKit.jacket(T),roughness:.84,metalness:.024}));chest.add(jacket);
    // The folded hood sits over the rear yoke and follows the shoulder rotation.
    const hood=new T.Mesh(sculptLoft(T,[
      [.251,.027,.047,-.138],[.281,.045,.109,-.143],[.33,.059,.154,-.139],
      [.393,.071,.182,-.129],[.447,.071,.163,-.108],[.486,.059,.122,-.080]
    ],28),matShellStone);chest.add(hood);
    cord(T,chest,[[-.095,.484,-.115],[-.155,.451,-.152],[-.192,.404,-.08],[-.202,.38,.01],[-.176,.417,.113],[-.097,.483,.123]],.012,matCrimsonWool);
    cord(T,chest,[[.109,.45,0],[.153,.37,.005],[.151,.24,.001],[.142,.14,.001],[.152,.032,0]],.0047,matGloveDark);
    // Tailored storm collar &crimson-wool neck gaiter (compact, realistic — NO giant marshmallow!)
    const stormCollar = new T.Mesh(sculptLoft(T, [
      [0.45, 0.092, 0.112, 0, 0, 0.96],
      [0.52, 0.096, 0.115, 0, 0, 0.96],
      [0.55, 0.088, 0.106, 0, 0, 0.98]
    ], 22), matCrimsonWool);
    chest.add(stormCollar);

    oval(T,chest,[.153,.374,.008],[.007,.018,.008],matBrass);
    // 3. Sleek Alpine Helmet & Spherical Mirror Ski Goggles
    const neck = new T.Group();
    neck.position.set(0, 0.52, 0);
    chest.add(neck);

    const headGeo = sculptLoft(T, [
      [0.00, 0.052, 0.055],
      [0.05, 0.082, 0.088, 0, -0.006],
      [0.12, 0.092, 0.098, 0, -0.008],
      [0.19, 0.086, 0.092, 0, -0.004],
      [0.23, 0.045, 0.048]
    ], 22);
    neck.add(new T.Mesh(headGeo, matSkin));

    // Matte slate helmet shell
    const helmetGeo = sculptLoft(T, [
      [0.08, 0.102, 0.109, 0,  0.004, 0.94],
      [0.14, 0.108, 0.116, 0,  0.002, 0.94],
      [0.20, 0.098, 0.106, 0,  0.002, 0.96],
      [0.245,0.064, 0.070, 0,  0.004, 0.98],
      [0.262,0.020, 0.022, 0,  0.004, 1.00]
    ], 24);
    neck.add(new T.Mesh(helmetGeo,matHelmet));
    for(const sign of [-1,1]){
      oval(T,neck,[sign*.089,.087,.004],[.016,.048,.054],matGloveDark);
      cord(T,neck,[[sign*.059,.207,-.068],[sign*.060,.235,-.026],[sign*.052,.237,.028],[sign*.044,.213,.061]],.005,matShellSlate);
    }
    const mask=new T.Mesh(sculptLoft(T,[[-.013,.069,.078],[.035,.091,.092],[.079,.092,.097],[.094,.074,.086]],24),matCrimsonWool);neck.add(mask);
    const strap=new T.Mesh(new T.CylinderGeometry(.104,.103,.033,36,1,true),matShellSlate);strap.position.set(0,.141,.004);neck.add(strap);
    const goggle=new T.Group();goggle.position.set(0,.138,-.076);goggle.rotation.x=-.11;neck.add(goggle);
    oval(T,goggle,[0,0,0],[.111,.063,.055],matGloveDark);
    oval(T,goggle,[0,.003,-.006],[.108,.053,.059],matGoggleLens);
    cord(T,neck,[[-.103,.146,.002],[-.060,.149,.092],[0,.149,.107],[.067,.146,.088],[.102,.142,.007]],.004,matBrass);
    for(const sign of [-1,1]){
      cord(T,neck,[[sign*.103,.157,.039],[sign*.087,.163,.079],[sign*.055,.164,.102]],.0038,matGloveDark);
      cord(T,neck,[[sign*.083,.196,.05],[sign*.062,.219,.063],[sign*.040,.235,.058]],.0031,matBrass);
    }
    PeakKit.batchRigid(T,neck);PeakKit.batchRigid(T,boardRig);
    // 4. Two-Bone Analytic IK Legs & Realistic Slim Gloved Arms
    const LEG_L1 = 0.30, LEG_L2 = 0.29;
    const ARM_L1 = 0.23, ARM_L2 = 0.22;
    const downAxis = new T.Vector3(0, -1, 0);

    const pants=PeakGarment.fabric(T,false),sleeves=PeakGarment.fabric(T,true);
    const ikScratch={direction:new T.Vector3(),end:new T.Vector3()};
    function limb(arm,side){
      const upperMesh=new T.Group(),lowerMesh=new T.Group(),handGroup=arm?new T.Group():null;
      leanPivot.add(upperMesh,lowerMesh);
      if(arm){
        oval(T,handGroup,[0,-.028,0],[.040,.060,.034],matGloveDark);
        oval(T,handGroup,[.031,-.018,.003],[.016,.032,.019],matNubuck).rotation.z=.40;
        leanPivot.add(handGroup);
      }
      const fit=PeakGarment.limb(T,leanPivot,arm?sleeves:pants,arm,side);
      return {upperMesh,lowerMesh,handGroup,mid:new T.Vector3(),fit};
    }
    const frontLeg=limb(false,-1),backLeg=limb(false,1),frontArm=limb(true,-1),backArm=limb(true,1);
    const castShadow=PeakShadow.create(T,scene,height);
    const markers=[
      [neck,0,.15,0],[chest,0,.34,0],[pelvis,0,.03,0],
      [frontArm.upperMesh,0,0,0],[frontArm.lowerMesh,0,0,0],[frontArm.handGroup,0,-.025,0],
      [backArm.upperMesh,0,0,0],[backArm.lowerMesh,0,0,0],[backArm.handGroup,0,-.025,0],
      [frontLeg.lowerMesh,0,0,0],[boardRig,-.02,.13,-.34],
      [backLeg.lowerMesh,0,0,0],[boardRig,-.02,.13,.34],[boardRig,0,.04,-.82],[boardRig,0,.04,.82]
    ];

    // 5. Realistic Woven Crimson-Terracotta Alpine Scarf / Mantle (5x7 Verlet Cloth)
    const CAPE_COLS = 5;
    const CAPE_ROWS = 7;
    const ROW_LEN = 0.072;
    const capeNodes = [];
    for (let r = 0; r < CAPE_ROWS; r++) {
      for (let c = 0; c < CAPE_COLS; c++) {
        capeNodes.push({
          x: 0, y: 1.4 - r * ROW_LEN, z: -1.5,
          px: 0, py: 1.4 - r * ROW_LEN, pz: -1.5
        });
      }
    }
    const capeGeo = new T.BufferGeometry();
    const capePos = new Float32Array(CAPE_COLS * CAPE_ROWS * 3);
    const capeIdx = [];
    for (let r = 0; r < CAPE_ROWS - 1; r++) {
      for (let c = 0; c < CAPE_COLS - 1; c++) {
        const a = r * CAPE_COLS + c, b = a + 1, d = a + CAPE_COLS, e = d + 1;
        capeIdx.push(a, d, e, a, e, b);
      }
    }
    capeGeo.setAttribute('position', new T.BufferAttribute(capePos, 3));
    capeGeo.setIndex(capeIdx);
    const capeMat = PeakToon.createToonMaterial(T, {
      color: 0xc63a28,
      shadow: 0x5e181d,
      side: T.DoubleSide,
      roughness: 0.76,
      spec: 0.10,
      grain: 0.10,
      translucency: 0.22,
      rim: 0.18
    });
    const capeMesh = new T.Mesh(capeGeo, capeMat);
    capeMesh.frustumCulled = false;
    scene.add(capeMesh);

    const anchorLocal = new T.Vector3();
    const anchorWorld = new T.Vector3();

    let clothZ = Infinity;
    function updateCape(dt, state) {
      capeMat.uniforms.uTime.value = state.time;
      chest.updateWorldMatrix(true, false);

      for (let c = 0; c < CAPE_COLS; c++) {
        const u = (c / (CAPE_COLS - 1)) * 2 - 1;
        anchorLocal.set(-0.10 - 0.025 * (1 - u * u), 0.44, u * 0.049 + .134);
        anchorWorld.copy(anchorLocal).applyMatrix4(chest.matrixWorld);
        const n = capeNodes[c];
        n.x = n.px = anchorWorld.x;
        n.y = n.py = anchorWorld.y;
        n.z = n.pz = anchorWorld.z;
      }

      if (abs(state.z-clothZ)>8) {
        for(let r=1;r<CAPE_ROWS;r++) for(let c=0;c<CAPE_COLS;c++){
          const a=capeNodes[c], n=capeNodes[r*CAPE_COLS+c];
          n.x=n.px=a.x; n.y=n.py=a.y-r*ROW_LEN*.62; n.z=n.pz=a.z+r*ROW_LEN*.62;
        }
      }
      clothZ=state.z;
      const stepDt = min(0.022, dt);
      const spd = state.speed;
      const spdNorm = min(1, spd / 18);
      const baseWindX = sin(state.heading) * (1.5 + spd * 0.44);
      const baseWindZ = cos(state.heading) * (1.5 + spd * 0.44);

      for (let r = 1; r < CAPE_ROWS; r++) {
        const rowFrac = r / (CAPE_ROWS - 1);
        for (let c = 0; c < CAPE_COLS; c++) {
          const idx = r * CAPE_COLS + c;
          const n = capeNodes[idx];
          const vx = (n.x - n.px) * 0.84;
          const vy = (n.y - n.py) * 0.84;
          const vz = (n.z - n.pz) * 0.84;
          n.px = n.x; n.py = n.y; n.pz = n.z;

          const wave = sin(state.time * 13 - r * 0.9 + c * 0.8) * 0.48 * spdNorm * rowFrac;
          const lift = -5.2 + min(4.2, spd * 0.15) + cos(state.time * 15 - r * 1.1 + c) * 0.35 * spdNorm;
          n.x += vx + (baseWindX + cos(state.heading) * wave) * stepDt * 0.40;
          n.y += vy + lift * stepDt * 0.40;
          n.z += vz + (baseWindZ - sin(state.heading) * wave) * stepDt * 0.40;
        }
      }

      for (let iter = 0; iter < 3; iter++) {
        for (let r = 1; r < CAPE_ROWS; r++) {
          const flareW = 0.023 - (r / (CAPE_ROWS - 1)) * 0.006;
          for (let c = 0; c < CAPE_COLS; c++) {
            const up = capeNodes[(r - 1) * CAPE_COLS + c];
            const cur = capeNodes[r * CAPE_COLS + c];
            let dx = cur.x - up.x, dy = cur.y - up.y, dz = cur.z - up.z;
            let d = Math.hypot(dx, dy, dz) || 0.001;
            let diff = (d - ROW_LEN) / d;
            if (r === 1) {
              cur.x -= dx * diff; cur.y -= dy * diff; cur.z -= dz * diff;
            } else {
              up.x += dx * diff * 0.3; up.y += dy * diff * 0.3; up.z += dz * diff * 0.3;
              cur.x -= dx * diff * 0.7; cur.y -= dy * diff * 0.7; cur.z -= dz * diff * 0.7;
            }
            if (c > 0) {
              const left = capeNodes[r * CAPE_COLS + (c - 1)];
              dx = cur.x - left.x; dy = cur.y - left.y; dz = cur.z - left.z;
              d = Math.hypot(dx, dy, dz) || 0.001;
              diff = (d - flareW) / d * 0.5;
              left.x += dx * diff; left.y += dy * diff; left.z += dz * diff;
              cur.x -= dx * diff; cur.y -= dy * diff; cur.z -= dz * diff;
            }
          }
        }
      }

      for (let i = 0; i < capeNodes.length; i++) {
        const n = capeNodes[i];
        capePos[i * 3] = n.x;
        capePos[i * 3 + 1] = n.y;
        capePos[i * 3 + 2] = n.z;
      }
      capeGeo.attributes.position.needsUpdate = true;
      capeGeo.computeVertexNormals();
    }

    // 6. Soft Feathered Slope-Aligned Ground Contact Shadow (zero hard disc seams!)
    const shCanvas = document.createElement('canvas');
    shCanvas.width = 128; shCanvas.height = 128;
    const shCtx = shCanvas.getContext('2d');
    const shGrad = shCtx.createRadialGradient(64, 64, 6, 64, 64, 62);
    shGrad.addColorStop(0.0, 'rgba(38, 66, 132, 0.44)');
    shGrad.addColorStop(0.55, 'rgba(48, 80, 148, 0.20)');
    shGrad.addColorStop(1.0, 'rgba(58, 92, 162, 0.0)');
    shCtx.fillStyle = shGrad;
    shCtx.fillRect(0, 0, 128, 128);
    const shTex = new T.CanvasTexture(shCanvas);
    shTex.colorSpace = T.SRGBColorSpace;

    const shadowGeo = new T.PlaneGeometry(1.55, 2.55);
    shadowGeo.rotateX(-PI * 0.5);
    const shadowMat = new T.MeshBasicMaterial({
      map: shTex,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -3
    });
    const groundShadow = new T.Mesh(shadowGeo, shadowMat);
    scene.add(groundShadow);
    const upAxis = new T.Vector3(0, 1, 0);
    const shSlopeQ = new T.Quaternion();
    const shYawQ = new T.Quaternion();

    const ch = {
      hipX: 0, hipY: 0.60, hipZ: 0,
      hipYaw: 0.16,
      chestYaw: 0.26, chestPitch: 0, chestRoll: 0,
      boardX: 0, boardY: 0, boardZ: 0,
      boardRx: 0, boardRy: 0, boardRz: 0,
      fFootX: 0, fFootY: 0.095, fFootZ: -0.27,
      bFootX: 0, bFootY: 0.095, bFootZ:  0.27,
      fHandX: 0.20, fHandY: 0.64, fHandZ: -0.40,
      bHandX: -0.14, bHandY: 0.70, bHandZ: 0.40,
      skidYaw: 0, skidTilt: 0
    };

    let prevLean=0,edgeUnweight=0;
    const forwardVec = new T.Vector3(), rightVec = new T.Vector3(), bodyUpVec = new T.Vector3();
    const basisMat = new T.Matrix4(), targetSlopeQuat = new T.Quaternion();
    const invLeanMat = new T.Matrix4();
    const tmpHipF = new T.Vector3(), tmpHipB = new T.Vector3();
    const tmpShF = new T.Vector3(), tmpShB = new T.Vector3();
    const tmpFootF = new T.Vector3(), tmpFootB = new T.Vector3();
    const tmpHandF = new T.Vector3(), tmpHandB = new T.Vector3();
    const legPole = new T.Vector3(1, 0.18, 0);
    const armPoleF = new T.Vector3(-0.35, -0.2, -0.8);
    const armPoleB = new T.Vector3(-0.45, -0.2,  0.8);

    const boardLocalF = new T.Vector3(-.022, .138, -.34);
    const boardLocalB = new T.Vector3(-.022, .138, .34);

    function shift(delta){clothZ+=delta;for(const n of capeNodes){n.z+=delta;n.pz+=delta;n.y+=delta*.33;n.py+=delta*.33;}}
    function update(dt, state, slopeNormal) {
      root.position.set(state.x,state.y+.029,state.z);

      const airGap = max(0, state.y - state.groundY);
      groundShadow.position.set(
        state.x + slopeNormal.x * 0.06,
        state.groundY + slopeNormal.y * 0.06,
        state.z + slopeNormal.z * 0.06
      );
      shSlopeQ.setFromUnitVectors(upAxis, slopeNormal);
      shYawQ.setFromAxisAngle(upAxis, state.heading + ch.skidYaw);
      groundShadow.quaternion.copy(shSlopeQ).multiply(shYawQ);
      const shadowScale = 1 / (1 + airGap * 0.11);
      groundShadow.scale.set(.57*shadowScale,1,.77*shadowScale);
      shadowMat.opacity = 0.53 * shadowScale * max(0,1-airGap/3);

      const leanVel = (state.lean - prevLean) / max(dt, 0.001);
      prevLean = state.lean;
      if (state.phase === 'carve' && abs(leanVel) > 0.8) {
        edgeUnweight = min(1.0, edgeUnweight + abs(leanVel) * dt * 1.4);
      } else {
        edgeUnweight = damp(edgeUnweight, 0, 7.5, dt);
      }

      const tgt = {
        hipX: 0, hipY: 0.60, hipZ: 0,
        hipYaw: 0.14,
        chestYaw: 0.26, chestPitch: 0, chestRoll: 0,
        boardX: 0, boardY: 0, boardZ: 0,
        boardRx: 0, boardRy: 0, boardRz: 0,
        fFootX: 0, fFootY: 0.095, fFootZ: -0.27,
        bFootX: 0, bFootY: 0.095, bFootZ:  0.27,
        fHandX: 0.20, fHandY: 0.64, fHandZ: -0.40,
        bHandX: -0.14, bHandY: 0.70, bHandZ: 0.40,
        skidYaw: 0, skidTilt: 0
      };

      let activeSpin = 0, activeFlip = 0, activeRoll = 0;

      if (state.phase === 'air') {
        const p = state.airPose, g = state.grabBlend * p;
        activeSpin = state.yaw+p*(.73+state.bankSide*.22);
        activeFlip = -state.pitch - p * .10;
        activeRoll = p * .17 - g * .49;
        tgt.hipY = .61 - p * .10 - g * .095;
        tgt.hipX = -.055*g;
        tgt.boardRx = .28*p - .60*g;
        tgt.boardRz = -.20*p - 1.02*g;
        tgt.boardRy = -.35*p+.83*g;
        tgt.boardY = .12*p + .21*g;
        tgt.boardX = -.14*g;
        tgt.chestRoll = .33*g;
        tgt.chestYaw = .24 + .37*p;
        tgt.fHandX = .23 - .48*g;
        tgt.fHandY = .68 + .08*p - .44*g;
        tgt.fHandZ = -.40 + .20*g;
        tgt.bHandX = -.26 - .08*p;
        tgt.bHandY = .71 + .32*p + .10*g;
        tgt.bHandZ = .42 + .18*p;
        if(state.grabStyle==='nose' && g>0){
          tgt.boardX=.035*g;tgt.boardY=.16*p+.11*g;tgt.boardRx=.27*p+1.04*g;
          tgt.boardRz=-.19*p;tgt.boardRy=-.26*p;tgt.hipZ=-.12*g;
          tgt.chestPitch=-.35*g;tgt.bHandY=.72+.34*g;tgt.bHandZ=.47+.12*g;
          activeRoll=.10*p+.13*g;
        }
      } else if (state.phase === 'tumble') {
        const w = state.tumblePhase * 6.5;
        tgt.hipY = 0.46;
        tgt.fHandY = 0.88 + 0.20 * sin(w); tgt.fHandX = 0.24 * cos(w);
        tgt.bHandY = 0.88 + 0.20 * cos(w); tgt.bHandX = -0.24 * sin(w);
      } else if (state.phase === 'recover') {
        const p = state.recoverProgress;
        const pop = sin(p * PI);
        tgt.hipY = 0.42 + 0.18 * p + pop * 0.07;
        tgt.fHandY = 0.68 + pop * 0.18;
        tgt.bHandY = 0.68 + pop * 0.16;
      } else {
        const skid = state.brakeSlide || 0;
        const crouch = max(state.crouch, state.landingSquash * 0.9);
        const tuck = state.tucking ? 0.52 : 0;
        const carveAmt = Math.min(1,abs(state.lean) / 0.62); // 0..1 normalized carve intensity
        const speedNorm = clamp(state.speed / 26, 0, 1);
        const microPump = sin(state.time * (5.2 + speedNorm * 4.5)) * 0.014 * speedNorm * (1 - skid);

        const movingSkid = skid * clamp(state.speed / 10, 0.25, 1.0);
        tgt.skidYaw = -.14 + skid*1.13 - state.steer*.21;
        tgt.skidTilt = -movingSkid * 0.11;

        // Athletic knee flexion & upright counter-angulated torso!
        const bend = clamp(0.14 + crouch * 0.62 + tuck * 0.42 + carveAmt * 0.18 + skid * 0.32 - edgeUnweight * 0.16, 0.04, 0.88);
        tgt.hipX = .025 + state.lean * .39*(1-skid) + skid*.04;
        tgt.hipZ = -.061 - state.releaseLoad*.055;
        tgt.hipY = .606 - bend*.225 - state.edgeLoad*.062 + state.releaseLoad*.069 + microPump*.28;

        // Board tilts cleanly on edge (-state.lean * 0.85 ≈ ±12.5°), while upper body counter-angulates UPRIGHT!
        tgt.boardRz = -state.lean * .98 * (1 - skid);
        tgt.hipYaw = .36 - state.steer * .18 * (1 - skid);
        tgt.chestYaw = (.30 - state.steer * .32) * (1 - skid * 0.70);
        // Counter-angulation: chest rolls slightly OPPOSITE to board lean so torso stays upright & stacked!
        tgt.chestRoll = -bend * .32 * (1 - skid * 0.45) - state.lean * 0.20 * (1 - skid) - skid * 0.10;
        tgt.chestPitch = -.08 - bend*.14 + state.steer * .12 * (1 - skid);

        const armWave = sin(state.time * 5.6) * 0.03 * speedNorm * (1 - skid);
        if (skid > 0.15) {
          tgt.fHandX = 0.22; tgt.fHandY = tgt.hipY + 0.04; tgt.fHandZ = -0.36;
          tgt.bHandX = 0.14; tgt.bHandY = tgt.hipY + 0.06; tgt.bHandZ =  0.36;
        } else if (tuck > 0.2) {
          tgt.fHandX = 0.22; tgt.fHandY = tgt.hipY + 0.06; tgt.fHandZ = -0.24;
          tgt.bHandX = 0.15; tgt.bHandY = tgt.hipY + 0.08; tgt.bHandZ =  0.22;
        } else {
          tgt.fHandX = 0.20 - state.steer * 0.10;
          tgt.fHandY = tgt.hipY+.115-state.lean*.23+armWave;
          tgt.fHandZ = -.50 - carveAmt*.06;
          tgt.bHandX = -0.14 - state.steer * 0.08;
          tgt.bHandY = tgt.hipY+.16+state.lean*.23-armWave;
          tgt.bHandZ = .43+carveAmt*.09;
        }
      }

      const rate = state.phase === 'air' ? 11 : 14;
      for (const k in ch) {
        ch[k] = damp(ch[k], tgt[k], rate, dt);
      }

      forwardVec.set(-sin(state.heading), 0, -cos(state.heading)).normalize();
      if (state.phase === 'air') {
        basisMat.makeRotationY(state.heading);
        targetSlopeQuat.setFromRotationMatrix(basisMat);
        slopePivot.quaternion.slerp(targetSlopeQuat, 1 - Math.exp(-8 * dt));

        trickPivot.position.set(0, 0.58, 0);
        trickPivot.rotation.order = 'YXZ';
        trickPivot.rotation.set(activeFlip, activeSpin, activeRoll);
        leanPivot.position.set(0, -0.58, 0);
        leanPivot.rotation.set(0, 0, 0);
      } else if (state.phase === 'tumble' || state.phase === 'recover') {
        rightVec.crossVectors(forwardVec, slopeNormal).normalize();
        forwardVec.crossVectors(slopeNormal, rightVec).normalize();
        basisMat.makeBasis(rightVec, slopeNormal, forwardVec.negate());
        targetSlopeQuat.setFromRotationMatrix(basisMat);
        slopePivot.quaternion.slerp(targetSlopeQuat, 1 - Math.exp(-12 * dt));

        trickPivot.position.set(0, 0.56 + abs(sin(state.tumblePhase * 2.3)) * 0.26, 0);
        trickPivot.rotation.order = 'XYZ';
        trickPivot.rotation.set(state.tumblePitch, state.tumbleSpin, state.tumbleRoll);
        leanPivot.position.set(0, -0.56, 0);
        leanPivot.rotation.set(0, 0, 0);
      } else {
        // UPRIGHT COUNTER-ANGULATION:
        // Blend lateral up-vector 82% toward world gravity (0,1,0) while preserving forward downhill pitch,
        // so traversing & carving left/right NEVER tips the rider's body sideways like a plank!
        bodyUpVec.set(slopeNormal.x * 0.18, 0.82 + slopeNormal.y * 0.18, slopeNormal.z).normalize();
        rightVec.crossVectors(forwardVec, bodyUpVec).normalize();
        forwardVec.crossVectors(bodyUpVec, rightVec).normalize();
        basisMat.makeBasis(rightVec, bodyUpVec, forwardVec.negate());
        targetSlopeQuat.setFromRotationMatrix(basisMat);
        slopePivot.quaternion.slerp(targetSlopeQuat, 1 - Math.exp(-15 * dt));

        // Match board cross-slope contact + crisp edge angle while keeping leanPivot subtle (max ±7°!)
        const crossSlopeRoll = slopeNormal.x * cos(state.heading) - slopeNormal.z * sin(state.heading);
        const groundRoll = clamp(crossSlopeRoll * 0.78, -0.32, 0.32);
        ch.boardRz = damp(ch.boardRz, tgt.boardRz + groundRoll, 12, dt);

        trickPivot.position.set(0, 0, 0);
        trickPivot.rotation.set(0, 0, 0);
        leanPivot.position.set(0, 0, 0);
        leanPivot.rotation.order = 'YZX';
        leanPivot.rotation.set(0, ch.skidYaw, -state.lean * 0.42 * (1 - (state.brakeSlide || 0)) + ch.skidTilt);
      }

      pelvis.position.set(ch.hipX, ch.hipY, ch.hipZ);
      pelvis.rotation.set(0, ch.hipYaw, 0);
      chest.rotation.order = 'YXZ';
      chest.rotation.set(ch.chestPitch, ch.chestYaw, ch.chestRoll);

      neck.rotation.y = -(ch.hipYaw+ch.chestYaw+ch.skidYaw*.72)*.86 - state.steer*.31 + .12;
      neck.rotation.x = 0.04 - ch.chestRoll * 0.25;

      boardRig.position.set(ch.boardX, ch.boardY, ch.boardZ);
      boardRig.rotation.order = 'YXZ';
      boardRig.rotation.set(ch.boardRx, ch.boardRy, ch.boardRz);

      leanPivot.updateWorldMatrix(true, true);
      invLeanMat.copy(leanPivot.matrixWorld).invert();

      tmpHipF.set(0, -0.02, -0.14).applyMatrix4(pelvis.matrixWorld).applyMatrix4(invLeanMat);
      tmpHipB.set(0, -0.02,  0.14).applyMatrix4(pelvis.matrixWorld).applyMatrix4(invLeanMat);
      tmpShF.set(0, 0.39, -0.18).applyMatrix4(chest.matrixWorld).applyMatrix4(invLeanMat);
      tmpShB.set(0, 0.39,  0.18).applyMatrix4(chest.matrixWorld).applyMatrix4(invLeanMat);

      tmpFootF.copy(boardLocalF).applyMatrix4(boardRig.matrixWorld).applyMatrix4(invLeanMat);
      tmpFootB.copy(boardLocalB).applyMatrix4(boardRig.matrixWorld).applyMatrix4(invLeanMat);

      legPole.set(1.0, 0.18, -0.12);
      solveTwoBoneIK(T, tmpHipF, tmpFootF, legPole, LEG_L1, LEG_L2, frontLeg.mid, ikScratch, downAxis, frontLeg.upperMesh, frontLeg.lowerMesh, null);
      legPole.set(1.0, 0.18,  0.12);
      solveTwoBoneIK(T, tmpHipB, tmpFootB, legPole, LEG_L1, LEG_L2, backLeg.mid, ikScratch, downAxis, backLeg.upperMesh, backLeg.lowerMesh, null);


      frontLeg.fit(tmpHipF,frontLeg.mid,tmpFootF);backLeg.fit(tmpHipB,backLeg.mid,tmpFootB);
      tmpHandF.set(ch.fHandX, ch.fHandY, ch.fHandZ);
      if(state.phase==='air' && state.grabBlend>.01){
        const edgeTarget = tmpFootF.set(state.grabStyle==='nose'?0:-.13,.045,state.grabStyle==='nose'?-.74:-.19).applyMatrix4(boardRig.matrixWorld).applyMatrix4(invLeanMat);
        tmpHandF.lerp(edgeTarget,state.grabBlend*state.airPose);
      }
      tmpHandB.set(ch.bHandX, ch.bHandY, ch.bHandZ);
      solveTwoBoneIK(T, tmpShF, tmpHandF, armPoleF, ARM_L1, ARM_L2, frontArm.mid, ikScratch, downAxis, frontArm.upperMesh, frontArm.lowerMesh, frontArm.handGroup);
      solveTwoBoneIK(T, tmpShB, tmpHandB, armPoleB, ARM_L1, ARM_L2, backArm.mid, ikScratch, downAxis, backArm.upperMesh, backArm.lowerMesh, backArm.handGroup);

      frontArm.fit(tmpShF,frontArm.mid,frontArm.handGroup.position);
      backArm.fit(tmpShB,backArm.mid,backArm.handGroup.position);
      for(const bone of [frontLeg.lowerMesh,backLeg.lowerMesh,frontArm.upperMesh,frontArm.lowerMesh,frontArm.handGroup,backArm.upperMesh,backArm.lowerMesh,backArm.handGroup])bone.updateWorldMatrix(false,false);
      castShadow(state,slopeNormal,markers);
      for (let i = 0; i < riderMats.length; i++) riderMats[i].uniforms.uTime.value = state.time;
      updateCape(dt, state);
    }

    return {root,update,shift};
  }

  globalThis.PeakBoarder = { create };
})();
