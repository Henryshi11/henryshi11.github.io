/* A snowboard edge cuts a channel, banks snow on the outside of the turn and
   throws coarse crystals through a slowly expanding plume of fine powder. */
(() => {
  'use strict';
  const {clamp, smooth} = Course;
  const mix = (a,b,t) => a+(b-a)*t;
  function powderMap(T) {
    const c=document.createElement('canvas'); c.width=c.height=128;
    const g=c.getContext('2d'),rand=Course.random(1091);
    function tuft(x,y,r,a) {
      const fade=g.createRadialGradient(x,y,0,x,y,r);
      fade.addColorStop(0,'rgba(255,255,255,'+a+')');
      fade.addColorStop(.5,'rgba(255,255,255,'+a*.54+')');
      fade.addColorStop(1,'rgba(255,255,255,0)');
      g.fillStyle=fade; g.fillRect(x-r,y-r,r*2,r*2);
    }
    tuft(64,64,58,.44);
    for(let i=0;i<105;i++) {
      const a=rand()*Math.PI*2, d=8+rand()*39;
      tuft(64+Math.sin(a)*d,64+Math.cos(a)*d,3+rand()*(58-d-3),.08+rand()*.48);
    }
    const pixels=g.getImageData(0,0,128,128);
    for(let i=3;i<pixels.data.length;i+=4)pixels.data[i]*=.56+.61*rand();
    g.putImageData(pixels,0,0);
    return new T.CanvasTexture(c);
  }

  function create(T,scene,heightAt) {
    const dusk={value:0};
    // Separate quads across each segment keep restart, airtime and ring-buffer
    // wrap from joining distant bits of trail with a long triangle.
    const sections=108,profile=[-2,-1.33,-1.06,-.87,-.55,-.24,.1,.42,.80,.97,1.18,1.69],width=profile.length;
    const packed=[0,.68,.95,.94,.74,.69,.68,.77,.88,.87,.69,0];
    const luma=[.94,1,.86,.01,.39,.59,.48,.59,.27,.96,1,.88];
    const ribbon=new T.BufferGeometry(), indices=[];
    const pos=new Float32Array(sections*2*width*3), relief=new Float32Array(sections*2*width*2);
    const attr=(array,n)=>new T.BufferAttribute(array,n).setUsage(T.DynamicDrawUsage);
    ribbon.setAttribute('position',attr(pos,3));ribbon.setAttribute('relief',attr(relief,2));
    for(let i=0;i<sections;i++)for(let j=0;j<width-1;j++) {
      const v=i*width*2+j; indices.push(v,v+1,v+width,v+width,v+1,v+width+1);
    }
    const triangles=(width-1)*6;
    ribbon.setIndex(indices);ribbon.setDrawRange(0,0);
    const trailMat=new T.ShaderMaterial({
      transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
      polygonOffset:true,polygonOffsetFactor:-2,uniforms:{dusk},
      vertexShader:`
        attribute vec2 relief; varying vec2 heightAlpha,grain;
        void main(){heightAlpha=relief;grain=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
      `,
      fragmentShader:`
        uniform float dusk;varying vec2 heightAlpha,grain;
        float hash(vec2 p){
          vec3 a=fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
          a+=dot(a,a.yzx+33.33);
          return fract((a.x+a.y)*a.z);
        }
        void main(){
          vec3 trough=mix(vec3(.40,.58,.73),vec3(.27,.29,.58),dusk);
          vec3 crest=mix(vec3(1.,.997,.974),vec3(1.,.83,.76),dusk);
          float close=1.-smoothstep(.01,.045,length(fwidth(grain)));
          float snow=hash(floor(grain*62.))-.5;
          float powder=hash(floor(grain*21.))-.5;
          float clump=sin(grain.y*26.+2.1*sin(grain.x*11.));
          float relief=heightAlpha.x+close*(.18*snow+.087*powder+.043*clump);
          gl_FragColor=vec4(mix(trough,crest,clamp(relief,0.,1.)),heightAlpha.y*(.91+.12*close*powder));
        }
      `
    });
    const trail=new T.Mesh(ribbon,trailMat);trail.frustumCulled=false;scene.add(trail);
    let head=0,grounded=false,stamped=false,lastX=0,lastZ=0,markX=0,markZ=0;
    function section(x,z,rx,rz,w,load,side) {
      const base=(head%sections)*width*2;
      if(stamped) {
        const from=((head+sections-1)%sections)*width*2+width;
        pos.copyWithin(base*3,from*3,(from+width)*3);
        relief.copyWithin(base*2,from*2,(from+width)*2);
      }
      for(let k=0;k<width;k++) {
        const bank=Math.max(0,side*profile[k]);
        const ridge=Math.sin(z*8.1+x*2.6+k*.7)+.44*Math.sin(x*18+z*5.6);
        const spread=profile[k]*w*(1+.043*ridge+bank*(.27+.08*ridge)*load);
        const px=x+rx*spread,pz=z+rz*spread;
        const v=base+width+k;
        pos[v*3]=px;pos[v*3+1]=heightAt(px,pz)+.047+bank*load*.035;pos[v*3+2]=pz;
        relief[v*2]=luma[k]-.09*load*(k===3||k===8?1:0);
        relief[v*2+1]=stamped?packed[k]*(.67+.33*load):0;
      }
      if(!stamped) {
        pos.copyWithin(base*3,(base+width)*3,(base+2*width)*3);
        relief.copyWithin(base*2,(base+width)*2,(base+2*width)*2);
      }
      head++;stamped=true;markX=x;markZ=z;
      ribbon.setDrawRange(0,Math.min(head,sections)*triangles);
      ribbon.attributes.position.needsUpdate=ribbon.attributes.relief.needsUpdate=true;
    }
    // Both sizes of snow use the same instanced quad. The projected velocity
    // stretches the crystals a little, as with a short camera exposure.
    const small=matchMedia('(pointer: coarse)').matches;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cap=small||reduced?224:416;
    const particles=Array.from({length:cap},()=>({life:0}));
    const billboard=new T.PlaneGeometry(),cloud=new T.InstancedBufferGeometry();
    cloud.setIndex(billboard.index);cloud.setAttribute('position',billboard.attributes.position);
    cloud.setAttribute('uv',billboard.attributes.uv);cloud.instanceCount=0;
    const inst=(name,n)=>{
      const a=new T.InstancedBufferAttribute(new Float32Array(cap*n),n).setUsage(T.DynamicDrawUsage);
      cloud.setAttribute(name,a);return a;
    };
    const centre=inst('centre',4),velocity=inst('velocity',4),glint=inst('glint',2);
    const mistMat=new T.ShaderMaterial({
      transparent:true,depthWrite:false,uniforms:{dusk,powder:{value:powderMap(T)}},
      vertexShader:`
        attribute vec4 centre,velocity;attribute vec2 glint;
        varying vec2 tex;varying vec3 tint;
        void main(){
          vec4 cp=modelViewMatrix*vec4(centre.xyz,1.);
          vec3 vel=mat3(modelViewMatrix)*velocity.xyz;
          vec2 v=vel.xy-vel.z*cp.xy/min(-.25,cp.z);
          float speed=length(v),chip=velocity.w;
          vec2 axis=speed>.001?v/speed:vec2(1.,0.);
          vec2 size=vec2(centre.w);
          size.x+=mix(size.x*.40,min(.082,speed*.005),chip);
          cp.xy+=mat2(axis,vec2(-axis.y,axis.x))*(size*position.xy);
          tex=uv;tint=vec3(glint,chip);gl_Position=projectionMatrix*cp;
        }`,
      fragmentShader:`
        uniform sampler2D powder;uniform float dusk;
        varying vec2 tex;varying vec3 tint;
        void main(){
          float alpha=texture2D(powder,tex).a;
          vec2 q=abs(2.*tex-1.);
          float shape=.66*length(q)+.34*(q.x+q.y);
          float grain=1.-smoothstep(.46,.93,shape);
          float flash=step(1.,tint.y);
          grain=mix(grain,1.-smoothstep(.36,1.,q.x+q.y+q.x*q.y*22.),flash);
          alpha=mix(alpha,grain,tint.z);
          vec3 shade=mix(vec3(.45,.69,.90),vec3(.49,.46,.76),dusk);
          vec3 highlight=mix(vec3(1.,1.,1.),vec3(1.,.91,.84),dusk);
          float glimmer=tint.y+.23*(tex.y-.5);
          gl_FragColor=vec4(mix(shade,highlight,clamp(glimmer,0.,1.)),alpha*tint.x);
        }`
    });
    const powder=new T.Mesh(cloud,mistMat);powder.frustumCulled=false;powder.renderOrder=2;scene.add(powder);

    // A thin sheet of powder breaks away from each edge before separating
    // into flakes. Sample by time so the fan keeps its shape on slow frames.
    const rows=32,lanes=6,frames=Array.from({length:rows},()=>({}));
    const fan=new T.BufferGeometry(),fanIndices=[];
    const points=attr(new Float32Array(2*rows*lanes*3),3);
    const frost=attr(new Float32Array(2*rows*lanes*3),3);
    fan.setAttribute('position',points);fan.setAttribute('frost',frost);
    for(let i=0;i<rows-1;i++)for(let side=0;side<2;side++)for(let k=0;k<lanes-1;k++){
      const p=(i*2+side)*lanes+k,q=p+lanes*2;
      fanIndices.push(p,q,q+1,p,q+1,p+1);
    }
    fan.setIndex(fanIndices);fan.setDrawRange(0,0);
    const sheet=new T.Mesh(fan,new T.ShaderMaterial({
      uniforms:{dusk},transparent:true,side:T.DoubleSide,forceSinglePass:true,depthWrite:false,
      vertexShader:`
        attribute vec3 frost;
        varying vec3 ice;
        void main(){
          vec4 p=modelViewMatrix*vec4(position,1.);
          ice=vec3(frost.xy,frost.z*smoothstep(1.05,2.45,-p.z));
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:`
        uniform float dusk;
        varying vec3 ice;
        void main(){
          float x=ice.x,y=ice.y;
          float rib=.5+.5*sin(x+1.5*y+1.4*sin(.51*x-3.*y));
          float lip=.52+.30*rib+.09*sin(3.1*x-y)+.07*sin(x*5.6+4.*y);
          float body=smoothstep(.0,.19,y)*(1.-smoothstep(lip-.34,lip+.08,y));
          float crest=1.-smoothstep(.06,.23,abs(lip-y));
          vec3 base=mix(vec3(.52,.74,.90),vec3(.47,.49,.74),dusk);
          vec3 lit=mix(vec3(1.),vec3(1.,.94,.87),dusk);
          vec3 tint=mix(base,lit,clamp(y*.94+crest*.5+.13*rib,0.,1.));
          gl_FragColor=vec4(tint,ice.z*(.76*body+.39*crest)*(1.-smoothstep(.84,1.,y)));
        }`
    }));
    sheet.frustumCulled=false;sheet.visible=false;sheet.renderOrder=1;scene.add(sheet);
    let emitted=0,seconds=0;
    function spraySheet(dt,state,active,rx,rz,v,pressure,carve,skid){
      if(!dt)return;
      if(!active||state.speed<2||reduced){
        emitted=seconds=0;sheet.visible=false;return;
      }
      seconds+=dt;
      const interval=1/92,load=pressure*(.44+.56*v);
      const bias=clamp(-state.lean*1.65,-1,1)*(1-skid);
      while(seconds>=interval){
        seconds-=interval;
        const f=1-seconds/dt,row=frames[emitted++%rows];
        row.x=mix(lastX,state.x,f)-rz*.49;row.z=mix(lastZ,state.z,f)+rx*.49;
        row.rx=rx;row.rz=rz;row.speed=state.speed;row.load=load;
        row.skid=skid;row.bias=bias;row.carve=carve;
      }
      const count=Math.min(rows,emitted);
      sheet.visible=count>=2;
      if(!sheet.visible)return;
      for(let j=0;j<count;j++){
        const row=frames[(emitted-1-j)%rows],t=seconds+j*interval;
        const backward=row.speed*(1-Math.exp(-3*t))*.11;
        const x=row.x+row.rz*backward,z=row.z-row.rx*backward;
        for(let k=0;k<2;k++){
          const side=2*k-1,weight=clamp(1+row.bias*side,0,1);
          const power=row.load*weight,vis=(.23+.74*power)*smooth(1,11,row.speed)*
              (1-smooth(.09,.31,t))*smooth(0,.021,t)*smooth(0,3,count-j);
          const length=t*(1.66+power*7.1),lift=t*(1.01+power*5.4);
          const edge=.11-.038*row.carve+.47*row.skid;
          const gx=x+row.rx*side*edge,gz=z+row.rz*side*edge;
          const dx=side*row.rx*length,dz=side*row.rz*length;
          const floor=heightAt(gx,gz),slope=heightAt(gx+dx,gz+dz)-floor;
          for(let i=0;i<lanes;i++){
            const u=i/(lanes-1),s=u*(1.36-.36*u),p=(j*2+k)*lanes+i;
            points.setXYZ(p,gx+dx*s,floor+slope*s+.024+lift*u*(1.4-.48*u),gz+dz*s);
            frost.setXYZ(p,(row.z+row.x*.33)*6.+k*7.,u,vis);
          }
        }
      }
      fan.setDrawRange(0,(count-1)*(lanes-1)*12);
      points.needsUpdate=frost.needsUpdate=true;
    }

    const rand=Math.random;
    const density=(small?.69:1)*(reduced?.55:1);
    let cursor=0,residue=0,wind=0;
    function spray(x,z,h,vx,vz,vy,size,chip) {
      const p=particles[cursor++%cap];
      p.x=x;p.z=z;p.h=h;p.vx=vx;p.vz=vz;p.vy=vy;
      p.loose=false;p.size=size;p.chip=chip;p.shine=chip?(rand()<.29?.11:.96):.31+rand()*.65;
      p.flash=chip&&rand()<.14&&!reduced;
      p.life=p.duration=chip?.23+rand()*.31:.38+rand()*.31;
      return p;
    }
    function burst(x,y,z,count,speedScale=1,sizeScale=1,carryVx=0,carryVz=0) {
      const n=Math.ceil(count*density*5.4),start=rand()*6.28;
      const h=clamp(y-heightAt(x,z),.04,.72);
      for(let i=0;i<n;i++){
        const a=i*2.39996+start,r=Math.sin(a),s=Math.cos(a),chip=i%4!==0;
        const push=(3.2+rand()*(chip?10.6:5.8))*speedScale;
        spray(x+r*.19,z+s*.19,h+.06,
          carryVx*1.55+r*push,carryVz*1.55+s*push,(1.6+rand()*(chip?5.5:2.5))*speedScale,
          sizeScale*(chip?.019+.041*rand():.54+rand()*.71),chip);
      }
    }
    function update(dt,state,cameraPos,cameraQuat,strength=0) {
      dusk.value=strength;
      const {x,z,phase,speed,heading,lean,brakeSlide:skid}=state;
      const falls=phase==='tumble',onSnow=phase==='carve'||falls||phase==='recover';
      const v=smooth(2,36,speed),carve=Math.min(1,Math.abs(lean)*1.61);
      const spring=Math.max(state.releaseLoad||0,state.drivePulse||0);
      const loading=clamp(carve*.54+(state.edgeLoad||0)*.54+spring*.46,0,1);
      const ice=state.ice||0,jet=state.gust||0;
      const pressure=falls?.25+.37*state.fallContact:phase==='recover'?.18*(1-state.recoverProgress):Math.max(loading,skid,state.landingPulse||0)*(1-.55*ice);
      const outside=lean>=0?-1:1,rx=Math.cos(heading),rz=-Math.sin(heading);
      const dx=x-lastX,dz=z-lastZ,dist=Math.hypot(dx,dz);
      if(onSnow&&dt>0) {
        if(!grounded||dist>Math.max(1.5,speed*dt+1.3)){
          stamped=false;residue=emitted=seconds=0;lastX=x;lastZ=z;
        }
        const width=falls?.39+.13*state.fallContact:phase==='recover'?.17+.21*(1-state.recoverProgress):
          (.168-.041*carve+skid*.43+state.landingPulse*.13)*(1-.48*ice);
        const gap=Math.hypot(x-markX,z-markZ);
        if(!stamped)section(x,z,rx,rz,width,pressure,outside);
        else if(gap>.23){
          const n=Math.min(12,Math.ceil(gap/.55)),sx=markX,sz=markZ;
          for(let i=1;i<=n;i++)section(mix(sx,x,i/n),mix(sz,z,i/n),rx,rz,width,pressure,outside);
        }
        if(speed>2&&dist>0&&dist<=speed*dt+1.3){
          // Sample metres travelled, not rendered frames. The outside edge
          // sends the plume opposite to the body's inward lean.
          residue+=dist*(2.7+v*4.3+pressure*21+skid*5)*density;
          const n=Math.floor(residue);residue-=n;
          for(let i=0;i<n;i++) {
            const f=(i+rand())/n,chip=rand()>.25*(1-.92*ice);
            const side=rand()<(.51+.47*carve*(1-skid))?outside:-outside;
            const across=side*(.10+(skid*.44+(falls?.38:0))*rand());
            const tail=.39+rand()*.43;
            const sx=mix(lastX,x,f)+rx*across-rz*tail;
            const sz=mix(lastZ,z,f)+rz*across+rx*tail;
            const eject=side*(.56+rand()*1.96+pressure*(2.1+rand()*(chip?8.1:4.6)))*(.56+v*.62);
            const carry=speed*(.27+rand()*.34+skid*.12);
            const lift=(.55+rand()*1.11+pressure*(1.16+rand()*(chip?5.1:2.62)))*(.55+.55*v);
            const size=chip?.016+rand()*(.020+pressure*.017+ice*.019):(.29+rand()*.46)*(.68+pressure*.86);
            spray(sx,sz,.06,rz*carry+rx*eject,-rx*carry+rz*eject,lift*(1-.34*ice),size,chip);
          }
        }
        // Loose crystals lift just above the surface in intermittent gusts.
        // Spawn ahead to give the camera parallax without a screen overlay.
        if(!reduced&&speed>12&&dist<=speed*dt+1.3) {
          const gust=smooth(-.12,.79,Math.sin(z*Math.PI/24)+.51*Math.sin(z*Math.PI/64));
          wind+=dist*gust*v*4.7*density;
          while(wind>=1) {
            wind--;
            const along=speed*(.16+.12*rand())+2,across=(rand()<.5?-1:1)*(1.25+rand()*5);
            const sx=x+rx*across+rz*along,sz=z+rz*across-rx*along;
            const chip=rand()>.13;
            const p=spray(sx,sz,.085+rand()*.26,2.3+rand()*2.6+13*jet,-.54,.44+rand()*.91,chip?.013+rand()*.026:1.05+rand()*.46,chip);
            p.loose=true;p.life=p.duration=.53+rand()*.18;
          }
        }
      } else if(!onSnow)stamped=false;
      spraySheet(dt,state,onSnow,rx,rz,v,pressure*(falls?.30:1),carve,skid);
      lastX=x;lastZ=z;grounded=onSnow;
      const drag=Math.exp(-3.9*dt),friction=Math.exp(-1.20*dt);
      let visible=0;
      for(let i=0;i<cap;i++) {
        const p=particles[i]; if(p.life<=0)continue;
        p.life-=dt;if(p.life<=0)continue;
        const a=p.chip?friction:drag,gravity=p.loose?4:p.chip?18.5:6.6;
        const advance=(1-a)/(p.chip?1.20:3.9);
        p.x+=p.vx*advance;p.z+=p.vz*advance;p.h+=(p.vy-gravity*dt*.5)*dt;
        p.vx=p.vx*a+(1-a)*jet*(p.chip?4:11);p.vz*=a;p.vy-=gravity*dt;
        if(p.h<=0){p.life=0;continue;}
        const y=heightAt(p.x,p.z)+p.h;
        const near=cameraPos?Math.hypot(cameraPos.x-p.x,cameraPos.z-p.z,cameraPos.y-y):4;
        if(near<.8)continue;
        const t=1-p.life/p.duration;
        const flash=p.flash?Math.max(0,1-5.2*Math.abs(.24-t)):0;
        const size=p.chip?p.size*(1+3.8*flash):p.size*(.44+1.39*t);
        const opacity=(p.loose?smooth(0,.23,t)*(p.chip?.72:.28):p.chip?.88:falls?.26:.40)*smooth(.95,2.9,near)*smooth(0,.14,p.h)*
          (1-smooth(p.chip?.65:.22,1,t));
        centre.setXYZW(visible,p.x,y,p.z,size);
        velocity.setXYZW(visible,p.vx,p.vy,p.vz,p.chip?1:0);
        glint.setXY(visible,opacity,flash>.1?1.1:p.shine);visible++;
      }
      cloud.instanceCount=visible;
      if(visible)centre.needsUpdate=velocity.needsUpdate=glint.needsUpdate=true;
    }
    function clearTrail() {
      head=cursor=residue=wind=emitted=seconds=0;grounded=stamped=sheet.visible=false;
      ribbon.setDrawRange(0,0);cloud.instanceCount=0;
      for(const p of particles)p.life=0;
    }
    function shift(delta) {
      for(let i=0;i<pos.length;i+=3){pos[i+1]+=delta*.33;pos[i+2]+=delta;}
      lastZ+=delta;markZ+=delta;ribbon.attributes.position.needsUpdate=true;
      for(let i=0;i<Math.min(emitted,rows);i++)frames[i].z+=delta;
      for(const p of particles)if(p.life>0)p.z+=delta;
    }
    return {update,burst,clearTrail,shift};
  }
  globalThis.PeakEffects={create};
})();
