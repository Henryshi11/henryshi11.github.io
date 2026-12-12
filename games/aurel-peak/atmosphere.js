/* Storm bands follow the descent, so a timed run always has the same wind. */
(() => {
  'use strict';
  const {smooth,clamp,random}=Course;
  function climate(s,ride){
    const f=s<1152?s:(s-1152)%1152,cycle=Math.floor(s/1152);
    const event=(a,b,c,d)=>smooth(a,b,f)*(1-smooth(c,d,f));
    // In freeride, change the length, drift direction and position of
    // the front at each new pass. Both ends blend into clear weather.
    const shift=cycle?Math.sin(cycle*1.72)*92:0;
    const squall=event(443+shift,613+shift,702+shift,866+shift);
    const shower=event(181,278,321,407);
    const late=event(855,925,962,1062);
    const sign=cycle%2?-1:1;
    const variable=cycle ? .78+.21*Math.sin(cycle*2.5) : 1;
    const blast=clamp(.82+.21*Math.sin(f*.067)+.13*Math.sin(f*.142+.5),.45,1);
    ride.storm=clamp(.34*shower+squall*variable*(.88+.12*blast)+late*.22,0,1);
    ride.gust=sign*blast*(.61*shower-squall*variable+.50*late);
    ride.warning=f>388+shift&&f<519+shift?'Snow squall ahead':f>131&&f<220?'Crosswind ahead':'';
  }
  function create(T,scene,cam,low){
    const rand=random(80903),n=low?2300:6200;
    const geo=new T.BufferGeometry(),particles=new Float32Array(n*3);
    for(let i=0;i<n*3;i++)particles[i]=rand();
    geo.setAttribute('position',new T.BufferAttribute(particles,3));
    const uni={wind:{value:new T.Vector3()},amount:{value:0},flow:{value:0},clock:{value:0},scale:{value:1}};
    // A moving periodic volume rather than a screen overlay. Flakes accelerate
    // towards the edge of the field of view as the rider passes them.
    const flakes=new T.Points(geo,new T.ShaderMaterial({
      uniforms:uni,transparent:true,depthWrite:false,
      vertexShader:`
      uniform float amount,flow,clock,scale;
      uniform vec3 wind;
      varying float alpha,turn,streak;
      void main(){
        float r=fract(position.x*211.+position.z*13.);
        float gate=fract(position.y*325.14);
        vec3 box=vec3(38.,24.,45.);
        vec3 drift=wind*(.7+.45*r);
        drift.x+=.58*sin(1.7*clock+gate*41.);
        drift.z+=.46*cos(clock*1.2+r*14.);
        vec3 delta=mod((position-.5)*box+drift-cameraPosition+box*.5,box)-box*.5;
        vec4 eye=viewMatrix*vec4(delta,0.);
        float d=max(.1,-eye.z);
        vec3 v=mat3(viewMatrix)*vec3(22.*flow,-5.,0.);
        vec2 trail=v.xy+eye.xy*(v.z/d+1.8);
        turn=atan(trail.y,trail.x);
        streak=1.+min(4.5,length(trail)*.155);
        float opacity=smoothstep(.95,3.6,d)*(1.-smoothstep(13.,22.,length(delta)));
        alpha=opacity*(.57+.43*r)*smoothstep(gate*.93,gate*.93+.10,amount);
        gl_Position=projectionMatrix*vec4(eye.xyz,1.);
        gl_PointSize=clamp(scale*(.019+.036*r)*streak/d,1.6,37.);
      }`,
      fragmentShader:`
      varying float alpha,turn,streak;
      void main(){
        vec2 uv=(gl_PointCoord-.5)*2.;
        uv.y=-uv.y;
        uv=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*uv;
        uv.y*=streak;
        float a=alpha*(1.-smoothstep(.20,1.,dot(uv,uv)));
        gl_FragColor=vec4(.94,.98,1.,a*.92);
      }`
    }));
    flakes.frustumCulled=false;flakes.renderOrder=7;scene.add(flakes);
    // Ground spindrift rolls through the pass in translucent shredded sheets.
    const count=low?13:24,field=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.ShaderMaterial({
      uniforms:uni,transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true,
      vertexShader:`
        varying vec2 tex;varying float fade,seed;
        void main(){
          tex=uv;
          vec4 eye=modelViewMatrix*instanceMatrix*vec4(position,1.);
          seed=instanceMatrix[3].z*.15;
          fade=smoothstep(4.,18.,-eye.z)*(1.-smoothstep(52.,98.,-eye.z));
          gl_Position=projectionMatrix*eye;
        }`,
      fragmentShader:`
        uniform float amount,clock,flow;
        varying vec2 tex;varying float fade,seed;
        float noise(vec2 p){
          vec2 k=floor(p),f=fract(p); f=f*f*(3.-2.*f);
          float n=k.x+37.*k.y;
          vec4 q=fract(sin(n+vec4(0.,1.,37.,38.))*21412.724);
          return mix(mix(q.x,q.y,f.x),mix(q.z,q.w,f.x),f.y);
        }
        void main(){
          vec2 q=vec2(tex.x*5.-clock*flow*2.+seed,tex.y*3.+seed);
          float dust=.6*noise(q)+.29*noise(q*2.3+clock*.24)+.11*noise(q*6.);
          vec2 uv=tex*2.-1.;
          float w=max(0.,1.-dot(uv,uv));
          gl_FragColor=vec4(.86,.92,.98,fade*amount*w*w*smoothstep(.23,.76,dust)*.77);
        }`
    }),count);
    field.frustumCulled=false;field.renderOrder=4;scene.add(field);
    const item=new T.Object3D(),calm=scene.fog.color.clone(),storm=new T.Color(0x9db4ca);
    const system=Array.from({length:count},()=>({x:0,z:Infinity,w:rand(),h:rand()}));
    let prev=0,base=0;
    function update(s,dt,origin){
      const level=s.storm||0,gust=s.gust||0;
      scene.fog.color.copy(calm).lerp(storm,level);
      scene.fog.density=.0034+.0076*level;
      const reset=-s.z<prev-8||Math.abs(-s.z-prev)>130;
      prev=-s.z;
      if(reset)for(const q of system)q.z=Infinity;
      uni.wind.value.z+=origin-base;base=origin;
      flakes.visible=field.visible=level>.011;
      if(!flakes.visible)return;
      uni.flow.value=gust;uni.amount.value=level;
      uni.wind.value.x+=dt*gust*22;uni.wind.value.y-=dt*4.6;
      uni.clock.value+=dt;uni.scale.value=Math.min(1360,innerHeight*.94);

      for(let i=0;i<count;i++){
        const q=system[i];
        if(q.z>s.z+3||q.z<s.z-107||Math.abs(q.x-s.x)>54){
          q.z=s.z-(Number.isFinite(q.z)?86+rand()*16:6+i/count*94);
          q.x=Course.center(-q.z)+(rand()-.5)*48-gust*9;
        }
        q.x+=gust*dt*(10+6*q.h);
        const h=1.5+q.h*5,x=q.x;
        item.position.set(x,Course.height(x,q.z)+h*.24+origin*.33,q.z+origin);
        item.rotation.z=clamp((Course.height(x+5,q.z)-Course.height(x-5,q.z))*.10,-.42,.42);
        item.scale.set(18+q.w*28,h,1);item.updateMatrix();
        field.setMatrixAt(i,item.matrix);
      }
      field.instanceMatrix.needsUpdate=true;
    }
    return update;
  }
  globalThis.PeakWeather={climate,create};
})();
