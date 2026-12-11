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

    // Transport the last elbow or knee plane onto this frame's axis. At
    // full tuck the wrist crosses the pole line; directly normalizing that
    // projection can otherwise flip an elbow to the opposite side in one frame.
    const axis=scratch.direction.set(dx,dy,dz),bend=scratch.bend.set(ox,oy,oz);
    const last=upperMesh.userData.bend;
    if(!scratch.reset&&last.lengthSq()>.1){
      last.addScaledVector(axis,-axis.dot(last)).normalize();
      if(last.lengthSq()>.1){
        const across=scratch.across.crossVectors(axis,last);
        const angle=Math.atan2(across.dot(bend),last.dot(bend));
        const limit=scratch.dt*(endGroup?12:16);
        const turn=clamp(angle,-limit,limit);
        bend.copy(last).multiplyScalar(cos(turn)).addScaledVector(across,sin(turn));
      }
    }
    if(bend.lengthSq()<.1){
      bend.set(abs(dx)>.9?0:1,abs(dx)>.9?1:0,0);
      bend.addScaledVector(axis,-axis.dot(bend));
    }
    bend.normalize();last.copy(bend);ox=bend.x;oy=bend.y;oz=bend.z;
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
    const LEG_L1=.32, LEG_L2=.306;
    const ARM_L1=.26, ARM_L2=.235;
    const downAxis = new T.Vector3(0, -1, 0);

    const pants=PeakGarment.fabric(T,false),sleeves=PeakGarment.fabric(T,true);
    const ikScratch={direction:new T.Vector3(),end:new T.Vector3(),bend:new T.Vector3(),across:new T.Vector3()};
    function limb(arm,side){
      const upperMesh=new T.Group(),lowerMesh=new T.Group(),handGroup=arm?new T.Group():null;
      upperMesh.userData.bend=new T.Vector3();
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

    // Simulate a knitted tail in the co-moving frame. Each segment carries its
    // own delayed direction. Travel and origin shifts cannot stretch the weave.
    const rows=13, cols=7, scarfPos=new T.BufferAttribute(new Float32Array(rows*cols*3),3).setUsage(T.DynamicDrawUsage);
    const scarfGeo=new T.BufferGeometry(), scarfUv=[], scarfIndex=[];
    const trail=Array.from({length:rows},()=>new T.Vector3(0,-1,0));
    for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
      const k=j*cols+i;
      scarfUv.push(i/(cols-1),1-j/(rows-1));
      if(i<cols-1&&j<rows-1)scarfIndex.push(k,k+cols,k+cols+1,k,k+cols+1,k+1);
    }
    scarfGeo.setAttribute('position',scarfPos);
    scarfGeo.setAttribute('uv',new T.Float32BufferAttribute(scarfUv,2));
    scarfGeo.setIndex(scarfIndex);
    const scarfMaterial=PeakToon.createToonMaterial(T,{color:0xffffff,map:PeakKit.scarf(T),shadow:0x661826,side:T.DoubleSide,
      roughness:.86,spec:.05,grain:.16,translucency:.20,rim:.10});
    const scarfMesh=new T.Mesh(scarfGeo,scarfMaterial);
    scarfMesh.frustumCulled=false;
    scene.add(scarfMesh);
    const center=new T.Vector3(),span=new T.Vector3(),cross=new T.Vector3(),direction=new T.Vector3();
    const gust=new T.Vector3(),across=new T.Vector3(),shoulder=new T.Vector3(),flow=new T.Vector3();
    let clothReady=false;
    function updateScarf(dt,s,reset){
      const t=s.time,v=clamp(s.speed/27,0,1),h=s.heading;
      center.set(-.104,.487,.125).applyMatrix4(chest.matrixWorld);
      shoulder.set(-.67,.17,.7).transformDirection(chest.matrixWorld);
      span.set(.72,.01,.68).transformDirection(chest.matrixWorld);
      across.set(cos(h),0,-sin(h));
      // Wind lifts on descent, presses down on takeoff. The scarf streams
      // out from the hood first, then trails the turn and rolls at the tip.
      flow.set(sin(h)*v,-.98*(1-v)-.08-clamp(s.vy*.025,-.47,.42)*v,cos(h)*v)
          .addScaledVector(across,-.27*(1-v)-.28*v+s.lean*.31).normalize();
      for(let j=0;j<rows;j++){
        const r=j/(rows-1),wave=t*(5+v*11)-r*6.5,turn=sin(wave)*.22*v;
        gust.copy(shoulder).lerp(flow,.13+.87*smoothstep(0,.46,r)).addScaledVector(across,turn*r);
        gust.y+=r*((.045+.18*v)*sin(wave-1.3)+.06*cos(t*5.3+2*r));
        gust.normalize();
        direction.copy(gust).lerp(trail[j],reset||!clothReady?0:Math.exp(-(44-32*r)*dt));
        if(j)direction.lerp(trail[j-1],.21);
        direction.normalize();trail[j].copy(direction);
        if(j)center.addScaledVector(direction,.045);
        // Project the weave across the local tangent, avoiding ribbon twists.
        span.addScaledVector(direction,-direction.dot(span));
        if(span.lengthSq()<.0001)span.crossVectors(direction,upAxis);
        span.normalize();
        cross.crossVectors(span,direction);
        const twist=(.38+.37*sin(wave+.42))*r*v;
        span.addScaledVector(cross,twist/cols).normalize();
        cross.crossVectors(span,direction);
        for(let i=0;i<cols;i++){
          const a=i/(cols-1)*2-1, w=a*(.057+.012*sin(PI*r)),fold=(.009+.009*r)*cos(a*3.1+r*2.2+t*2);
          scarfPos.setXYZ(j*cols+i,center.x+w*span.x+fold*cross.x,center.y+w*span.y+fold*cross.y,center.z+w*span.z+fold*cross.z);
        }
      }
      scarfPos.needsUpdate=true;scarfGeo.computeVertexNormals();scarfMaterial.uniforms.uTime.value=t;clothReady=true;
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

    // During a roll the helmet, a forearm or a board tip can reach the snow
    // first. Cache the actual steel rim and test against the current tangent.
    const rim=[],sample=new T.Vector3(),points=boardRig.children[0].geometry.attributes.position;
    for(let i=0;i<points.count;i++){
      if(i===0||i+1===points.count||points.getZ(i)!==points.getZ(i-1)||points.getZ(i)!==points.getZ(i+1))rim.push(i);
    }
    function rollContact(state,normal){
      let gap=0;
      const offset=state.x*normal.x+state.groundY*normal.y+state.z*normal.z;
      for(const i of rim){
        sample.fromBufferAttribute(points,i).applyMatrix4(boardRig.matrixWorld);
        gap=min(gap,sample.dot(normal)-offset);
      }
      for(let i=0;i<13;i++){
        const [bone,x,y,z]=markers[i];
        sample.set(x,y,z).applyMatrix4(bone.matrixWorld);
        const radius=i===0?.112:i<=2?.165:.066;
        gap=min(gap,sample.dot(normal)-offset-radius);
      }
      if(gap<0){
        root.position.y-=gap/max(.4,normal.y);
        root.updateWorldMatrix(false,true);
      }
    }

    const basePose = {
      hipX: 0, hipY: .59, hipZ: 0, hipYaw: .27,
      chestYaw: .32, chestPitch: -.12, chestRoll: -.12, gaze: 0,
      boardX: 0, boardY: 0, boardZ: 0,
      boardRx: 0, boardRy: 0, boardRz: 0,
      fHandX: .19, fHandY: .64, fHandZ: -.40,
      bHandX: -.14, bHandY: .70, bHandZ: .40,
      skidYaw: 0, skidTilt: 0, rise: 0, reach: 0
    };
    const ch={...basePose},tgt={...basePose};
    let prevLean=0,prevTime=-1,prevPhase='',heading=0,edgeUnweight=0,tuck=0;
    const forwardVec = new T.Vector3(), rightVec = new T.Vector3(), bodyUpVec = new T.Vector3();
    const basisMat = new T.Matrix4(), targetSlopeQuat = new T.Quaternion(), headQuat=new T.Quaternion();
    const invLeanMat = new T.Matrix4();
    const tmpHipF = new T.Vector3(), tmpHipB = new T.Vector3();
    const tmpShF = new T.Vector3(), tmpShB = new T.Vector3();
    const tmpFootF = new T.Vector3(), tmpFootB = new T.Vector3(), reachF = new T.Vector3();
    const tmpHandF = new T.Vector3(), tmpHandB = new T.Vector3();
    const legPole = new T.Vector3(1, 0.18, 0);
    const armPoleF = new T.Vector3(), armPoleB = new T.Vector3();

    const boardLocalF = new T.Vector3(-.022, .138, -.34);
    const boardLocalB = new T.Vector3(-.022, .138, .34);
    const hipLimit=new T.Vector3(),axisX=new T.Vector3(1,0,0),axisZ=new T.Vector3(0,0,1);
    const surfaceUp=new T.Vector3(),boardOrientation=new T.Quaternion(),neutral=new T.Quaternion();
    // Local scarf state is invariant to the course origin.
    function shift(){}
    function update(dt, state, slopeNormal) {
      const reset=prevTime<0 || prevTime>state.time;
      const ground=state.phase==='carve',air=state.phase==='air',tumble=state.phase==='tumble';
      const airGap=max(0,state.y-state.groundY),speed=clamp(state.speed/31,0,1);
      const touch=state.touchdown||0,absorb=state.absorb||0,boost=state.drivePulse||0;
      const pop=state.popPower||0,load=clamp(state.edgeLoad,0,1),release=clamp(state.releaseLoad,0,1);
      const s=state.steer,lean=state.lean,skid=state.brakeSlide||0;
      const edge=clamp(abs(lean)/.62,0,1);
      const unwind=abs(prevLean)-abs(lean);
      if(reset){heading=state.heading;prevLean=lean;edgeUnweight=0;tuck=0;}
      const steerRate=(lean-prevLean)/max(.001,dt);
      edgeUnweight=damp(edgeUnweight,clamp(unwind/max(.001,dt)*.31,0,1),12,dt);
      heading=damp(heading,state.heading,ground?23:15,dt);
      tuck=damp(tuck,ground&&state.tucking?(1-skid)*(1-edge*.61):0,9,dt);
      Object.assign(tgt,basePose);
      let activeSpin=0,activeFlip=0,activeRoll=0;
      if(ground){
        const jump=state.crouch,impact=clamp(state.landingSquash*1.65,0,1);
        // Heel and toe turns have distinct angulation. Push through the tail
        // at release, keep the pelvis low and let the shoulders lead the exit.
        const pressure=(edge*.48+load*.52)*(1-skid);
        const extension=clamp(edgeUnweight*.64+release*.71+boost*.51,0,1);
        const bend=clamp(tuck*.68+jump*.94+skid*.48+pressure*.62+impact*.9,0,1);
        const breath=sin(state.time*2.3)*.006*(1-speed);
        const relief=clamp((.33*state.speed+state.vy)*.0018,-.022,.022)*speed;
        tgt.skidYaw=-.105+skid*1.23-s*.17;
        tgt.skidTilt=-lean*.45*(1-skid)-skid*.11;
        tgt.boardRz=-lean*(.75+load*.26)*(1-skid)-skid*.08;
        tgt.hipX=-.043+lean*.295*(1-skid)-.042*bend-.045*skid;
        tgt.hipZ=-.047+.105*jump+.054*tuck-.064*extension+.081*impact+.037*skid;
        tgt.hipY=.585-.182*bend+.064*extension+breath-relief;
        tgt.hipYaw=.33-s*.16*(1-skid)-.07*tuck;
        tgt.chestYaw=.34-s*.28*(1-skid)-.21*tuck-.22*skid;
        tgt.chestRoll=-.15-.16*bend-.32*tuck+.05*lean*(1-skid)-.075*impact;
        tgt.chestPitch=-.115-.41*tuck-.11*jump-.19*impact-.15*extension+s*.105*(1-skid);
        tgt.gaze=s*.34+clamp(-steerRate*.035,-.135,.135)-tgt.skidYaw*.79;
        // Lower the inside glove, leave the other one free as a counterweight.
        const wave=sin(state.time*3.4)*.013*speed*(1-pressure);
        const spread=pressure*(1-skid),swing=clamp(steerRate*.029,-.12,.12);
        tgt.fHandX=.15+lean*.45*(1-skid)+swing+.155*tuck-.126*jump;
        tgt.fHandY=tgt.hipY+.136+min(0,-lean)*.27+max(0,-lean)*.45+wave+.145*impact+.205*tuck+.075*jump;
        tgt.fHandZ=-.45-.13*spread+.115*skid+.235*jump+.24*tuck-.065*extension;
        tgt.bHandX=-.16+lean*.26*(1-skid)-swing-.08*tuck+.33*skid-.08*jump-.15*impact;
        tgt.bHandY=tgt.hipY+.16+lean*.32*(1-skid)-wave+.06*impact+.132*jump+.11*extension;
        tgt.bHandZ=.46+.03*spread-.15*tuck-.08*skid+.08*jump;
      }else if(air){
        const p=state.airPose,g=state.grabBlend*p,nose=state.grabStyle==='nose'?g:0,method=g-nose;
        const kick=pop*(1-smoothstep(.02,.22,state.airTime)),brace=touch*absorb;
        activeSpin=state.yaw+p*(.80+state.bankSide*.23);
        activeFlip=-state.pitch-.09*p;
        activeRoll=.17*p-.50*method+.11*nose;
        // Lead the jump with the front knee, gather both feet, then reach
        // back down to the snow. A held landing opens the arms for balance.
        tgt.hipY=.61+.058*kick-.083*p-.096*method-.087*brace;
        tgt.hipX=-.042-.025*method;
        tgt.hipZ=-.041-.136*nose+.06*method;
        tgt.hipYaw=.34-.11*method;
        tgt.boardRx=.31*p+.61*nose-.56*method+.15*kick;
        tgt.boardRy=-.34*p+.74*method+.04*nose;
        tgt.boardRz=-.19*p-1.04*method-.08*nose;
        tgt.boardY=.125*p+.219*method+.074*nose;
        tgt.boardX=-.11*method+.045*nose;
        tgt.boardZ=-.05*nose;
        tgt.chestRoll=-.17+.60*method-.08*nose-.125*brace;
        tgt.chestPitch=-.17-.095*p-.15*nose+.13*method-.14*brace;
        tgt.chestYaw=.29+.32*p-.21*nose;
        tgt.gaze=.20*p+.24*s;
        tgt.fHandX=.19-.40*method+.108*brace;
        tgt.fHandY=.73+.11*p-.28*g+.02*brace;
        tgt.fHandZ=-.47+.23*method-.052*brace;
        tgt.bHandX=-.22+.27*p-.40*method+.23*nose-.088*brace;
        tgt.bHandY=.75+.26*p+.16*g+.043*brace;
        tgt.bHandZ=.43+.14*p+.12*brace;
        tgt.reach=smoothstep(.06,.82,g);
      }else{
        const w=state.tumblePhase*6.5,fall=tumble?1:1-smoothstep(.04,.97,state.recoverProgress);
        const push=tumble?0:sin(PI*clamp(state.recoverProgress,0,1));
        tgt.hipY=.55-.15*fall+.035*push;
        tgt.chestPitch=-.12-.43*fall-.16*push;
        tgt.chestRoll=-.17-.29*fall;
        tgt.fHandY=.68+fall*(.11+.09*sin(w))-.21*push;
        tgt.fHandX=.16+fall*.16*cos(w);
        tgt.bHandY=.72+fall*(.12+.09*cos(w))-.15*push;
        tgt.bHandX=-.11-fall*.13*sin(w);
        tgt.rise=fall*(.15+.15*abs(sin(state.tumblePhase*3.2)));
      }
      for(const k in ch){
        const hands=k.startsWith('fHand')||k.startsWith('bHand');
        const rate=hands?11:k==='gaze'?10:k.startsWith('board')||k==='reach'?(air?19:28):ground?17:14;
        ch[k]=reset?tgt[k]:damp(ch[k],tgt[k],rate,dt);
      }
      prevLean=lean;prevTime=state.time;
      // The board sits on the actual tangent, even when traversing a bank.
      // Blend toward level during flight and project it back before touchdown.
      bodyUpVec.copy(slopeNormal);
      if(air)bodyUpVec.lerp(upAxis,smoothstep(0,.17,state.airTime)*(1-touch)).normalize();
      forwardVec.set(-sin(heading),0,-cos(heading));
      rightVec.crossVectors(forwardVec,bodyUpVec).normalize();
      forwardVec.crossVectors(bodyUpVec,rightVec).normalize();
      basisMat.makeBasis(rightVec,bodyUpVec,forwardVec.negate());
      targetSlopeQuat.setFromRotationMatrix(basisMat);
      if(reset||ground)slopePivot.quaternion.copy(targetSlopeQuat);
      else slopePivot.quaternion.slerp(targetSlopeQuat,1-Math.exp(-(air?17:13)*dt));
      trickPivot.position.set(0,.56+(ground?0:ch.rise),0);
      leanPivot.position.set(0,-.56,0);
      leanPivot.rotation.set(0,ch.skidYaw,ch.skidTilt,'YZX');
      if(air)trickPivot.rotation.set(activeFlip,activeSpin,activeRoll,'YXZ');
      else if(!ground){
        trickPivot.rotation.set(-state.tumblePitch,state.tumbleSpin,state.tumbleRoll,'YXZ');
      }else if(reset){
        trickPivot.quaternion.identity();
      }else{
        // A short skid absorbs residual twist without pitching the board into snow.
        if(prevPhase!=='carve'){
          forwardVec.set(0,0,1).applyQuaternion(trickPivot.quaternion);
          const turn=Math.atan2(forwardVec.x,forwardVec.z);
          trickPivot.rotation.set(0,clamp(turn,-1.38,1.38),0);
        }
        trickPivot.quaternion.slerp(neutral,1-Math.exp(-16*dt));
      }
      prevPhase=state.phase;
      boardRig.position.set(ch.boardX,ch.boardY,ch.boardZ);
      boardRig.rotation.set(ch.boardRx,ch.boardRy,ch.boardRz,'YXZ');

      // Rest the low steel edge on the surface, allowing for camber. The
      // offset is computed from the board in slope space, not from steering.
      let lift=.012;
      if(ground){
        boardOrientation.copy(leanPivot.quaternion).multiply(boardRig.quaternion).invert();
        surfaceUp.copy(upAxis).applyQuaternion(boardOrientation);
        lift=max(.007,.159*abs(surfaceUp.x)+.62*abs(surfaceUp.z)-ch.boardY+.007);
      }
      root.position.set(state.x,state.y+lift/max(.45,slopeNormal.y),state.z);
      groundShadow.position.set(state.x+slopeNormal.x*.04,state.groundY+slopeNormal.y*.04,state.z+slopeNormal.z*.04);
      shSlopeQ.setFromUnitVectors(upAxis,slopeNormal);
      shYawQ.setFromAxisAngle(upAxis,heading+ch.skidYaw);
      groundShadow.quaternion.copy(shSlopeQ).multiply(shYawQ);
      const shadowScale=1/(1+airGap*.11);
      groundShadow.scale.set(.57*shadowScale,1,.77*shadowScale);
      shadowMat.opacity=.56*shadowScale*max(0,1-airGap/3);

      pelvis.position.set(ch.hipX,ch.hipY,ch.hipZ);
      pelvis.rotation.set(0,ch.hipYaw,0);
      chest.rotation.set(ch.chestPitch,ch.chestYaw,ch.chestRoll,'YXZ');
      // Keep both boots planted. If the rear leg would overextend in a nose
      // grab, move the pelvis toward the ankle before solving either knee.
      boardRig.updateMatrix();
      tmpFootF.copy(boardLocalF).applyMatrix4(boardRig.matrix);
      tmpFootB.copy(boardLocalB).applyMatrix4(boardRig.matrix);
      function limitHip(ankle,side){
        hipLimit.set(0,-.02,.14*side).applyQuaternion(pelvis.quaternion).add(pelvis.position).sub(ankle);
        const d=hipLimit.length(),reach=(LEG_L1+LEG_L2)*.986;
        if(d>reach)pelvis.position.addScaledVector(hipLimit,reach/d-1);
      }
      limitHip(tmpFootF,-1);limitHip(tmpFootB,1);
      // Stabilize the horizon through the shoulders; the eyes spot a turn first.
      headQuat.copy(pelvis.quaternion).multiply(chest.quaternion).invert();
      neck.quaternion.setFromAxisAngle(upAxis,ch.gaze+.09);
      boardOrientation.setFromAxisAngle(axisX,.027+.20*ch.chestPitch);
      neck.quaternion.multiply(boardOrientation);
      boardOrientation.setFromAxisAngle(axisZ,-.61*ch.skidTilt+.28*ch.chestRoll);
      neck.quaternion.multiply(boardOrientation).premultiply(headQuat);

      leanPivot.updateWorldMatrix(true,true);
      invLeanMat.copy(leanPivot.matrixWorld).invert();
      tmpHipF.set(0,-.02,-.14).applyMatrix4(pelvis.matrixWorld).applyMatrix4(invLeanMat);
      tmpHipB.set(0,-.02, .14).applyMatrix4(pelvis.matrixWorld).applyMatrix4(invLeanMat);
      tmpShF.set(0,.39,-.18).applyMatrix4(chest.matrixWorld).applyMatrix4(invLeanMat);
      tmpShB.set(0,.39, .18).applyMatrix4(chest.matrixWorld).applyMatrix4(invLeanMat);
      ikScratch.dt=dt;ikScratch.reset=reset;
      legPole.set(1,.14,-.33-.19*edge);
      solveTwoBoneIK(T,tmpHipF,tmpFootF,legPole,LEG_L1,LEG_L2,frontLeg.mid,ikScratch,downAxis,frontLeg.upperMesh,frontLeg.lowerMesh,null);
      legPole.set(1,.14,.20+.16*edge);
      solveTwoBoneIK(T,tmpHipB,tmpFootB,legPole,LEG_L1,LEG_L2,backLeg.mid,ikScratch,downAxis,backLeg.upperMesh,backLeg.lowerMesh,null);
      frontLeg.fit(tmpHipF,frontLeg.mid,tmpFootF);backLeg.fit(tmpHipB,backLeg.mid,tmpFootB);
      tmpHandF.set(ch.fHandX,ch.fHandY,ch.fHandZ);
      if(ch.reach>.001){
        const nose=state.grabStyle==='nose';
        reachF.set(nose?0:-.154,nose?.078:.065,nose?-.77:-.19).applyMatrix4(boardRig.matrix);
        tmpHandF.lerp(reachF,ch.reach);
      }
      tmpHandB.set(ch.bHandX,ch.bHandY,ch.bHandZ);
      armPoleF.set(-.73,-.29,-.75);
      armPoleB.set(-.67,-.06,.84);
      solveTwoBoneIK(T,tmpShF,tmpHandF,armPoleF,ARM_L1,ARM_L2,frontArm.mid,ikScratch,downAxis,frontArm.upperMesh,frontArm.lowerMesh,frontArm.handGroup);
      solveTwoBoneIK(T,tmpShB,tmpHandB,armPoleB,ARM_L1,ARM_L2,backArm.mid,ikScratch,downAxis,backArm.upperMesh,backArm.lowerMesh,backArm.handGroup);
      frontArm.handGroup.quaternion.copy(frontArm.lowerMesh.quaternion);
      backArm.handGroup.quaternion.copy(backArm.lowerMesh.quaternion);
      frontArm.fit(tmpShF,frontArm.mid,frontArm.handGroup.position);
      backArm.fit(tmpShB,backArm.mid,backArm.handGroup.position);
      for(const bone of [frontLeg.lowerMesh,backLeg.lowerMesh,frontArm.upperMesh,frontArm.lowerMesh,frontArm.handGroup,backArm.upperMesh,backArm.lowerMesh,backArm.handGroup])bone.updateWorldMatrix(false,false);
      if(!ground&&!air)rollContact(state,slopeNormal);
      castShadow(state,slopeNormal,markers);
      for (let i = 0; i < riderMats.length; i++) riderMats[i].uniforms.uTime.value = state.time;
      updateScarf(dt,state,reset);
    }

    return {root,update,shift};
  }

  globalThis.PeakBoarder = { create };
})();
