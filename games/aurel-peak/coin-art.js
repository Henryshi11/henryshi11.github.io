/* One surface per coin. The gold rim, compass and glass share a single
   alpha sample, so overlapping faces never fill the centre back in. */
(() => {
  'use strict';
  const radius=.37,limit=64;
  function create(T,scene,reduced){
    const glass=new T.ShaderMaterial({
      side:T.DoubleSide,transparent:true,forceSinglePass:true,depthWrite:false,
      vertexShader:`
        varying vec2 disc;
        varying float roll;
        varying float distanceFade;
        void main(){
          disc=position.xy;
          roll=instanceMatrix[2].x;
          vec4 eye=modelViewMatrix*instanceMatrix*vec4(position,1.);
          distanceFade=.58+.42*smoothstep(3.,12.,-eye.z);
          gl_Position=projectionMatrix*eye;
        }`,
      fragmentShader:`
        varying vec2 disc;
        varying float roll;
        varying float distanceFade;
        void main(){
          float r=length(disc);
          float aa=clamp(.56*fwidth(r),.003,.14);
          float trim=smoothstep(.825-aa,.825+aa,r);
          float bevel=smoothstep(.89-aa,.89+aa,r)*(1.-smoothstep(.959-aa,.959+aa,r));
          vec3 amber=vec3(.87,.32,.008);
          vec3 copper=vec3(.50,.126,.001);
          vec3 sun=vec3(1.,.74,.134);
          float sweep=1.-smoothstep(0.,.17,abs(dot(disc,vec2(.58,.82))-2.5*roll));
          float light=clamp(.54+.47*disc.y-.35*disc.x-.3*roll,0.,1.);
          vec3 rim=mix(copper,mix(amber,sun,light),bevel);
          rim+=vec3(.4,.38,.31)*sweep*bevel;
          // Fold each octant onto the two edges of a compass point.
          vec2 a=abs(disc);
          vec2 q=vec2(max(a.x,a.y),min(a.x,a.y));
          float d=min(dot(q,vec2(.194,.981))-.13,dot(q,vec2(.886,-.464))-.144);
          float edgeAA=clamp(.54*fwidth(d),.004,.11);
          float star=1.-smoothstep(-edgeAA,edgeAA,d);
          float outline=1.-smoothstep(.009,.032+edgeAA,abs(d));
          float facet=step(.0,disc.x*disc.y*(a.x-a.y));
          vec3 emblem=mix(mix(amber,sun,facet),copper,outline);
          vec3 tint=mix(amber,emblem,star);
          // Preserve the view of ramps, terrain and skiers at every distance.
          float coverage=mix(.086+.035*sweep,.24+.08*facet,star);
          coverage=mix(coverage,.48,outline);
          coverage=mix(coverage,.65-.08*bevel,trim);
          gl_FragColor=vec4(mix(tint,rim,trim),coverage*distanceFade);
          #include <colorspace_fragment>
        }`
    });
    const stamped=new T.InstancedMesh(new T.CircleGeometry(1,48),glass,limit);
    stamped.renderOrder=4;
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
          gl_FragColor=vec4(.19,.31,.52,a*a*.17);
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
            glint(hit.x,hit.y,hit.z,r*(.35+flash*.64),.42*flash*Course.smooth(3,8,d),.19);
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
