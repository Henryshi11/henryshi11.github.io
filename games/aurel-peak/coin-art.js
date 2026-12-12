/* Embossed alpine coins. Render every visible pickup in a single instanced
   batch, plus a shared snow contact pass and a small pool of glints. */
(() => {
  'use strict';
  const radius=.37, limit=64;
  function die(T){
    const pos=[],colors=[],color=new T.Color();
    const p=(i,r,z,n=40)=>[r*Math.cos(i*2*Math.PI/n),r*Math.sin(i*2*Math.PI/n),z];
    function tri(a,b,c,col){
      pos.push(...a,...b,...c);color.set(col);
      for(let j=0;j<3;j++)colors.push(color.r,color.g,color.b);
    }
    const bronze=0x994112,copper=0xdb6606,sun=0xffba09,light=0xffed76,white=0xfffee0;
    function band(r0,z0,r1,z1,palette){
      for(let i=0;i<40;i++){
        const a=p(i,r0,z0),b=p(i,r1,z1),c=p(i+1,r1,z1),d=p(i+1,r0,z0);
        const hue=palette[i%palette.length];
        tri(a,b,c,hue);tri(a,c,d,hue);
      }
    }
    band(1,.095,1,-.095,[bronze,copper,sun,copper]);
    for(const face of [-1,1]){
      const depth=z=>z*face;
      band(.94,depth(.17),1,depth(.095),[copper]);
      band(.81,depth(.17),.94,depth(.17),[light]);
      band(.76,depth(.115),.81,depth(.17),[bronze]);
      for(let i=0;i<40;i++)tri([0,0,depth(.115)],p(i,.76,depth(.115)),p(i+1,.76,depth(.115)),sun);
      // Eight-arm compass rose. Paired light and dark facets keep the
      // stamped symbol distinct even when the coin is only 20 px across.
      const tip=(i,z,k=1)=>p(i,(i%2?.27:i%4?.48:.66)*k,depth(z),16);
      const facets=[white,white,light,white,light,sun,copper,light,copper,copper,copper,sun,sun,light,light,light];
      for(let i=0;i<16;i++){
        const a=tip(i,.148),b=tip(i+1,.148);
        tri([0,0,depth(.29)],a,b,facets[i]);
        tri(a,b,tip(i,.119,1.17),bronze);
        tri(b,tip(i+1,.119,1.17),tip(i,.119,1.17),bronze);
      }
      for(let i=0;i<4;i++)tri(p(i+.5,.59,depth(.126),4),p(i+.44,.69,depth(.126),4),p(i+.56,.69,depth(.126),4),white);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    return g;
  }
  function create(T,scene,reduced){
    const metal=new T.ShaderMaterial({
      vertexColors:true,side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:true,
      vertexShader:`
        varying vec3 gold;
        varying float opacity;
        varying vec2 reflection;
        void main(){
          vec4 world=instanceMatrix*vec4(position,1.);
          float roll=instanceMatrix[2].x;
          float band=position.x*.58+position.y*.82;
          float rim=smoothstep(.78,.81,length(position.xy));
          float sun=clamp(.51+.46*position.y-.31*position.x-.32*roll,0.,1.);
          gold=color*mix(vec3(.87,.57,.28),vec3(1.32,1.18,1.03),sun);
          reflection=vec2(band-2.5*roll,(.24+rim*.62)*color.r);
          gold+=vec3(.19,.25,.28)*rim*pow(sun,4.)*color.g;
          vec4 eye=modelViewMatrix*world;
          // Leave room to read the next obstacle through a near coin.
          opacity=mix(.13,.97,smoothstep(3.8,11.,-eye.z));
          gl_Position=projectionMatrix*eye;
        }`,
      fragmentShader:`
        varying vec3 gold;
        varying float opacity;
        varying vec2 reflection;
        void main(){
          float shine=1.-smoothstep(0.,.26,abs(reflection.x));
          gl_FragColor=vec4(gold+vec3(1.,.73,.28)*shine*reflection.y,opacity);
          #include <colorspace_fragment>
        }`
    });
    const stamped=new T.InstancedMesh(die(T),metal,limit);
    const contact=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
      transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
      vertexShader:`
        varying vec2 coord;
        void main(){
          coord=uv*2.-1.;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,
      fragmentShader:`
        varying vec2 coord;
        void main(){
          float a=max(0.,1.-dot(coord,coord));
          gl_FragColor=vec4(.19,.31,.52,a*a*.34);
        }`
    }),limit);
    for(const obj of [contact,stamped]){
      obj.frustumCulled=false;obj.visible=false;
      obj.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(obj);
    }
    const pieces=reduced?4:10;
    const bursts=Array.from({length:5},()=>({time:-1,x:0,y:0,s:0}));
    const data=new T.BufferGeometry();
    const points=new T.BufferAttribute(new Float32Array((limit+bursts.length*pieces)*3),3).setUsage(T.DynamicDrawUsage);
    const attr=new T.BufferAttribute(new Float32Array(points.count*3),3).setUsage(T.DynamicDrawUsage);
    data.setAttribute('position',points);data.setAttribute('spark',attr);
    const shine=new T.Points(data,new T.ShaderMaterial({
      transparent:true,depthWrite:false,
      vertexShader:`
        attribute vec3 spark;
        varying vec2 phase;
        void main(){
          phase=spark.yz;
          vec4 eye=modelViewMatrix*vec4(position,1.);
          gl_PointSize=clamp(spark.x/max(2.,-eye.z),1.,68.);
          gl_Position=projectionMatrix*eye;
        }`,
      fragmentShader:`
        varying vec2 phase;
        void main(){
          float c=cos(phase.y),s=sin(phase.y);
          vec2 q=abs(mat2(c,-s,s,c)*(gl_PointCoord*2.-1.));
          float d=q.x+q.y+18.*q.x*q.y;
          float core=1.-smoothstep(.45,1.,d);
          float glow=max(0.,1.-length(q));
          vec3 tint=mix(vec3(1.,.46,.02),vec3(1.,1.,.76),core);
          gl_FragColor=vec4(tint,phase.x*(core+.76*glow*glow));
        }`
    }));
    shine.visible=false;shine.frustumCulled=false;shine.renderOrder=6;scene.add(shine);
    const obj=new T.Object3D(),axis=new T.Vector3(0,0,1),hit=new T.Vector3(),normal=new T.Vector3();
    const footprints=new WeakMap();
    let lastTime=-1,nextBurst=0;
    function collect(coin){
      const b=bursts[nextBurst];
      nextBurst=(nextBurst+1)%bursts.length;
      b.x=coin.x;b.y=coin.y;b.s=coin.s;b.time=lastTime;
    }
    function update(state,coins,origin,visible){
      const t=state.time;
      if(!visible||t<lastTime)for(const b of bursts)b.time=-1;
      lastTime=t;
      if(!visible){shine.visible=stamped.visible=contact.visible=false;return;}
      let n=0,m=0,k=0;
      const resolution=Math.min(1150,Math.max(480,innerHeight));
      function glint(x,y,z,size,opacity,angle){
        points.setXYZ(k,x,y,z);attr.setXYZ(k++,size*resolution,opacity,angle);
      }
      for(const coin of coins){
        const d=coin.s+state.z;
        if(coin.taken||d< -1||d>=148||n>=limit)continue;
        const phase=coin.s*.116+t*2.35;
        const x=coin.x,y=coin.y+.33*origin+(reduced?0:.065*Math.sin(phase)),z=origin-coin.s;
        const r=radius*(1-Course.smooth(108,148,d))*(1-Course.smooth(.05,1,-d));
        obj.position.set(x,y,z);
        obj.rotation.set(-.28,reduced?.18:.77*Math.sin(phase),reduced?0:.09*Math.cos(phase),'XYZ');
        obj.scale.setScalar(r);obj.updateMatrix();stamped.setMatrixAt(n++,obj.matrix);
        if(!reduced){
          const flash=Math.pow(Math.max(0,Math.cos(phase-.24)),8);
          if(flash>.03&&d>3.5){
            hit.set(.59,.72,.23).applyMatrix4(obj.matrix);
            glint(hit.x,hit.y,hit.z,r*(.45+flash*.9),flash*Course.smooth(3,8,d),.19);
          }
        }
        if(d>46)continue;
        let foot=footprints.get(coin);
        if(!foot||foot.x!==x||foot.s!==coin.s){
          foot={x,s:coin.s,h:Course.height(x,-coin.s),rotation:new T.Quaternion()};
          foot.rotation.setFromUnitVectors(axis,Course.normal(x,-coin.s,normal));
          footprints.set(coin,foot);
        }
        if(coin.y-foot.h<1.95){
          obj.position.set(x,foot.h+.33*origin+.06,z);
          obj.quaternion.copy(foot.rotation);obj.scale.set(3*r,1.62*r,1);
          obj.updateMatrix();contact.setMatrixAt(m++,obj.matrix);
        }
      }
      // Carry the burst with the rider for a moment. Stationary sparks would
      // pass behind the chase camera in less than a tenth of a second.
      for(const b of bursts){
        const f=(t-b.time)/(reduced?.22:.39);
        if(b.time<0||f>=1)continue;
        const follow=Course.smooth(0,.17,f);
        const y=b.y+(state.y+.84-b.y)*follow+origin*.33;
        const z=origin-b.s+(state.z+b.s)*follow;
        const x=b.x+(state.x-b.x)*follow;
        for(let i=0;i<pieces;i++){
          const a=2.39996*i,spread=(.55+(.71*i%1)*.70)*(.22+f*(2-f));
          glint(x+Math.cos(a)*spread,y+.71*Math.sin(a)*spread+.79*f,
            z-.19+Math.sin(i*43)*f*.67,(.064+.054*(i*.37%1))*(1-f*f),1-f*f,a+f*2);
        }
      }
      stamped.count=n;stamped.visible=n>0;stamped.instanceMatrix.needsUpdate=n>0;
      contact.count=m;contact.visible=m>0;contact.instanceMatrix.needsUpdate=m>0;
      shine.visible=k>0;data.setDrawRange(0,k);points.needsUpdate=attr.needsUpdate=k>0;
    }
    return {collect,update};
  }
  globalThis.CoinArt={create};
})();
