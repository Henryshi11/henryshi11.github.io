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
    tuft(64,64,58,.50);
    for(let i=0;i<105;i++) {
      const a=rand()*Math.PI*2, d=8+rand()*39;
      tuft(64+Math.sin(a)*d,64+Math.cos(a)*d,3+rand()*(58-d-3),.08+rand()*.36);
    }
    return new T.CanvasTexture(c);
  }

  function create(T,scene,heightAt) {
    const dusk={value:0};
    // Separate quads across each segment keep restart, airtime and ring-buffer
    // wrap from joining distant bits of trail with a long triangle.
    const sections=108,profile=[-1.64,-1.11,-.86,-.43,.33,.78,1.02,1.46],width=profile.length;
    const packed=[0,.61,.88,.81,.59,.73,.57,0];
    const luma=[.98,1,.29,.57,.71,.50,.98,1];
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
        attribute vec2 relief; varying vec2 heightAlpha;
        void main(){heightAlpha=relief;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
      `,
      fragmentShader:`
        uniform float dusk;varying vec2 heightAlpha;
        void main(){
          vec3 trough=mix(vec3(.45,.63,.77),vec3(.33,.34,.59),dusk);
          vec3 crest=mix(vec3(1.,.997,.974),vec3(1.,.83,.76),dusk);
          gl_FragColor=vec4(mix(trough,crest,heightAlpha.x),heightAlpha.y);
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
        const spread=profile[k]*w*(1+bank*.20*load);
        const px=x+rx*spread,pz=z+rz*spread;
        const v=base+width+k;
        pos[v*3]=px;pos[v*3+1]=heightAt(px,pz)+.055+bank*load*.020;pos[v*3+2]=pz;
        relief[v*2]=luma[k]-.07*load*(k===2||k===5?1:0);
        relief[v*2+1]=packed[k]*(.58+.41*load);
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
    const cap=small||reduced?220:384;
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
          size.x+=mix(size.x*.22,min(.062,speed*.003),chip);
          cp.xy+=mat2(axis,vec2(-axis.y,axis.x))*(size*position.xy);
          tex=uv;tint=vec3(glint,chip);gl_Position=projectionMatrix*cp;
        }`,
      fragmentShader:`
        uniform sampler2D powder;uniform float dusk;
        varying vec2 tex;varying vec3 tint;
        void main(){
          float alpha=texture2D(powder,tex).a;
          float shape=abs(tex.x-.5)+abs(tex.y-.5);
          alpha=mix(alpha,1.-smoothstep(.29,.59,shape),tint.z);
          vec3 shade=mix(vec3(.68,.82,.96),vec3(.60,.57,.81),dusk);
          vec3 highlight=mix(vec3(1.,1.,.99),vec3(1.,.91,.84),dusk);
          gl_FragColor=vec4(mix(shade,highlight,tint.y),alpha*tint.x);
        }`
    });
    const powder=new T.Mesh(cloud,mistMat);powder.frustumCulled=false;powder.renderOrder=2;scene.add(powder);

    const rand=Math.random;
    const density=(small?.69:1)*(reduced?.55:1);
    let cursor=0,residue=0,wind=0;
    function spray(x,z,h,vx,vz,vy,size,chip) {
      const p=particles[cursor++%cap];
      p.x=x;p.z=z;p.h=h;p.vx=vx;p.vz=vz;p.vy=vy;
      p.loose=false;p.size=size;p.chip=chip;p.shine=chip?(rand()<.24?.06:1):.28+rand()*.72;
      p.life=p.duration=chip?.23+rand()*.31:.38+rand()*.31;
      return p;
    }
    function burst(x,y,z,count,speedScale=1,sizeScale=1,carryVx=0,carryVz=0) {
      const n=Math.ceil(count*density*3.8),start=rand()*6.28;
      const h=clamp(y-heightAt(x,z),.04,.72);
      for(let i=0;i<n;i++){
        const a=i*2.39996+start,r=Math.sin(a),s=Math.cos(a),chip=i%4!==0;
        const push=(1.6+rand()*(chip?7.3:4.6))*speedScale;
        spray(x+r*.19,z+s*.19,h+.06,
          carryVx*.74+r*push,carryVz*.74+s*push,(1.2+rand()*(chip?3.6:2.1))*speedScale,
          sizeScale*(chip?.014+.033*rand():.62+rand()*.78),chip);
      }
    }
    function update(dt,state,cameraPos,cameraQuat,strength=0) {
      dusk.value=strength;
      const {x,z,phase,speed,heading,lean,brakeSlide:skid}=state;
      const falls=phase==='tumble',onSnow=phase==='carve'||falls||phase==='recover';
      const v=smooth(2,36,speed),carve=Math.min(1,Math.abs(lean)*1.61);
      const spring=Math.max(state.releaseLoad||0,state.drivePulse||0);
      const loading=clamp(carve*.54+(state.edgeLoad||0)*.54+spring*.46,0,1);
      const pressure=falls?1:Math.max(loading,skid,state.landingPulse||0);
      const outside=lean>=0?-1:1,rx=Math.cos(heading),rz=-Math.sin(heading);
      const dx=x-lastX,dz=z-lastZ,dist=Math.hypot(dx,dz);
      if(onSnow&&dt>0) {
        if(!grounded||dist>Math.max(1.5,speed*dt+1.3)){
          stamped=false;residue=0;lastX=x;lastZ=z;
        }
        const width=falls?.46+Math.sin(state.tumblePhase*10)*.11:
          .163-.062*carve+skid*.43+state.landingPulse*.13;
        const gap=Math.hypot(x-markX,z-markZ);
        if(!stamped)section(x,z,rx,rz,width,pressure,outside);
        else if(gap>.23){
          const n=Math.min(12,Math.ceil(gap/.55)),sx=markX,sz=markZ;
          for(let i=1;i<=n;i++)section(mix(sx,x,i/n),mix(sz,z,i/n),rx,rz,width,pressure,outside);
        }
        if(speed>2&&dist>0&&dist<=speed*dt+1.3){
          // Sample metres travelled, not rendered frames. The outside edge
          // sends the plume opposite to the body's inward lean.
          residue+=dist*(2.6+v*3+pressure*13+skid*5)*density;
          const n=Math.floor(residue);residue-=n;
          for(let i=0;i<n;i++) {
            const f=(i+rand())/n,chip=rand()>.31;
            const side=rand()<(.51+.47*carve*(1-skid))?outside:-outside;
            const across=side*(.10+(skid*.44+(falls?.38:0))*rand());
            const tail=.39+rand()*.43;
            const sx=mix(lastX,x,f)+rx*across-rz*tail;
            const sz=mix(lastZ,z,f)+rz*across+rx*tail;
            const eject=side*(.31+rand()*1.10+pressure*(1.5+rand()*(chip?6.1:3.6)))*(.48+v*.62);
            const carry=speed*(.15+rand()*.34+skid*.19);
            const lift=(.55+rand()*1.11+pressure*(.95+rand()*(chip?4.1:2.12)))*(.49+.51*v);
            const size=chip?.011+rand()*(.017+pressure*.015):(.31+rand()*.47)*(.65+pressure*.93);
            spray(sx,sz,.06,rz*carry+rx*eject,-rx*carry+rz*eject,lift,size,chip);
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
            const p=spray(sx,sz,.085+rand()*.26,2.3+rand()*2.6,-.54,.44+rand()*.91,chip?.013+rand()*.026:1.05+rand()*.46,chip);
            p.loose=true;p.life=p.duration=.53+rand()*.18;
          }
        }
      } else if(!onSnow)stamped=false;
      lastX=x;lastZ=z;grounded=onSnow;
      const drag=Math.exp(-3.9*dt),friction=Math.exp(-1.20*dt);
      let visible=0;
      for(let i=0;i<cap;i++) {
        const p=particles[i]; if(p.life<=0)continue;
        p.life-=dt;if(p.life<=0)continue;
        const a=p.chip?friction:drag,gravity=p.loose?4:p.chip?18.5:6.6;
        const advance=(1-a)/(p.chip?1.20:3.9);
        p.x+=p.vx*advance;p.z+=p.vz*advance;p.h+=(p.vy-gravity*dt*.5)*dt;
        p.vx*=a;p.vz*=a;p.vy-=gravity*dt;
        if(p.h<=0){p.life=0;continue;}
        const y=heightAt(p.x,p.z)+p.h;
        const near=cameraPos?Math.hypot(cameraPos.x-p.x,cameraPos.z-p.z,cameraPos.y-y):4;
        if(near<.8)continue;
        const t=1-p.life/p.duration;
        const size=p.chip?p.size:p.size*(.38+1.44*t);
        const opacity=(p.loose?smooth(0,.23,t)*(p.chip?.72:.28):p.chip?.94:.65)*smooth(.80,2.54,near)*smooth(0,.14,p.h)*
          (1-smooth(p.chip?.65:.22,1,t));
        centre.setXYZW(visible,p.x,y,p.z,size);
        velocity.setXYZW(visible,p.vx,p.vy,p.vz,p.chip?1:0);
        glint.setXY(visible,opacity,p.shine);visible++;
      }
      cloud.instanceCount=visible;
      if(visible)centre.needsUpdate=velocity.needsUpdate=glint.needsUpdate=true;
    }
    function clearTrail() {
      head=cursor=residue=wind=0;grounded=stamped=false;
      ribbon.setDrawRange(0,0);cloud.instanceCount=0;
      for(const p of particles)p.life=0;
    }
    function shift(delta) {
      for(let i=0;i<pos.length;i+=3){pos[i+1]+=delta*.33;pos[i+2]+=delta;}
      lastZ+=delta;markZ+=delta;ribbon.attributes.position.needsUpdate=true;
      for(const p of particles)if(p.life>0)p.z+=delta;
    }
    return {update,burst,clearTrail,shift};
  }
  globalThis.PeakEffects={create};
})();
