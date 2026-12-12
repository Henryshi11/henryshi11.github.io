/* Gilded brass, ivory fretwork, lacquered vanes and cut ice. The facets and
   inlays of the solar clock share one geometry for all twelve crossings. */
(() => {
  'use strict';
  function archGeometry(T){
    const pos=[],cols=[],color=new T.Color();
    const pt=(a,r,z)=>[Math.cos(a)*r,Math.sin(a)*r,z];
    const shadow=0x793422,bronze=0xc7671c,orange=0xe4861a,gold=0xffb32a,honey=0xffdc6e,
          gleam=0xfffec9,ivory=0xfff6d2,teal=0x165676,navy=0x162e49;
    function tri(a,b,c,tint){
      pos.push(...a,...b,...c);color.set(tint);
      for(let i=0;i<3;i++)cols.push(color.r,color.g,color.b);
    }
    function quad(a,b,c,d,tint){tri(a,b,c,tint);tri(a,c,d,tint)}
    function band(r1,r2,z1,z2,tint,n=96,gap=0){
      for(let i=0;i<n;i++){
        const a=(i+gap)/n*2*Math.PI,b=(i+1-gap)/n*2*Math.PI;
        quad(pt(a,r1,z1),pt(a,r2,z2),pt(b,r2,z2),pt(b,r1,z1),tint);
      }
    }
    // Each face has a distinct metal value; the wide bevel catches the sun
    // on both the inside and outside edge at speed.
    for(const [ra,rb,za,zb,tint] of [
      [7.20,7.20,-.23,.18,bronze],[7.20,7.29,.18,.30,gleam],
      [7.29,7.36,.30,.30,honey],[7.36,7.41,.30,.21,orange],
      [7.41,7.80,.21,.21,shadow],[7.80,7.85,.21,.33,ivory],
      [7.85,7.96,.33,.33,gold],[7.96,8.01,.33,.17,bronze],
      [8.01,8.01,.17,-.19,shadow],[7.20,8.01,-.23,-.19,gold],
      [8.17,8.25,.08,.08,bronze],[8.18,8.21,.10,.10,ivory]
    ])band(ra,rb,za,zb,tint);
    band(7.41,7.8,.22,.22,gold,64,.026);
    band(7.44,7.71,.23,.23,honey,64,.046);
    // Caustics sit on top of segmented engravings, clear of the metal.
    for(let i=0;i<32;i++){
      const a=i*Math.PI/16;
      if(i%4){
        const cut=pt(a,7.59,.37);
        const l=pt(a-.055,7.59,.24),r=pt(a+.055,7.59,.24);
        const b=pt(a,7.41,.24),t=pt(a,7.78,.24);
        tri(l,cut,t,gleam);tri(r,cut,t,ivory);
        tri(l,cut,b,bronze);tri(r,cut,b,orange);
      }
      const l=pt(a-.029,8,.02),r=pt(a+.029,8,.02),tip=pt(a,8.46,.17);
      tri(l,tip,pt(a,8.16,.26),gold);tri(r,tip,pt(a,8.16,.26),gleam);
    }
    function gem(a,r,size){
      function star(count,ratio,length,width,z,palette){
        const center=pt(a,r,z+.36*size),verts=[];
        for(let i=0;i<=count;i++){
          const b=i*Math.PI*2/count,d=i%2?ratio:1;
          const x=Math.sin(b)*width*size*d,y=Math.cos(b)*length*size*d;
          const p=pt(a,r,z);
          p[0]+=Math.cos(a)*y-Math.sin(a)*x;p[1]+=Math.sin(a)*y+Math.cos(a)*x;
          verts.push(p);
        }
        for(let i=0;i<count;i++)tri(center,verts[i],verts[i+1],palette[i%palette.length]);
      }
      star(16,.42,1.02,.93,.36,[bronze,ivory,gold,orange]);
      star(8,.40,1.32,1.03,.50,[gold,bronze,gleam,honey,orange,honey,gleam,bronze]);
      star(8,.76,.57,.53,.70,[navy,teal]);
      star(8,.76,.47,.43,.77,[0xb1f7ff,0x2baabe,0x05678e,teal,0x087eae,0x41cee5,0xbafcff,0xffffff]);
    }
    for(let i=0;i<8;i++){
      const a=i*Math.PI/4;
      if(i===2){
        gem(a,8.17,1.08);
        for(const sign of [-1,1]){
          for(let j=0;j<3;j++){
            const q=a+sign*(.096+.05*j),r=9.39-.39*j;
            tri(pt(q-sign*.05,7.94,.20),pt(q+sign*.033,r,.13),pt(q,8.22,.31),gold);
            tri(pt(q+sign*.037,7.94,.20),pt(q+sign*.033,r,.13),pt(q,8.22,.31),ivory);
          }
        }
      }else if(i%4)gem(a,7.82,.72);
    }
    for(const side of [-1,1]){
      const p=(x,y,z)=>[x*side,y,z];
      // Vertical fins silhouette the gap against bright snow and whiteouts.
      for(let j=0;j<3;j++){
        const y=2.55-j*.89,x=10.11-j*.37;
        const a=p(7.6,-.43-j*.11,.09),b=p(8.21,.66-j*.33,.26);
        const c=p(x,y,.24),d=p(x-.16,y-.93,.16);
        quad(a,b,c,d,shadow);
        quad(a,b,c,p(x-.17,y-.79,.22),gold);
        tri(b,c,p(x-.1,y-.45,.32),ivory);
        tri(p(8.65,.91-j*.60,.34),p(x-.32,y-.57,.33),p(x-.25,y-.32,.34),teal);
      }
      // Carved pendants underneath the wings.
      tri(p(8.05,.16,.32),p(9.56,-1.23,.34),p(9.12,-2.35,.1),bronze);
      tri(p(8.05,.16,.33),p(9.29,-1.37,.39),p(9.12,-2.35,.1),honey);
      gem(side===1?0:Math.PI,7.98,.93);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));
    return geo;
  }

  // Paired crosshair marks indicate the perfect line at low arches. Keep
  // ramps clear so their launch paint remains readable from the approach.
  function marks(T,scene){
    const pos=[],cols=[];
    function emit(i,x,d,c){
      const gate=Halo.gates[i],px=gate.x+x,pz=-gate.s+d;
      pos.push(px,Course.height(px,pz)+.057,pz);
      const tint=new T.Color(c);cols.push(tint.r,tint.g,tint.b);
    }
    for(let i=0;i<Halo.gates.length;i+=2)for(const side of [-1,1]){
      for(let j=0;j<3;j++){
        const d=2+j*3.55;
        const a=[side*(2.94+.07*j),d+1.35],b=[side*1.93,d],c=[side*2.95,d-.70];
        const q=[side*2.33,d+.084];
        for(const v of [a,b,q])emit(i,...v,0xe57c15);
        for(const v of [b,q,c])emit(i,...v,0xffc331);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(cols,3));
    const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.83,depthWrite:false,side:T.DoubleSide}));
    m.material.forceSinglePass=true;
    m.visible=false;scene.add(m);return m;
  }

  // Drop the ring silhouette along the same sun vector as the rider, including
  // the steep run-in to each jump. Precompute once rather than adding a light
  // and shadow-map pass on every frame.
  function sunprints(T,scene){
    const pos=[],shade=[],idx=[],steps=74;
    for(const gate of Halo.gates){
      for(let i=0;i<=steps;i++){
        const a=(i/steps*1.42-.21)*Math.PI;
        const base=pos.length/3;
        for(const radius of [7.03,8.16]){
          const bx=gate.x+Math.cos(a)*radius,by=gate.y+Math.sin(a)*radius;
          const depth=by-Course.height(bx,-gate.s);
          let lo=0,hi=depth<=0?0:19;
          for(let j=0;j<9&&hi>0;j++){
            const t=(lo+hi)*.5;
            if(Course.height(bx+t*1.086,-gate.s+t*.828)<by-t)lo=t;
            else hi=t;
          }
          const x=bx+hi*1.086,z=-gate.s+hi*.828;
          pos.push(x,Course.height(x,z)+.046,z);
          shade.push(radius<7.1?-1:1,Course.smooth(-.035,.18,depth)*(1-Course.smooth(9,19,hi)));
        }
        if(i)idx.push(base-2,base-1,base,base,base-1,base+1);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('shade',new T.Float32BufferAttribute(shade,2));g.setIndex(idx);
    const amount={value:.22};
    const shadow=new T.Mesh(g,new T.ShaderMaterial({
      transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,uniforms:{amount},
      vertexShader:`
        attribute vec2 shade;
        varying vec2 shadowData;
        void main(){
          vec4 v=modelViewMatrix*vec4(position,1.);
          shadowData=shade*vec2(1.,1.-smoothstep(46.,78.,-v.z));
          gl_Position=projectionMatrix*v;
        }`,
      fragmentShader:`
        varying vec2 shadowData;
        uniform float amount;
        void main(){
          gl_FragColor=vec4(.19,.33,.52,amount*shadowData.y*(1.-smoothstep(.36,1.,abs(shadowData.x))));
        }`
    }));
    shadow.visible=false;shadow.renderOrder=-1;scene.add(shadow);
    return function(trial,index,storm){
      amount.value=.245*(1-.86*storm);
      shadow.visible=trial&&index<Halo.gates.length;
      if(shadow.visible)g.setDrawRange(steps*index*6,steps*Math.min(2,Halo.gates.length-index)*6);
    };
  }

  // A camera-facing spray of cut foil and glints, carried briefly with the
  // board. One GPU draw for all pieces, no persistent emitter after a restart.
  function sunspray(T,scene,reduced){
    const rng=Course.random(1379),g=new T.BufferGeometry();
    const count=reduced?20:96,seeds=[],pos=[];
    for(let i=0;i<count;i++){
      seeds.push(i*2.39996,rng(),rng(),rng());pos.push(0,0,0);
    }
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('seed',new T.Float32BufferAttribute(seeds,4));
    const u={age:{value:1},perfect:{value:0},size:{value:1}};
    const m=new T.Points(g,new T.ShaderMaterial({
      uniforms:u,transparent:true,depthWrite:false,
      vertexShader:`
        attribute vec4 seed;
        uniform float age,perfect,size;
        varying vec3 tint;
        void main(){
          float t=clamp(age*(.94+.37*seed.z),0.,1.);
          float a=seed.x+.24*sin(t*3.+seed.x);
          float radius=.72+(2.4+seed.y*3.7)*t*(2.-t);
          vec3 q=vec3(cos(a)*radius,.98+sin(a)*radius*.62+.8*t,
               (seed.z-.47)*t*2.35-.39);
          vec4 eye=modelViewMatrix*vec4(q,1.);
          gl_Position=projectionMatrix*eye;
          gl_PointSize=size*(.65+seed.w)*(1.8+perfect)*19./max(1.9,-eye.z);
          tint=vec3(seed.y,seed.w,(1.-smoothstep(.12,1.,t))*smoothstep(.01,.10,t)*step(seed.z,.48+.52*perfect));
        }`,
      fragmentShader:`
        varying vec3 tint;
        void main(){
          vec2 p=2.*gl_PointCoord-1.;
          float a=6.28*tint.x,c=cos(a),s=sin(a);
          vec2 r=abs(mat2(c,-s,s,c)*p);
          float d=mix(r.x+2.3*r.y,r.x+r.y+11.*r.x*r.y,step(.66,tint.y));
          vec3 col=mix(vec3(.98,.48,.03),vec3(1.,.97,.62),1.-smoothstep(.12,.78,d));
          float alpha=1.-smoothstep(.69,1.,d);
          gl_FragColor=vec4(col,tint.z*alpha);
        }`
    }));
    m.frustumCulled=false;m.visible=false;m.renderOrder=3;scene.add(m);
    let prior=0,hits=0,bulls=0,time=-1;
    return function(state,run,trial){
      if(!trial||prior>run.index)time=-1;
      else if(prior<run.index&&hits<run.hits){
        time=state.time;
        u.perfect.value=Number(bulls<run.perfect);
        u.size.value=Course.clamp(innerHeight/760,.66,1.45);
      }
      prior=run.index;hits=run.hits;bulls=run.perfect;
      u.age.value=(state.time-time)/(reduced?.29:.56);
      m.visible=trial&&time>=0&&u.age.value<1;
      if(m.visible){m.position.set(state.x,state.y,state.z);m.rotation.y=state.heading;}
    };
  }

  // A single draw call for the finish line, including the pennants on both slopes.
  function finishGeometry(T){
    const pos=[],cols=[],color=new T.Color();
    const ink=0x26384d,cream=0xfff5cc,gold=0xf8b040,red=0xd3481e;
    const h=x=>Course.height(x,-Halo.courseLength);
    function tri(a,b,c,tint){
      pos.push(...a,...b,...c);
      color.set(tint);
      for(let i=0;i<3;i++)cols.push(color.r,color.g,color.b);
    }
    function quad(a,b,c,d,tint){
      tri(a,b,c,tint);tri(c,d,a,tint);
    }
    for(let x=-72;x<=88;x+=16){
      const y=h(x);
      quad([x-.11,y-.8,0],[x+.11,y-.8,0],[x+.075,y+9,0],[x-.075,y+9,0],ink);
      tri([x-.8,y+9,0],[x,y+10,0],[x+.8,y+9,0],gold);
      if(x===88)break;
      const top=t=>y+9+(h(x+16)-y)*t-3.2*t*(1-t);
      for(let i=0;i<16;i++){
        const a=x+i,b=a+1,u=top(i/16),v=top((i+1)/16);
        quad([a,u,0],[b,v,0],[b,v-.12,0],[a,u-.12,0],ink);
        if(x===-8){
          for(let row=0;row<2;row++){
            quad([a,u-row,0],[b,v-row,0],[b,v-row-1,0],[a,u-row-1,0],(i+row)%2?cream:ink);
          }
          quad([a,u-2,0],[b,v-2,0],[b,v-2.2,0],[a,u-2.2,0],gold);
        }else if(i%2===0){
          tri([a,u,0],[b+.2,v,0],[b-.22,v-1.9,.47],[gold,cream,red][(i/2)%3]);
        }
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));
    return geo;
  }

  function create(T,scene,reduced){
    const geo=archGeometry(T),metal=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
    const ground=marks(T,scene),flare=sunspray(T,scene,reduced),shadows=sunprints(T,scene);
    const brass=new T.ShaderMaterial({
      side:T.DoubleSide,vertexColors:true,
      uniforms:{sun:{value:0},storm:{value:0}},
      vertexShader:`
        uniform float sun,storm;
        varying vec3 gilding;
        void main(){
          float a=atan(position.y,position.x);
          float glint=pow(.5+.5*cos(3.*a+sun*2.1),48.);
          float bright=step(.25,color.r);
          gilding=color*(.93+bright*.10)+vec3(.99,.79,.40)*glint*bright*.75;
          gilding+=storm*bright*vec3(.22,.059,.002);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        varying vec3 gilding;
        void main(){
          gl_FragColor=vec4(gilding,1.);
          #include <colorspace_fragment>
        }`
    });
    const quiet=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,color:0xdbc0ae});
    const arches=Halo.gates.map(g=>{
      const mesh=new T.Mesh(geo,metal);
      mesh.position.set(g.x,g.y,-g.s);mesh.visible=false;scene.add(mesh);return mesh;
    });
    // Mark the end over a wide enough span for a rider on either shoulder.
    const finish=new T.Mesh(finishGeometry(T),metal);
    finish.position.z=-Halo.courseLength;
    finish.visible=false;scene.add(finish);
    const n=Halo.courseLength/Halo.stride+1;
    const ribbonGeo=new T.BufferGeometry(),p=new T.BufferAttribute(new Float32Array(n*6),3);
    const idx=[];
    for(let i=0;i<n-1;i++){const v=i*2;idx.push(v,v+1,v+2,v+1,v+3,v+2);}
    ribbonGeo.setAttribute('position',p);ribbonGeo.setIndex(idx);
    const ribbon=new T.Mesh(ribbonGeo,new T.MeshBasicMaterial({color:0x247d9c,side:T.DoubleSide,transparent:true,opacity:.46,depthWrite:false}));
    ribbon.frustumCulled=false;ribbon.visible=false;scene.add(ribbon);
    let previous=null;
    // A narrow stream of crystalline flecks around the rider preserves the horizon.
    const rng=Course.random(818),count=150,particles=new T.BufferGeometry();
    const specks=new Float32Array(count*3);
    for(let i=0;i<count;i++){
      specks[i*3]=(rng()-.5)*22;
      specks[i*3+1]=(rng()-.5)*12;
      specks[i*3+2]=(rng()-.5)*32;
    }
    particles.setAttribute('position',new T.Float32BufferAttribute(specks,3));
    const drift=new T.Points(particles,new T.ShaderMaterial({
      uniforms:{timer:{value:0},pace:{value:0}},transparent:true,depthWrite:false,
      vertexShader:`uniform float timer,pace; varying float strength;
        void main(){
          vec3 span=vec3(22.,12.,32.);
          vec3 world=mod(position+vec3(timer*.85,-timer*.52,timer*.18)-cameraPosition+span*.5,span)-span*.5;
          vec4 v=viewMatrix*vec4(world+cameraPosition,1.);
          float d=-v.z;
          strength=(.20+.52*pace)*smoothstep(.8,3.,d)*(1.-smoothstep(10.,15.,d));
          gl_PointSize=clamp(13./max(1.,d),1.,4.);
          gl_Position=projectionMatrix*v;
        }`,
      fragmentShader:`varying float strength;
        void main(){float a=1.-smoothstep(.04,.48,length(gl_PointCoord-.5));gl_FragColor=vec4(1.,.99,.95,a*strength);}`
    }));
    drift.frustumCulled=false;drift.visible=!reduced;scene.add(drift);
    return function draw(state,run,showPath){
      const s=-state.z,trial=run.trial&&state.mode==='ride';
      for(let i=0;i<arches.length;i++){
        const gate=Halo.gates[i];
        // Leave the last gate in place until the chase camera has cleared it.
        arches[i].visible=trial&&gate.s-s>=-12&&gate.s-s<188;
        arches[i].material=i<=run.index?brass:quiet;
      }
      brass.uniforms.sun.value=reduced?0:state.time;
      brass.uniforms.storm.value=state.storm||0;
      shadows(trial,run.index,brass.uniforms.storm.value);
      ground.visible=trial&&run.index<arches.length&&run.index%2===0;
      if(ground.visible)ground.geometry.setDrawRange(run.index/2*36,36);
      flare(state,run,trial);
      finish.visible=trial&&!run.finished&&Halo.courseLength-s<155;
      ribbon.visible=Boolean(trial&&run.best&&showPath);
      if(ribbon.visible){
        if(previous!==run.best.path){
          previous=run.best.path;
          for(let i=0;i<n;i++){
            const x=previous[2*i]/10,y=previous[2*i+1]/10+.16;
            p.setXYZ(2*i,x-.108,y,-i*Halo.stride);
            p.setXYZ(2*i+1,x+.108,y,-i*Halo.stride);
          }
          p.needsUpdate=true;
        }
        const from=Math.max(0,Math.floor(s/Halo.stride)-2);
        ribbonGeo.setDrawRange(from*6,Math.min(70,n-1-from)*6);
      }
      drift.material.uniforms.timer.value=state.time;
      drift.material.uniforms.pace.value=Course.smooth(12,37,state.speed);
    };
  }
  globalThis.HaloArt={create};
})();
