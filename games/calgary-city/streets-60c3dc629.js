
/* Calgary street furniture and rights of way. Distances in metres, X east, Z south.
   Incoming road points are shared survey/grid nodes. This renderer never changes
   the graph used by the driver or by traffic. All patterns are drawn locally. */
(() => {
  'use strict';
  const PI = Math.PI, TAU = 2 * Math.PI;
  const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
  const atY = (p, y) => [p[0], y, p[2]];
  const up = (p, d) => atY(p, p[1] + d);
  const mix = (a, b, t) => a.map((v,i) => v + (b[i] - v) * t);
  const unit = (a,b) => {
    const x = b[0]-a[0], z = b[1]-a[1], m = Math.hypot(x,z) || 1;
    return [x/m,z/m];
  };
  const black = 0x394650, iron = 0x58636a, zinc = 0xa9acad, white = 0xebe9df;
  const stone = 0xc3b9a7, edge = 0xc6c6bd, amber = 0xe8b841;
  const FL = .12, TOP = .22, WALK = 3.9;
  function canvas(w,h) {
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    return c.getContext('2d');
  }
  function texture(ctx, wrap = true) {
    const t = new THREE.CanvasTexture(ctx.canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  }
  // Tileable value noise. Generate a few distinct physical scales once at
  // startup, leaving the moving camera only mipmapped texture lookups.
  function field(w,h,layers,random) {
    const result=new Float32Array(w*h);
    for(const [sx,sy,gain] of layers) {
      const nx=w/sx,ny=h/sy,values=new Float32Array(nx*ny);
      for(let i=0;i<values.length;i++)values[i]=(random()-.5)*gain*2;
      for(let j=0;j<ny;j++)for(let i=0;i<nx;i++) {
        const p0=j*nx,p1=(j+1)%ny*nx,n=(i+1)%nx;
        for(let b=0;b<sy;b++) {
          let t=b/sy;t=t*t*(3-2*t);
          const a=values[p0+i]*(1-t)+values[p1+i]*t;
          const k=values[p0+n]*(1-t)+values[p1+n]*t-a;
          const base=(j*sy+b)*w+i*sx;
          for(let q=0;q<sx;q++){
            const x=q/sx;
            result[base+q]+=a+k*x*x*(3-2*x);
          }
        }
      }
    }
    return result;
  }
  // Independent streams keep painted wear, aggregate and utility placement
  // stable if another material changes its resolution.
  function detailRandom(seed){
    return ()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
  }
  // Separate aggregate, chalky old striping, concrete and curb faces. The
  // asphalt tile is 4.3 m, so even the coarsest grains are only centimetres.
  function pavement(random, kind) {
    const slab=kind==='slab',asphalt=kind==='asphalt',paint=kind==='paint';
    const w=asphalt||slab?1024:512,h=kind==='curb'?128:w;
    const ctx=canvas(w,h),im=ctx.createImageData(w,h),px=im.data;
    const tone=field(w,h,asphalt?[[64,64,4.4],[16,16,5.2],[4,4,8.4],[2,2,13]]:
      [[128,64,12],[32,16,7],[8,8,5],[2,2,9]],random);
    const extra=detailRandom(814), abrasion=paint?field(w,h,[[128,128,.11],[32,32,.18],
      [16,8,.22],[4,4,.26],[2,2,.21]],extra):null;
    for(let i=0,k=0;k<tone.length;k++,i+=4) {
      const n=random(),grain=(n+random()-1)*(asphalt?36:24);
      let v=(asphalt?92:slab?195:236)+tone[k]+grain;
      let warm=asphalt?.4:2,alpha=255;
      if(asphalt){
        v+=n>.947?random()*39:n<.037?-random()*26:0;
        warm+=tone[k]*.058;
      }else if(paint){
        const loss=clamp(.18+abrasion[k]+(n-.5)*.6,0,.96);
        alpha=255*(1-loss);
        if(n<.11||tone[k]<-11)v-=28+random()*50;
      }else{
        if(n<.016)v-=random()*67;
        const x=k%w,y=(k/w)|0;
        const rim=kind==='curb'?Math.abs(y/h-.5)*2:Math.max(Math.abs((x%256)/128-1),Math.abs((y%256)/128-1));
        const dirt=clamp((rim-.72)*2.8-tone[k]*.019+(n-.5)*.49,0,1);
        v-=dirt*(slab?17:48);
        warm+=dirt*(slab?4:9);
        if(!slab)v-=18*(1-y/h)*Math.max(0,-tone[127*w+x]*.11);
      }
      px[i]=v+warm;px[i+1]=v;px[i+2]=v-(asphalt?1:3)-warm;px[i+3]=alpha;
    }
    ctx.putImageData(im,0,0);
    if(slab||kind==='curb'){
      const rows=slab?4:1,cols=slab?4:2;
      for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){
        const a=x*w/cols,b=y*h/rows;
        const shade=extra()<.38?'63,66,65':'88,59,32';
        ctx.fillStyle='rgba('+shade+','+random()*(slab?.18:.14)+')';ctx.fillRect(a,b,w/cols,h/rows);
        // Sanded border at the perimeter of each brushed slab.
        if(slab){
          ctx.lineWidth=6;ctx.strokeStyle='rgba(255,244,220,.21)';
          ctx.strokeRect(a+4,b+4,w/cols-8,h/rows-8);
          for(let k=0;k<68;k++){
            ctx.fillStyle='rgba(74,65,55,'+random()*.106+')';
            ctx.fillRect(a+8,b+9+random()*(h/rows-18),w/cols-16,.88);
          }
          if(extra()<.27){
            let X=a+22+extra()*195,Y=b+1;
            ctx.beginPath();ctx.moveTo(X,Y);
            for(let j=0;j<21;j++){
              X+=extra()*12-5.5;Y+=2+extra()*6;
              if(X<a||X>a+256)break;
              ctx.lineTo(X,Y);
            }
            ctx.strokeStyle='rgba(51,44,36,.38)';ctx.lineWidth=1.35;ctx.stroke();
          }
        }
        for(const [offset,size,color] of [[-2,6,'rgba(65,46,33,.16)'],[0,2,'rgba(43,35,27,.52)'],[2,1,'rgba(255,252,237,.47)']]){
          ctx.fillStyle=color;
          ctx.fillRect(a+offset,b,size,h/rows);
          if(slab)ctx.fillRect(a,b+offset,w/cols,size);
        }
      }
    }
    const t=texture(ctx);t.anisotropy=8;return t;
  }
  // 40 x 20 m of secondary wear. Neutral grey is a multiplier of one.
  // It follows each street's basis, separately from the fine world-space
  // aggregate, so the repairs and the grain never tile in lockstep.
  function resurfacing(random){
    const w=2048,h=1024,ctx=canvas(w,h),im=ctx.createImageData(w,h);
    const tone=field(w,h,[[256,128,15],[512,16,10],[64,32,6],[16,8,6],[4,4,4]],random);
    const extra=detailRandom(9121),grit=field(w,h,[[512,128,46],[128,16,38],[32,4,27],[16,2,22]],extra);
    for(let i=0;i<tone.length;i++){
      const v=128+tone[i]+(random()-.5)*6,k=4*i;
      im.data[k]=v;
      im.data[k+1]=128+grit[i];
      im.data[k+2]=128+4*tone[i]+(extra()-.5)*71;
      im.data[k+3]=255;
    }
    ctx.putImageData(im,0,0);ctx.lineJoin=ctx.lineCap='round';
    function seal(points,width){
      ctx.beginPath();
      for(const [x,y] of points)ctx.lineTo(x,y);
      for(const [size,alpha] of [[4.5,.16],[1.55,.36],[.74,.72]]){
        ctx.lineWidth=size*width;
        ctx.strokeStyle='rgba(26,26,26,'+alpha+')';ctx.stroke();
      }
    }
    for(let i=0;i<24;i++){
      let x=random()*w,y=random()*h;
      const a=PI*(i%2)*.5+(random()-.5)*.6,points=[[x,y]];
      const n=8+random()*24;
      for(let j=0;j<n;j++){
        x+=Math.cos(a)*8+(random()-.5)*6;y+=Math.sin(a)*8+(random()-.5)*6;
        if(x<8||x>w-8||y<8||y>h-8)break;
        points.push([x,y]);
        if(random()<.095)seal([[x,y],[x+4,y+7],[x+10,y+9],[x+16,y+27]],.41);
      }
      seal(points,.47+random()*1.13);
    }
    for(let i=0;i<7;i++){
      // Stratify repairs along the stretch so cuts cannot stack up in
      // adjacent lanes and read as an artificial patchwork at eye height.
      const a=11+(i*2%7)*w/7+random()*58,b=10+random()*(h-155);
      const dx=52+random()*166,dy=32+random()*83;
      const corners=[[a,b],[a+dx,b+2],[a+dx-3,b+dy],[a+1,b+dy-4],[a,b]];
      const perimeter=[corners[0]];
      for(let j=0;j<4;j++){
        const n=Math.ceil((j%2?dy:dx)/5);
        for(let k=1;k<=n;k++){
          let [x,y]=mix(corners[j],corners[j+1],k/n);
          perimeter.push([x+extra()*2.3-1,y+extra()*1.9-.8]);
        }
      }
      seal(perimeter,.74);
      ctx.fillStyle='rgba(47,55,94,'+(.19+random()*.19)+')';ctx.fill();
    }
    // Sections of thin crack seal with occasional branches, and a few
    // darker fine aggregate repairs. All details share one neutral atlas.
    for(let i=0;i<18;i++){
      let x=20+extra()*(w-40),y=20+extra()*(h-40);
      const points=[[x,y]],angle=extra()*TAU;
      let direction=angle;
      for(let j=0;j<26;j++){
        direction=angle*.27+direction*.73+(extra()-.5)*1.15;
        x+=Math.cos(direction)*6;y+=Math.sin(direction)*6;
        if(x<4||x>w-4||y<4||y>h-4)break;
        points.push([x,y]);
        if(extra()<.06)seal([[x,y],[x+9,y-5],[x+14,y-4],[x+25,y-14]],.54);
      }
      seal(points,.53+extra()*1.24);
    }
    for(let i=0;i<90;i++){
      const x=35+extra()*(w-70),y=32+extra()*(h-64);
      const rx=2+extra()*25,ry=2+extra()*12;
      ctx.beginPath();
      for(let j=0;j<=28;j++){
        const a=TAU*j/28,r=.7+.3*extra();
        ctx.lineTo(x+r*rx*Math.cos(a),y+r*ry*Math.sin(a));
      }
      ctx.fillStyle='rgba(48,47,82,'+(.07+extra()*.25)+')';ctx.fill();
    }
    const t=texture(ctx);t.colorSpace=THREE.NoColorSpace;t.anisotropy=4;return t;
  }
  function roadFinish(material,wear) {
    // streetscape() wraps onBeforeCompile for contact shadows. Retain a
    // dedicated cache key so the hook cannot leak into sidewalk materials.
    material.customProgramCacheKey=()=>'calgary-asphalt-v3';
    material.onBeforeCompile=shader=>{
      shader.uniforms.cgyWear={value:wear};
      shader.vertexShader='attribute vec4 roadway; varying vec4 vRoadway;\n'+shader.vertexShader.replace(
        '#include <uv_vertex>','#include <uv_vertex>\nvRoadway=roadway;');
      shader.fragmentShader='uniform sampler2D cgyWear; varying vec4 vRoadway;\n'+shader.fragmentShader.replace(
        '#include <color_fragment>',`#include <color_fragment>
        // Narrow wheel paths, a softer lane burnish, longitudinal paving
        // seams, soiling at the curb and a little grazing skylight on stone.
        float sRoad=vRoadway.x,tRoad=vRoadway.y;
        float halfRoad=vRoadway.z,laneSize=max(vRoadway.w,1.);
        vec3 distress=texture2D(cgyWear,vec2(sRoad/40.,tRoad/20.+.5)).rgb-.502;
        // A second, incommensurate projection supplies scuffing from passing
        // traffic. Vary the wear along each track, not uniformly by lane.
        vec3 fines=texture2D(cgyWear,vec2(sRoad*.0431+.32,tRoad*.107-.0014*sRoad)).rgb-.502;
        float ageRoad=distress.r+.23*fines.r;
        float laneRoad=(tRoad+halfRoad)/laneSize;
        float centreRoad=abs(fract(laneRoad+.019*sin(.235*sRoad+floor(laneRoad))+.034*ageRoad+.027*fines.g)-.5)*laneSize;
        float wheelRoad=abs(centreRoad-.79);
        float trackRoad=exp(-wheelRoad*wheelRoad*8.9);
        float edgeRoad=halfRoad-abs(tRoad);
        float blurRoad=1.-smoothstep(.09,.55,fwidth(tRoad));
        float seamRoad=abs(fract(laneRoad+.508+ageRoad*.044)-.5)*laneSize;
        float wornRoad=1.+ageRoad*1.91+distress.b*.12+fines.b*.15;
        float polished=0.;
        if(halfRoad>0.){
          float scuff=clamp(.96+1.45*distress.g+.75*fines.g,.36,1.52);
          wornRoad*=1.-blurRoad*(scuff*(.22*trackRoad+.091*exp(-wheelRoad*wheelRoad*74.))
            +.19*(1.-smoothstep(.005,.033+fwidth(tRoad),seamRoad)));
          float shoulder=1.-smoothstep(.11,.81,edgeRoad+.19*fines.g);
          wornRoad*=1.-.41*shoulder;
          float grit=shoulder*clamp(.47+.94*distress.g+.61*fines.b,0.,1.);
          diffuseColor.rgb+=grit*vec3(.048,.032,.012);
          polished=trackRoad*blurRoad*scuff;
        }
        diffuseColor.rgb*=max(.18,wornRoad);`).replace(
        '#include <lights_lambert_fragment>',`#include <lights_lambert_fragment>
        float lowAngle=1.-clamp(abs(dot(normalize(vViewPosition),normal)),0.,1.);
        float sheen=max(.05,.76+distress.g+fines.g+.43*fines.b);
        totalEmissiveRadiance+=vec3(.010,.014,.021)*pow(lowAngle,5.)*(.55+.95*polished)*sheen*max(.14,wornRoad);`);
    };
  }
  function lineFinish(material) {
    material.customProgramCacheKey=()=>'calgary-striping-v1';
    material.onBeforeCompile=shader=>{
      shader.vertexShader='attribute float band; varying float stripSide;\n'+shader.vertexShader.replace(
        '#include <uv_vertex>','#include <uv_vertex>\nstripSide=band;');
      shader.fragmentShader='varying float stripSide;\n'+shader.fragmentShader.replace(
        '#include <color_fragment>',`#include <color_fragment>
        // Aged markings stay opaque. Worn areas take on aggregate colour
        // and receive the same street lighting and contact shadows.
        float coat=diffuseColor.a;
        vec4 pits=texture2D(map,vMapUv.yx*vec2(.417,-.638)+vec2(.41,.27));
        float scoured=clamp((.82-pits.a)*1.46+(.81-coat)*1.24,-.2,1.);
        float loss=clamp(.13+scoured*.8+.21*smoothstep(.32,.84,scoured),.02,.99);
        float falloff=mix(smoothstep(.63,.996,abs(stripSide)),.18,smoothstep(.45,1.6,fwidth(stripSide)));
        loss+=falloff*clamp(.56+1.43*(.82-coat),0.,1.);
        vec3 chips=vec3(.074,.073,.068)+pits.rgb*.054;
        if(stripSide>-2.)diffuseColor.rgb=mix(diffuseColor.rgb,chips,min(.99,loss));
        diffuseColor.a=1.;`);
    };
  }
  // Broad concrete runoff stays independent of asphalt repair shapes.
  function concreteMask(){
    const ctx=canvas(512,512),im=ctx.createImageData(512,512),random=detailRandom(7771);
    const mask=field(512,512,[[128,64,22],[32,32,16],[8,8,7],[4,4,5]],random);
    for(let i=0;i<mask.length;i++){
      const k=4*i;
      im.data[k]=128+mask[i];
      im.data[k+1]=128+mask[(i+12347)%mask.length]*2;
      im.data[k+2]=128+mask[(i+54352)%mask.length]*2;
      im.data[k+3]=255;
    }
    ctx.putImageData(im,0,0);
    const t=texture(ctx);t.colorSpace=THREE.NoColorSpace;return t;
  }
  function concreteFinish(material,wear) {
    material.customProgramCacheKey=()=>'calgary-concrete-v1';
    material.onBeforeCompile=shader=>{
      shader.uniforms.cgyCastWear={value:wear};
      shader.vertexShader='varying vec2 castUv;\n'+shader.vertexShader.replace(
        '#include <uv_vertex>','#include <uv_vertex>\ncastUv=position.xz*vec2(.069,.132);');
      shader.fragmentShader='uniform sampler2D cgyCastWear; varying vec2 castUv;\n'+shader.fragmentShader.replace(
        '#include <color_fragment>',`#include <color_fragment>
        vec3 surfaceAge=texture2D(cgyCastWear,castUv).rgb-.5;
        float runOff=clamp(-2.65*surfaceAge.g-1.55*surfaceAge.r-.32,0.,.8);
        diffuseColor.rgb*=max(.41,1.+surfaceAge.r*1.04+surfaceAge.b*.16)
          *mix(vec3(1.),vec3(.76,.67,.55),runOff);`);
    };
  }
  function castIron(random) {
    // One atlas for all service lids and catch basins. It remains opaque
    // everywhere except outside the round rim, to avoid transparent sorting.
    const ctx=canvas(512,256);
    const disc=(x,y,r,c)=>{
      ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();
    };
    for(const [r,c] of [[122,'#373737'],[117,'#635b52'],[114,'#968b78'],
      [111,'#4d4641'],[106,'#282521'],[103,'#83796a'],[100,'#524e48']])disc(128,128,r,c);
    for(let y=-7;y<=7;y++)for(let x=-7;x<=7;x++){
      if(x*x+y*y>55)continue;
      const u=128+x*12,v=128+y*12;
      ctx.fillStyle='#272727';ctx.fillRect(u-4,v-3,8,9);
      ctx.fillStyle='#7e7468';ctx.fillRect(u-4,v-4,8,7);
      ctx.fillStyle='#a09483';ctx.fillRect(u-4,v-4,8,1);
    }
    disc(128,128,41,'#888074');disc(128,128,38,'#4c4843');disc(128,128,34,'#736a60');
    disc(128,128,29,'#57514a');
    for(const d of [-1,1]){
      disc(128+d*85,128,9,'#332e29');disc(128+d*85,129,7,'#171715');
      disc(128,128+d*85,8,'#383633');disc(128,127+d*85,5,'#93816c');
    }
    ctx.fillStyle='#231e1b';ctx.fillRect(262,12,244,232);
    ctx.fillStyle='#88796a';ctx.fillRect(265,18,238,218);
    ctx.fillStyle='#554f49';ctx.fillRect(267,24,234,208);
    for(let i=0;i<13;i++)for(const y of [40,138]){
      const x=274+17*i;ctx.fillStyle='#978875';ctx.fillRect(x-1,y-1,13,85);
      ctx.fillStyle='#191916';ctx.fillRect(x,y,11,77);
      ctx.fillStyle='#090b0a';ctx.fillRect(x,y,8,67);
    }
    ctx.globalCompositeOperation='source-atop';
    for(let i=0;i<19000;i++){
      ctx.fillStyle=random()<.5?'rgba(240,216,195,.14)':'rgba(20,11,5,.17)';
      ctx.fillRect(random()*512,random()*256,1.4,1.8);
    }
    const t=texture(ctx,false);t.anisotropy=8;return t;
  }
  function roadNames(roads) {
    const labels = [...new Set(roads.map(r=>r.name).filter(Boolean))];
    const cols=4, rows=Math.max(1,Math.ceil(labels.length/cols));
    const c=canvas(512*cols,112*rows), uv=new Map();
    labels.forEach((name,i)=>{
      const x=i%cols*512, y=Math.floor(i/cols)*112;
      c.fillStyle='#006550'; c.fillRect(x,y,512,112);
      c.lineWidth=5; c.strokeStyle='#f7fbef'; c.strokeRect(x+9,y+9,494,94);
      c.font='bold 65px Arial'; c.textBaseline='middle'; c.textAlign='center';
      c.fillStyle='#f7fbef';
      const title = name.replace(/Avenue/ig,'Ave').replace(/Street/ig,'St').replace(/Trail/ig,'Tr');
      c.fillText(title,x+256,y+59,464);
      const a=(x+3)/c.canvas.width, b=(x+509)/c.canvas.width;
      const l=1-(y+109)/c.canvas.height, h=1-(y+3)/c.canvas.height;
      uv.set(name,[a,l,b,l,b,h,a,h]);
    });
    return {map:texture(c,false), uv};
  }
  window.makeStreets = function makeStreets(scene, roads, ground, district) {
    const group = new THREE.Group();
    group.name='Calgary • streets and transit';
    scene.add(group);
    let seed=617111;
    const rand=()=> (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296;
    const signs=roadNames(roads), buckets=[], palette=new Map();
    const wearMap=resurfacing(detailRandom(1979)),runoffMap=concreteMask();
    function batch(name, options={}, cast=false, light=false, metres=10, wear=null) {
      const material = light ? new THREE.MeshBasicMaterial(options) :
        new THREE.MeshLambertMaterial({side:THREE.DoubleSide,vertexColors:true,...options});
      const banded=name==='Pavement paint';
      if(wear)roadFinish(material,wear);
      if(banded)lineFinish(material);
      if(name==='Paving stones'||name==='Curbs and gutters'&&!options.alphaTest)concreteFinish(material,runoffMap);
      const pos=[], indices=[], colors=[], uvs=[],routing=[],bands=[];
      function add(points, color, uv, road) {
        const k=pos.length/3;
        let c = palette.get(color);
        if(!c) { c = new THREE.Color(color); palette.set(color,c); }
        if(banded){
          const len=q=>(q[0]-points[0][0])**2+(q[2]-points[0][2])**2;
          if(c.r<.38)for(let i=0;i<points.length;i++)bands.push(-3);
          else if(points.length===3)bands.push(-1,1,0);
          else if(len(points[1])<len(points[3]))bands.push(-1,1,1,-1);
          else bands.push(-1,-1,1,1);
        }
        for(let i=0; i<points.length; i++) {
          const p=points[i];
          pos.push(...p);
          if(!light) colors.push(c.r,c.g,c.b);
          if(options.map) {
            if(uv) uvs.push(uv[i*2],uv[i*2+1]);
            else uvs.push(p[0]/metres,p[2]/metres);
          }
          if(wear) {
            if(road)routing.push(i<2?road[0]:road[1],i===1||i===2?road[2]:-road[2],road[2],road[3]);
            else routing.push(p[0],p[2],0,1);
          }
        }
        indices.push(k,k+1,k+2);
        if (points.length === 4) indices.push(k,k+2,k+3);
      }
      buckets.push(()=>{
        if(!pos.length) { material.dispose(); return; }
        const g = new THREE.BufferGeometry();
        g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
        if(colors.length) g.setAttribute('color',new THREE.Float32BufferAttribute(colors,3));
        if(uvs.length) g.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
        if(wear)g.setAttribute('roadway',new THREE.Float32BufferAttribute(routing,4));
        if(banded)g.setAttribute('band',new THREE.Float32BufferAttribute(bands,1));
        g.setIndex(indices);
        if(!light) g.computeVertexNormals();
        g.computeBoundingSphere();
        const m = new THREE.Mesh(g,material);
        m.name=name; m.receiveShadow=!light; m.castShadow=cast;
        group.add(m);
        pos.length=indices.length=colors.length=uvs.length=routing.length=bands.length=0;
      });
      return add;
    }
    const asphalt=batch('Asphalt',{map:pavement(rand,'asphalt')},false,false,4.3,wearMap);
    const paving=batch('Paving stones',{map:pavement(rand,'slab')},false,false,7.32);
    const curb=batch('Curbs and gutters',{map:pavement(rand,'curb')},false,false,4.9);
    const detail=batch('Ironwork and street lighting',{},true);
    const structure=batch('Centre Street Bridge and rail viaducts',{},true);
    const paint=batch('Pavement paint',{map:pavement(rand,'paint'),polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2},false,false,3.1);
    const ironwork=batch('Curbs and gutters',{map:castIron(rand),alphaTest:.38,
      polygonOffset:true,polygonOffsetFactor:-1.1,polygonOffsetUnits:-3});
    const blades=batch('Street names',{map:signs.map,side:THREE.FrontSide},false,true);
    const glow=batch('Luminaires',{color:0xfff4d6,side:THREE.DoubleSide},false,true);
    const tint=batch('Platform glass',{color:0x99c9d1,transparent:true,opacity:.48,depthWrite:false});
    // Each local segment has s metres along the street and t to its right.
    function frame(a,b) {
      const [x,z]=unit(a,b);
      function fn(s,t,y) {
        const X=a[0]+x*s-z*t, Z=a[1]+z*s+x*t;
        return [X,ground(X,Z)+y,Z];
      }
      return Object.assign(fn,{x,z});
    }
    function strip(put,p,s0,s1,t0,t1,h,c,scale) {
      if(s1<=s0 || t1===t0) return;
      const uv=put===curb?[s0/6.4,0,s0/6.4,1,s1/6.4,1,s1/6.4,0]:
        scale && [s0/scale,t0/scale,s0/scale,t1/scale,s1/scale,t1/scale,s1/scale,t0/scale];
      put([p(s0,t0,h),p(s0,t1,h),p(s1,t1,h),p(s1,t0,h)],c,uv);
    }
    function side(put,p,a,b,t,h0,h1,col) {
      put([p(a,t,h0),p(b,t,h0),p(b,t,h1),p(a,t,h1)],col,put===curb?[a/6.4,0,b/6.4,0,b/6.4,1,a/6.4,1]:null);
    }
    function block(put,p,a,b,l,r,low,high,c,base) {
      const f=(s,t)=>base===undefined?p(s,t,low):atY(p(s,t,low),base+low);
      const A=f(a,l),B=f(a,r),C=f(b,r),D=f(b,l);
      const H=high-low, E=up(A,H),F=up(B,H),G=up(C,H),I=up(D,H);
      put([E,F,G,I],c); put([A,E,I,D],c); put([B,C,G,F],c);
      put([A,B,F,E],c); put([D,I,G,C],c);
      if(low>.24) put([A,D,C,B],c);
    }
    function post(p,s,t,r,y0,y1,c,put=detail) {
      block(put,p,s-r,s+r,t-r,t+r,y0,y1,c,p(s,t,0)[1]);
    }
    function solidPole([x,y,z],width){
      if(window.FuelService?.driveway(x,z,.7)||window.FuelService?.find(x,z,1))return false;
      if(!district)return true;
      for(const l of district.lines){
        if(l.r.kind!=='road'&&l.r.kind!=='bridge')continue;
        const d=(x-l.x)*l.dx+(z-l.z)*l.dz;
        if(d>=-1&&d<=l.len+1&&Math.abs((z-l.z)*l.dx-(x-l.x)*l.dz)<l.r.width*.5+.25)return false;
      }
      if(district.parkingPolygons?.some(p=>p.apron&&CG.inside(x,z,p.apron)))return false;
      district.obstacles.push({kind:'pole',x,z,w:width,d:width,yaw:0});
      return true;
    }
    // Lathed street fittings. Keep the axis plumb on the sloping approach.
    function turning(put,p,s,t,profile,col,steps=8){
      const [x,y,z]=p(s,t,0);
      let prev;
      for(const [h,r] of profile){
        const next=[];
        for(let i=0;i<steps;i++){
          const theta=i*TAU/steps;
          next.push([x+r*Math.cos(theta),y+h,z+r*Math.sin(theta)]);
        }
        if(prev)for(let i=0;i<steps;i++){
          const j=(i+1)%steps;
          put([prev[i],next[i],next[j],prev[j]],col);
        }
        prev=next;
      }
    }
    function bridgeLamp(p,s,t) {
      // Street-side shepherd's crook with a slender luminaire, seen from
      // the north approach. Smaller ornamental lights stay on the portals.
      const iron=0x414643,d=Math.sign(t),base=p(s,t,0)[1];
      const v=(x,z,h)=>atY(p(s+x,t-d*z,0),base+h);
      turning(detail,p,s,t,[[TOP,.202],[.31,.202],[.32,.157],[.49,.142],[.56,.115],[6.48,.073]],iron);
      turning(detail,p,s,t,[[.44,.159],[.478,.159],[.50,.141]],0x848881);
      turning(detail,p,s,t,[[1.11,.124],[1.154,.124]],0x888f88);
      const path=[[0,6.46],[.033,7.01],[.12,7.62],[.29,8.23],[.55,8.81],[.92,9.26],[1.43,9.58],[2,9.74],[2.54,9.79],[3.05,9.79]];
      let last;
      for(let i=0;i<path.length;i++){
        let [z,h]=path[i],[az,ah]=path[Math.max(0,i-1)],[bz,bh]=path[Math.min(path.length-1,i+1)];
        const r=.074-.0035*i,len=Math.hypot(bz-az,bh-ah),u=r*(bh-ah)/len,w=r*(az-bz)/len;
        const ring=Array.from({length:8},(_,j)=>v(r*Math.sin(j*PI/4),z-u*Math.cos(j*PI/4),h-w*Math.cos(j*PI/4)));
        if(last)for(let j=0;j<8;j++)detail([last[j],ring[j],ring[(j+1)%8],last[(j+1)%8]],iron);
        last=ring;
      }
      // Thin, slightly tapered cobra-head shell. Daylight does not need a glowing panel.
      const head=[[2.81,.068,9.757,9.832],[3.03,.177,9.68,9.87],[3.48,.194,9.68,9.855],[3.75,.132,9.69,9.786],[3.8,.072,9.718,9.742]];
      last=null;
      for(const [z,r,lo,hi] of head) {
        const ring=[v(-r*.83,z,lo),v(r*.83,z,lo),v(r,z,(lo+hi)/2),v(.71*r,z,hi),v(-.71*r,z,hi),v(-r,z,(lo+hi)/2)];
        if(last)for(let j=0;j<6;j++)detail([last[j],ring[j],ring[(j+1)%6],last[(j+1)%6]],j===0?0xbcbfb8:iron);
        last=ring;
      }
    }
    function lamp(p,s,t,walk,bridge) {
      if(!solidPole(p(s,t,0),.28))return;
      if(bridge)return bridgeLamp(p,s,t);
      const h=walk?5.4:9.2, d=Math.sign(t), y=p(s,t,0)[1], end=t-d*(walk?.7:2.65);
      const dark=walk?0x39413f:iron;
      post(p,s,t,.17,TOP,.6,dark); post(p,s,t,.09,.6,h,dark);
      const l=Math.min(t,end), r=Math.max(t,end);
      block(detail,p,s-.055,s+.055,l-.08,r+.08,h-.17,h-.055,dark,y);
      block(detail,p,s-.215,s+.215,end-.48,end+.48,h-.28,h,dark,y);
      const q=(a,b,c)=>atY(p(a,b,c),y+c);
      strip(glow,q,s-.18,s+.18,end-.43,end+.43,h-.285,white);
      if(walk) {
        block(detail,p,s-.05,s+.05,l-.1,r+.1,h-1,h-.93,iron,y);
        block(detail,p,s-.022,s+.022,l+.05,r-.05,h-2.4,h-1,rand()>.5?0xb05139:0xad6644,y);
      }
    }
    function namePost(node,arm,s,t) {
      const p=arm.p, y=p(s,t,0)[1], origin=p(s,t,0);
      if(!solidPole(origin,.13))return;
      post(p,s,t,.056,TOP,4.26,zinc);
      const seen=new Set();
      const k=node.arms.indexOf(arm);
      for (let i=0;i<node.arms.length;i++) {
        const a=node.arms[(k+i)%node.arms.length];
        const name=a.e.road.name;
        if(!name || !signs.uv.has(name) || seen.size===2) continue;
        // One blade per street direction. Keep paired road names readable
        // from both approaches by changing face winding rather than mirroring.
        if([...seen].some(n=>Math.abs(n.p.x*a.p.x+n.p.z*a.p.z)>.8)) continue;
        seen.add(a);
        const h=4.66-seen.size*.57;
        const vo=(x,z,h)=>[origin[0]+x*a.p.x-z*a.p.z,y+h,origin[2]+x*a.p.z+z*a.p.x];
        const w=clamp(name.length*.084,.92,1.35);
        for(const d of [-1,1]) {
          const face=(x,H)=>vo(x*d,d*.058,H);
          blades([face(-w,h-.25),face(w,h-.25),face(w,h+.25),face(-w,h+.25)],white,signs.uv.get(name));
        }
        if(a.e.road.oneway && a.e.road.kind==='road') {
          const v=(i,j)=>vo(i*(a.rev?-1:1),.061,j+2.86);
          const A=v(-.54,-.18),B=v(.54,-.18),C=v(.54,.18),D=v(-.54,.18);
          detail([A,B,C,D],black);
          for(const f of [-1,1]) {
            const V=(i,j)=>vo(i*(a.rev?-1:1),.061+f*.008,j+2.86);
            detail([V(-.42,-.056),V(.16,-.056),V(.16,.056),V(-.42,.056)],white);
            detail([V(.14,-.135),V(.45,0),V(.14,.135)],white);
          }
        }
      }
    }
    const nodes=new Map(), edges=[], freight=[];
    function junction(pt) {
      const key=pt[0].toFixed(3)+' '+pt[1].toFixed(3);
      if(!nodes.has(key)) nodes.set(key,{pt,arms:[]});
      return nodes.get(key);
    }
    for (const road of roads) {
      for(let i=1; i<road.points.length;i++) {
        const a=road.points[i-1], b=road.points[i];
        const len=Math.hypot(a[0]-b[0],a[1]-b[1]);
        if(len<.1) continue;
        const e={road,len,h:road.width*.5,a,b,p:frame(a,b)};
        if (road.kind==='rail') {freight.push(e); continue;}
        const arm=(rev,point,p)=> {
          const node=junction(point), v={node,p,e,rev,angle:Math.atan2(p.z,p.x)};
          node.arms.push(v); return v;
        };
        e.start=arm(false,a,e.p); e.end=arm(true,b,frame(b,a)); edges.push(e);
      }
    }
    // Trim each edge once. Fill a single fan between the curb arcs, keeping
    // paint out of junctions and carrying sidewalks around the four corners.
    for(const n of nodes.values()) {
      const arms=n.arms.sort((a,b)=>a.angle-b.angle);
      const k=arms.length, maxH=Math.max(...arms.map(a=>a.e.h));
      const short=Math.min(...arms.map(a=>a.e.len));
      const reach=k===1 ? 0 : Math.min(short*.32, k===2?5.2:maxH+5.1);
      for(const a of arms) a.trim=reach;
      if(k===1) continue;
      const center=[n.pt[0],ground(...n.pt)+FL,n.pt[1]];
      // Cross-street names on the far-side mast, facing each incoming lane.
      if(k>2)for(const {p,e,rev} of arms){
        const r=e.road;
        if((r.oneway&&!rev)||!['bridge','road'].includes(r.kind))continue;
        const transverse=arms.filter(o=>Math.abs(p.x*o.p.z-p.z*o.p.x)>.55);
        if(!transverse.length)continue;
        const right=transverse.find(o=>o.p.x*p.z-o.p.z*p.x>0)||transverse[0];
        const label=right.e.road.name;if(!signs.uv.has(label)||!['road','bridge'].includes(right.e.road.kind))continue;
        const offset=r.oneway?.01:r.width*.219,pole=e.h+1.25;
        const d=Math.max(4.5,...transverse.map(o=>o.e.h+1.25));
        const y=p(-d,-pole,0)[1]+.22,mid=(offset+pole+.75)*.5;
        const w=Math.min(1.76,(pole-offset-1.1)*.5);
        if(w<.95)continue;
        const face=(u,h)=>atY(p(-d+.105,-mid-u,0),y+h);
        blades([face(-w,5.48),face(w,5.48),face(w,6.2),face(-w,6.2)],white,signs.uv.get(label));
        block(detail,p,-d-.036,-d+.062,-mid-w,-mid+w,5.47,6.22,iron,y);
      }
      for(let i=0; i<k; i++) {
        const a=arms[i], b=arms[(i+1)%k], delta=(b.angle-a.angle+TAU)%TAU, ca=Math.cos(delta), sa=Math.sin(delta);
        const begin=a.p(reach,-a.e.h,FL), end=a.p(reach,a.e.h,FL);
        asphalt([center,end,begin],0xffffff);
        function corner(w,t) {
          const A=a.p(reach,a.e.h+w,TOP), B=b.p(reach,-b.e.h-w,TOP);
          // The corner outside a straight-through T connection has a single
          // shared side. Its midpoint needs no tangent intersection.
          const cut= Math.abs(sa)<.12 ? 0 : (b.e.h+w+(a.e.h+w)*ca)/sa;
          const handle=Math.abs(sa)<.12?mix(A,B,.5):a.p(clamp(cut,-reach*.79,reach-.1),a.e.h+w,TOP);
          const q=mix(mix(A,handle,t),mix(handle,B,t),t);
          q[1]=ground(q[0],q[2])+TOP;
          return q;
        }
        const steps=Math.abs(delta-PI)<.07?2:6;
        let last=corner(0,0), far=corner(WALK,0);
        for(let j=1;j<=steps;j++) {
          const near=corner(0,j/steps), outer=corner(WALK,j/steps);
          const one=up(last,FL-TOP), two=up(near,FL-TOP);
          asphalt([center,two,one],0xffffff);
          curb([one,two,near,last],edge);
          paving([last,near,outer,far],0xf5f5f4);
          last=near; far=outer;
        }
        if(k>=3 && i%2===0 && delta>1.12 && delta<2.03 && reach>maxH+1) {
          const pos=(b.e.h+a.e.h*ca)/sa;
          namePost(n,a,pos+2.52,a.e.h+.73);
        }
      }
    }
    function arrow(p,s,t,d) {
      const pt=(a,b)=>p(s+d*a,t+d*b,FL+.018);
      paint([pt(-2,-.1),pt(-2,.1),pt(.45,.1),pt(.45,-.1)],white);
      paint([pt(.42,-.53),pt(.42,.53),pt(1.97,0)],white);
    }
    function crosswalk(arm, length) {
      const {p,e,trim,node}=arm;
      if(node.arms.length<3 || length<15 || e.road.kind==='walk') return;
      const h=e.h;
      const through=node.arms.filter(a=>a.e.road.kind==='road'||a.e.road.kind==='bridge');
      const margin=Math.max(h,...through.map(a=>a.e.h));
      const crossing=Math.max(3,...node.arms.filter(a=>Math.abs(a.p.x*p.x+a.p.z*p.z)<.71).map(a=>a.e.h));
      const q=Math.min(trim+.3,crossing+.41);
      const one=e.road.oneway;
      const l=-h+.27, r=one?h-.27:-.12;
      for(const s of [q,q+2.75]) strip(paint,p,s,s+.17,-h+.08,h-.08,FL+.017,white);
      if(e.road.kind==='lrt') return;
      if(!one || arm.rev) {
        strip(paint,p,margin+3.86,margin+4.25,l,r,FL+.019,white);
        const N=Math.max(1,e.road.lanes||2);
        const lanes=one?N:Math.max(1,Math.floor(N*.5));
        if(length>35) for(let j=0;j<lanes;j++) arrow(p,q+11,-h+2*h/N*(j+.5),-1);
      }
    }
    function street(e) {
      const {p,road,h}=e, a=e.start.trim, b=e.len-e.end.trim;
      const walk=road.kind==='walk', lrt=road.kind==='lrt', bridge=road.kind==='bridge';
      const N=Math.ceil((b-a)/5.5),station=(e.a[0]*.734+e.a[1]*.317)%40;
      const lanes=clamp(road.lanes||2,1,6),width=2*h/lanes;
      const fixtureRand=detailRandom((e.a[0]*104729+e.a[1]*9703)|0);
      // Re-sampling the height field at the centre of a wide strip can
      // lift or bury its paint. Interpolate the actual two deck triangles
      // and trim the overlays at the same grade breaks as the road.
      const deck=[];
      function onRoad(s,t,level) {
        const q=p(s,t,level);
        if(s<a||s>b||!deck.length)return q;
        const u=(s-a)*N/(b-a),k=clamp(Math.floor(u),0,deck.length-1);
        const f=u-k,g=(t+h)/(2*h),[A,B,C,D]=deck[k];
        q[1]=level-FL+(f>g?(1-f)*A+g*C+(f-g)*D:(1-g)*A+(g-f)*B+f*C);
        return q;
      }
      function marking(first,last,l,r,col) {
        let from=first,k=1+Math.floor((from-a)*N/(b-a));
        while(from<last-.001) {
          const to=Math.min(last,a+(b-a)*k++/N);
          strip(paint,onRoad,from,to,l,r,FL+.006,col);
          from=to;
        }
      }
      for(let i=0;i<N;i++) {
        const s=a+(b-a)*i/N, t=a+(b-a)*(i+1)/N;
        if(walk||lrt)strip(paving,p,s,t,-h,h,FL,walk?0xe9ab8d:0xc3bbb3,walk?3.1:9.5);
        else {
          const face=[p(s,-h,FL),p(s,h,FL),p(t,h,FL),p(t,-h,FL)];
          deck.push(face.map(v=>v[1]));
          asphalt(face,0xffffff,null,[station+s,station+t,h,width]);
        }
        for(const d of [-1,1]) {
          strip(curb,p,s,t,d*(h-.23),d*h,FL+.008,0x9d9a90);
          side(curb,p,s,t,d*h,FL,TOP,0xaaa79f);
          side(curb,p,s,t,d*(h+WALK),-.04,TOP,0x979693);
          strip(curb,p,s,t,d*h,d*(h+.24),TOP,edge);
          strip(paving,p,s,t,d*(h+.24),d*(h+WALK),TOP,0xfaf9f4,7.32);
          if(!walk&&!lrt&&!bridge)strip(paint,onRoad,s,t,d*(h-.43),d*(h-.31),FL+.006,0xcfd0c8);
          if(walk) {
            strip(paving,p,s,t,d*(h-1.48),d*(h-.99),FL+.008,0xffe4ba,3);
          }
        }
      }
      if(!walk&&!lrt) {
        if(!bridge&&b-a>14){
          // Approximate spacing; these are not surveyed underground assets.
          // Keep lids out of crosswalks, painted arrows and curbs.
          const spacing=(b-a)/N;
          const inlets=Math.ceil((b-a)/62);
          for(let j=0;j<inlets;j++)for(const d of [-1,1]){
            const loc=(j+(d>0?.76:.21))*N/inlets;
            const u=a+(Math.floor(loc)+.5)*spacing;
            const inner=d*(h-.279),outer=d*(h-.007);
            const drain=(x,t)=>p(u+x,t,FL+.013);
            ironwork([drain(-.44,inner),drain(-.44,outer),drain(.44,outer),drain(.44,inner)],
              0xffffff,[.51,.05,.51,.95,.99,.95,.99,.05]);
            side(curb,p,u-.405,u+.405,d*(h-.003),FL+.016,TOP-.024,0x34312d);
          }
          const lids=Math.floor((b-a+3)/45);
          for(let j=0;j<lids;j++){
            const lane=Math.floor(fixtureRand()*lanes),bias=fixtureRand()<.5?1:-1;
            const k=clamp(Math.floor((j+.36+fixtureRand()*.39)*N/lids),2,N-3);
            const u=a+(k+.5)*spacing,v=-h+(lane+.5)*width+.56*bias;
            const lid=(x,z)=>onRoad(u+x,v+z,FL+.006);
            ironwork([lid(-.428,-.428),lid(-.428,.428),lid(.428,.428),lid(.428,-.428)],
              0xffffff,[.002,.005,.002,.995,.498,.995,.498,.005]);
          }
        }
        for(let i=1;i<lanes;i++) {
          const center=!road.oneway && i===Math.floor(lanes/2);
          const t=-h+i*2*h/lanes;
          if(bridge){
            // Two reversible middle lanes. Keep the lane-control gantry as
            // a separate object. This visual treatment does not change AI.
            for(let s=a+1.5;s<b-1.4;s+=8.9)for(const d of [-1,1])
              marking(s,Math.min(s+3,b-1.4),t+d*.05,t+d*.15,amber);
          }else if(center) {
            for(const d of [-1,1])marking(a,b,t+d*.07,t+d*.185,amber);
          } else {
            for(let s=a+1.5;s<b-1.4;s+=8.9)marking(s,Math.min(s+3.15,b-1.4),t-.064,t+.064,white);
          }
        }
        crosswalk(e.start,b-a); crosswalk(e.end,b-a);
      }
      const count=Math.floor((b-a)/(walk?20:34));
      for(let j=0;j<count;j++) {
        const s=a+(j+.5)*(b-a)/count;
        const d=j%2===0?1:-1;
        if(!lrt) {
          lamp(p,s,d*(h+.68),walk,bridge);
          if(walk||bridge) lamp(p,s,-d*(h+.68),walk,bridge);
        }
        if(walk) {
          for(const sign of [-1,1]) {
            const u=sign*(h-.74), r=s+4;
            block(detail,p,r-1.15,r+1.15,u-.29,u+.29,.45,.55,0x90583b);
            for(const v of [r-.92,r+.92]) post(p,v,u,.12,FL,.46,black);
          }
        }
      }
      if(walk && b-a>10) for(const s of [a+2,b-2]) {
        for(let x=-h+1;x<h;x+=2.4) {
          post(p,s,x,.095,FL,1,black); post(p,s,x,.11,.85,.92,0xe6ded0);
        }
      }
    }
    edges.forEach(street);
    function lrt(e) {
      const {p,len,h}=e, a=e.start.trim+6, b=len-e.end.trim-6;
      // Rails continue flush across the intersections, without a second slab.
      for(let s=0;s<len;s+=6) {
        const end=Math.min(s+6,len);
        for(const t of [-2.07,2.07]) {
          for(const v of [t-.7175,t+.7175]) {
            strip(paint,p,s,end,v-.105,v+.105,FL+.023,0x56504c);
            strip(paint,p,s,end,v-.047,v+.047,FL+.034,0xa1a8ac);
          }
          side(detail,p,s,end,t,5.77,5.797,black);
        }
      }
      const count=Math.floor((b-a)/29);
      for(let i=0;i<count;i++) {
        const s=a+(i+.5)*(b-a)/count;
        for(const d of [-1,1]) post(p,s,d*(h+.51),.095,TOP,6.48,iron);
        block(detail,p,s-.045,s+.045,-h-.6,h+.6,6.2,6.33,iron);
        for(const t of [-2.07,2.07]) post(p,s,t,.035,5.76,6.22,black);
      }
      // Only the platform sides are raised, leaving the standard sidewalk
      // corridor independent of the centre-running trains.
      const targets=[[-734,-1],[-440,1],[-126,-1],[92,1],[370,-1],[647,1]];
      const target=targets.find(([x])=>x>=Math.min(e.a[0],e.b[0]) && x<Math.max(e.a[0],e.b[0]));
      if (!target || b-a<56) return;
      const d=target[1], m=(a+b)/2, span=Math.min((b-a)/2,48);
      const box=(s1,s2,t1,t2,lo,hi,c)=>block(detail,p,s1,s2,d*t1,d*t2,lo,hi,c);
      box(m-span,m+span,3.59,h+.23,FL,.89,0xc6c6bb);
      strip(paint,p,m-span,m+span,d*3.67,d*3.93,.904,amber);
      for(let j=-2;j<=2;j++) {
        const s=m+j*9;
        post(p,s,d*(h-.35),.115,.86,4.65,zinc);
        box(s-4.46,s+4.46,3.38,h+.45,4.39,4.56,0xb4bdc0);
        box(s-4.5,s+4.5,3.31,3.41,4.18,4.55,0xa52a26);
        side(tint,p,s-3.95,s+3.95,d*(h-.4),1.12,4.34,0x7fb9c6);
        box(s-2,s+2,h-.89,h-.41,1.3,1.44,0x595b61);
        for(const v of [-1.74,1.74]) post(p,s+v,d*(h-.62),.085,.86,1.4,black);
      }
    }
    edges.filter(e=>e.road.kind==='lrt').forEach(lrt);
    // The CPR corridor is represented as a raised, walled embankment.
    // Calculate the free openings from the supplied street graph so a support
    // cannot end up across a traffic lane, even when a street moves.
    for(const {p,len,h,a} of freight) {
      const cuts=[];
      for(const e of edges) {
        const x=e.a[0]-a[0], z=e.a[1]-a[1], cross=p.x*e.p.z-p.z*e.p.x;
        if(Math.abs(cross)<.24) continue;
        const along=(x*e.p.z-z*e.p.x)/cross, t=(x*p.z-z*p.x)/cross;
        if(t<-.2||t>e.len+.2||along<0||along>len) continue;
        const margin=(e.h+WALK+.9)/Math.abs(cross);
        cuts.push([along-margin,along+margin]);
      }
      cuts.sort((a,b)=>a[0]-b[0]);
      let last=0;
      for(const [start,end] of [...cuts,[len,len]]) {
        for(let s=last; s<start-.02; s+=14) {
          const v=Math.min(s+14,start);
          block(structure,p,s,v,-h+.35,h-.35,-.65,4.61,0x9d988a);
        }
        last=Math.max(last,end);
      }
      for(let s=0;s<len;s+=10) {
        const b=Math.min(len,s+10);
        block(structure,p,s,b,-h,h,4.55,5.21,0x858587);
        strip(asphalt,p,s,b,-h+.31,h-.31,5.23,0xe0d9bb,5);
        for(const d of [-1,1]) {
          block(structure,p,s,b,d*(h-.31),d*h,5.2,5.64,0x9a9994);
          for(const t of [d*2.66-.7175,d*2.66+.7175]) {
            block(structure,p,s,b,t-.058,t+.058,5.31,5.5,0x868584);
          }
        }
      }
      for(let s=.34;s<len;s+=.79) for(const t of [-2.66,2.66]) {
        strip(curb,p,s-.13,s+.13,t-1.28,t+1.28,5.32,0x504034);
      }
    }
    // Four reclining lions, reduced to their sandstone silhouettes. Their
    // forepaws point away from the bridge at the two pairs of entrances.
    function lion(p,s,t,dir,put) {
      const [X,y,Z]=p(s,t,5.07),warm=0xdad2c4,mane=0xcac3b6;
      const point=(x,z,h)=>[X+dir*x*p.x-z*p.z,y+h,Z+dir*x*p.z+z*p.x];
      function oval(x,z,h,a,b,c,col) {
        const vn=(i,j)=>{
          const u=i*TAU/8,v=(j/4-.5)*PI;
          return point(x+a*Math.cos(v)*Math.cos(u),z+b*Math.cos(v)*Math.sin(u),h+c*Math.sin(v));
        };
        for(let i=0;i<8;i++) for(let j=0;j<4;j++){
          const f=[vn(i,j),vn(i+1,j),vn(i+1,j+1),vn(i,j+1)];
          if(!j) f.splice(0,1);
          if(j===3) f.pop();
          put(f,col);
        }
      }
      oval(-.32,0,.42,1.02,.47,.44,warm);
      oval(.41,0,.74,.49,.56,.77,mane);
      for(const d of [-1,1]) {
        oval(-.88,d*.25,.33,.47,.34,.36,warm);
        oval(.87,d*.31,.16,.64,.17,.19,warm);
        oval(1.35,d*.31,.13,.24,.2,.15,0xe3ddce);
        oval(.52,d*.32,1.36,.13,.13,.17,mane);
        oval(.74,d*.295,1.03,.19,.17,.29,0xd2cbbd);
        if(window.makeHeritage)continue; // The detailed relief supplies the eyes and mane.
        for(let i=0;i<5;i++){
          const x=.11+i*.146;
          oval(x,d*(.436+.043*Math.sin(.72*i)),.87+.08*Math.cos(i),.14,.098,.35,mane);
        }
        oval(.91,d*.19,1.26,.113,.115,.073,warm);
        oval(.989,d*.146,1.19,.042,.058,.031,0x817d74);
      }
      oval(.73,0,1.13,.34,.36,.36,0xddd6ca);
      oval(1,0,1.03,.22,.23,.17,warm);
      oval(1.15,0,1.11,.095,.125,.08,0xa59e91);
    }
    // Heritage details follow the Alberta Register of Historic Places,
    // Centre Street Bridge (4664-0010). Dimensions follow the playable alignment.
    function bridge(road) {
      const a=road.points[0], b=road.points.at(-1), p=frame(a,b);
      const length=Math.hypot(a[0]-b[0],a[1]-b[1]);
      const lower=road.id==='centre-bridge'&&window.CityLower;
      const half=road.width/2+WALK, southPavilion=Math.min(length*.28,100), northPavilion=length-Math.min(length*.12,38);
      // The original southern pier intercepted the turning lane on Riverfront
      // Ave. The masonry bearings and the ornamental roofline are independent.
      const start=lower?lower.bearings[0]:southPavilion,stop=lower?lower.bearings[4]:northPavilion;
      const n=4,span=(stop-start)/n;
      const chalk=0xe1dbd0,stone=0xd4cfc3,patina=0xb8b5ad,shadow=0x938f85;
      const c=canvas(256,256),img=c.createImageData(256,256);
      let state=1916;
      const noise=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
      // Mineral streaks, runoff and small dark inclusions in the cast faces.
      for(let x=0;x<256;x++){
        const mark=5*Math.cos(TAU*x/16)+2*Math.cos(TAU*x/4)+noise()*8;
        for(let y=0;y<256;y++){
          const u=TAU*x/256,v=TAU*y/256,k=(y*256+x)*4;
          const stain=mark*(.5+.5*Math.cos(v+Math.sin(u*6)))+3*Math.sin(u*5+v*4);
          const lum=247+(noise()+noise()-1)*24-stain-(noise()<.013?noise()*64:0);
          img.data.set([lum,lum,lum-1,255],k);
        }
      }
      c.putImageData(img,0,0);
      const concrete=batch('Centre Street Bridge · cast concrete',{map:texture(c)},true);
      function cast(face,col){
        // Choose a projection per face so vertical mouldings retain the same
        // grain size as the horizontal pavement and slopes.
        const A=face[0],B=face[1],C=face[2],x=B[0]-A[0],y=B[1]-A[1],z=B[2]-A[2];
        const nx=Math.abs(y*(C[2]-A[2])-z*(C[1]-A[1]));
        const ny=Math.abs(z*(C[0]-A[0])-x*(C[2]-A[2]));
        const nz=Math.abs(x*(C[1]-A[1])-y*(C[0]-A[0]));
        const u=nx>nz?2:0,v=ny>Math.max(nx,nz)?(u===0?2:0):1,uv=[];
        for(const q of face)uv.push(q[u]/3.3,q[v]/3.3);
        concrete(face,col,uv);
      }
      // Turned balusters share geometry, material and one draw call.
      const stems=[];
      function balustrade(s0,s1,t){
        const r=(l,b,top,col)=>block(cast,p,s0,s1,t-l,t+l,b,top,col);
        r(.208,-.14,.35,patina);
        r(.222,.35,.432,stone);
        r(.163,.432,.478,shadow);
        r(.162,1.191,1.252,shadow);
        r(.204,1.252,1.37,stone);
        r(.221,1.37,1.438,chalk);
        const count=Math.round((s1-s0-.49)/.49);
        for(let j=0;j<count;j++)stems.push(p(s0+.245+(s1-s0-.49)*(j+.5)/count,t,.467));
        for(const [lo,hi,width,col] of [[.37,.55,.32,stone],[.55,1.25,.267,stone],
             [1.25,1.32,.286,patina],[1.32,1.475,.315,stone],[1.475,1.535,.34,chalk]]){
          post(p,s0,t,width,lo,hi,col,cast);
        }
        for(const side of [-1,1]){
          sidePanel(s0,t+side*.269,.17,.65,1.15,side);
        }
      }
      function sidePanel(s,t,r,y0,y1,d){
        const v=(x,y,bias=0)=>atY(p(s+x,t+d*bias,0),p(s,t,0)[1]+y);
        cast([v(-r,y0),v(r,y0),v(r,y1),v(-r,y1)],patina);
        cast([v(-r,y0),v(-r,y1),v(-r+.03,y1-.03,.012),v(-r+.03,y0+.03,.012)],shadow);
        cast([v(-r,y1),v(r,y1),v(r-.03,y1-.03,.012),v(-r+.03,y1-.03,.012)],shadow);
        cast([v(-r,y0),v(r,y0),v(r-.03,y0+.03,.012),v(-r+.03,y0+.03,.012)],chalk);
      }
      // On the upper deck pedestrians are behind a second, much closer
      // barrier. The black handrail here is not the outside balustrade.
      // Profile estimated from the roadway view and the footway at the lions:
      // travelalberta.com (9cd79af3d1c68e61bac86cf1a3ec3ea027659130)
      // calgaryhomes.ca/uploads/agent-1/centre-street-bridge-in-chinatown.jpg
      const curbLine=road.width/2,from=16,to=length-4;
      function divider(d){
        const pick=(s,t,y)=>p(s,d*(curbLine+t),y);
        const panels=Math.ceil((to-from)/4.72),run=(to-from)/panels;
        const metal=0x363c3c;
        // The section is wider at its dirty toe, with two slopes on the
        // road side and a small bevel at the top of the concrete.
        const profile=[[.012,.208],[.012,.306],[.141,.49],[.188,.925],
          [.207,.946],[.441,.946],[.46,.925],[.493,.208]];
        const tones=[0xb6b4ad,0xb0afaa,0xbab9b3,0xb9b7b0,0xc1bfb8];
        for(let i=0;i<panels;i++){
          const a=from+i*run,b=a+run;
          const tint=tones[Math.floor(noise()*tones.length)];
          const palette=[0x7e7b75,0x9f9d98,tint,0xcbc8bf,0xc5c3bc,0xbebcb7,0xb1ada5];
          function profileAt(s){return profile.map(([u,v])=>pick(s,u,v));}
          const A=profileAt(a),B=profileAt(b-.024),C=profileAt(b);
          for(let k=0;k<A.length-1;k++){
            cast([A[k],A[k+1],B[k+1],B[k]],palette[k]);
            cast([B[k],B[k+1],C[k+1],C[k]],0x746f67);
          }
          for(const P of [!i&&A,i===panels-1&&C])if(P){
            for(let k=0;k<4;k++)cast([P[k],P[k+1],P[7]],tint);
            cast([P[4],P[5],P[6],P[7]],tint);
          }
          // Openings in the skirt, expansion seals and the shadow of the toe.
          if(i%2===0)cast([pick(b-.42,.007,.222),pick(b-.09,.007,.222),
            pick(b-.09,.007,.297),pick(b-.42,.007,.297)],0x46423a);
          strip(cast,p,a,b,d*(curbLine-.06),d*(curbLine+.009),.132,0x686867);
          const rail=(lo,hi,t,w,low,high,color)=>
             block(detail,p,lo,hi,d*(curbLine+t-w/2),d*(curbLine+t+w/2),low,high,color);
          rail(a,b,.316,.102,1.195,1.278,metal);
          rail(a,b,.316,.091,1.278,1.292,0x737977);
          for(const j of [0,1]){
            const mid=a+.12+j*run*.5;
            rail(mid-.053,mid+.053,.316,.101,.952,1.195,metal);
            rail(mid-.107,mid+.107,.316,.179,.942,.972,0x575e59);
          }
        }
        if(district){
          const [x,_,z]=pick((to+from)*.5,.25,0);
          district.obstacles.push({x,z,w:.478,d:to-from,yaw:Math.atan2(-p.x,-p.z),kind:'barrier'});
        }
      }
      if(to>from)for(const d of [-1,1])divider(d);
      // Steel expansion seals cross all four lanes at the ends of the span.
      for(const s of [start,stop]){
        for(const [a,b,col] of [[-.14,-.071,0x474744],[-.071,-.051,0x8d9091],[-.051,.051,0x252621],
           [.051,.071,0x858988],[.071,.14,0x50504d]])strip(cast,p,s+a,s+b,-curbLine,curbLine,.143,col);
      }
      for(let s=0;s<length;s+=8){
        const end=Math.min(s+8,length);
        block(cast,p,s,end,-half,half,-.84,-.02,stone);
          // Ordinary solid street blocks are open at the bottom. Here this
          // face is the visible ceiling of the lower-level carriageway.
          if(lower&&end>49)cast([p(s,-half,-.84),p(end,-half,-.84),
            p(end,half,-.84),p(s,half,-.84)],0x81807a);
        if(s<16)continue; // Keep the 2 Avenue crossing open.
        for(const d of [-1,1]){
          // Keep the three intermediate lookouts open to the sidewalk.
          let last=s;
          for(let pier=1;pier<n;pier++){
            const at=start+span*pier;
            if(at+1.94<=s||at-1.94>=end)continue;
            if(at-1.94-last>.55)balustrade(last,at-1.94,d*(half-.21));
            last=at+1.94;
          }
          if(end-last>.55)balustrade(last,end,d*(half-.21));
          // Longitudinal drip mouldings below the outside of the sidewalk.
          block(cast,p,s,end,d*(half-.09),d*(half+.094),-.22,-.103,chalk);
          block(cast,p,s,end,d*(half-.16),d*(half+.05),-.845,-.76,patina);
        }
      }
      if(stems.length){
        const shape=[[.121,0],[.121,.061],[.085,.087],[.103,.132],[.107,.193],
          [.064,.309],[.051,.435],[.075,.6],[.107,.648],[.114,.748]];
        const geo=new THREE.LatheGeometry(shape.map(([r,y])=>new THREE.Vector2(r,y)),6);
        const balusters=new THREE.InstancedMesh(geo,new THREE.MeshLambertMaterial({color:stone}),stems.length);
        const matrix=new THREE.Matrix4(),color=new THREE.Color();
        stems.forEach(([x,y,z],i)=>{
          balusters.setMatrixAt(i,matrix.makeTranslation(x,y,z));
          const tone=.76+noise()*.185;
          balusters.setColorAt(i,color.setRGB(tone,tone,tone*.98));
        });
        balusters.name='Centre Street Bridge · balusters';
        balusters.receiveShadow=true;
        balusters.computeBoundingSphere();
        group.add(balusters);
      }
      function pavilion(s,d,dir){
        const u=d*(half-1.83),level=p(s,u,0)[1];
        const q=(x,z,h)=>atY(p(s+x,u+z,0),level+h);
        // Plinths, incised pilasters and projecting impost courses.
        for(const t of [-1.27,1.27])for(const j of [-1.54,1.54]){
          // The centre of the arch remains passable in both directions.
          if(district){
            const [x,_,z]=q(j,t,0);
            district.obstacles.push({x,z,w:.68,d:.68,yaw:Math.atan2(-p.x,-p.z),kind:'barrier'});
          }
          for(const [w,l,h,col] of [[.344,.1,.72,patina],[.362,.72,.87,chalk],
              [.29,.87,2.85,stone],[.317,2.85,3,patina],[.357,3,3.13,chalk],[.29,3.13,4,stone]]){
            block(cast,q,j-w,j+w,t-w,t+w,l,h,col);
          }
          for(const f of [-1,1]){
            const v=(x,y)=>q(j+x,t+f*.291,y);
            cast([v(-.194,.963),v(.194,.963),v(.194,2.738),v(-.194,2.738)],patina);
            const a=(x,y)=>q(j+x,t+f*.302,y);
            cast([a(-.151,.985),a(.151,.985),a(.151,2.704),a(-.151,2.704)],stone);
          }
        }
        // Four arched openings. The ends face the sidewalk, the longer
        // side arches frame the river when looking out from the roadway.
        if(!window.makeHeritage)for(const inward of [false,true])for(const sign of [-1,1]){
          const R=inward?.98:1.25;
          const face=(x,z,y)=>inward?q(sign*(1.84+z),x,y):q(x,sign*(1.57+z),y);
          const arc=(i,z=0,extra=0)=>{
            const a=PI*i/14;
            return face((R+extra)*Math.cos(a),z,3.06+(.766+extra)*Math.sin(a));
          };
          for(let i=0;i<14;i++){
            const A=arc(i),B=arc(i+1);
            cast([A,B,atY(B,level+4.125),atY(A,level+4.125)],stone);
            cast([A,arc(i,-.55),arc(i+1,-.55),B],patina);
            cast([arc(i,.028),arc(i+1,.028),arc(i+1,.028,.131),arc(i,.028,.131)],i%3?chalk:stone);
          }
          cast([face(-.103,.045,3.724),face(.103,.045,3.724),
                face(.164,.045,4.078),face(-.164,.045,4.078)],patina);
          // Relief shield and a small five-lobed maple leaf over each portal.
          const medal=(x,y,z=.071)=>face(x,z,y);
          for(const [w,z,col] of [[.284,.068,shadow],[.242,.074,chalk]]){
            cast([medal(-w,4.39,z),medal(w,4.39,z),medal(w*.8,4.067,z),medal(-w*.8,4.067,z)],col);
            cast([medal(-w*.8,4.067,z),medal(w*.8,4.067,z),medal(0,3.925,z)],col);
          }
          const leaf=[[-.014,-.17],[.014,-.17],[.014,-.084],[.134,-.1],[.103,-.043],
                     [.178,.031],[.117,.034],[.123,.091],[.056,.039],[.079,.128],[.035,.12],
                     [0,.19],[-.035,.12],[-.079,.128],[-.056,.039],[-.123,.091],[-.117,.034],
                     [-.178,.031],[-.103,-.043],[-.134,-.1],[-.014,-.084]];
          const point=i=>medal(leaf[i][0],4.157+leaf[i][1],.083);
          for(let i=0;i<leaf.length;i++)cast([medal(0,4.16,.151),point(i),point((i+1)%leaf.length)],0xa7a394);
        }
        const caps=window.makeHeritage?[[2.06,1.92,3.85,4.35,stone],
            [1.77,1.62,4.33,4.68,patina],[1.49,.85,4.64,5.08,stone]]:
            [[1.873,1.601,4.075,4.406,stone],
            [1.946,1.71,4.406,4.51,patina],[2.025,1.82,4.51,4.63,chalk],
            [1.766,1.357,4.63,4.768,stone],[1.563,.814,4.768,4.954,patina],
            [1.665,.898,4.954,5.081,chalk]];
        for(const [w,l,y0,y1,col] of caps)block(cast,q,-w,w,-l,l,y0,y1,col);
        // Twin fluted iron standards with opal globes flank each lion.
        for(const j of [-1,1]){
          const x=j*1.49,z=-d*1.38,metal=0x36413f;
          turning(detail,q,x,z,[[4.624,.154],[4.78,.134],[4.844,.069],[5.533,.055],[5.64,.135]],metal);
          turning(glow,q,x,z,[[5.624,.122],[5.777,.207],[5.932,.18],[6.043,.077]],white,10);
          turning(detail,q,x,z,[[6.012,.111],[6.084,.063],[6.133,.008]],metal);
        }
        lion(p,s,u,dir,cast);
      }
      // Legacy asset previews can load the survey without lowerRoads.js.
      // In the playable scene, lowerDeck.js owns the entire suspended floor.
      if(!lower){
        const southLevel=p(start,0,-5.45)[1],northLevel=p(stop,0,-9.38)[1];
        const low=(s,t,h)=>atY(p(s,t,0),southLevel+(northLevel-southLevel)*(s-start)/(stop-start)+h);
        block(cast,low,start,stop,-4.38,4.38,-.56,0,0x898d8d);
        for(const d of [-1,1]){
          block(cast,low,start,stop,d*4.02,d*4.38,0,.86,patina);
          block(cast,low,start,stop,d*4.04,d*4.41,.86,.952,chalk);
          for(let s=start+4;s<stop;s+=7.25){
            block(detail,low,s-.18,s+.18,d*3.88,d*5.41,-.62,-.33,iron);
            const y=low(s,d*4.75,-.62)[1];
            post(p,s,d*4.75,.115,y-p(s,d*4.75,0)[1],-.62,0x646a69,detail);
          }
        }
      }
      for(let i=0;i<=n;i++){
        const s=start+i*span;
        // Use the water stage at each pier rather than a fixed depth from the
        // steeply graded upper roadway. The feet always reach the river bed.
        const [X,Y,Z]=p(s,0,0),depth=Math.min(-9.3,CG.water(X,Z)-Y-2.6);
        block(cast,p,s-2.22,s+2.22,-half+.16,half-.16,depth,depth+2.96,shadow);
        for(const d of [-1,1]){
          const t=d*(half-.76);
          // The measured lower roadway is east of the upper centreline.
          const inner=lower?lower.pierFace(i,d):4.92;
          block(cast,p,s-1.9,s+1.9,d*inner,d*(half-.66),depth+2.76,-.68,stone);
          block(cast,p,s-2.12,s+2.12,d*(inner-.11),d*(half-.37),-6.43,-5.95,patina);
          block(cast,p,s-2.29,s+2.29,d*(inner-.14),d*(half-.23),-5.95,-5.67,chalk);
          block(cast,p,s-1.47,s+1.47,d*(half-.72),d*(half-.42),-5.68,-.65,patina);
          block(cast,p,s-1.29,s+1.29,d*(half-.52),d*(half-.35),-5.53,-1.02,stone);
          if(i===0||i===n)pavilion(i===0?southPavilion:northPavilion,d,i===0?-1:1);
          else {
            // Projecting balcony and console, over each intermediate pier.
            const t0=d*(half-.06),t1=d*(half+1.22);
            block(cast,p,s-2.19,s+2.19,t0,t1,-.48,.214,stone);
            block(cast,p,s-2.27,s+2.27,t0,t1,-.32,-.18,chalk);
            for(const f of [-1,1]){
              block(cast,p,s+f*2.19,s+f*1.92,t0,t1,.21,1.405,stone);
              const bracket=x=>[p(x,t0,-2.25),p(x,t1,-.544),p(x,t1,-.423),p(x,t0,-.423)];
              cast(bracket(s+f*1.46),patina);
              const A=bracket(s+f*1.46),B=bracket(s+f*1.14);
              cast([A[0],A[1],B[1],B[0]],shadow);
            }
            block(cast,p,s-2.19,s+2.19,t1-d*.33,t1,.21,1.25,stone);
            block(cast,p,s-2.24,s+2.24,t1-d*.395,t1+d*.044,1.25,1.433,chalk);
            for(const f of [-1,0,1])sidePanel(s+f*1.26,t1+d*.01,.53,.398,1.114,d);
          }
          if(i===n)continue;
          // Four primary concrete arches with a paired line of smaller,
          // open spandrel arches beneath the cornice.
          const rise=v=>-.73-5.12*(2*v-1)**2;
          const point=(v,r,h)=>p(s+v*span,t-d*r,rise(v)+h);
          for(let j=0;j<32;j++){
            const a=j/32,b=(j+1)/32;
            cast([point(a,0,0),point(b,0,0),point(b,0,-1.12),point(a,0,-1.12)],stone);
            cast([point(a,1.52,0),point(b,1.52,0),point(b,1.52,-1.12),point(a,1.52,-1.12)],patina);
            cast([point(a,0,-1.12),point(b,0,-1.12),point(b,1.52,-1.12),point(a,1.52,-1.12)],shadow);
            cast([point(a,-.057,-.958),point(b,-.057,-.958),point(b,-.057,-1.1),point(a,-.057,-1.1)],chalk);
          }
          for(let j=0;j<12;j++){
            const a=j/12,b=(j+1)/12;
            if(rise(a)<-.86)post(p,s+span*a,t-d*.416,.33,rise(a)-.19,-.757,stone,cast);
            const r=Math.min(.89,Math.max(0,-rise((a+b)/2)-.9));
            if(r<.15)continue;
            const edge=(k,f)=>{
              const theta=k*PI/8;
              const x=s+span*(a+(b-a)*(.5-.44*Math.cos(theta)));
              return p(x,t-d*f,-.99-r*(1-Math.sin(theta)));
            };
            for(let k=0;k<8;k++){
              const A=edge(k,.105),B=edge(k+1,.105);
              const top=v=>atY(v,ground(v[0],v[2])-.77);
              cast([A,B,top(B),top(A)],stone);
              cast([A,B,edge(k+1,.756),edge(k,.756)],patina);
            }
          }
        }
      }
    }
    roads.filter(r=>r.kind==='bridge').forEach(bridge);
    buckets.forEach(fn=>fn());
    return group;
  };
})();

