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
    const m=new T.Mesh(new T.TubeGeometry(curve,Math.max(6,points.length*3),radius,5,false),material);parent.add(m);return m;
  }
  function oval(T,parent,xyz,scale,mat){
    const m=new T.Mesh(new T.SphereGeometry(1,12,8),mat);m.position.set(...xyz);m.scale.set(...scale);parent.add(m);return m;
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

    // The helmet, buckles, boot lasts and gloves are merged by rigid parent.
    const solid=(c,shine=.045)=>PeakKit.shell(T,c,null,shine);
    const ivory=solid(0xfff3d4,.22),amber=solid(0xffb326,.18);
    const red=solid(0xff4228),wine=solid(0xb0203b),mandarin=solid(0xff7a2e);
    const navy=solid(0x142946),slate=solid(0x2b4870),black=solid(0x0d1931);
    const aqua=solid(0x45e3d1,.22),teal=solid(0x0a8192,.22),silver=solid(0xc0cbd0,.42);
    const loft=(parent,rings,mat,sides=18)=>{
      const m=new T.Mesh(sculptLoft(T,rings,sides),mat);parent.add(m);return m;
    };
    const boardRig = new T.Group();leanPivot.add(boardRig);
    boardRig.add(PeakKit.deck(T));
    for(const z of [-.34,.34]){
      const bind=new T.Group();bind.position.set(0,.033,z);bind.rotation.y=z<0?.34:-.19;boardRig.add(bind);
      // Heel cup, baseplate, grooved sole and a high-back with a release tab.
      loft(bind,[[0,.135,.064,.012,0,.67],[.013,.152,.078,.012,0,.55],[.023,.149,.077,.012,0,.56]],teal);
      loft(bind,[[.017,.135,.065,.014,0,.65],[.028,.148,.071,.016,0,.64],[.041,.146,.07,.016,0,.57]],black);
      loft(bind,[[.034,.14,.068,.016,0,.65],[.05,.142,.066,.016,0,.58],[.056,.13,.061,.018,0,.61]],ivory);
      loft(bind,[[.052,.138,.067,.016,0,.64],[.079,.135,.063,.015,0,.59],[.097,.127,.061,.011,0,.69],
        [.119,.098,.061,-.018,0,.78],[.147,.075,.062,-.037],[.20,.071,.067,-.029],[.223,.074,.062,-.024]],navy);
      loft(bind,[[.037,.031,.073,-.107,0,.65],[.106,.022,.069,-.12,0,.72],[.179,.015,.061,-.125,0,.84],
        [.215,.013,.052,-.133],[.228,.009,.037,-.13]],teal);
      loft(bind,[[.174,.018,.063,-.125],[.194,.017,.061,-.13]],aqua);
      oval(T,bind,[-.141,.128,0],[.012,.032,.019],amber);
      for(const sign of [-1,1]){
        cord(T,bind,[[-.105,.078,.06*sign],[-.012,.096,.067*sign],[.061,.080,.063*sign],[.13,.076,.044*sign]],.005,aqua);
        for(let i=0;i<4;i++)oval(T,bind,[.12-.069*i,.03,.068*sign],[.014,.01,.006],black);
        oval(T,bind,[-.104,.074,.072*sign],[.019,.019,.006],silver);
        oval(T,bind,[-.104,.074,.078*sign],[.01,.01,.004],black);
      }
      for(const [x,y] of [[.018,.147],[.106,.106]]){
        const band=[[x-.036,.039,-.063],[x-.01,y-.039,-.071],[x,y,-.041],[x,y+.006,.001],[x,y,.04],[x-.01,y-.039,.070],[x-.036,.038,.063]];
        cord(T,bind,band,.016,slate);
        cord(T,bind,band.map(([a,b,c])=>[a+.011,b+.01,c]),.006,ivory);
        oval(T,bind,[x-.002,y-.037,.078],[.021,.018,.01],amber);
      }
    }
    const pelvis = new T.Group();
    pelvis.position.set(0, 0.64, 0);
    leanPivot.add(pelvis);

    // An extended powder skirt overlaps the waist when the shoulders twist
    // forward. Side panels cover the top of each leg at maximum compression.
    loft(pelvis,[[-.094,.106,.149,-.01],[-.063,.132,.199,0,0,.8],[-.021,.15,.211,0,0,.85],
      [.046,.155,.205,0,0,.87],[.10,.142,.172]],navy);
    const chest = new T.Group();
    chest.position.set(0,.09,0);pelvis.add(chest);
    const jacket=loft(chest,[
      [-.06,.139,.184,-.01,0,.89],[-.048,.161,.209,-.012,0,.87],[-.015,.167,.212,-.012,0,.91],
      [.008,.158,.212,-.012,0,.91],[.028,.164,.206,-.016,0,.85],[.053,.16,.207,-.012,0,.87],
      [.067,.172,.208,-.011,.003],[.080,.161,.204,-.011,0],[.097,.166,.206,-.012,.003],
      [.122,.153,.198,-.009,-.003],[.149,.15,.193,-.007],[.18,.158,.198,-.009],
      [.25,.163,.205,-.012],[.34,.168,.218,-.01],[.404,.156,.226,-.006],
      [.446,.141,.217,0],[.47,.116,.172,.003],[.502,.099,.122,0]
    ],PeakKit.shell(T,0xffffff,PeakKit.jacket(T)),38);
    jacket.name='Sunbird powder jacket';
    // Set the hood above the graphic on the back. The opening has a soft
    // contrasting lining, drawcord welt and a raised rim.
    loft(chest,[[.316,.026,.061,-.161],[.332,.051,.111,-.164],[.381,.068,.18,-.145],
      [.404,.067,.182,-.137],[.45,.057,.154,-.111],[.483,.053,.121,-.091]],wine);
    loft(chest,[[.34,.024,.071,-.185],[.374,.042,.138,-.173],[.416,.061,.161,-.147],
      [.451,.048,.156,-.119],[.489,.048,.126,-.084]],red);
    const hoodRim=[[-.086,.487,-.113],[-.165,.46,-.133],[-.199,.422,-.08],[-.214,.395,.01],[-.18,.432,.119],[-.095,.486,.12]];
    cord(T,chest,hoodRim,.015,mandarin);
    cord(T,chest,hoodRim.map(([x,y,z])=>[x-.008,y+.012,z]),.005,ivory);
    cord(T,chest,[[.113,.46,0],[.158,.37,0],[.153,.24,0],[.149,.142,.001],[.155,.032,0],[.158,-.043,0]],.007,navy);
    oval(T,chest,[.164,.377,.008],[.008,.022,.009],amber);
    // Neck gaiter, two turns of knitted wool and tucked knot.
    loft(chest,[[.446,.101,.11],[.477,.138,.132],[.518,.13,.13],[.551,.111,.106]],mandarin);
    loft(chest,[[.446,.115,.116],[.456,.139,.138],[.479,.146,.145],[.5,.138,.13]],amber).rotation.z=.052;
    loft(chest,[[.50,.128,.129],[.512,.142,.144],[.543,.126,.134],[.557,.107,.108]],amber).rotation.x=-.082;
    oval(T,chest,[-.106,.506,.095],[.054,.047,.059],amber);
    PeakKit.batchRigid(T,chest);
    const neck = new T.Group();
    neck.position.set(0,.52,0);chest.add(neck);
    // Close-fitting face guard, snow helmet and vented outer shell.
    loft(neck,[[-.017,.061,.079],[.003,.083,.102,0,-.005],[.023,.091,.106,0,-.01],
      [.065,.10,.116,0,-.014],[.079,.099,.126,0,-.012],[.119,.096,.112,0,-.009]],navy);
    for(const s of [-1,1]){
      cord(T,neck,[[s*.008,.045,-.128],[s*.042,.049,-.12],[s*.091,.073,-.06]],.0037,teal);
      oval(T,neck,[s*.096,.079,-.002],[.026,.063,.054],black);
      oval(T,neck,[s*.114,.084,.002],[.018,.045,.043],slate);
      oval(T,neck,[s*.131,.084,.002],[.004,.023,.024],aqua);
    }
    loft(neck,[[.063,.085,.097,0,.022],[.080,.116,.121,0,.012],[.123,.126,.139,0,.005],
      [.17,.126,.135,0,.003],[.206,.119,.134,0,-.002],[.239,.099,.116],[.264,.064,.08],[.274,.035,.051],[.278,.012,.021]],ivory,36);
    const visorBand=loft(neck,[[.108,.125,.142,0,.007],[.116,.13,.147,0,.007],
      [.151,.132,.146,0,.007],[.162,.13,.144,0,.007]],PeakKit.shell(T,0xffffff,PeakKit.strap(T)),40);
    visorBand.name='Jacquard goggle strap';
    for(const s of [-1,1]){
      cord(T,neck,[[s*.047,.204,-.128],[s*.046,.24,-.102],[s*.043,.262,-.053],
        [s*.032,.274,.007],[s*.029,.245,.111],[s*.026,.20,.137],[s*.022,.168,.143]],.007,red);
      for(let i=0;i<2;i++)
        cord(T,neck,[[s*(.087+.015*i),.221-.018*i,-.077],[s*(.078+.018*i),.246-.02*i,-.024],
          [s*(.075+.019*i),.246-.018*i,.037],[s*(.065+.02*i),.235-.02*i,.083]],.006,navy);
      cord(T,neck,[[s*.119,.191,-.042],[s*.107,.19,.072],[s*.072,.18,.119],[s*.049,.175,.132]],.0045,teal);
    }
    oval(T,neck,[0,.209,.134],[.015,.02,.006],red);
    oval(T,neck,[0,.181,-.092],[.129,.025,.081],ivory);
    oval(T,neck,[0,.172,-.094],[.131,.014,.084],navy);
    // Curved shield, swept outer wings and bridge cutout. The reflective
    // lens and both frame layers share a single profile around the face.
    function shield(w,h,offset,mat){
      const xyz=[],uv=[],tri=[],slices=36,rows=8;
      for(let j=0;j<=rows;j++)for(let i=0;i<=slices;i++){
        const u=2*i/slices-1,v=j/rows,m=abs(u),edge=1-.48*smoothstep(.79,1,m);
        const x=u*w,y=.132+(v-.50)*h*edge-.01*(1-m)+.033*(1-smoothstep(0,.37,m))*(1-v);
        const z=-.139-offset+.100*u*u-.014*(1-((v-.5)*2)**2);
        xyz.push(x,y,z);uv.push(i/slices,v);
        if(i<slices&&j<rows){const a=j*(slices+1)+i,b=a+slices+1;tri.push(a,b,b+1,a,b+1,a+1);}
      }
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      g.setIndex(tri);g.computeVertexNormals();neck.add(new T.Mesh(g,mat));
    }
    shield(.138,.124,.010,black);
    shield(.133,.112,.021,amber);
    shield(.129,.105,.030,PeakKit.lens(T));
    for(const s of [-1,1]){
      oval(T,neck,[s*.126,.126,-.055],[.017,.032,.03],black);
      oval(T,neck,[s*.141,.127,-.059],[.007,.019,.015],red);
    }
    PeakKit.batchRigid(T,neck);PeakKit.batchRigid(T,boardRig);
    // Two linked bones with continuously fitted sleeves and trousers.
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
        // Padded mittens with a thumb, palm seam, gusset and contrast cuff.
        loft(handGroup,[[-.115,.012,.014,.008],[-.108,.032,.03,.007],[-.09,.041,.038,.009],
          [-.051,.046,.041,.005],[-.023,.045,.041],[.005,.043,.04],[.018,.042,.038]],black,16);
        loft(handGroup,[[-.038,.045,.043],[-.032,.051,.047],[.008,.051,.05],[.017,.048,.045]],slate,16);
        loft(handGroup,[[-.012,.052,.049],[.005,.053,.05]],aqua,16);
        oval(T,handGroup,[.037,-.057,-.018*side],[.022,.036,.022],navy).rotation.z=.54;
        oval(T,handGroup,[-.004,-.066,.037*side],[.022,.027,.006],amber);
        PeakKit.batchRigid(T,handGroup);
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

    // Wind is integrated in the rider's frame. Waves travel outward with
    // constant arc length, so an origin shift cannot stretch either tail.
    const scarfMaterial=PeakKit.shell(T,0xffffff,PeakKit.scarf(T),.018,T.DoubleSide);
    const center=new T.Vector3(),span=new T.Vector3(),cross=new T.Vector3(),direction=new T.Vector3();
    const gust=new T.Vector3(),across=new T.Vector3(),shoulder=new T.Vector3(),flow=new T.Vector3();
    const scarfAxis=new T.Vector3();
    function weave(rows,cols,step,size,offset){
      const pos=new T.BufferAttribute(new Float32Array(rows*cols*3),3).setUsage(T.DynamicDrawUsage);
      const geo=new T.BufferGeometry(),uv=[],idx=[],trail=Array.from({length:rows},()=>new T.Vector3(0,-1,0));
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
        const k=j*cols+i;
        uv.push(i/(cols-1),1-j/(rows-1));
        if(i<cols-1&&j<rows-1)idx.push(k,k+cols,k+cols+1,k,k+cols+1,k+1);
      }
      geo.setAttribute('position',pos);
      geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);
      const mesh=new T.Mesh(geo,scarfMaterial);
      mesh.frustumCulled=false;scene.add(mesh);
      return {rows,cols,step,size,offset,trail,pos,geo};
    }
    const tails=[weave(13,7,.045,.057,0),weave(19,7,.043,.043,1)];
    let clothReady=false,windPhase=0;
    function updateScarf(dt,s,reset){
      const t=s.time,v=s.mode==='intro'?.35:clamp(s.speed/24,0,1),h=s.heading;
      const down=s.phase==='tumble'||s.phase==='recover';
      if(reset)windPhase=.45;
      windPhase+=dt*(3.6+6.4*v);
      across.set(cos(h),0,-sin(h));
      for(const {rows,cols,step,size,offset,trail,pos,geo} of tails){
        center.set(-.113,.503,.101-.015*offset).applyMatrix4(chest.matrixWorld);
        shoulder.set(-.76,.22-.16*offset,.61).transformDirection(chest.matrixWorld);
        span.set(.67,.035,.74).transformDirection(chest.matrixWorld);
        // Air pressure on the scarf reverses as the rider clears the lip.
        flow.set(sin(h)*v,-.97*(1-v)-.09-clamp(s.vy*.026,-.5,.43)*v,cos(h)*v)
          .addScaledVector(across,-.34-.20*offset+s.lean*.47).normalize();
        if(s.mode==='intro'){
          // A gentle crosswind carries the tails past the rear shoulder.
          flow.set(-.92+.05*sin(t*1.43),-.034+.22*sin(t*1.84)-.15*offset,-.52).normalize();
        }
        for(let j=0;j<rows;j++){
          const r=j/(rows-1),wave=windPhase-r*(5.3+1.8*offset)-.36*offset;
          gust.copy(shoulder).lerp(flow,.045+.955*smoothstep(0,.52,r));
          gust.addScaledVector(across,(.04+.23*v)*sin(wave+.45)*r);
          gust.y+=r*((.072+.49*v)*sin(wave-1.3)+.078*cos(t*4.3+2*r)+.19*(1-offset)*v);
          gust.normalize();
          direction.copy(gust).lerp(trail[j],reset||!clothReady?0:Math.exp(-(48-26*r)*dt));
          if(j)direction.lerp(trail[j-1],.15);
          if(down&&j){
            const surface=height(center.x+direction.x*step,center.z+direction.z*step);
            if(surface+.042>center.y+direction.y*step){
              direction.y=clamp((surface+.042-center.y)/step,-.99,.99);
              const scale=sqrt(1-direction.y*direction.y)/max(.001,Math.hypot(direction.x,direction.z));
              direction.x*=scale;direction.z*=scale;
            }
          }
          direction.normalize();trail[j].copy(direction);
          if(j)center.addScaledVector(direction,step);
          span.addScaledVector(direction,-direction.dot(span));
          if(span.lengthSq()<.0001)span.crossVectors(direction,upAxis);
          span.normalize();
          cross.crossVectors(span,direction);
          const twist=s.mode==='intro'?r*(.92+.47*sin(wave+.42)):(.72+.74*sin(wave+.42))*r*v;
          scarfAxis.copy(span).multiplyScalar(cos(twist)).addScaledVector(cross,sin(twist));
          cross.crossVectors(scarfAxis,direction);
          for(let i=0;i<cols;i++){
            const a=i/(cols-1)*2-1,w=a*size*(1+.19*sin(PI*r)),fold=(.007+.005*r)*cos(a*3.1+r*2.2+t*2);
            let tip=j===rows-1?.025*abs(a):0;
            pos.setXYZ(j*cols+i,center.x+w*scarfAxis.x+fold*cross.x+tip*direction.x,
              center.y+w*scarfAxis.y+fold*cross.y+tip*direction.y,
              center.z+w*scarfAxis.z+fold*cross.z+tip*direction.z);
          }
        }
        pos.needsUpdate=true;geo.computeVertexNormals();
      }
      clothReady=true;
    }
    // Snow contact directly beneath the board.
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
    // first. Check the curved steel rim and padded contact points against
    // actual snow heights, including when landing across a lip or bank.
    const rim=[],sample=new T.Vector3(),points=boardRig.children[0].geometry.attributes.position;
    for(let i=0;i<points.count;i++){
      if(i===0||i+1===points.count||points.getZ(i)!==points.getZ(i-1)||points.getZ(i)!==points.getZ(i+1)){
        if(abs(points.getZ(i))>.76||Math.round(points.getZ(i)*32/.93)%5===0)rim.push(i);
      }
    }
    const padding=[
      [neck,0,.153,0,.139],[neck,0,.132,-.124,.062],
      [chest,-.055,.388,0,.174],[chest,.016,.297,0,.157],
      [chest,-.01,.118,0,.163],[pelvis,-.016,0,0,.143]
    ];
    for(const [side,arm,leg] of [[-1,frontArm,frontLeg],[1,backArm,backLeg]]){
      padding.push([chest,0,.354,.134*side,.11],[pelvis,-.014,.008,.117*side,.102],
        [arm.lowerMesh,0,0,0,.078],[arm.handGroup,0,-.069,0,.049],
        [leg.lowerMesh,0,0,0,.091],[boardRig,-.016,.14,.34*side,.105]);
    }
    function rollContact(state,normal){
      let gap=Infinity;
      const vertical=1/max(.42,normal.y);
      for(const i of rim){
        sample.fromBufferAttribute(points,i).applyMatrix4(boardRig.matrixWorld);
        gap=min(gap,sample.y-height(sample.x,sample.z));
      }
      for(const [bone,x,y,z,radius] of padding){
        sample.set(x,y,z).applyMatrix4(bone.matrixWorld);
        gap=min(gap,sample.y-height(sample.x,sample.z)-radius*vertical);
      }
      // Keeping the support point on the slope also lowers the centre of
      // mass when the rider lands on their back instead of on the board.
      root.position.y+=.008-gap+(state.fallLift||0);
      root.updateWorldMatrix(false,true);
    }

    const basePose = {
      hipX: 0, hipY: .59, hipZ: 0, hipYaw: .27,
      chestYaw: .32, chestPitch: -.12, chestRoll: -.12, gaze: 0,
      boardX: 0, boardY: 0, boardZ: 0,
      boardRx: 0, boardRy: 0, boardRz: 0,
      fHandX: .19, fHandY: .64, fHandZ: -.40,
      bHandX: -.14, bHandY: .70, bHandZ: .40,
      skidYaw: 0, skidTilt: 0, rise: 0, reach: 0, adjust: 0
    };
    const ch={...basePose},tgt={...basePose};
    const goggleTouch=new T.Vector3(),mittenAim=new T.Quaternion();
    let prevLean=0,prevTime=-1,prevPhase='',heading=0,edgeUnweight=0,tuck=0;
    // The feet stay in the bindings. Windmill, ball up around the knees,
    // then let the limbs spill outward as the last revolution runs out.
    function wipeout(state,tumble){
      const side=state.fallSide||1,face=side>0;
      const t=tumble?clamp(state.fallProgress||0,0,1):1;
      const r=tumble?0:state.recoverProgress;
      const flail=1-smoothstep(.065,.195,t);
      const roll=smoothstep(.07,.21,t)*(1-smoothstep(.58,.76,t));
      const spill=smoothstep(.58,.78,t)*(1-smoothstep(.06,.29,r));
      const brace=smoothstep(.025,.22,r)*(1-smoothstep(.39,.74,r));
      const rising=smoothstep(.24,.79,r),up=smoothstep(.72,1,r);
      const drop=1-rising,wobble=sin((r-.30)*PI*4.5)*sin(PI*r);
      const whirl=state.tumblePhase*29*side;
      const cringe=sin(state.tumblePhase*17)*roll;
      const plank=face?.035:-.136;
      tgt.hipX=-.068+(plank+.068)*drop-(face?.21:.047)*roll-.07*brace+.13*wobble;
      tgt.hipY=.46-.064*roll+.017*cringe+.064*up-.05*brace;
      tgt.hipZ=-.047+.088*spill*side+.049*cringe+.06*wobble;
      tgt.hipYaw=.27-.15*roll+.08*cringe+.17*wobble;
      tgt.chestYaw=.53-.21*drop+.23*cringe+.26*spill*side-.27*wobble;
      tgt.chestPitch=-.156+.25*flail*sin(whirl)-.13*roll+.16*cringe+.22*wobble;
      tgt.chestRoll=-.11-.27*(1-up)+(face?.25:-.08)*drop
        -(face?.88:.53)*roll+(face?.12:-.06)*spill-.19*brace-.17*wobble;
      tgt.gaze=.39*flail*sin(whirl)+.14*cringe-.37*spill*side+.44*wobble;
      tgt.boardRy=-.21*roll+.095*cringe+.11*spill*side;
      tgt.boardRx=.14*cringe-.085*spill*side;
      tgt.boardRz=.25*roll*side+.055*cringe+.10*wobble;
      tgt.boardY=.063*roll;
      tgt.skidYaw=-.105+.18*spill*side+.16*wobble;

      // Forward reach over the bars on the toe edge, palms behind the hips
      // on the heel edge. One glove catches before the other.
      const reach=face?.32:-.43;
      const poseArm=(f)=>{
        const sign=f?-1:1,phase=whirl+(f?0:PI*.86);
        const plant=clamp(brace*(f?1.32:1)-(!f?.12:0),0,1);
        let x=.10+drop*(reach-.10);
        let y=.79+.08*up+(face?.20:-.15)*drop;
        let z=sign*(.42+.23*spill+.19*(1-up));
        x+=(.075+.068*cringe-x)*roll;
        y+=(.337-.052*sign+.026*cringe-y)*roll;
        z+=(sign*.322-z)*roll;
        x+=flail*(.31*cos(phase)+.16-x);
        y+=flail*(1.02+.44*sin(phase)-y);
        z+=flail*(.55*sign-z);
        x+=((face?.42:-.46)-x)*plant;
        y+=((face?.73:.44)-y)*plant;
        z+=(sign*.344-z)*plant;
        x+=wobble*.35;
        y+=sign*wobble*.39;
        if(f){tgt.fHandX=x;tgt.fHandY=y;tgt.fHandZ=z;}
        else{tgt.bHandX=x;tgt.bHandY=y;tgt.bHandZ=z;}
      };
      poseArm(true);poseArm(false);
      // Go limp for a beat after the last bounce. The knees bend away
      // from the snow on a heel-side slide and extend on a toe-side one.
      if(spill>0){
        const flop=(key,to)=>tgt[key]+=(to-tgt[key])*spill;
        flop('hipX',face?.209:-.235);flop('hipY',face?.634:.50);
        flop('hipZ',-.032);flop('hipYaw',.02);
        flop('chestYaw',.08);flop('chestRoll',-.238*side);
        flop('chestPitch',-.03);flop('gaze',-.35*side);
        flop('boardRy',.013);flop('boardRx',-.035);flop('skidYaw',-.02);
        flop('fHandX',face?.358:-.428);flop('bHandX',face?.348:-.41);
        flop('fHandY',.972);flop('bHandY',.895);
        flop('fHandZ',-.59);flop('bHandZ',.59);
      }
      return roll;
    }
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
      let activeSpin=0,activeFlip=0,activeRoll=0,curled=0;
      if(ground){
        const jump=state.crouch,impact=clamp(state.landingSquash*1.65,0,1);
        // Heel and toe turns have distinct angulation. Push through the tail
        // at release, keep the pelvis low and let the shoulders lead the exit.
        const pressure=(edge*.48+load*.52)*(1-skid);
        const extension=clamp(edgeUnweight*.64+release*.71+boost*.51,0,1);
        const bend=clamp(tuck*.68+jump*.94+skid*.48+pressure*.62+impact*.9,0,1);
        const breath=sin(state.time*2.3)*.008*(1-speed);
        const relief=clamp((.33*state.speed+state.vy)*.0018,-.022,.022)*speed;
        tgt.skidYaw=-.105+skid*1.23-s*.17;
        tgt.skidTilt=-lean*.45*(1-skid)-skid*.11;
        tgt.boardRz=-lean*(.75+load*.26)*(1-skid)-skid*.08;
        tgt.hipX=-.068+lean*.283*(1-skid)-.042*bend-.045*skid;
        tgt.hipZ=-.047+.105*jump+.054*tuck-.064*extension+.081*impact+.037*skid;
        tgt.hipY=.628-.201*bend+.052*extension+breath-relief;
        tgt.hipYaw=.30-s*.14*(1-skid)-.07*tuck;
        tgt.chestYaw=.53-s*.24*(1-skid)-.27*tuck-.32*skid;
        tgt.chestRoll=-.11-.21*bend-.27*tuck+.05*lean*(1-skid)-.075*impact;
        tgt.chestPitch=-.156-.34*tuck-.11*jump-.19*impact-.15*extension+s*.105*(1-skid);
        tgt.gaze=s*.34+clamp(-steerRate*.035,-.135,.135)-tgt.skidYaw*.79;
        // Lower the inside glove, leave the other one free as a counterweight.
        const wave=sin(state.time*3.4)*.013*speed*(1-pressure);
        const spread=pressure*(1-skid),swing=clamp(steerRate*.029,-.12,.12);
        tgt.fHandX=.071+lean*.51*(1-skid)+swing+.155*tuck-.126*jump;
        tgt.fHandY=tgt.hipY+.164+min(0,-lean)*.27+max(0,-lean)*.45+wave+.145*impact+.205*tuck+.075*jump;
        tgt.fHandZ=-.354-.27*spread+.115*skid+.235*jump+.24*tuck-.065*extension;
        tgt.bHandX=.12-.20*spread+lean*.36*(1-skid)-swing-.088*tuck+.33*skid-.08*jump-.15*impact;
        tgt.bHandY=tgt.hipY+.166+lean*.48*(1-skid)-wave+.06*impact+.132*jump+.11*extension;
        tgt.bHandZ=.381+.18*spread-.056*tuck-.052*skid+.088*jump;
        if(state.mode==='intro'){
          // The rider occasionally seats the goggles before pushing off.
          const t=state.time%11.4,a=sin(state.time*1.42);
          tgt.adjust=smoothstep(3.1,3.74,t)*(1-smoothstep(4.16,4.91,t));
          tgt.gaze=-.62+.12*a-.15*tgt.adjust;
          tgt.chestYaw=.48+.041*a;
          tgt.chestPitch=-.085-.028*tgt.adjust;
          tgt.chestRoll=-.06-.014*a;
          tgt.hipX=-.046;tgt.hipZ=.021*a;
          tgt.hipY=.661+breath;tgt.hipYaw=.26;
          tgt.fHandX=.073+.014*a;tgt.fHandY=.785+.018*a;tgt.fHandZ=-.306;
          tgt.bHandX=.208;tgt.bHandY=.891+.014*a;tgt.bHandZ=.241;
        }
      }else if(air){
        const p=state.airPose,g=state.grabBlend*p,nose=state.grabStyle==='nose'?g:0,method=g-nose;
        const spinLoad=abs(sin(state.yaw*.5))*p*(1-g);
        const flipLoad=abs(sin(state.pitch*.5))*p*(1-g);
        const cork=sin(state.corkRoll||0)*p*(1-g);
        const gather=max(spinLoad,flipLoad,abs(cork));
        const kick=pop*(1-smoothstep(.02,.22,state.airTime)),brace=touch*absorb;
        activeSpin=state.yaw+p*(.80+state.bankSide*.23);
        activeFlip=-state.pitch-.09*p;
        activeRoll=.17*p-.50*method+.11*nose+(state.corkRoll||0);
        // Lead the jump with the front knee, gather both feet, then reach
        // back down to the snow. A held landing opens the arms for balance.
        tgt.hipY=.61+.058*kick-.083*p-.096*method-.087*brace-.05*gather;
        tgt.hipX=-.042-.025*method;
        tgt.hipZ=-.041-.136*nose+.06*method;
        tgt.hipYaw=.34-.11*method;
        tgt.boardRx=.31*p+.61*nose-.56*method+.15*kick+.19*gather;
        tgt.boardRy=-.34*p+.74*method+.04*nose+.23*cork;
        tgt.boardRz=-.19*p-1.04*method-.08*nose;
        tgt.boardY=.125*p+.219*method+.074*nose+.062*gather;
        tgt.boardX=-.11*method+.045*nose;
        tgt.boardZ=-.05*nose;
        tgt.chestRoll=-.17+.60*method-.08*nose-.125*brace;
        tgt.chestPitch=-.17-.095*p-.15*nose+.13*method-.14*brace-.21*flipLoad;
        tgt.chestYaw=.29+.32*p-.21*nose+.14*sin(state.yaw)*p*(1-g);
        tgt.gaze=.20*p+.24*s+.28*sin(state.yaw)*p-.25*cork;
        tgt.fHandX=.19-.40*method+.108*brace+.25*gather;
        tgt.fHandY=.73+.11*p-.28*g+.02*brace;
        tgt.fHandZ=-.47+.23*method-.052*brace+.18*gather;
        tgt.bHandX=-.22+.27*p-.40*method+.23*nose-.088*brace+.24*gather;
        tgt.bHandY=.75+.26*p+.16*g+.043*brace-.28*gather+.28*cork;
        tgt.bHandZ=.43+.14*p+.12*brace-.37*gather;
        tgt.reach=smoothstep(.06,.82,g);
      }else{
        curled=wipeout(state,tumble);
      }
      for(const k in ch){
        const hands=k.startsWith('fHand')||k.startsWith('bHand');
        const rate=!ground&&!air?hands?25:21:hands?11:k==='gaze'?10:k.startsWith('board')||k==='reach'?(air?19:28):ground?17:14;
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
      boardOrientation.setFromAxisAngle(axisX,.027+.20*ch.chestPitch-.67*curled);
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
      if(ch.adjust>.001){
        const wrist=goggleTouch.set(-.203,.048,-.088).applyMatrix4(neck.matrixWorld).applyMatrix4(invLeanMat);
        tmpHandF.lerp(wrist,ch.adjust);
        tmpHandF.x+=.126*sin(PI*ch.adjust);
        tmpHandF.z-=.178*sin(PI*ch.adjust);
      }
      if(ch.reach>.001){
        const nose=state.grabStyle==='nose';
        reachF.set(nose?0:-.154,nose?.078:.065,nose?-.77:-.19).applyMatrix4(boardRig.matrix);
        tmpHandF.lerp(reachF,ch.reach);
      }
      tmpHandB.set(ch.bHandX,ch.bHandY,ch.bHandZ);
      armPoleF.set(-.73+.47*curled,-.29-.69*ch.adjust,-.75-.24*curled);
      armPoleB.set(-.67+.47*curled,-.06-.20*curled,.84+.24*curled);
      if(!ground&&!air&&state.fallSide<0){
        const planted=smoothstep(.58,.78,state.fallProgress)*(1-smoothstep(.40,.76,state.recoverProgress));
        armPoleF.x+=1.55*planted;armPoleB.x+=1.55*planted;
      }
      solveTwoBoneIK(T,tmpShF,tmpHandF,armPoleF,ARM_L1,ARM_L2,frontArm.mid,ikScratch,downAxis,frontArm.upperMesh,frontArm.lowerMesh,frontArm.handGroup);
      solveTwoBoneIK(T,tmpShB,tmpHandB,armPoleB,ARM_L1,ARM_L2,backArm.mid,ikScratch,downAxis,backArm.upperMesh,backArm.lowerMesh,backArm.handGroup);
      frontArm.handGroup.quaternion.copy(frontArm.lowerMesh.quaternion);
      backArm.handGroup.quaternion.copy(backArm.lowerMesh.quaternion);
      if(ch.adjust>.001){
        goggleTouch.set(-.131,.13,-.057).applyMatrix4(neck.matrixWorld).applyMatrix4(invLeanMat)
          .sub(frontArm.handGroup.position).normalize();
        mittenAim.setFromUnitVectors(downAxis,goggleTouch);
        frontArm.handGroup.quaternion.slerp(mittenAim,ch.adjust);
      }
      frontArm.fit(tmpShF,frontArm.mid,frontArm.handGroup.position);
      backArm.fit(tmpShB,backArm.mid,backArm.handGroup.position);
      for(const bone of [frontLeg.lowerMesh,backLeg.lowerMesh,frontArm.upperMesh,frontArm.lowerMesh,frontArm.handGroup,backArm.upperMesh,backArm.lowerMesh,backArm.handGroup])bone.updateWorldMatrix(false,false);
      if(!ground&&!air)rollContact(state,slopeNormal);
      castShadow(state,slopeNormal,markers);
      updateScarf(dt,state,reset);
    }

    return {root,update,shift,markers};
  }

  globalThis.PeakBoarder = { create };
})();
