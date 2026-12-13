
/* CalgaryCity • local vehicle and sidewalk simulation. No models or network needed. */
(() => {
  'use strict';
  const T = THREE;
  const TAU = Math.PI * 2;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const angle = (dx, dz) => Math.atan2(-dx, -dz);
  const axis = e => Math.abs(e.dx) > Math.abs(e.dz) ? 'ew' : 'ns';
  const cross = (a,b) => a.dx*b.dz - a.dz*b.dx;
  const dot = (a,b) => a.dx*b.dx + a.dz*b.dz;
  const length = (a,b) => Math.hypot(a.x-b.x,a.z-b.z);
  const nodeKey = (x,z) => Math.round(10*x) + '/' + Math.round(10*z);
  const ink = 0x19222b, glass = 0x344854, chrome = 0xbbcbd1;
  const block = new T.BoxGeometry(), wheel = new T.CylinderGeometry(.5,.5,1,12);
  const smoothWheel = new T.CylinderGeometry(.5,.5,1,36);

  // Bake each material family into an indexed mesh. Pedestrian attachments
  // share limb batches, independent of crowd size.
  function geometry() {
    const pos = [], norm = [], col = [], index = [];
    let plateIndex=-1;
    const c = new T.Color(), p = new T.Vector3(), m = new T.Matrix4(), n = new T.Matrix3();
    const rot = new T.Quaternion(), euler = new T.Euler(), scale = new T.Vector3();
    const bake = (g,color,x=0,y=0,z=0,w=1,h=1,d=1,rx=0,ry=0,rz=0) => {
      const base = pos.length/3;
      c.set(color);
      m.compose(p.set(x,y,z),rot.setFromEuler(euler.set(rx,ry,rz)),scale.set(w,h,d));
      n.getNormalMatrix(m);
      for (let i=0; i<g.attributes.position.count; i++) {
        p.fromBufferAttribute(g.attributes.position,i).applyMatrix4(m);
        pos.push(p.x,p.y,p.z);
        p.fromBufferAttribute(g.attributes.normal,i).applyNormalMatrix(n);
        norm.push(p.x,p.y,p.z);
        col.push(c.r,c.g,c.b);
      }
      if (g.index) for (const i of g.index.array) index.push(i+base);
      else for (let i=0;i<g.attributes.position.count;i++) index.push(base+i);
    };
    return {
      bake,
      get indexCount(){return index.length},
      box(...args){ bake(block,...args); },
      plate(x,y,z,w,h){
        plateIndex=pos.length/3;
        const face=new T.PlaneGeometry(w,h);
        bake(face,0xffffff,x,y,z);face.dispose();
      },
      axle(color,x,y,z,w,d,fine=false){ bake(fine ? smoothWheel : wheel,color,x,y,z,d,w,d,0,0,Math.PI/2); },
      // Each station is longitudinal position, lower/upper edge and half-widths.
      shell(color,stations,bevel=.06) {
        const g = new T.BufferGeometry(), vertices = [], faces=[];
        stations.forEach(([z,lo,hi,w,t=w],j)=>{
          const b = Math.min(bevel,(hi-lo)*.42);
          vertices.push(-w+b,lo,z, w-b,lo,z, w,lo+b,z, t,hi-b,z,
                        t-b,hi,z, -t+b,hi,z, -t,hi-b,z, -w,lo+b,z);
          const o = 8*j;
          if (j) for (let k=0;k<8;k++) {
            const a = o+k, q = o+(k+1)%8;
            faces.push(a-8,q-8,q,a-8,q,a);
          }
          if (!j) for(let k=1;k<7;k++) faces.push(0,k+1,k);
          if (j===stations.length-1) for(let k=1;k<7;k++) faces.push(o,o+k,o+k+1);
        });
        g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
        g.setIndex(faces); g.computeVertexNormals();
        bake(g,color); g.dispose();
      },
      finish(){
        const g = new T.BufferGeometry();
        g.setIndex(index);
        for(const [key,a] of [['position',pos],['normal',norm],['color',col]])
          g.setAttribute(key,new T.Float32BufferAttribute(a,3));
        if(plateIndex>=0){
          // Non-plate triangles all sample the blank swatch at atlas origin.
          const uv=new Float32Array(pos.length/3*2);
          uv.set([.024,.963,.976,.963,.024,.037,.976,.037],plateIndex*2);
          g.setAttribute('uv',new T.BufferAttribute(uv,2));
        }
        return g;
      }
    };
  }

  function contactShadow() {
    const data = new Uint8Array(64*64*4);
    for (let j=0;j<64;j++) for (let i=0;i<64;i++) {
      const r = Math.pow(((i-31.5)/32)**4 + ((j-31.5)/32)**4,.25);
      data[4*(64*j+i)+3] = 124 * Math.min(1,Math.max(0,(1-r)*2.7))**2;
    }
    const map = new T.DataTexture(data,64,64,T.RGBAFormat);
    map.magFilter = map.minFilter = T.LinearFilter; map.needsUpdate = true;
    return new T.MeshBasicMaterial({map,depthWrite:false,transparent:true,polygonOffset:true,polygonOffsetFactor:-2});
  }

  // Local ground occlusion: a softly feathered pan with four compact tyre
  // contacts. This is independent of the direction of the sun and of the
  // pedestrian shadow. It follows the same longitudinal grade as the car.
  function carContact(){
    const W=96,H=192,pixels=new Uint8Array(W*H*4);
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      const x=Math.abs(((i+.5)/W-.5)*2.87),z=Math.abs(((j+.5)/H-.5)*5.98);
      const r=((x/1.31)**6+(z/2.87)**6)**(1/6);
      const t=clamp((1-r)*2.35,0,1),pan=t*t*(3-2*t);
      const tread=Math.exp(-(((x-.851)/.205)**2+((z-1.428)/.31)**2));
      const a=.692*pan;
      pixels[4*(j*W+i)+3]=Math.floor(255*(a+(1-a)*tread*.925));
    }
    const map=new T.DataTexture(pixels,W,H,T.RGBAFormat);
    map.magFilter=T.LinearFilter;map.minFilter=T.LinearMipmapLinearFilter;
    map.generateMipmaps=true;map.needsUpdate=true;
    return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,polygonOffset:true,
      polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  }

  // One revolved profile for the tread, shoulders, sidewall, alloy lip
  // and recessed disc. Both sides of the player's wheels are visible.
  function roadWheel(hero){
    const rim=geometry(),n=hero?48:20,r=hero?.348:.345;
    const rings=[[-.112,.218,0x17191a],[-.106,r-.026,0x222425],[-.077,r,0x1e1f20],
      [.077,r,0x1c1e21],[.106,r-.021,0x252729],[.117,.292,0x232427],
      [.115,.247,0x111418],[.118,.237,0x9caaaf],[.12,.223,0xd9dedd],
      [.083,.213,0x232933],[.082,.147,0x51575c],[.079,0,0x20252b]];
    if(hero){
      const tread=[];
      for(const x of [-.058,-.02,.02,.058])tread.push([x-.005,r,0x222324],[x-.003,r-.009,0x090b0c],
        [x+.003,r-.009,0x0a0b0d],[x+.005,r,0x232425]);
      rings.splice(3,0,...tread);
    }
    const pos=[],idx=[],palette=[],shade=new T.Color();
    for(let k=0;k<rings.length;k++){
      const [x,d,tint]=rings[k];shade.set(tint);
      for(let i=0;i<n;i++){
        const a=i*TAU/n,p=k*n+i,q=k*n+(i+1)%n;
        pos.push(x,Math.cos(a)*d,Math.sin(a)*d);
        palette.push(shade.r,shade.g,shade.b);
        if(k)idx.push(p-n,q-n,p,p,q-n,q);
      }
    }
    const lathe=new T.BufferGeometry();
    lathe.setAttribute('position',new T.Float32BufferAttribute(pos,3));lathe.setIndex(idx);
    lathe.computeVertexNormals();
    const spokes=hero?7:5;
    for(let i=0;i<spokes;i++){
      const a=i*TAU/spokes;
      for(const turn of [-1,1]){
        const b=a+.137*turn;
        rim.box(turn>0?0xa2a9ac:0x646e75,.113,.136*Math.cos(b),.136*Math.sin(b),
          .022,.176,hero?.016:.022,b+turn*.18);
      }
    }
    rim.axle(0x657078,.111,0,0,.036,.154);
    rim.axle(0x424952,.129,0,0,.009,.092);
    if(hero)for(let i=0;i<5;i++){
      const a=TAU*i/5;
      rim.axle(0x29343a,.131,.058*Math.cos(a),.058*Math.sin(a),.011,.018);
    }
    rim.axle(0x1c2022,-.084,0,0,.047,.442);
    const out=geometry(),spokeGeom=rim.finish();
    out.bake(lathe,0xffffff);out.bake(spokeGeom,0xffffff);
    const g=out.finish();g.attributes.color.array.set(palette);
    lathe.dispose();spokeGeom.dispose();
    return g;
  }

  // Fictional plates, indexed by persistent vehicle order rather than by
  // the transient GPU slot, so lettering survives changes of viewing range.
  function plateAtlas(){
    if(typeof document==='undefined')return null;
    const canvas=document.createElement('canvas');canvas.width=2048;canvas.height=1024;
    const ctx=canvas.getContext('2d');if(!ctx)return null;
    ctx.fillStyle='#fff';ctx.fillRect(0,0,2048,1024);
    const stems=['YYC','RIV','SKY','MTN','BOW','SUN','ELB','ICE','RCK'];
    for(let i=1;i<64;i++){
      ctx.save();ctx.translate((i%8)*256,(7-Math.floor(i/8))*128);
      ctx.fillStyle='#ebece6';ctx.fillRect(0,0,256,128);
      ctx.strokeStyle='#98a7a8';ctx.lineWidth=2;ctx.strokeRect(10,8,236,112);
      ctx.fillStyle='#2d5c95';ctx.font='italic bold 25px Georgia';ctx.textAlign='center';
      ctx.fillText('Alberta',128,32);
      ctx.font='bold 15px Arial';ctx.fillText('Wild Rose Country',128,113);
      ctx.font='bold 62px Arial';ctx.fillStyle='#a02a25';
      ctx.fillText(stems[i%stems.length]+' '+(1000+(i*7919)%8999),128,87,210);
      ctx.fillStyle='#393e42';for(const x of [50,206]){ctx.beginPath();ctx.arc(x,21,4,0,TAU);ctx.fill()}
      ctx.restore();
    }
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
    return map;
  }

  // An original 8.30 m low-floor city shuttle. The unlettered ceiling
  // display and livery intentionally do not assert a real route or stop.
  function shuttleParts(){
    const body=geometry(),trim=geometry(),lamps=geometry(),rear=geometry();
    const window=geometry(),indicators=geometry(),left=geometry();
    const white=0xffffff,ruby=0xa62839,graphite=0x21282f,seal=0x111b23;
    body.shell(white,[[-4.14,.407,2.744,1.082,1.051],[-4.054,.344,2.814,1.173,1.142],
      [-3.846,.332,2.887,1.199,1.162],[3.896,.334,2.874,1.193,1.159],
      [4.081,.37,2.805,1.147,1.124],[4.131,.443,2.73,1.078,1.052]],.084);
    trim.box(graphite,0,.29,0,2.064,.199,7.912);
    trim.box(0x848e92,0,2.908,.404,1.671,.115,5.3);
    body.box(white,0,3.015,.459,1.545,.119,5.071);
    for(let i=0;i<8;i++)trim.box(0x627481,0,3.079,1.22+i*.186,1.24,.019,.081);
    window.box(0x284450,0,1.781,-4.149,2.132,1.376,.039);
    trim.box(seal,0,1.788,-4.178,.039,1.386,.032);
    trim.box(seal,0,2.599,-4.149,1.917,.239,.024);
    trim.box(ruby,0,.908,-4.144,2.177,.251,.027);
    trim.box(graphite,0,.415,-4.118,2.225,.161,.086);
    trim.box(0x59636a,0,.386,4.112,2.271,.16,.092);
    trim.box(ruby,0,.879,4.139,2.106,.28,.021);
    trim.box(0x20272d,0,1.809,4.14,1.84,1.115,.032);
    window.box(0x263e4a,0,1.86,4.164,1.753,.961,.025);
    trim.box(0x273034,0,.57,4.148,.369,.186,.028);
    trim.plate(0,.57,4.166,.307,.153);
    rear.box(white,0,2.556,4.136,.477,.061,.032);
    for(const sign of [-1,1]){
      for(let i=0;i<5;i++)lamps.box(0xffdfa1,sign*(.66+.034*i),2.606,-4.171,.023,.021,.016);
      for(const z of [-2.548,2.464]){
        const arch=new T.TorusGeometry(.467,.046,5,15,Math.PI);
        trim.bake(arch,graphite,sign*1.203,.442,z,1,1,1,0,Math.PI/2);
        arch.dispose();
      }
      trim.box(graphite,sign*1.203,1.94,.025,.022,1.216,7.717);
      trim.box(ruby,sign*1.21,1.116,.025,.025,.292,7.847);
      trim.box(0x60696e,sign*1.203,.43,-.27,.022,.086,3.265);
      for(let j=0;j<7;j++){
        const z=-3.269+j*1.09;
        const door=sign>0&&(j===0||j===4);
        if(door){
          trim.box(seal,1.224,1.454,z,.045,2.176,1.065);
          for(const side of [-1,1]){
            window.box(0x2c4250,1.253,1.644,z+.242*side,.022,1.585,.396);
            trim.box(0xd4aa39,1.265,1.039,z+.113*side,.017,.189,.021);
          }
          trim.box(0xc7bb7e,1.234,.376,z,.041,.054,1.026);
        }else{
          window.box(0x324c58,sign*1.226,1.941,z,.025,1.065,.975);
          trim.box(0x202c36,sign*1.244,2.284,z,.017,.024,.984);
        }
      }
      trim.box(graphite,sign*1.21,2.34,-3.897,.419,.042,.051);
      trim.box(graphite,sign*1.383,2.169,-3.897,.126,.367,.161);
      trim.box(chrome,sign*1.383,2.172,-3.81,.113,.313,.011);
      for(let i=0;i<5;i++)trim.box(0x445761,sign*1.207,.557+i*.06,3.418,.021,.023,.665);
      trim.box(0x23292d,sign*.886,.652,-4.151,.328,.224,.017);
      lamps.box(0xf8fbff,sign*.883,.683,-4.167,.238,.079,.016);
      const turn=sign<0?left:indicators;
      turn.box(white,sign*.886,.834,-4.167,.221,.064,.019);
      lamps.box(0xffdaa1,sign*.896,2.697,-4.147,.127,.051,.029);
      rear.box(white,sign*.936,.873,4.172,.167,.216,.028);
      rear.box(white,sign*.946,2.491,4.139,.109,.058,.029);
      turn.box(white,sign*.931,1.068,4.152,.134,.095,.031);
      turn.box(white,sign*1.218,.772,-3.796,.023,.066,.123);
      for(let i=0;i<5;i++)trim.box(0x35444a,sign*.373,.788+i*.084,4.162,.717,.028,.031);
    }
    return {body,trim,window,lamps,rear,indicators,left};
  }

  function passengerPanels(body,trim,windows,sedan,van,roof,back){
    // Round both wheel openings into the side panels. A sparse series of
    // transverse sections keeps this cheaper than one high-poly car per bay.
    function loft(builder,color,sections){
      const g=new T.BufferGeometry(),p=[],indices=[],n=sections[0].length;
      for(const row of sections){
        const end=p.length/3;
        for(let i=0;i<n;i++){
          p.push(...row[i]);
          if(end){
            const a=end+i,b=end+(i+1)%n;
            indices.push(a-n,b-n,b,b,a,a-n);
          }
        }
      }
      const k=p.length/3-n;
      for(let j=1;j<n-1;j++)indices.push(0,j+1,j,k,k+j,k+j+1);
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(indices);
      g.computeVertexNormals();builder.bake(g,color);g.dispose();
    }
    const section=(z,half)=>half.concat(half.slice().reverse().map(([x,y])=>[-x,y])).map(([x,y])=>[x,y,z]);
    const white=0xffffff,stations=[[-2.318,.711,.779],[-2.266,.823,.841],[-2.128,.896,.886]];
    for(const centre of [-1.42,1.438]){
      if(centre>0)stations.push([-.46,.922,1.019],[.459,.921,1.024]);
      for(const step of [-.442,-.403,-.384,-.289,-.165,0,.165,.289,.384,.403,.442]){
        const z=centre+step,w=.957-.029*(step/.442)**2;
        const shoulder=centre>0?1.041-.013*step:.99+.12*step;
        stations.push([z,w,shoulder,Math.abs(step)>.403?.22:.331+Math.sqrt(Math.max(0,.403**2-step**2))]);
      }
    }
    stations.push([2.084,.918,1.027],[2.23,.843,.997],[2.296,.769,.932]);
    loft(body,white,stations.map(([z,w,hi,lo=.254])=>{
      const h=hi-lo;
      return section(z,[[w-.066,lo],[w-.014,lo+h*.083],[w,lo+h*.58],
        [w-.015,hi-h*.16],[w-.056,hi-.018],[w-.125,hi+.009],[w*.42,hi+.036]]);
    }));
    const cap=van?.762:sedan?.693:.736;
    const glassRows=[
      [-1.165,1.033,.792],[-1.04,1.051+(roof-1.08)*.143,.798],
      [-.579,roof-.154,cap+.039],[-.402,roof-.062,cap],[.096,roof-.009,cap+.017],
      [back-.244,roof-.034,cap+.016],[back,roof-.086,cap+.012],
      [van?2.057:sedan?1.686:2.008,1.045,van?.844:.814]];
    loft(windows,0x243e4f,glassRows.map(([z,h,t])=>{
      const w=van?.877:.872;
      return section(z,[[w-.032,.981],[w,1.006],[t+.035,h-.022],[t,h],[t*.61,h+.024]]);
    }));
    loft(body,white,[[-.492,roof-.067,cap+.052],[-.342,roof-.018,cap+.038],
      [.104,roof+.026,cap+.031],[back-.231,roof+.012,cap+.047],[back+.092,roof-.055,cap+.01]]
      .map(([z,h,w])=>section(z,[[w-.011,h-.056],[w,h-.023],[w-.062,h+.003],[w*.51,h+.033]])));
    const profileAt=(a,b,f)=>a+(b-a)*f;
    for(const sign of [-1,1]){
      function post(builder,color,start,end,w){
        const [x,y,z]=start,[X,Y,Z]=end;
        const dx=X-x,dy=Y-y,dz=Z-z,span=Math.hypot(dx,dy,dz);
        builder.box(color,sign*(x+X)/2,(y+Y)/2,(z+Z)/2,w,span+.035,w*1.18,
          Math.atan2(dz,dy),0,-sign*Math.asin(dx/span));
      }
      post(body,white,[.852,1.026,-1.127],[cap+.028,roof-.067,-.399],.059);
      post(body,white,[.845,1.035,van?2.018:sedan?1.654:1.954],[cap+.021,roof-.091,back-.041],van?.097:.081);
      for(const t of [.39,.762]){
        const z=profileAt(-1.161,sedan?1.679:2.008,t);
        post(trim,ink,[.875,1.02,z],[cap+.058,roof-(t>.7?.083:.038),Math.min(z+.046,back-.023)],.06);
      }
      trim.box(chrome,sign*.878,1.032,sedan?.276:.412,.023,.014,sedan?2.77:3.042);
      trim.box(ink,sign*.921,.654,sedan?-.044:.102,.012,.652,.009);
      trim.box(ink,sign*.925,.647,-.951,.012,.635,.008);
      trim.box(ink,sign*.936,.88,1.131,.012,.214,.009,-.444);
      trim.box(ink,sign*.927,.622,.966,.011,.412,.009,.55);
      trim.box(0x63686a,sign*.933,.317,.042,.013,.018,1.79);
      post(trim,0x242d35,[.836,1.037,-1.129],[cap+.007,roof-.073,-.422],.027);
      post(trim,0x242d35,[.831,1.056,van?2.059:sedan?1.701:2.013],[cap+.004,roof-.083,back],.024);
      if(!sedan){
        trim.box(0x424f55,sign*.608,roof+.083,.53,.051,.039,1.206);
        trim.box(chrome,sign*.608,roof+.092,.53,.046,.023,1.285);
        for(const z of [.003,1.06])trim.box(ink,sign*.608,roof+.057,z,.048,.057,.069);
      }
      for(const z of [-1.42,1.438]){
        const rim=new T.TorusGeometry(.403,van?.039:.024,4,12,Math.PI);
        trim.bake(rim,sedan?0x3a4249:0x26333a,sign*.934,.331,z,1,1,1,0,Math.PI*.5);rim.dispose();
      }
    }
    trim.box(0x171e24,0,1.039,-1.155,1.619,.019,.029);
    trim.box(0x171e24,0,1.062,van?2.052:sedan?1.682:2.017,1.633,.027,.022);
    trim.box(0x26333b,0,roof-.059,-.435,cap*1.987,.024,.022);
    trim.box(0x20252c,0,.652,2.317,.356,.181,.024);
    trim.plate(0,.653,2.332,.307,.1535);
    trim.box(chrome,0,.853,2.349,.085,.042,.011);
    if(!sedan){
      trim.box(ink,0,1.17,van?2.039:1.931,.612,.019,.022,-.18,.03,.062);
      trim.box(ink,.053,1.125,van?2.058:1.962,.029,.105,.021,van?-.36:-.755);
    }
  }

  // Fold thin lens, trim and grille bands around the model's shell
  // stations. Side markers no longer project beyond the fender corners.
  function lightingPack(parts,sedan,van,roof,back){
    const {trim,body,lamps,rear,left,indicators}=parts;
    const dark=0x151b1f,bright=0xffffff;
    const nose=x=>-2.34+.016*x*x+.205*(x/.901)**10;
    const tail=x=>2.321-.016*x*x-.169*(x/.9)**10;
    function ribbon(mesh,col,front,a,b,y,h,lift,z=0,cut=0,n=8){
      const g=new T.BufferGeometry(),p=[],indices=[];
      for(let i=0;i<=n;i++){
        const t=i/n,u=t*2-1;
        for(let j=0;j<2;j++){
          const x=a+(b-a)*t+cut*j*u;
          p.push(x,y+h*j+lift*x*x,(front?nose(x):tail(x))+z);
        }
        if(i){
          const k=i*2;
          if(front)indices.push(k-2,k-1,k,k-1,k+1,k);
          else indices.push(k-2,k,k-1,k-1,k,k+1);
        }
      }
      g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(indices);
      g.computeVertexNormals();mesh.bake(g,col);g.dispose();
    }
    function front(mesh,col,...args){ribbon(mesh,col,true,...args)}
    function aft(mesh,col,...args){ribbon(mesh,col,false,...args)}
    const half=van?.462:sedan?.452:.396;
    const base=sedan?.307:.332,high=sedan?.512:van?.726:.672;
    front(trim,0x434b51,-half-.013,half+.013,base-.016,high-base+.032,-.023,0,sedan?-.079:.069);
    front(trim,dark,-half,half,base,high-base,-.023,-.005,sedan?-.079:.069);
    for(let j=1;j<(sedan?5:7);j++){
      const t=j/(sedan?5:7),w=half-.02+t*(sedan?-.079:.069);
      front(trim,j%2?0x4f575b:0x30383c,-w,w,base+t*(high-base),.012,-.023,-.011);
    }
    if(sedan)front(trim,dark,-.336,.336,.645,.083,-.014,-.007,.052);
    trim.box(chrome,0,sedan?.696:.613,-2.36,.093,.052,.009);
    front(trim,0x262930,-.665,.665,.225,.062,-.013,.009,.043);
    aft(trim,dark,-.746,.746,.223,sedan?.092:.138,.013,.003,.031,16);
    aft(trim,0x7c8589,-.607,.607,.285,.015,.007,.007,.015);
    aft(trim,0x272a2b,-.61,.61,.503,.009,.022,-.003);
    aft(trim,sedan?0xadb1ae:dark,-.594,.594,.831,sedan?.018:.046,.032,.004);
    aft(trim,0x737679,-.209,.209,.743,.022,0,.014);
    for(const side of [-1,1]){
      const amber=side<0?left:indicators;
      function wrap(fn,mesh,col,x1,x2,...args){
        fn(mesh,col,side<0?-x2:x1,side<0?-x1:x2,...args);
      }
      const beam=sedan?.633:van?.6:.667;
      wrap(front,trim,dark,sedan?.349:.48,.869,beam-.032,.138,.074,-.009,.009);
      wrap(front,lamps,0xebf2fa,sedan?.381:.497,.837,beam+.061,.029,.074,-.019);
      wrap(front,lamps,0xe1e8ed,.541,.647,beam,.049,.074,-.016);
      wrap(front,amber,bright,.827,.866,beam-.011,.079,.074,-.021);
      wrap(front,trim,0x172029,.596,.805,.32,sedan?.097:.142,.042,-.006,.009);
      wrap(front,trim,0x91989a,.61,.766,.359,.027,.044,-.01);
      const lampY=van?.799:sedan?.817:.838;
      wrap(aft,trim,dark,.359,.879,lampY-.067,.146,.065,.005,.014);
      wrap(aft,rear,bright,sedan?.368:.408,.884,lampY+.009,.049,.068,.014);
      wrap(aft,rear,bright,.624,.868,lampY-.031,.024,.066,.013);
      wrap(aft,amber,bright,.423,.569,lampY-.04,.029,.065,.013);
      wrap(aft,trim,0x8f292c,.619,.769,.382,.03,.031,.013);
      rear.box(bright,side*.899,lampY+.093,2.081,.036,.054,.204,0,-.29*side);
    }
    rear.box(bright,0,roof-.085,back+.131,.388,.021,.017);
    if(!sedan){
      body.box(bright,0,roof-.052,back+.075,van?1.512:1.417,.03,.117);
      trim.box(0x232d31,0,roof-.079,back+.1,1.328,.039,.046);
    }
  }

  function vehicleParts(hero,variant=0) {
    if(variant===3)return shuttleParts();
    const body=geometry(), trim=geometry(), lamps=geometry(), rear=geometry(), window=geometry(), indicators=geometry(), left=hero?indicators:geometry();
    const paint=0xffffff, sedan=variant===1, van=variant===2;
    const roof=sedan?1.407:van?1.825:1.61, back=sedan?.86:van?1.711:1.49;
    if(!hero){
      passengerPanels(body,trim,window,sedan,van,roof,back);
      lightingPack({trim,body,lamps,rear,left,indicators},sedan,van,roof,back);
    }
    else{
      body.shell(paint,[
        [-2.32,.295,.78,.777,.75],[-2.24,.24,.886,.888,.85],
        [-1.94,.225,.942,.924,.898],[-1.35,.23,1.016,.939,.891],
        [-.86,.226,1.024,.934,.88],[.62,.226,1.015,.926,.891],
        [1.52,.222,1.04,.944,.893],[1.98,.23,1.042,.934,.872],
        [2.24,.282,1.005,.875,.812],[2.286,.336,.928,.817,.78]
      ],.09);
      window.shell(hero?0x304858:glass,[
        [-1.159,.93,1.025,.882,.852],[-.455,.951,roof-.014,.891,.735],
        [back-.18,.964,roof-.008,.895,van?.828:.762],[back,.956,roof-.04,.891,van?.83:.758],
        [van?2.08:1.979,.936,1.043,.873,.829]
      ],.038);
      body.shell(paint,[[-.535,roof-.081,roof-.029,.736,.709],[-.397,roof-.047,roof+.019,.747,.7],
        [back-.19,roof-.037,roof+.024,van?.842:.771,.737],[back+.136,roof-.092,roof-.021,.758,.731]],.026);
    }
    trim.box(ink,0,.255,0,1.692,.157,4.106);
    if(hero){
      trim.box(ink,0,.46,-2.311,1.217,.331,.064);
      trim.box(ink,0,.735,-2.315,.866,.173,.05);
      trim.box(ink,0,.371,2.272,1.638,.203,.072);
      trim.box(ink,0,.831,2.283,1.567,.132,.035);
      trim.box(chrome,0,.663,2.301,.47,.148,.026);
    }
    for(const side of [-1,1]) {
      if(hero)trim.box(ink,.831*side,(roof+1.01)/2,.309,.052,roof-.962,.118,0,0,.267*side);
      if(hero)trim.box(ink,.823*side,(roof+1.01)/2,back-.12,.05,roof-.94,.089,0,0,.255*side);
      trim.box(ink,.91*side,.241,0,.047,.098,2.033);
      trim.box(ink,.922*side,1.073,-.722,.186,.045,.061);
      const mirror=new T.SphereGeometry(1,8,5);
      body.bake(mirror,paint,1.021*side,1.104,-.733,.118,.064,.083);
      trim.bake(mirror,0x9bb0bc,1.027*side,1.099,-.686,.097,.052,.047);
      mirror.dispose();
      if(hero){
      lamps.box(0xe6f7ff,side*.613,.786,-2.311,.338,.043,.034);
      lamps.box(0xefe9db,side*.75,.731,-2.28,.058,.089,.026);
      rear.box(paint,side*.616,.858,2.304,.403,.059,.029);
      rear.box(paint,side*.718,.796,2.304,.192,.038,.029);
      const turn=side<0?left:indicators;
      turn.box(0xffffff,side*.791,.775,2.299,.118,.058,.025);
      turn.box(0xffffff,side*.813,.809,-2.233,.084,.057,.044);
      rear.box(paint,side*.884,.866,2.14,.04,.067,.303,0,-side*.372);
      for (const z of [-1.42,1.438]) {
        const arch = new T.TorusGeometry(.374,.043,5,25,Math.PI);
        trim.bake(arch,ink,side*.918,.348,z,1,1,1,0,Math.PI/2,0);
        arch.dispose();
      }
      }
      const frontH=(roof+1.008)*.5,frontRise=roof-1.016;
      // A and C pillars follow the rake of the windshield and tailgate.
      const pillar=(z0,z1,height)=>{
        const dz=z1-z0,span=Math.hypot(height,dz);
        body.box(paint,side*.801,frontH,(z0+z1)/2,.076,span+.05,.089,Math.atan2(dz,height),0,side*.114);
      };
      if(hero){
        pillar(-1.142,-.459,frontRise);pillar(1.957,back,frontRise);
        trim.box(chrome,.887*side,1.019,.374,.029,.017,2.64);
      }
      for(const z of [-.164,1.031])trim.box(0xb4bbc0,side*.922,.914,z,.022,.033,.17);
      if(hero){
        for(const z of [-.225,.984]) trim.box(chrome,side*.915,.909,z,.023,.038,.179);
        trim.box(ink,side*.934,.63,.233,.008,.568,.015);
        trim.box(chrome,side*.886,1.02,.367,.02,.021,2.812);
        trim.box(0x26333a,side*.648,roof+.044,.566,.071,.051,1.753);
        trim.box(chrome,side*.648,roof+.069,.566,.058,.015,1.673);
        trim.box(chrome,side*.369,.278,2.308,.214,.072,.022);
        trim.box(ink,side*.369,.28,2.321,.166,.045,.015);
        trim.box(0x18242c,side*.786,1.239,-.814,.045,.876,.038,.876,0,.168*side);
        lamps.box(0xedf5ff,side*.605,.413,-2.335,.097,.051,.029);
        rear.box(paint,side*.65,.344,2.318,.21,.035,.02);
      }
    }
    if(hero){
      for(let i=0;i<6;i++) trim.box(0x44525c,0,.327+.052*i,-2.351,1.185,.012,.014);
      trim.box(chrome,0,.742,-2.348,.89,.018,.014);
      trim.box(chrome,0,.758,-2.363,.104,.067,.032);
      trim.box(0x121d24,0,roof-.087,back+.09,1.489,.044,.114);
      trim.box(chrome,0,.837,2.311,.104,.071,.033);
      rear.box(paint,0,.838,2.305,.803,.026,.024);
      rear.box(paint,0,roof-.08,back+.147,.361,.035,.017);
      trim.box(0x182329,0,.626,2.295,.37,.203,.031);
      trim.box(0x192733,0,1.128,1.902,.621,.027,.032,-.702,-.04,0);
      for(const side of [-1,1]){
        trim.box(0x181e25,side*.631,.704,2.309,.394,.048,.027);
        trim.box(chrome,side*.671,.357,2.314,.341,.029,.026);
        trim.box(0x27323a,side*.566,.493,2.293,.155,.036,.019);
        trim.box(0x202832,side*.846,.713,-2.171,.071,.166,.079,0,side*.284);
      }
      trim.box(0xc6d3d9,0,.535,2.294,1.202,.024,.014);
      trim.box(0x1a2229,0,.912,2.28,1.486,.028,.039);
    }
    return {body,trim,lamps,rear,window,indicators,left};
  }

  // Freight yards use several chassis lengths. The box body follows the
  // original loading bay dimensions. An unpowered trailer stays on its bay.
  function truckParts(ride) {
    const body=geometry(),trim=geometry(),lamps=geometry(),rear=geometry();
    const window=geometry(),indicators=geometry(),left=geometry();
    const white=0xffffff,iron=0x2c3439,silver=0xaab1b3,glass=0x2d4657,amber=0xf2a63c;
    const h=ride.halfLength,n=-h,short=h<2.25,box=ride.variant===4;
    const mid=n+1.89,top=h>5?3.98:3.67;
    trim.box(iron,0,.872,0,2.16,.363,2*h-.21);
    body.box(white,0,1.486,n+1.518,2.386,1.148,2.865);
    body.box(white,0,1.984,n+.621,2.27,.122,1.143);
    window.box(glass,0,2.496,mid,2.321,.945,1.727);
    body.box(white,0,3.037,mid,2.417,.189,1.903);
    body.box(white,0,2.473,n+2.776,2.412,1.304,.335);
    trim.box(iron,0,2.468,n+1.023,.057,.941,.048);
    trim.box(iron,0,1.413,n+.059,1.365,.89,.213);
    trim.box(silver,0,.781,n+.004,2.474,.316,.16);
    for(let i=-2;i<=2;i++){
      trim.box(silver,0,1.431+i*.147,n-.049,1.348,.035,.039);
      lamps.box(amber,i*.415,3.156,n+1.01,.137,.069,.091);
    }
    if(box){
      const len=2*h-3.29,cz=h-len/2;
      trim.box(0xe1e1dc,0,(1.066+top)/2,cz,2.52,top-1.066,len);
      trim.box(silver,0,top,cz,2.571,.117,len+.026);
      trim.box(iron,0,2.251,h,.048,2.34,.061);
      for(const s of [-1,1]){
        body.box(white,s*1.269,1.647,cz,.044,.273,len);
        trim.box(silver,s*.596,2.29,h+.021,.078,2.189,.063);
        for(let t=n+3.42;t<h;t+=1.092){
          trim.box(silver,s*1.267,(top+1.17)/2,t,.049,top-1.17,.039);
          trim.box(0xa63336,s*1.277,1.192,t,.046,.089,.247);
        }
      }
    }else{
      body.box(white,0,2.335,n+2.988,2.411,2.44,short?1.623:1.011);
      trim.box(iron,0,1.158,h-.64,1.523,.18,.834);
    }
    trim.box(silver,0,.641,h-.07,2.214,.187,.155);
    trim.plate(0,.653,h+.021,.339,.168);
    for(const s of [-1,1]){
      body.box(white,s*1.153,2.488,n+1.063,.113,1.011,.119);
      trim.box(iron,s*1.321,2.391,n+1.282,.341,.079,.087);
      trim.box(iron,s*1.462,2.539,n+1.282,.137,.467,.181);
      trim.box(silver,s*1.113,.734,n+2.289,.31,.152,.984);
      trim.box(iron,s*1.213,1.897,n+2.371,.059,.065,.268);
      lamps.box(0xfff2db,s*.949,1.269,n+.004,.389,.21,.092);
      rear.box(white,s*.922,1.01,h-.027,.37,.128,.108);
      const signal=s>0?indicators:left;
      signal.box(white,s*.975,1.494,n+.011,.289,.102,.118);
      signal.box(white,s*.986,1.152,h-.021,.252,.105,.105);
    }
    return {body,trim,lamps,rear,window,indicators,left};
  }


  // Extra cuts are needed only on the car taken out of the traffic batch.
  // Split long fleet faces at regular intervals so a dent in the middle of
  // a bus cannot drag an entire side wall, strip of glass or sill with it.
  function panelGrid(g){
    const attributes=Object.entries(g.attributes).map(([name,a])=>[name,a.itemSize,Array.from(a.array)]);
    const p=attributes.find(a=>a[0]==='position')[2],indices=[],cache=new Map();
    function cross(a,b,t){
      if(t<1e-5)return a;
      if(t>.99999)return b;
      const key=Math.min(a,b)+"/"+Math.max(a,b)+"/"+Math.round((a<b?t:1-t)*1e5),v=cache.get(key);
      if(v!==undefined)return v;
      const next=p.length/3;
      for(const [,size,arr] of attributes)for(let k=0;k<size;k++){
        const x=arr[size*a+k];
        arr.push(x+(arr[size*b+k]-x)*t);
      }
      cache.set(key,next);return next;
    }
    // Clip convex polygons first and triangulate at the end. This keeps
    // long, very narrow trim pieces inexpensive. Reuse both cut vertices.
    function slice(poly,axis){
      if(axis<0){
        for(let j=2;j<poly.length;j++)indices.push(poly[0],poly[j-1],poly[j]);
        return;
      }
      let lo=Infinity,hi=-Infinity;
      for(const i of poly){const x=p[3*i+axis];lo=Math.min(lo,x);hi=Math.max(hi,x)}
      const step=axis===1?.288:.201;
      const a=Math.floor((lo+.0001)/step)+1,b=Math.ceil((hi-.0001)/step)-1;
      if(a>b||hi-lo<step)return slice(poly,axis-1);
      const cut=Math.floor((a+b)*.5)*step,left=[],right=[];
      let i=poly[poly.length-1],d=p[3*i+axis]-cut;
      for(const j of poly){
        const e=p[3*j+axis]-cut;
        if((d<0)!==(e<0)){
          const m=cross(i,j,d/(d-e));
          if(m!==i&&m!==j){left.push(m);right.push(m)}
        }
        if(e<1e-5)left.push(j);
        if(e>-1e-5)right.push(j);
        i=j;d=e;
      }
      if(left.length>=3)slice(left,axis);
      if(right.length>=3)slice(right,axis);
    }
    const idx=g.index.array;
    for(let i=0;i<idx.length;i+=3)slice([idx[i],idx[i+1],idx[i+2]],2);
    for(const [key,size,arr] of attributes)g.setAttribute(key,new T.Float32BufferAttribute(arr,size));
    g.setIndex(indices);g.normalizeNormals();
  }

  // One merged interior for the occupied vehicle. Even after all outer
  // panels and sacrificial braces peel away the wheel hubs stay on a pair
  // of longitudinal rails. No extra mesh is drawn while the shell is intact.
  function exposedFrame({w,h,roof,bus,truck,axles,tireRadius,sections}){
    const build=geometry(),zones=[];
    const dark=0x182128,steel=0x707c82,edge=0xabb4b7,casting=0x414e56;
    const wide=truck||bus,rail=w*.54,base=truck?.79:bus?.52:.293;
    const cabin=truck?-h+1.98:bus?-h+.96:-.19,seat=truck?1.64:bus?1.04:.49;
    const rod=(x,y,z,X,Y,Z,r,color)=>{
      const a=X-x,b=Y-y,c=Z-z,d=Math.hypot(a,b,c);
      build.box(color,(x+X)/2,(y+Y)/2,(z+Z)/2,r,d,r,Math.atan2(c,b),0,-Math.asin(a/d));
    };
    for(const sign of [-1,1]){
      build.box(casting,sign*rail,base,0,.112,.152,2*h-.53);
      build.box(steel,sign*rail,base+.074,0,.137,.023,2*h-.51);
      build.box(0x242c31,sign*rail,base-.073,0,.137,.028,2*h-.51);
    }
    for(const z of axles){
      build.axle(steel,0,tireRadius,z,wide?2.13:1.7,.094);
      build.axle(casting,0,tireRadius,z,.31,.241);
      build.box(dark,0,base,z,2*rail+.15,.128,.22);
      for(const sign of [-1,1]){
        build.axle(dark,sign*w*.7,tireRadius,z,.166,.18);
        rod(sign*rail,base+.165,z+.188,sign*w*.788,tireRadius,z,.081,steel);
        rod(sign*rail,base+.165,z-.188,sign*w*.788,tireRadius,z,.081,steel);
      }
    }
    build.box(dark,0,base+.057,0,w*1.21,.094,2*h-.79);
    build.box(casting,0,base+.125,0,.28,.13,2*h-1.08);
    // Ribbed valve cover, cooling fins, intake, battery and return hoses.
    const engine=bus?h-.86:-h+.77,b=base+.12,front=bus?1:-1;
    build.box(dark,0,b+.181,engine,w*.87,.366,.666);
    build.box(casting,-.083,b+.29,engine,.451,.221,.614);
    build.box(steel,-.083,b+.403,engine,.378,.048,.547);
    for(let i=-2;i<=2;i++)build.box(casting,-.083,b+.43,engine+i*.102,.316,.024,.033);
    for(let i=-1;i<=1;i++)rod(.131,b+.33,engine+.138*i,.39,b+.06,engine+.158*i,.065,steel);
    build.box(dark,0,b+.1,engine+front*.456,w*1.175,.321,.106);
    for(let i=-3;i<=3;i++)build.box(steel,0,b+.082+i*.04,engine+front*.515,w*1.1,.016,.014);
    build.box(casting,-.414,b+.32,engine,.182,.082,.317);
    build.box(0xb23922,-.44,b+.365,engine+.104,.043,.013,.075);
    build.box(0xe0a94c,.252,b+.367,engine-.189,.065,.033,.061);
    rod(-.213,b+.35,engine-front*.21,-.374,b+.228,engine-front*.415,.075,dark);
    // Cockpit, seat cushions, bolsters and a recessed steering wheel.
    const floorDepth=bus?2*h-.97:truck?1.68:2.1;
    const cabinZ=bus?-.121:cabin+.399;
    build.box(0x20282b,0,seat-.126,cabinZ,w*1.475,.113,floorDepth);
    build.box(casting,0,seat+.316,cabin-.547,w*1.42,.208,.227);
    build.box(dark,0,seat+.413,cabin-.551,w*1.46,.067,.259);
    const hoop=new T.TorusGeometry(.142,.021,5,14);
    build.bake(hoop,dark,-w*.405,seat+.356,cabin-.353,1,1,1,.45);
    hoop.dispose();
    rod(-w*.405,seat+.355,cabin-.353,-w*.405,seat+.291,cabin-.541,.047,steel);
    build.box(casting,-w*.405,seat+.356,cabin-.353,.238,.071,.039);
    const rows=bus?6:truck?1:2;
    for(let i=0;i<rows;i++)for(const sign of [-1,1]){
      const z=cabin+i*(bus?1.05:.944),x=sign*w*.407;
      build.box(dark,x,seat-.036,z,.517,.134,.482);
      build.box(0x344048,x,seat+.258,z+.19,.51,.531,.137,.135);
      build.box(0x253038,x,seat+.547,z+.242,.25,.137,.109,.083);
      for(const k of [-1,1])build.box(0x202930,x+k*.218,seat+.24,z+.129,.071,.471,.079,.135);
      build.box(0x9e3729,x-sign*.251,seat+.054,z+.123,.04,.066,.069);
    }
    // Recessed door bars, collapsible end beams and canopy. Each is
    // removed on a second, harder impact in the already exposed area.
    for(const [i,p] of sections.entries()){
      const start=build.indexCount;
      if(p.side){
        const x=p.side*w*.797;
        build.box(steel,x,base+.194,p.z,.055,.085,p.width-.031);
        build.box(edge,x,base+.239,p.z,.059,.016,p.width-.062);
        const z=p.z-p.width*.5+.016;
        if(wide){
          const top=truck&&z>-h+3.15?roof-.102:roof-.176;
          const endZ=z;
          rod(x,base+.2,z,x*.845,top,endZ,.067,casting);
          rod(x,base+.663,z,x*.85,top,endZ,.029,edge);
        }
      }else{
        const sign=Math.sign(p.z),x=p.x*.78;
        build.box(steel,x,base+.144,sign*(h-.265),p.width*.796,.108,.116);
        build.box(dark,x,base+.156,sign*(h-.196),p.width*.637,.046,.036);
        rod(x,base+.225,sign*(h-.239),x,base+.117,sign*(h-.522),.059,casting);
      }
      zones.push([i,start,build.indexCount]);
    }
    const start=build.indexCount;
    for(const sign of [-1,1]){
      const x=sign*w*.651;
      // The upper rails and roof are a single cage. Leave the corner
      // posts connected until the entire canopy separates.
      const z0=wide?cabinZ-floorDepth*.46:-.315,z1=wide?cabinZ+floorDepth*.46:roof<1.5?.833:1.411;
      const sill=base+.095,ceiling=roof-.107;
      build.box(casting,x,ceiling,(z0+z1)*.5,.092,.093,z1-z0+.065);
      for(const [z,top] of [[wide?z0:-.968,z0],[wide?cabinZ:.151,wide?cabinZ:.151],[wide?z1:roof<1.5?1.4:1.638,z1]]){
        const anchor=x*.844,elbow=wide?ceiling:1.01;
        rod(anchor,sill,z,x,elbow,z,.091,steel);
        if(!wide)rod(x,elbow,z,x,ceiling,top,.087,steel);
        rod(x*1.065,elbow,z,x*1.065,ceiling+.029,top,.032,edge);
      }
      build.box(casting,x*.844,sill,wide?cabinZ:.335,.097,.087,wide?floorDepth:2.69);
      for(const z of [z0,z1])if(sign===1)build.box(steel,0,ceiling,z,w*1.31,.074,.071);
      if(sign===1)build.box(steel,0,ceiling,wide?cabinZ:.151,w*1.31,.04,.068);
    }
    zones.push([-1,start,build.indexCount]);
    const g=build.finish(),source=g.index.array.slice();
    const piece=new T.Mesh(g,new T.MeshStandardMaterial({roughness:.58,metalness:.19,vertexColors:true}));
    piece.name='Exposed chassis';piece.receiveShadow=true;piece.visible=false;
    piece.userData.seat={x:-w*.407,y:seat,z:cabin,wheelX:-w*.405,wheelY:seat+.356,wheelZ:cabin-.353};
    function cut(roofGone){
      const out=g.index.array;
      out.set(source);
      for(const [i,a,b] of zones)if(i===-1?roofGone:sections[i].p>=1.405)out.fill(0,a,b);
      g.index.needsUpdate=true;
    }
    return {piece,cut};
  }

  function crashPanels(car,ride,shadow,axles,tireRadius,hazard){
    const {abs,sin,cos,sqrt,min,max,sign}=Math;
    const variant=ride?.variant||0,bus=variant===3,truck=!!ride?.truck,wide=bus||truck;
    const w=truck?ride.halfWidth:bus?1.205:.958,h=truck?ride.halfLength:bus?4.15:2.323;
    const roof=truck?3.106:bus?2.88:variant===2?1.825:variant===1?1.407:ride?1.61:1.643;
    const endInset=wide?.351:.337,end=h-endInset;
    const sections=[],panels=[],num=bus?7:truck?max(3,Math.round(2*end/1.27)):4;
    const intervals=wide?Array.from({length:num+1},(_,i)=>end*(i*2/num-1)):
      [-end,-.946,variant===1?-.04:ride?.094:.163,1.116,end];
    const create=(face)=>sections.push({...face,p:0,cx:0,cz:0,nx:0,nz:0});
    for(const dir of [-1,1])for(const side of [-1,1]){
      create({x:side*w*.5,y:wide?1.11:.685,z:dir*h,side:0,width:w,height:wide?1.18:.63,
        yaw:dir<0?Math.PI:0,kind:dir<0?'hood':'trunk'});
    }
    for(const side of [-1,1])for(let j=0;j<num;j++){
      const a=intervals[j],b=intervals[j+1];
      create({x:side*w,y:wide?1.132:.646,z:(a+b)/2,side,width:b-a,height:wide?1.26:.761,
        yaw:side*Math.PI/2,kind:wide?'side':j===0||j===num-1?'fender':'door'});
    }
    const roofID=sections.length;
    function panelAt(x,y,z){
      const side=x>0?1:0;
      if(y>roof-.097&&(!truck||z<3.056-h||y>3.624))return roofID;
      if(abs(z)>end||(!wide&&abs(x)<w*.734&&abs(z)>1.053))return (z<0?0:2)+side;
      let j=0;
      while(j<num-1&&z>intervals[j+1])j++;
      return 4+side*num+j;
    }
    // Store immutable rest buffers once. Every rebuild uses the same
    // reference pose and contact field, even after a stream unload.
    for(const m of car.children){
      if(!m.isMesh||m===shadow)continue;
      const g=m.geometry,index=panels.length;
      if(ride&&index<3)panelGrid(g);
      const {position,normal,color}=g.attributes;
      const pos=position.array.slice(),idx=g.index.array.slice(),zones=new Uint8Array(idx.length/3);
      for(let i=0;i<idx.length;i+=3){
        const a=idx[i]*3,b=idx[i+1]*3,c=idx[i+2]*3;
        zones[i/3]=panelAt((pos[a]+pos[b]+pos[c])/3,(pos[a+1]+pos[b+1]+pos[c+1])/3,(pos[a+2]+pos[b+2]+pos[c+2])/3);
      }
      panels.push({m,g,pos,idx,zones,normals:normal.array.slice(),colors:color?.array.slice()});
    }
    const frame=exposedFrame({w,h,roof,bus,truck,axles,tireRadius,sections});
    frame.piece.layers.mask=panels[0].m.layers.mask;car.add(frame.piece);
    let missing=0,wear=0,openTop=false,flash=0;
    shadow.userData.vehicleShadow=true;shadow.name='Vehicle contact shadow';
    const update=()=>{
      missing=0;wear=0;
      const loaded=[];
      for(const p of sections){
        if(p.p>=1)missing++;
        wear+=min(1,p.p);
        if(p.p>.001)loaded.push(p);
      }
      wear/=sections.length;
      openTop=missing>=Math.ceil(sections.length*.735);
      frame.piece.visible=loaded.some(p=>p.p>.41);
      frame.cut(openTop);
      const field=loaded.map(p=>{
        const r=(wide?1.182:.834)+.893*min(1,sqrt(p.p));
        return {x:p.cx,z:p.cz,nx:p.nx,nz:p.nz,inv:1/(r*r),amp:min(1,p.p),
          y:truck?1.169:bus?1.044:.679};
      });
      for(const [part,{m,g,pos,idx,zones,normals,colors}] of panels.entries()){
        const {position:points,color,normal}=g.attributes;
        const dst=points.array,out=g.index.array;
        dst.set(pos);if(colors)color.array.set(colors);
        // Compact the remaining triangles in place. Zeroing the unused
        // indices also protects CPU ray tests that iterate the entire array.
        let count=0;
        const limit=part===2?.52:part>2&&part<7?.406:1;
        for(let j=0;j<zones.length;j++){
          const id=zones[j];
          if(id===roofID?openTop:sections[id].p>=limit)continue;
          out[count++]=idx[j*3];out[count++]=idx[j*3+1];out[count++]=idx[j*3+2];
        }
        out.fill(0,count);
        g.setDrawRange(0,count);g.index.needsUpdate=true;m.visible=count>0;
        const tint=m.material.color;
        for(let i=0;i<dst.length;i+=3){
          const x=pos[i],y=pos[i+1],z=pos[i+2];
          let gain=0,dx=0,dz=0;
          for(let k=0;k<field.length;k++){
            const f=field[k],u=x-f.x,v=z-f.z,dy=(y-f.y)*(wide?.663:1.086);
            const q=1-(u*u+v*v+dy*dy)*f.inv;
            if(q<=0)continue;
            const t=f.amp*q*q;
            if(t>gain){gain=t;dx=f.nx;dz=f.nz}
          }
          if(gain<.0001)continue;
          const flute=sin(16*x+17*z+22*y),fold=sin(19*y-11*x+8*z)*.64+.36*flute;
          const squeeze=gain*(.392+.123*fold);
          dst[i]=x-dx*squeeze;
          dst[i+1]=max(.145,y+gain*(.063+.134*fold));
          dst[i+2]=z-dz*squeeze*1.173;
          if(colors&&part<3){
            // Broken clear coat at the tightest folds and a dark crease.
            const scratch=min(1,max(0,fold-.678)*4.3)*min(1,gain*2.3);
            const shade=1-gain*(.48-.34*flute),a=color.array;
            for(let j=0;j<3;j++){
              const base=j===0?tint.r:j===1?tint.g:tint.b;
              const raw=part===2?.38:.271;
              a[i+j]=colors[i+j]*shade*(1-scratch)+scratch*raw/max(.012,base);
            }
          }
        }
        points.needsUpdate=true;
        if(color)color.needsUpdate=true;
        if(loaded.length&&count){
          g.computeVertexNormals();
          // The fleet meshes contain interpolated bevel normals. Preserve
          // those away from the dent instead of relighting the entire car.
          const n=normal.array;
          for(let i=0;i<dst.length;i+=3){
            if(dst[i]!==pos[i]||dst[i+1]!==pos[i+1]||dst[i+2]!==pos[i+2])continue;
            n[i]=normals[i];n[i+1]=normals[i+1];n[i+2]=normals[i+2];
          }
        }else {normal.array.set(normals);normal.needsUpdate=true}
        g.computeBoundingSphere();
      }
    };
    function payload(p,kind=p.kind){
      const glass=kind==='glass',horizontal=!p.side&&!wide&&!glass;
      return {kind,x:p.x,y:glass?p.y+(wide?.854:.584):p.y,z:p.z,yaw:p.yaw,
        width:p.width,height:glass?.449:p.height,horizontal};
    }
    function hit(event){
      if(!event||event.secondary||event.kind==='pedestrian'||!(event.energy>950))return false;
      const pose=event.player||{x:car.position.x,z:car.position.z,yaw:car.rotation.y};
      const dx=event.x-pose.x,dz=event.z-pose.z,c=cos(pose.yaw),s=sin(pose.yaw);
      if(!Number.isFinite(dx+dz+c+s+event.nx+event.nz+event.energy))return false;
      let x=dx*c-dz*s,z=dx*s+dz*c;
      if(abs(x)>w+1.08||abs(z)>h+1.08)return false;
      const norm=Math.hypot(event.nx,event.nz);
      if(norm<.001)return false;
      const nx=(event.nx*c-event.nz*s)/norm,nz=(event.nx*s+event.nz*c)/norm;
      x=clamp(x,-w,w);z=clamp(z,-h,h);
      // In a glancing collision the contact can lie on the door while
      // the obstacle normal is mostly longitudinal. Project to the nearest
      // face and use the normal only to break ties at the corners.
      const gap=(w-abs(x))-(h-abs(z));
      if(abs(gap)<.035?abs(nx)>abs(nz):gap<0)x=w*sign(x||nx||1);
      else z=h*sign(z||nz||1);
      const power=clamp(((event.energy-950)/142000)**.714,.016,1.637);
      const radius=.555+min(1,power)*.819,wasOpen=openTop;
      event.detached=[];
      let changed=false;
      for(const p of sections){
        const along=p.side?abs(z-p.z):abs(x-p.x);
        const gap=max(0,along-p.width*.5);
        const depth=p.side?abs(x-p.x):abs(z-p.z);
        const t=max(0,1-(gap*gap+depth*depth)/(radius*radius));
        if(t<.04||p.p>=1.637)continue;
        const prev=p.p;
        p.p=min(1.637,prev+power*t*t);
        const a=(p.p-prev)/p.p;
        p.cx+=(x-p.cx)*a;p.cz+=(z-p.cz)*a;p.nx+=(nx-p.nx)*a;p.nz+=(nz-p.nz)*a;
        if(prev<.52&&p.p>=.52)event.detached.push(payload(p,'glass'));
        if(prev<1&&p.p>=1)event.detached.push(payload(p));
        if(prev<1.405&&p.p>=1.405)event.detached.push({...payload(p,'brace'),height:.121,horizontal:false});
        changed=true;
      }
      if(changed){
        update();
        if(!wasOpen&&openTop)event.detached.push({x:0,y:roof,z:.12,yaw:0,kind:'roof',horizontal:true,width:1.41,height:1.824});
      }
      if(power>.146)flash=max(flash,3+min(1,power)*7);
      return changed;
    }
    function snapshot(){
      return sections.map(({p,cx,cz,nx,nz})=>[p,cx,cz,nx,nz]);
    }
    function apply(saved){
      for(const [i,p] of sections.entries()){
        [p.p,p.cx,p.cz,p.nx,p.nz]=saved?.[i]||[0,0,0,0,0];
      }
      update();
    }
    function restore(){
      if(wear)apply(null);
      flash=0;hazard.color.set(0x793820);
      shadow.visible=true;
    }
    function animate(dt,player){
      flash=max(0,flash-dt);
      hazard.color.set(flash>.01&&flash%.8>.4?0xffa525:0x793820);
      const lift=max(0,player.lift||0);
      shadow.visible=lift<.068;
    }
    return {hit,restore,animate,sections,snapshot,apply,get missing(){return missing},get wear(){return wear}};
  }

  function makeHero(shadowMaterial,ride=null) {
    const car = new T.Group();
    const variant=ride?.variant||0,bus=variant===3,truck=ride?.truck;
    car.name='Calgary • '+['crossover','sedan','van','shuttle','box truck','tractor'][variant];
    const p=truck?truckParts(ride):vehicleParts(!ride,variant), rims=[], hubs=[];
    const mat = properties => new T.MeshStandardMaterial({vertexColors:true,roughness:.6,...properties});
    function attach(parent,g,m) {
      const mesh=new T.Mesh(g,m);
      parent.add(mesh); mesh.castShadow=true; mesh.receiveShadow=true;
      return mesh;
    }
    attach(car,p.body.finish(),CityActors.finish(false,ride?.color??0x458ba9));
    const trimMat=mat({});
    attach(car,p.trim.finish(),trimMat);
    attach(car,p.window.finish(),CityActors.finish(true));
    attach(car,p.lamps.finish(),new T.MeshBasicMaterial({vertexColors:true}));
    const brake=new T.MeshBasicMaterial({color:0x922024});
    attach(car,p.rear.finish(),brake);
    const hazard=new T.MeshBasicMaterial({color:0x793820});
    attach(car,p.indicators.finish(),hazard);
    if(ride)attach(car,p.left.finish(),hazard);
    const tireG=roadWheel(true),opposite=tireG.clone().rotateY(Math.PI);
    const tireRadius=truck?.487:bus?.442:.348;
    const axles=truck?[1.06-ride.halfLength,ride.halfLength-1.24]:bus?[-2.548,2.464]:[-1.42,1.438];
    if(truck&&(ride.halfLength>5||variant===5&&ride.halfLength>3))axles.push(ride.halfLength-2.45);
    for(const s of [-1,1]) for(const z of axles){
      const hub=new T.Group();
      car.add(hub); hub.position.set(s*(bus||truck?1.089:.853),tireRadius+.001,z);
      if(bus||truck)hub.scale.setScalar(tireRadius/.348);
      rims.push(attach(hub,s>0?tireG:opposite,trimMat));
      if(z<0) hubs.push(hub);
    }
    if(!ride&&typeof document!=='undefined') {
      const canvas=document.createElement('canvas'); canvas.width=512; canvas.height=256;
      const ctx=canvas.getContext('2d');
      if(ctx){
        ctx.fillStyle='#f9fbfa';ctx.fillRect(0,0,512,256);
        ctx.fillStyle='#3a6595';ctx.textAlign='center';ctx.font='italic bold 54px Georgia';
        ctx.fillText('Alberta',256,57);
        ctx.fillStyle='#ab2832';ctx.font='bold 116px Arial';
        ctx.fillText('YYC  063',256,184,477);
        ctx.fillStyle='#325986';ctx.font='bold 34px Arial';ctx.fillText('Wild Rose Country',256,233);
        const plate=new T.CanvasTexture(canvas);
        plate.colorSpace=T.SRGBColorSpace;
        plate.anisotropy=4;
        attach(car,new T.PlaneGeometry(.307,.1535).translate(0,.655,2.338),new T.MeshLambertMaterial({map:plate}));
      }
    }
    const shadow=new T.Mesh(new T.PlaneGeometry(bus||truck?3.58:2.82,truck?ride.halfLength*2+1.4:bus?9.81:6.04).rotateX(-Math.PI/2),shadowMaterial);
    shadow.position.y=.025;car.add(shadow);
    if(!ride&&window.refineBody)window.refineBody(car,brake,hazard);
    const bodywork=crashPanels(car,ride,shadow,axles,tireRadius,hazard);
    car.userData.bodywork=bodywork;
    car.userData.restore=bodywork.restore;
    car.userData.deform=bodywork.hit;
    let lastYaw=null;
    car.userData.animate=(dt,player)=>{
      const speed=player.speed||0;
      if(dt>0){
        const turn=lastYaw==null?0:player.yaw-lastYaw;
        const steer=Number.isFinite(player.steeringAngle)?player.steeringAngle:
          Number.isFinite(player.steer)?player.steer*.51:Math.atan2(2.86*Math.sin(turn)*Math.sign(speed),Math.max(dt*Math.abs(speed),.01));
        for(const w of rims) w.rotation.x=(w.rotation.x-dt*speed/tireRadius)%TAU;
        for(const h of hubs) h.rotation.y+=(clamp(steer,-.56,.56)-h.rotation.y)*Math.min(dt*13,1);
        brake.color.set(player.brake?0xff3721:0x9b141b);
        bodywork.animate(dt,player);
      }
      lastYaw=player.yaw;
    };
    return car;
  }

  // Paths have straight sections ending before the intersection and a short
  // Bézier arc between stop lines. Rights and lefts use the appropriate lane.
  function buildNetwork(roads) {
    const nodes=new Map(),edges=[],lanes=[],walks=[];
    function node(x,z) {
      const key=nodeKey(x,z);
      if(!nodes.has(key)) nodes.set(key,{x,z,arms:[],out:[],incoming:[],busy:new Set(),crossers:new Set(),walk:[]});
      return nodes.get(key);
    }
    function edge(a,b,r,drive) {
      const len=length(a,b),dx=(b.x-a.x)/len,dz=(b.z-a.z)/len;
      const w=r.width||9,way=!!r.oneway;
      const count=clamp(Math.floor((r.lanes || Math.round(w/3.35))/(way?1:2)),1,4);
      const e={a,b,dx,dz,len,w,count,way,lanes:[],kind:r.kind,id:r.id,drive};
      edges.push(e);
      if (drive) {a.out.push(e); b.incoming.push(e);}
      a.arms.push(e);
    }
    for (const r of roads) {
      if(!['road','bridge','walk','lrt'].includes(r.kind)) continue;
      // The streamed fleet now drives through the former bridge gate. Keep
      // the street arms for signals and pedestrians, but never turn an AI
      // vehicle around in the middle of the unified carriageway.
      const drivable=r.kind==='road'||(r.kind==='bridge'&&!(window.CityRoads&&r.id==='centre-bridge'));
      for(let i=1;i<r.points.length;i++) {
        const a=node(...r.points[i-1]),b=node(...r.points[i]);
        if(a===b||length(a,b)<.4) continue;
        edge(a,b,r,drivable);edge(b,a,r,drivable&&!r.oneway);
      }
    }
    const lights=[];
    for(const n of nodes.values()){
      n.junction=n.arms.length>=2 && n.arms.some(e=>Math.abs(cross(e,n.arms[0]))>.53);
      n.radius=Math.max(4,...n.arms.filter(e=>e.kind==='road'||e.kind==='bridge').map(e=>e.w*.5+2));
      n.signal=n.junction && n.arms.length>2 && n.incoming.length>0;
      if(n.signal) {
        // Offset adjacent intersections for a progressive wave along the avenues.
        n.delay=((Math.floor(n.x/14+n.z/36)%50)+50)%50;
        lights.push(n);
      }
    }
    function path(e,d,start,end) {
      const x=e.a.x-e.dz*d+e.dx*start,z=e.a.z+e.dx*d+e.dz*start;
      const len=e.len-start-end;
      return {e,x,z,len,ex:x+e.dx*len,ez:z+e.dz*len,offset:d,options:[],occupants:[]};
    }
    for (const e of edges) {
      const trim=n=>Math.min(e.len*.36,n.junction?n.radius:2.5);
      const laneWidth=e.w/(e.way?1:2)/e.count;
      if(e.drive) for(let k=0;k<e.count;k++) {
        const lane=path(e,(k+.5-(e.way?e.count*.5:0))*laneWidth,trim(e.a),trim(e.b));
        lane.k=k;lanes.push(lane);e.lanes.push(lane);
      }
      const d=e.kind==='walk'?Math.min(1.36,e.w*.22):e.w*.5+1.8;
      for(const side of [-1,1]) {
        // The returning path uses the same sidewalk. No road crossing or
        // respawn is needed at a street cut off by the edge of the district.
        const walkTrim=n=>n.junction?Math.min(e.len*.36,Math.max(n.radius,
          ...n.arms.filter(o=>Math.abs(cross(e,o))>.5).map(o=>o.w*.5+2))):trim(n);
        const foot=path(e,d*side+.16,walkTrim(e.a),walkTrim(e.b));
        foot.side=side;walks.push(foot);e.a.walk.push(foot);
      }
    }
    // The north bridge approaches continue out of the district. Admit
    // vehicles in both directions and circulate them outside the playable
    // end of the deck, without drawing a false connecting road.
    for(const e of edges)if(e.drive&&e.kind==='bridge'&&e.b.out.length===1)
      e.exit=e.b.out[0];
    // Prune routes that end at the map boundary, including upstream feeders.
    // Every moving car can keep circulating without jumping across the scene.
    let changed=true;
    while(changed) {
      changed=false;
      for (const e of edges) if(e.drive&&!e.exit&&!e.b.out.some(o=>o.drive&&dot(e,o)>-.83)) {
        e.drive=false;changed=true;
      }
    }
    for(const lane of lanes) {
      const e=lane.e;
      if(!e.drive) continue;
      if(e.exit){
        lane.options.push(e.exit.lanes[Math.min(lane.k,e.exit.lanes.length-1)]);continue;
      }
      const dest=e.b.out.filter(o=>o.drive&&dot(e,o)>-.83);
      let valid=dest.filter(o=>{
        const c=cross(e,o);
        return (c<.48||lane.k===e.count-1)&&(c>-.48||lane.k===0);
      });
      if(!valid.length) valid=dest;
      for (const o of valid) {
        const c=cross(e,o);
        const k=dest.length===1 ? Math.min(o.count-1,Math.floor((lane.k+.5)*o.count/e.count)):
            c>.48?o.count-1:c<-.48?0:Math.min(o.count-1,lane.k);
        const next=o.lanes[k];
        lane.options.push(next);
        if(dot(e,o)>.86) lane.options.push(next,next,next);
      }
    }
    for(const foot of walks){
      const e=foot.e;
      const next=e.b.walk.filter(o=>o.side===foot.side&&
        (dot(e,o.e)>.73||cross(e,o.e)*foot.side>.6));
      foot.back=e.b.walk.find(o=>o.e.b===e.a&&o.side!==foot.side);
      foot.options=next.length?next:foot.back?[foot.back]:[];
    }
    return {lanes:lanes.filter(l=>l.options.length),lights,walks};
  }
  function arc(a,b) {
    const dx=b.x-a.ex,dz=b.z-a.ez;
    const bend=Math.abs(cross(a.e,b.e))>.43;
    const da=bend?Math.max(.08,dx*a.e.dx+dz*a.e.dz)*.551:Math.hypot(dx,dz)/3;
    const db=bend?Math.max(.08,dx*b.e.dx+dz*b.e.dz)*.551:da;
    return {x:a.ex,z:a.ez,ax:a.ex+a.e.dx*da,az:a.ez+a.e.dz*da,
      bx:b.x-b.e.dx*db,bz:b.z-b.e.dz*db,ex:b.x,ez:b.z,
      len:Math.max(.03,Math.hypot(dx,dz)*(bend?1.114:1)),bend};
  }
  function place(agent) {
    const a=agent.lane,d=agent.d;
    if(!agent.arc){
      agent.x=a.x+a.e.dx*d;agent.z=a.z+a.e.dz*d;
      agent.yaw=angle(a.e.dx,a.e.dz);return;
    }
    const t=clamp(d/agent.arc.len,0,1),s=1-t;
    const {x,z,ax,az,bx,bz,ex,ez}=agent.arc;
    agent.x=x*s**3+3*ax*s*s*t+3*bx*s*t*t+ex*t**3;
    agent.z=z*s**3+3*az*s*s*t+3*bz*s*t*t+ez*t**3;
    agent.yaw=angle(s*s*(ax-x)+2*s*t*(bx-ax)+t*t*(ex-bx),
                    s*s*(az-z)+2*s*t*(bz-az)+t*t*(ez-bz));
  }
  function signalPhase(n,t) {
    const sec=(t+n.delay)%50,local=sec%25;
    const green=local<20?'green':local<23?'amber':'red';
    n.ew=sec<25?green:'red';n.ns=sec<25?'red':green;
    n.remaining=(local<20?20:local<23?23:25)-local;
  }
  // The player car is outside lane.occupants and the AI reservations.
  // An opposing left-turner must account for it before entering the arc,
  // especially when both sides accelerate on the same green.
  function opposingApproach(e,out,n,player){
    if(cross(e,out)>=-.43||player.deck||player.speed<-.4)return false;
    const fx=-Math.sin(player.yaw),fz=-Math.cos(player.yaw);
    if(fx*e.dx+fz*e.dz>-.9)return false;
    const dx=n.x-player.x,dz=n.z-player.z;
    const range=dx*fx+dz*fz,offset=dx*fz-dz*fx;
    if(offset<-.8||offset>8.9||range< -4)return false;
    return range<Math.max(20,6+Math.max(0,player.speed)*3.65);
  }

  function population(network,random) {
    const vehicles=[],people=[];
    const pick=arr=>arr[Math.floor(arr.length*random())];
    function spawn(paths,agents,spacing,limit,foot,extra=false) {
      const available=paths.filter(p=>p.len>12&&p.options.length);
      const total=available.reduce((sum,p)=>sum+p.len,0);
      const target=Math.min(limit,Math.floor(total/spacing)),stop=target+(extra?agents.length:0);
      const paint=[0xe0e3e2,0xb8bec2,0x535d63,0x243448,0x992d2d,0xf1efeb,0x23282b,0x4f756d,0x486b89,0xc09053];
      const coats=[0x294665,0x262e3a,0x669992,0x984527,0xba693e,0x574638,0x8e99a8,0xb89150,0x8d3f49,0x596131,0x202020];
      for(let i=0;i<target*10&&agents.length<stop;i++) {
        let d=random()*total,lane;
        for(const p of available) {lane=p;if(d<p.len) break;d-=p.len;}
        d=clamp(d,3,lane.len-3);
        const a={lane,d,arc:null,next:pick(lane.options),speed:0,phase:random()*TAU,
          max:foot?1.08+random()*.59:9.1+random()*3.9,scale:.92+random()*.15,
          color:pick(foot?coats:paint),variant:random()<.09?2:random()<.48?1:0};
        place(a);
        if(!foot&&((Math.abs(a.x+138)<19&&Math.abs(a.z-307)<9)||
          (a.lane.e.kind==='bridge'&&Math.abs(a.z+575)<15)))continue;
        const margin=foot?2:extra?11:8;
        if(agents.some(b=>Math.abs(a.x-b.x)<margin&&Math.abs(a.z-b.z)<margin&&length(a,b)<margin))continue;
        a.speed=Math.min(a.max,Math.sqrt(4*(lane.len-d)));agents.push(a);
      }
    }
    const expanded=network.lights.length>210;
    spawn(network.lanes,vehicles,148,expanded?345:165,false);
    spawn(network.walks,people,282,expanded?615:285,true);
    if(expanded){
      // These are simulated daytime activity weights, not measured counts.
      // After extending the grid, uniform sampling alone leaves the core
      // disproportionately sparse. Give main approaches and pedestrian
      // corridors their own budgets while retaining suburban coverage.
      const core=l=>Math.abs((l.x+l.ex)*.5+80)<755&&Math.abs((l.z+l.ez)*.5-94)<507;
      const avenue=l=>core(l)&&/^a9s/.test(l.e.id);
      const centre=l=>l.e.id==='s0se';
      const deck=l=>l.e.kind==='bridge';
      const artery=l=>core(l)&&l.e.w>=10&&!avenue(l)&&!centre(l);
      const walk=l=>core(l)&&(l.e.kind==='walk'||l.e.kind==='lrt');
      const boost=(filter,cars,feet)=>{
        if(cars)spawn(network.lanes.filter(filter),vehicles,29,cars,false,true);
        spawn(network.walks.filter(filter),people,16,feet,true,true);
      };
      boost(deck,18,21);boost(avenue,49,113);boost(centre,27,53);
      boost(walk,0,93);boost(artery,132,131);
    }
    const extraLength=a=>(a.halfLength||2.322)-2.322;
    const extraWidth=a=>(a.halfWidth||.967)-.967;
    function chooseNext(a){
      if(!a.bus)return pick(a.lane.options);
      const e=a.lane.e;
      // Avoid tight side streets. These are ambient through services with
      // no posted route number, timetable or simulated passenger service.
      return a.lane.options.reduce((best,p)=>{
        const score=l=>dot(e,l.e)*3+.23*l.e.w-.5*Math.abs(l.k-a.lane.k);
        return score(p)>score(best)?p:best;
      });
    }
    if(expanded){
      const coaches=[];
      const offer=a=>{
        if(!a||a.bus||a.d<8||a.lane.len-a.d<11||
          vehicles.some(b=>a!==b&&length(a,b)<9.2)||coaches.some(b=>length(a,b)<126))return;
        Object.assign(a,{bus:true,variant:3,scale:1,halfWidth:1.205,halfLength:4.15,mass:7810,
          inertia:51700,color:0xe6e9e8,max:9.3,speed:Math.min(9.3,a.speed)});
        a.next=chooseNext(a);coaches.push(a);
      };
      offer(vehicles.find(a=>a.lane.e.kind==='bridge'&&a.lane.e.dz<0&&a.z> -520&&a.z< -458));
      offer(vehicles.find(a=>a.lane.e.id==='a9sw'&&a.lane.k===3&&a.x> -72&&a.x<105));
      for(const a of vehicles){
        const e=a.lane.e;
        if(e.kind==='road'&&e.w>=12&&a.lane.k===e.count-1&&Math.abs(a.x+140)<980&&Math.abs(a.z-167)<771)offer(a);
        if(coaches.length>=16)break;
      }
    }
    function travel(a,step,foot) {
      a.d+=step;
      if(!a.arc&&a.d>=a.lane.len) {
        a.d-=a.lane.len;
        a.arc=arc(a.lane,a.next);
        if(!foot&&a.lane.e.exit){a.arc.gate=true;a.arc.len=18;}
        if(!foot) a.lane.e.b.busy.add(a);
        else if(dot(a.lane.e,a.next.e)>.68) a.lane.e.b.crossers.add(a);
      }
      if(a.arc&&a.d>=a.arc.len) {
        if(!foot) a.lane.e.b.busy.delete(a);
        else a.lane.e.b.crossers.delete(a);
        a.d-=a.arc.len;a.arc=null;a.lane=a.next;a.next=chooseNext(a);
      }
      place(a);
    }
    let dynamics,reserved=null;
    function reserveStart(pose,seconds=2.5){
      if(!pose||!Number.isFinite(pose.x+pose.z+pose.yaw+seconds)||seconds<=0){reserved=null;return;}
      reserved={x:pose.x,z:pose.z,fx:-Math.sin(pose.yaw),fz:-Math.cos(pose.yaw),remaining:seconds};
    }
    // Sample sidewalk clearances only in occupied spans and cache them.
    // Each lane uses its own signed lateral offset, including the opposite
    // direction on the same pavement. A blocked strip sends a walker back.
    function freeOffset(path,k){
      const samples=path.samples??=new Map();
      if(samples.has(k))return samples.get(k);
      const d=clamp(k*.57,0,path.len),e=path.e;
      const x=path.x+d*e.dx,z=path.z+d*e.dz;
      let best=null;
      for(const step of [0,-.38,.38,-.75,.75,-1.12,1.12,-1.48,1.48,-1.68,1.68]){
        const v=step*path.side;
        if(!dynamics.solid(x-e.dz*v,z+e.dx*v,.382)){best=v;break;}
      }
      samples.set(k,best);
      return best;
    }
    function pathOffset(path,d){
      const cell=Math.floor(d/.57);
      const ahead=freeOffset(path,cell+2),soon=freeOffset(path,cell+1);
      if(ahead===null||soon===null)return null;
      const at=freeOffset(path,cell),behind=freeOffset(path,cell-1);
      if(at===null)return null;
      if(Math.abs(soon)>Math.abs(at))return soon;
      if(Math.abs(ahead)>Math.abs(at))return ahead;
      return Math.abs(behind)>Math.abs(at)?behind:at;
    }
    function spawnFoot(a){
      const start=a.d,lane=a.lane,e=lane.e;
      for(let i=0;i<Math.ceil(lane.len/.72)+2;i++)for(const sign of [1,-1]){
        const d=clamp(start+sign*i*.72,.66,lane.len-.66);
        const v=pathOffset(lane,d);if(v===null)continue;
        const x=lane.x+d*e.dx-e.dz*v,z=lane.z+d*e.dz+e.dx*v;
        if(dynamics.solid(x,z,.265))continue;
        a.d=d;a.x=x;a.z=z;a.lateral=v;return true;
      }
      return false;
    }
    function stepFoot(a,dt,pass){
      const path=a.lane,d=a.d,arc0=a.arc,x0=a.x,z0=a.z,yaw0=a.yaw;
      if(a.turning>0){
        a.turning=Math.max(0,a.turning-dt);
        a.yaw=a.turnFrom+Math.PI*(1-a.turning/.91);
        a.speed=0;return;
      }
      const cell=Math.floor(d/.57);
      if(!a.arc&&(a.cacheLane!==path||a.cacheCell!==cell)){
        a.cacheLane=path;a.cacheCell=cell;a.cacheTarget=pathOffset(path,d);
      }
      const laneStep=a.arc?0:a.cacheTarget;
      const target=laneStep===0?pass:laneStep;
      if(target===null&&path.back){
        path.e.b.crossers.delete(a);
        a.lane=path.back;a.d=clamp(a.lane.len-d,0,a.lane.len);
        a.next=pick(a.lane.options);a.lateral=-(a.lateral||0);
        a.speed=0;a.turning=.91;
        a.turnFrom=yaw0;
        return;
      }
      const move=a.speed*dt;
      // At .57 m spacing, two .382 m samples cover the whole .238 m
      // walking corridor. Recheck individually in bends or while dodging.
      if(!arc0&&!a.lateral&&target===0&&d+move<path.len-.6&&
        Math.abs(x0-path.x-path.e.dx*d)<.001&&Math.abs(z0-path.z-path.e.dz*d)<.001){
        travel(a,move,true);return;
      }
      travel(a,move,true);
      const dx=-Math.sin(a.yaw),dz=-Math.cos(a.yaw),limit=dt*1.68;
      const v=clamp(target||0,(a.lateral||0)-limit,(a.lateral||0)+limit);
      const x=a.x-dz*v,z=a.z+dx*v;
      const diffX=x-x0,diffZ=z-z0,dist=Math.hypot(diffX,diffZ);
      const fraction=Math.min(1,(move+dt*.71)/Math.max(1e-6,dist));
      a.x=x0+diffX*fraction;a.z=z0+diffZ*fraction;
      if(dynamics.solid(a.x,a.z,.238)){
        // A corner pole may sit on the Bezier connecting two clear walks.
        // Slide around it in small steps rather than clipping into the pole.
        const first=a.lane.side;
        a.x=x0;a.z=z0;
        for(const sign of [first,-first]){
          const sx=x0-dz*sign*limit,sz=z0+dx*sign*limit;
          if(!dynamics.solid(sx,sz,.238)){a.x=sx;a.z=sz;break;}
        }
        if(path===a.lane&&arc0===a.arc)a.d=d;
      }
      a.lateral=v;
      if(move>1e-4){
        const dir=angle(a.x-x0,a.z-z0),delta=dir-yaw0;
        a.yaw=yaw0+clamp(Math.atan2(Math.sin(delta),Math.cos(delta)),-dt*4.6,dt*4.6);
      }
    }
    // Indexed in world coordinates because two nearby skew streets need
    // not share a route node. Reuse cell arrays across simulation steps.
    const crowdCells=new Map(),cell=x=>Math.floor(x/24),cellId=(i,j)=>i*4096+j;
    let tick=0;
    function indexPeople(){
      tick++;
      for(const a of people)if(!a.knocked){
        const id=cellId(cell(a.x),cell(a.z));
        let row=crowdCells.get(id);
        if(!row){row=[];crowdCells.set(id,row);}
        if(row.tick!==tick){row.tick=tick;row.length=0;}
        row.push(a);
      }
    }
    function walkClearance(a,max,dt){
      let pass=0;
      const sn=Math.sin(a.yaw),cs=Math.cos(a.yaw);
      const right=cell(a.x+2.75),end=cell(a.z+2.75);
      for(let i=cell(a.x-2.75);i<=right;i++)for(let j=cell(a.z-2.75);j<=end;j++){
        const row=crowdCells.get(cellId(i,j));
        if(!row||row.tick!==tick)continue;
        for(const b of row){
          if(a===b)continue;
          const x=b.x-a.x,z=b.z-a.z;if(x*x+z*z>7.5)continue;
          const ahead=-x*sn-z*cs,side=x*cs-z*sn;
          if(ahead<-.38||Math.abs(side)>.86)continue;
          const heading=Math.cos(a.yaw-b.yaw);
          if(heading>.64&&ahead>.04&&Math.abs(side)<.68){
            max=Math.min(max,Math.max(0,b.speed+1.12*(ahead-1.08)));
          }else if(heading<-.66)pass=side>.13?-.206:.206;
          else if(ahead>.1&&side>.02&&ahead<1.06)max=Math.min(max,a.max*.32);
        }
      }
      a.pass=clamp(pass,(a.pass||0)-.56*dt,(a.pass||0)+.56*dt);
      return max;
    }
    function pedestrianGap(a,fx,fz,stop){
      const x=a.x+fx*29,z=a.z+fz*29;
      const last=cell(Math.max(x,a.x)+4.84),end=cell(Math.max(z,a.z)+4.84);
      for(let i=cell(Math.min(x,a.x)-4.84);i<=last;i++)for(let j=cell(Math.min(z,a.z)-4.84);j<=end;j++){
        const row=crowdCells.get(cellId(i,j));
        if(!row||row.tick!==tick)continue;
        for(const b of row){
          const dx=b.x-a.x,dz=b.z-a.z,ahead=dx*fx+dz*fz;
          if(ahead<=0||ahead>29)continue;
          const side=dx*fz-dz*fx;if(Math.abs(side)>4.6)continue;
          const rel=b.vx*fx+b.vz*fz;
          const when=clamp((ahead-2.32-extraLength(a))/Math.max(1.2,a.speed-rel),0,1.63);
          const future=side+(b.vx*fz-b.vz*fx)*when;
          if(Math.abs(side)<1.48+extraWidth(a)||Math.abs(future)<1.55+extraWidth(a)||side*future<0)
            stop=Math.min(stop,ahead+Math.min(0,rel*.87)-3.57-extraLength(a));
        }
      }
      return stop;
    }
    function advance(dt,player,viewer=player) {
      indexPeople();
      for(const a of people) {
        if(a.knocked)continue;
        // Pursuit supplies its own world position and facing. Keep the
        // velocity sample live for cars approaching a moving pedestrian.
        if(a.held){
          if(viewer!==player)a.keepSpace?.(a,viewer);
          dynamics.track(a,dt);continue;
        }
        // A witness remains on their current footpath while watching or
        // retreating. Their reaction advances the same lane coordinate.
        if(a.notice&&a.react?.(a,dt,viewer)){
          dynamics.track(a,dt);continue;
        }
        const n=a.lane.e.b,parallel=dot(a.lane.e,a.next.e)>.68;
        const crossing=!a.arc&&n.signal&&parallel;
        let wait=crossing&&a.lane.len-a.d<=.38&&
          (n[axis(a.lane.e)]!=='green'||n.remaining<Math.min(19,
          length({x:a.lane.ex,z:a.lane.ez},a.next)/a.max-1.7));
        if(crossing&&a.lane.len-a.d<=.38) for(const b of n.busy) {
          if(Math.abs(cross(b.lane.e,b.next.e))>.43||axis(b.lane.e)!==axis(a.lane.e)) {wait=true;break;}
        }
        const dx=a.x-player.x,dz=a.z-player.z;
        const rel=dx*dx+dz*dz;
        let max=walkClearance(a,a.max,dt);
        if(rel<180) {
          const side=dx*Math.cos(player.yaw)-dz*Math.sin(player.yaw);
          const forward=-dx*Math.sin(player.yaw)-dz*Math.cos(player.yaw);
          const projected=side+Math.sin(player.yaw-a.yaw)*.52*a.max;
          const approach=forward*Math.sign(player.speed||1)>0&&Math.abs(player.speed)>2.1;
          if(Math.abs(side)<2.8&&approach&&Math.abs(projected)>Math.abs(side))max=a.max*1.93;
          else if((Math.abs(side)<1.74&&Math.abs(forward)<3.39)||
            (Math.abs(projected)<1.88&&approach&&Math.abs(forward)<Math.abs(player.speed)*1.14+2))wait=true;
        }
        for(const b of dynamics.cars){
          if(Math.abs(a.x-b.x)<3.2&&Math.abs(a.z-b.z)<3.2&&length(a,b)<2.63+extraLength(b))wait=true;
        }
        if(viewer!==player&&a.keepSpace&&(a.deck||null)===(viewer.deck||null)){
          const x=viewer.x-a.x,z=viewer.z-a.z;
          if(x*x+z*z<4.84){
            const ahead=x*a.lane.e.dx+z*a.lane.e.dz,side=z*a.lane.e.dx-x*a.lane.e.dz;
            if(ahead>-.12&&Math.abs(side)<.72){
              const offset=side>.06?-.74:.74;
              a.pass=clamp(offset,(a.pass||0)-dt*2,(a.pass||0)+dt*2);
              if(ahead<.82&&Math.abs(side)<.6)wait=true;
            }
          }
        }
        a.speed=clamp(wait?0:max,Math.max(0,a.speed-dt*5.2),a.speed+dt*3.8);
        a.phase+=a.speed*dt*4.92;
        stepFoot(a,dt,a.pass);
        if(viewer!==player)a.keepSpace?.(a,viewer);
        dynamics.track(a,dt);
      }
      for(const lane of network.lanes) lane.occupants.length=0;
      for(const a of vehicles) {
        if(a.knocked)continue;
        if(!a.arc) a.lane.occupants.push(a);
        else a.next.occupants.push({d:a.d-a.arc.len,speed:a.speed,halfLength:a.halfLength});
      }
      for(const a of vehicles) {
        if(a.knocked)continue;
        const {lane,next}=a,e=lane.e,n=e.b,remain=lane.len-a.d;
        const turn=Math.abs(cross(e,next.e))>.43;
        let cap=a.max,stop=Infinity;
        if(!a.arc) {
          if(turn) cap=Math.min(cap,Math.sqrt(17+5*remain));
          for(const b of lane.occupants) if(b.d>a.d) {
            const gap=b.d-a.d-6.05-extraLength(a)-extraLength(b);
            stop=Math.min(stop,gap);
            cap=Math.min(cap,Math.max(0,b.speed*.79+gap*.515));
          }
          if(e.exit&&Math.hypot(player.x-n.x,player.z-n.z)<63)stop=Math.min(stop,remain-2.7);
          const booked=n.busy.has(a);
          let blocked=!booked && n.signal && remain>4.4 && n[axis(e)]!=='green' &&
              !(n[axis(e)]==='amber'&&a.speed>1&&remain<4.65+a.speed*.85);
          if(!booked&&!blocked&&remain<35) {
            if(next.occupants.some(b=>b.d<7.2+extraLength(a)+extraLength(b))) blocked=true;
            for(const b of n.crossers) {
              if(turn||axis(e)!==axis(b.lane.e)) {blocked=true;break;}
            }
            for(const b of n.busy) {
              if(b.next===next||b.lane===lane||axis(e)!==axis(b.lane.e)||
                 turn||Math.abs(cross(b.lane.e,b.next.e))>.43) {blocked=true;break;}
            }
          }
          if(turn&&remain<35&&opposingApproach(e,next.e,n,player))blocked=true;
          if(blocked) stop=Math.min(stop,remain-4.65-extraLength(a));
          else if(remain<=4.67+extraLength(a)+a.speed*dt) n.busy.add(a);
        } else if(a.arc.bend) cap=Math.min(cap,4.5);
        // Yield to the player, including a stationary vehicle in the lane.
        const dx=player.x-a.x,dz=player.z-a.z,fx=-Math.sin(a.yaw),fz=-Math.cos(a.yaw);
        if(Math.abs(dx*fz-dz*fx)<2.02+extraWidth(a)+extraWidth(player)&&dx*fx+dz*fz>.3)
          stop=Math.min(stop,dx*fx+dz*fz-5.3-extraLength(a)-extraLength(player));
        if(network.leftCars?.size)for(const b of network.leftCars){
          if(b.deck||Math.abs(b.x-a.x)>48||Math.abs(b.z-a.z)>48)continue;
          const x=b.x-a.x,z=b.z-a.z,along=x*fx+z*fz;
          if(along<.01)continue;
          const dot=Math.abs(fx*Math.sin(b.yaw)+fz*Math.cos(b.yaw));
          const side=Math.sqrt(Math.max(0,1-dot*dot));
          if(Math.abs(x*fz-z*fx)<1.05+extraWidth(a)+b.halfWidth*dot+b.halfLength*side)
            stop=Math.min(stop,along-3.08-extraLength(a)-b.halfLength*dot-b.halfWidth*side);
        }
        // Only same-lane followers leave space for a short reset. Copying
        // the spawn pose avoids creating a moving invisible obstruction.
        if(reserved&&fx*reserved.fx+fz*reserved.fz>.86){
          const x=reserved.x-a.x,z=reserved.z-a.z,ahead=x*fx+z*fz;
          if(ahead>.01&&ahead<39&&Math.abs(x*fz-z*fx)<1.93+extraWidth(a)){
            const gap=2.322+(a.halfLength||2.322*a.scale)+1.32;
            stop=Math.min(stop,ahead-gap);
          }
        }
        for(const b of dynamics.active){
          const dx=b.x-a.x,dz=b.z-a.z,ahead=dx*fx+dz*fz;
          const clearance=(b.foot?1.74:2.48+extraWidth(b))+extraWidth(a);
          if(ahead>0&&ahead<43&&Math.abs(dx*fz-dz*fx)<clearance)
            stop=Math.min(stop,ahead-(b.foot?4.16:5.76+extraLength(b))-extraLength(a));
        }
        stop=Math.max(0,pedestrianGap(a,fx,fz,stop));
        cap=Math.min(cap,Math.sqrt(6.4*stop));
        a.braking=cap<a.speed-.25||a.speed<.2;
        a.speed=clamp(cap,Math.max(0,a.speed-dt*5.7),a.speed+dt*(a.bus?1.55:2.45));
        if(stop<.02) a.speed=0;
        travel(a,Math.min(stop,a.speed*dt),false);
        dynamics.track(a,dt);
      }
      dynamics.step(dt,player);
      if(reserved&&(reserved.remaining-=dt)<=0)reserved=null;
    }
    return {vehicles,people,advance,reserveStart,attach(body){
      dynamics=body;
      for(const a of people)if(!spawnFoot(a)){
        for(const path of network.walks){
          if(path.len<15||!path.options.length)continue;
          a.lane=path;a.next=pick(path.options);a.d=path.len*.5;
          if(spawnFoot(a)){a.yaw=angle(path.e.dx,path.e.dz);dynamics.track(a,0);break;}
        }
      }
    }};
  }

  // Each vehicle instance carries the most pronounced dent in local metres.
  // Keep trim, glazing and lamps attached to the same compressed panel.
  function damagedMaterial(material,key){
    const original=material.onBeforeCompile.bind(material);
    material.customProgramCacheKey=()=> 'cgy-dent-'+key;
    material.onBeforeCompile=(shader,renderer)=>{
      original(shader,renderer);
      shader.vertexShader='attribute vec4 panelDent;\n'+shader.vertexShader.replace('#include <begin_vertex>',[
        '#include <begin_vertex>',
        'float dentStrength=length(panelDent.zw);',
        'if(dentStrength>.01&&position.y>.17&&position.y<1.56){',
        '  float d=length(vec3(position.xz-panelDent.xy,(position.y-.69)*.97));',
        '  float fade=pow(clamp(1.-d/(.61+1.09*dentStrength),0.,1.),1.45);',
        '  float fold=sin(position.x*19.+position.z*22.+position.y*13.);',
        '  float push=fade*(.51+.075*fold);',
        '  transformed.xz+=push*panelDent.zw;',
        '  transformed.y+=push*dentStrength*(.23+.14*fold);',
        '}'
      ].join('\n'));
    };
    return material;
  }

  function makeVisuals(parent,network,agents,ground,shadowMaterial,district) {
    const opaque=new T.MeshLambertMaterial({vertexColors:true});
    const light=new T.MeshBasicMaterial({vertexColors:true});
    const contact=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
    function batch(g,n,m=opaque) {
      const mesh=new T.InstancedMesh(g,m,n);
      mesh.frustumCulled=false;
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      mesh.receiveShadow=m.isMeshLambertMaterial||m.isMeshPhongMaterial;
      parent.add(mesh);return mesh;
    }
    const dirty=m=>CityActors.upload(m.instanceMatrix,m.count);
    const p=new T.Vector3(),size=new T.Vector3(),q=new T.Quaternion(),r=new T.Euler();
    const matrix=new T.Matrix4(),color=new T.Color();
    function pose(x,y,z,yaw=0,sx=1,sy=1,sz=1,pitch=0,roll=0){
      q.setFromEuler(r.set(pitch,yaw,roll,'YXZ'));
      return matrix.compose(p.set(x,y,z),q,size.set(sx,sy,sz));
    }
    // All close-up wheels use one draw call. Their axle poses follow
    // steering and signed wheel travel. A crushed fender leaves the wheel
    // independent of the sheet metal just as it does on the player's car.
    const alloy=new T.MeshPhongMaterial({vertexColors:true,shininess:46,specular:0x1f2021});
    const tires=batch(roadWheel(false),agents.vehicles.length*4,alloy),hub=new T.Matrix4(),wheelPose=new T.Matrix4();
    const smallAxles=[-1.42,1.438],largeAxles=[-2.548,2.464];
    tires.name='Traffic / rolling wheels';
    let tireCount=0;
    function wheels(a,chassis,dt){
      const factor=a.bus?.442/.345:1,half=a.bus?1.089:.843,radius=.345*factor;
      const run=a.knocked?-a.vx*Math.sin(a.yaw)-a.vz*Math.cos(a.yaw):a.speed;
      const steer=a.knocked||Math.abs(run)<.1?0:clamp(Math.atan((a.bus?5.012:2.858)*a.yawRate/run),-.58,.58);
      a.spinPhase=((a.spinPhase??a.phase??0)-run*dt/(radius*a.scale))%TAU;
      for(const z of a.bus?largeAxles:smallAxles)for(let side=-1;side<=1;side+=2){
        r.set(side*a.spinPhase,(z<0?steer:0)+(side<0?Math.PI:0),0,'YXZ');
        hub.makeRotationFromEuler(r).scale(size.setScalar(factor)).setPosition(side*half,radius,z);
        tires.setMatrixAt(tireCount++,wheelPose.multiplyMatrices(chassis,hub));
      }
    }
    const cars=[],clearcoat=damagedMaterial(CityActors.finish(false),'clear');
    const glazing=damagedMaterial(CityActors.finish(true),'glass');
    const atlas=plateAtlas(),accessories=opaque.clone();
    if(atlas){
      accessories.map=atlas;
      accessories.onBeforeCompile=shader=>{
        shader.vertexShader='attribute float plateCode;\n'+shader.vertexShader.replace('#include <uv_vertex>',[
          '#include <uv_vertex>',
          'if(uv.x>0.0) vMapUv=(uv+vec2(mod(plateCode,8.0),floor(plateCode/8.0)))*.125;',
          'else vMapUv=vec2(.0625);'
        ].join('\n'));
      };
    }
    const hardware=damagedMaterial(accessories,'trim'),lamp=damagedMaterial(light.clone(),'lights');
    for(let v=0;v<4;v++) {
      const items=agents.vehicles.filter(a=>a.variant===v),count=items.length;
      if(!count)continue;
      const g=vehicleParts(false,v);
      const paint=batch(g.body.finish(),count,clearcoat);
      const trim=batch(g.trim.finish(),count,hardware);
      const ids=new Map(items.map((actor,i)=>[actor,1+((i*41+v*13)%63)]));
      const codes=new T.InstancedBufferAttribute(new Float32Array(count),1).setUsage(T.DynamicDrawUsage);
      if(atlas)trim.geometry.setAttribute('plateCode',codes);
      const windows=batch(g.window.finish(),count,glazing);
      const lamps=batch(g.lamps.finish(),count,lamp);
      const brake=batch(g.rear.finish(),count,lamp);
      const blink=batch(g.indicators.finish(),count,lamp),left=batch(g.left.finish(),count,lamp);
      const shadows=batch(contact,count,shadowMaterial);
      const body=geometry(),details=geometry();
      if(v===3){
        body.box(0xffffff,0,1.58,0,2.362,2.52,8.229);
        body.box(0xeaeff3,0,2.94,.427,1.777,.192,5.407);
        details.box(0x1f2f3d,0,1.926,0,2.426,1.187,8.294);
        details.box(0xaa2a36,0,1.096,0,2.422,.271,8.252);
        details.box(0x24323b,0,.294,0,2.118,.294,7.861);
        details.box(0xb92c31,0,.791,4.142,2.012,.109,.031);
        details.box(0xf5ece0,0,.725,-4.145,2.07,.109,.031);
      }else{
      const high=v===0?1.59:v===1?1.399:1.819,back=v===0?1.48:v===1?.89:1.71;
      body.shell(0xffffff,[[-2.308,.343,.837,.826,.805],[-1.65,.241,.96,.936,.886],
        [1.669,.24,1.014,.936,.89],[2.28,.32,.935,.881,.831]],.09);
      body.box(0xffffff,0,high,.5*(back-.455),1.51,.071,back+.48);
      details.shell(0x344756,[[-1.154,.924,.995,.882,.852],[-.455,.932,high,.891,.735],
        [back,.946,high,.89,.758],[2.015,.928,1.011,.871,.837]],.04);
      details.box(0x19232c,0,.245,0,1.716,.347,3.725);
      details.box(0xa01f22,0,.821,2.294,1.46,.124,.02);
      details.box(0xe3deda,0,.765,-2.323,1.444,.107,.03);
      }
      const distant=batch(body.finish(),count),inset=batch(details.finish(),count);
      const parts=[paint,trim,windows,lamps,brake,blink,left];
      const dents=new T.InstancedBufferAttribute(new Float32Array(count*4),4).setUsage(T.DynamicDrawUsage);
      for(const mesh of parts)mesh.geometry.setAttribute('panelDent',dents);
      cars.push({items,parts,dents,paint,lamps,brake,blink,left,shadows,distant,inset,ids,codes});
    }
    const people=agents.people;
    const drawPeople=people.length?CityActors.crowd(batch,geometry,contact,contactShadow(),people):()=>{};

    // Calgary uses horizontal signal heads suspended at the far side.
    // Resolve fixtures into solids before the player's and NPCs' collision
    // indices are built. Keep road and sidewalk crossing paths unobstructed.
    const posts=district?(district.obstacles??=[]):null;
    const roadSegments=district?.lines?.filter(s=>s.r.kind==='road'||s.r.kind==='bridge')||[];
    const known=new Set((posts||[]).filter(o=>o.kind==='signal').map(o=>nodeKey(o.x,o.z)));
    // At skew junctions the first apparent corner can be in a second
    // carriageway. Move the mast onto the nearest clear verge and keep
    // the signal head over its original approach lane.
    const solid=posts&&window.CG?.makeSolids?
      CG.makeSolids({...district,obstacles:posts.filter(o=>o.kind!=='signal')}):()=>false;
    function openVerge(x,z){
      if(solid(x,z,.175))return false;
      for(const s of roadSegments){
        const dx=x-s.x,dz=z-s.z,t=clamp(s.dx*dx+s.dz*dz,0,s.len);
        if((dx-s.dx*t)**2+(dz-s.dz*t)**2<(s.r.width*.5+.22)**2)return false;
      }
      return true;
    }
    function mast(x,z,e,pole){
      for(const side of [1,-1])for(const edge of [0,.68,1.36,2.05,-.55])
      for(const along of [0,.52,1.16,1.96,2.88,3.92,5.04,6.37,7.82,-.86,-1.93,-3.6]){
        const u=x-e.dz*(pole+edge)*side+e.dx*along,v=z+e.dx*(pole+edge)*side+e.dz*along;
        if(openVerge(u,v))return {x:u,z:v};
      }
      return null;
    }
    const post=geometry(),beam=geometry(),hood=geometry(),bulb=geometry(),signals=[];
    post.bake(wheel,0x606971,0,3.174,0,.153,6.35,.153);
    post.bake(wheel,0x4b555d,0,.275,0,.282,.55,.282);
    beam.box(0x7e8991,0,0,0,1,.129,.146);
    hood.box(0x637079,0,.244,0,.12,.433,.128);
    hood.box(0xe2a52d,0,0,0,1.374,.594,.362);
    hood.box(0x161e21,0,0,.181,1.294,.523,.047);
    hood.box(0x242c30,0,.237,.267,1.32,.052,.277);
    bulb.bake(wheel,0xffffff,0,0,0,.29,.041,.29,Math.PI/2);
    for(const n of network.lights) for(const e of n.incoming) {
      const yaw=angle(e.dx,e.dz),pole=e.w*.5+1.25;
      const d=Math.max(4.5,...n.arms.filter(o=>Math.abs(cross(e,o))>.48).map(o=>o.w*.5+1.25));
      const off=e.way?.01:e.w*.219;
      const x=n.x+e.dx*d,z=n.z+e.dz*d;
      const base=mast(x,z,e,pole);if(!base)continue;
      const x0=base.x,z0=base.z,y=ground(x0,z0)+.22;
      const hx=x-e.dz*off,hz=z+e.dx*off;
      const key=nodeKey(x0,z0);
      if(posts&&!known.has(key)){
        posts.push({x:x0,z:z0,yaw,w:.284,d:.284,kind:'signal'});known.add(key);
      }
      signals.push({n,axis:axis(e),x:hx,z:hz,y,yaw,e,x0,z0,
        span:Math.hypot(hx-x0,hz-z0)+.175,armYaw:Math.atan2(z0-hz,hx-x0)});
    }
    // Keep every signal in the simulation. A small view-dependent draw
    // list avoids submitting hundreds of thousands of off-screen triangles.
    const poles=batch(post.finish(),signals.length),arms=batch(beam.finish(),signals.length);
    const heads=batch(hood.finish(),signals.length),lenses=batch(bulb.finish(),signals.length*3,light);
    const visibleSignals=[];
    let lastX=Infinity,lastZ=Infinity;
    function placeSignals(view){
      if((view.x-lastX)**2+(view.z-lastZ)**2<22**2)return;
      lastX=view.x;lastZ=view.z;visibleSignals.length=0;
      for(const s of signals){
        if((s.x-view.x)**2+(s.z-view.z)**2>545**2)continue;
        const i=visibleSignals.length;
        visibleSignals.push(s);s.prev=null;
        poles.setMatrixAt(i,pose(s.x0,s.y,s.z0));
        arms.setMatrixAt(i,pose((s.x+s.x0)*.5,s.y+6.25,(s.z+s.z0)*.5,s.armYaw,s.span));
        heads.setMatrixAt(i,pose(s.x,s.y+5.806,s.z,s.yaw));
        for(let j=0;j<3;j++) {
          const off=(j-1)*.4;
          const x=s.x-s.e.dx*.227-s.e.dz*off,z=s.z-s.e.dz*.227+s.e.dx*off;
          lenses.setMatrixAt(i*3+j,pose(x,s.y+5.806,z,s.yaw));
        }
      }
      poles.count=arms.count=heads.count=visibleSignals.length;
      lenses.count=visibleSignals.length*3;
      for(const m of [poles,arms,heads,lenses])dirty(m);
    }
    const states=['red','amber','green'],lit=[0xff381c,0xffc625,0x38ff92];
    return function draw(player,dynamics,clock,dt,inSight) {
      placeSignals(player);tireCount=0;
      let changed=false;
      visibleSignals.forEach((s,i)=>{
        const state=s.n[s.axis];
        if(state===s.prev) return;
        s.prev=state;changed=true;
        for(let j=0;j<3;j++) lenses.setColorAt(i*3+j,color.set(state===states[j]?lit[j]:0x344042));
      });
      if(changed)CityActors.upload(lenses.instanceColor,lenses.count);
      for(const group of cars) {
        let near=0,far=0,visible=0,damaged=0;
        for(const a of group.items){
          if(a.arc?.gate||a.fleetOut||a.detailedWreck)continue;
          const dx=a.x-player.x,dz=a.z-player.z,d2=dx*dx+dz*dz;
          if(d2>480*480)continue;
          const y=a.knocked?dynamics.floor(a.x,a.z,a):a.parked?a.y:ground(a.x,a.z,a)+.122;
          // Keep simulation independent of visibility. Include the entire body,
          // cast shadow and a margin for the moving chase camera.
          if(inSight&&d2>14*14&&!inSight(a.x,y,a.z,a.bus?14:8))continue;
          const span=a.bus?2.51:1.44;
          const fx=-Math.sin(a.yaw)*span,fz=-Math.cos(a.yaw)*span;
          const pitch=Math.atan2(ground(a.x+fx,a.z+fz,a)-ground(a.x-fx,a.z-fz,a),span*2);
          const m=pose(a.x,y,a.z,a.yaw,a.scale,a.scale,a.scale,
            pitch+(a.crash?.pitch||0),a.crash?.roll||clamp(a.yawRate*a.speed*.0045,-.041,.041));
          if(d2<135*135||a.knocked){
            for(const mesh of group.parts)mesh.setMatrixAt(near,m);
            if(atlas)group.codes.setX(near,group.ids.get(a));
            wheels(a,m,dt);
            group.paint.setColorAt(near,color.set(a.color).multiplyScalar(1-.3*(a.damage||0)));
            group.lamps.setColorAt(near,color.set(a.parked?0x75808a:0xffffff));
            group.brake.setColorAt(near,color.set(a.parked?0x6b1721:a.braking?0xff4325:0xa5171c));
            const hazard=a.crash?.flash>.43;
            const turn=!a.crash&&!a.parked&&(a.arc||a.lane.len-a.d<Math.max(27,a.speed*3.3))&&
              (clock+a.phase)%.79<.39?cross(a.lane.e,a.next.e):0;
            group.blink.setColorAt(near,color.set(hazard||turn>.43?0xffb534:0x703727));
            group.left.setColorAt(near,color.set(hazard||turn<-.43?0xffb534:0x703727));
            if(a.dent){
              const {x,z,u,v}=a.dent;
              group.dents.setXYZW(near,x,z,u,v);damaged++;
            }else if(group.damaged)group.dents.setXYZW(near,0,0,0,0);
            near++;
          }else{
            group.distant.setMatrixAt(far,m);group.distant.setColorAt(far,color.set(a.color));
            group.inset.setMatrixAt(far,m);far++;
          }
          group.shadows.setMatrixAt(visible++,pose(a.x,y+.032,a.z,a.yaw,a.bus?3.58:2.87*a.scale,1,a.bus?9.81:5.98*a.scale,pitch));
        }
        for(const mesh of group.parts){
          mesh.count=near;dirty(mesh);CityActors.upload(mesh.instanceColor,near);
        }
        if(!damaged&&group.damaged)group.dents.array.fill(0);
        if(atlas)CityActors.upload(group.codes,near);
        if(group.damaged||damaged)group.dents.needsUpdate=true;
        group.damaged=damaged;
        group.shadows.count=visible;dirty(group.shadows);
        group.distant.count=group.inset.count=far;dirty(group.distant);dirty(group.inset);
        CityActors.upload(group.distant.instanceColor,far);
      }
      tires.count=tireCount;dirty(tires);
      drawPeople(player,ground,dynamics,inSight);
    };
  }

  // One set of instanced clothes and faces per group. Both maps use the
  // same skeleton and materials, independent of their traffic controllers.
  window.makeStreetFigures=function(scene,people){
    const root=new T.Group(),contact=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2);
    const shadow=contactShadow(),cloth=new T.MeshPhongMaterial({vertexColors:true,shininess:10,specular:0x111317});
    root.visible=false;
    scene.add(root);
    function batch(g,n,m=cloth){
      const mesh=new T.InstancedMesh(g,m,n);
      mesh.frustumCulled=false;
      mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
      mesh.receiveShadow=m===cloth;
      root.add(mesh);
      return mesh;
    }
    const render=CityActors.crowd(batch,geometry,contact,shadow,people);
    function draw(observer,ground){
      render(observer,ground,{floor:ground});
      for(const mesh of root.children)mesh.visible=mesh.count>0;
      root.visible=true;
    }
    function dispose(){
      scene.remove(root);
      const geometries=new Set();
      for(const mesh of root.children){
        geometries.add(mesh.geometry);
        mesh.dispose?.();
      }
      for(const g of geometries)g.dispose();
      shadow.map.dispose();shadow.dispose();cloth.dispose();
    }
    return {root,draw,dispose};
  };
  window.northCrossover=()=>makeHero(carContact());
  window.makeFleetVehicle=ride=>makeHero(carContact(),ride);
  // Keep the three car variants, moving wheels, lamps and distance LOD shared
  // with downtown. The northern controller supplies a fixed pool of slots.
  // Here ground() is tyre height already, with no downtown kerb allowance.
  window.northTrafficDraw=(parent,vehicles,ground)=>makeVisuals(
    parent,{lights:[]},{vehicles,people:[]},(x,z,who)=>ground(x,z,who)-.122,carContact());
  window.createTraffic=function createTraffic(scene,roads,ground,district,onImpact) {
    let seed=63153,clock=0;
    const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    const network=buildNetwork(roads);
    const agents=population(network,random),root=new T.Group();
    // Route-following references stay compact. Parked vehicles share the
    // same collision bodies but never enter the lane scheduler.
    const moving=agents.vehicles,parked=[];
    if(district?.parked)for(const slot of district.parked){
      const {x,z}=slot;
      if(!Number.isFinite(x+z))continue;
      const a={...slot,y:Number.isFinite(slot.y)?slot.y:ground(x,z)+.095,
        yaw:slot.yaw||0,scale:slot.scale||1,variant:slot.variant||0,
        speed:0,braking:false,parked:true,color:slot.color||0x909aa3};
      parked.push(a);
    }
    const bodies={vehicles:moving.concat(parked),people:agents.people};
    const shadow=carContact(),car=makeHero(shadow);
    const draw=makeVisuals(root,network,bodies,ground,shadow,district);
    const dynamics=CityActors.create(bodies,network,ground,district,onImpact);
    agents.attach(dynamics);
    // Actor lists and draw batches keep stable identities. A taken car is
    // withdrawn from simulation, collision and rendering, then reinstated
    // at the original parking space / lane only when a new session starts.
    const taken=new Map();
    function takeVehicle(a){
      if(!bodies.vehicles.includes(a)||a.fleetOut||a.arc?.gate)return false;
      taken.set(a,a.knocked&&a.preCrash?{...a.preCrash}:{x:a.x,z:a.z,yaw:a.yaw,lane:a.lane,next:a.next,d:a.d,arc:a.arc});
      a.lane?.e.b.busy.delete(a);
      dynamics.active.delete(a);dynamics.cars.delete(a);
      a.fleetOut=true;a.knocked=true;a.speed=a.vx=a.vz=a.yawRate=0;a.crash=null;
      return true;
    }
    function resetFleet(){
      for(const [a,original] of taken){
        Object.assign(a,original,{fleetOut:false,knocked:false,crash:null,dent:null,damage:0,braking:!a.parked});
        a.lastHeading=a.yaw;
        if(a.arc)a.lane.e.b.busy.add(a);
        dynamics.track(a,0);
      }
      taken.clear();
    }
    const stats={cars:moving.length,buses:moving.filter(a=>a.bus).length,parked:parked.length,people:agents.people.length,signals:network.lights.length};
    root.name='Calgary • traffic and pedestrians';scene.add(root,car);
    Object.defineProperty(agents.people,'visible',{get:()=>root.visible});
    function update(dt,player,viewer=player,inSight) {
      dt=clamp(dt||0,0,.25);
      const elapsed=dt;
      car.userData.animate(dt,player);
      if(!root.visible)return;
      do {
        const step=Math.min(dt,1/24);
        clock+=step;
        for(const n of network.lights) signalPhase(n,clock);
        if(step>0) agents.advance(step,player,viewer);
        dt-=step;
      } while(dt>1e-8);
      draw(viewer,dynamics,clock,elapsed,inSight);
    }
    function signalAt(x,z) {
      let best=35,result=null;
      for(const n of network.lights) {
        const d=Math.hypot(n.x-x,n.z-z);
        if(d<best) {
          best=d;
          result={x:n.x,z:n.z,ew:n.ew,ns:n.ns,remaining:n.remaining};
        }
      }
      return result;
    }
    function setVisible(on) {root.visible=!!on;}
    function dispose() {
      const resources=new Set();
      for (const obj of [root,car]) {
        scene.remove(obj);
        obj.traverse(m=>{
          if(m.geometry) resources.add(m.geometry);
          if(m.material) {
            resources.add(m.material);
            if(m.material.map) resources.add(m.material.map);
          }
          if(m.isInstancedMesh) resources.add(m);
        });
      }
      for(const m of resources) m.dispose();
    }
    update(0,{x:0,z:0,yaw:0,speed:0});
    function resetCrashes(){
      dynamics.resetCrashes();car.userData.restore();
    }
    function impact(actor,event){return dynamics.impact(actor,event);}
    return {car,stats,update,setVisible,signalAt,dispose,impact,resetCrashes,takeVehicle,resetFleet,
      parkFleet(items){network.leftCars=items;},
      reserveStart:agents.reserveStart,deformCar:car.userData.deform,vehicles:bodies.vehicles,people:agents.people,nearby:dynamics.nearby,parked};
  };
})();

