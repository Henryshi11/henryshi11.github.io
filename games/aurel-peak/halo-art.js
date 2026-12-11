/* Gilded waymarks echo the distant arches. One shared mesh per visible gate,
   a single ribbon for the saved line and one draw for windblown snow. */
(() => {
  'use strict';
  function archGeometry(T){
    const pos=[],cols=[],color=new T.Color();
    const pt=(a,r,z)=>[Math.cos(a)*r,Math.sin(a)*r,z];
    function tri(a,b,c,tint){
      pos.push(...a,...b,...c);
      color.set(tint);
      for(let i=0;i<3;i++)cols.push(color.r,color.g,color.b);
    }
    function band(r1,r2,z1,z2,tint,n=96,gap=0){
      for(let i=0;i<n;i++){
        const a=(i+gap)/n*2*Math.PI,b=(i+1-gap)/n*2*Math.PI;
        const p=pt(a,r1,z1),q=pt(a,r2,z2),r=pt(b,r2,z2),s=pt(b,r1,z1);
        tri(p,q,r,tint);tri(p,r,s,tint);
      }
    }
    band(7.11,7.11,-.18,.12,0xab5025);
    band(7.10,7.51,.08,.08,0xb15c26);
    band(7.11,7.23,.10,.21,0xfff8ca);
    band(7.24,7.44,.19,.19,0xffbc48,36,.08);
    band(7.45,7.52,.17,.08,0xffe899);
    band(7.65,7.72,.04,.04,0xd97b2b,12,.047);
    for(let i=0;i<12;i++){
      const a=i*Math.PI/6;
      const top=pt(a,i===3?8.95:8.1,.10),base=pt(a,7.22,.25);
      tri(base,pt(a+.032,7.64,.24),top,0xffedaf);
      tri(base,top,pt(a-.032,7.64,.24),0xe7902f);
    }
    // Slender direction marks frame the scoring centre.
    for(const sign of [-1,1]){
      const p=(x,y,z)=>[x*sign,y,z];
      tri(p(8.9,1.8,.02),p(7.54,0,.02),p(8.9,-1.8,.02),0xd75b2c);
      tri(p(8.43,.72,.04),p(7.86,0,.04),p(8.43,-.72,.04),0xfff8ca);
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));
    return geo;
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
        arches[i].visible=trial&&i>=run.index&&gate.s-s<195;
      }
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
