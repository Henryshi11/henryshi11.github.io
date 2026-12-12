(() => {
  function create(T, scene) {
    const root=new T.Group(), plates=new T.Group();
    scene.add(root);root.add(plates);
    const time={value:0},dusk={value:0},storm={value:0};
    const noiseData=new Uint8Array(128*128),rng=Course.random(9081);
    for(let i=0;i<noiseData.length;i++)noiseData[i]=Math.floor(rng()*256);
    const noiseMap=new T.DataTexture(noiseData,128,128,T.RedFormat);
    noiseMap.wrapS=noiseMap.wrapT=T.RepeatWrapping;noiseMap.magFilter=noiseMap.minFilter=T.LinearFilter;noiseMap.needsUpdate=true;
    const grad = new T.ShaderMaterial({
      side:T.BackSide,depthWrite:false,
      uniforms:{clock:time,dusk,storm,noiseMap:{value:noiseMap}},vertexShader:`
        varying vec3 ray;
        void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
      `,fragmentShader:`
        varying vec3 ray;uniform float clock,dusk,storm;
        uniform sampler2D noiseMap;
        float noise(vec2 p){return texture2D(noiseMap,(p+.5)/128.).r;}
        float fb(vec2 p){return noise(p)*.57+noise(p*2.07)*.28+noise(p*4.15)*.15;}
        void main(){
          vec3 d=normalize(ray);float h=d.y;
          vec3 c=mix(vec3(.85,.922,1.),vec3(.29,.59,.91),smoothstep(-.03,.16,h));
          c=mix(c,vec3(.115,.315,.701),smoothstep(.07,.48,h));
          c=mix(c,vec3(.09,.21,.55),smoothstep(.33,.88,h));
          vec2 uv=d.xz/(max(h,.012)+.12);
          float wisps=fb(uv*vec2(1.5,6.)+vec2(clock*.002,fb(uv*1.7)*1.5));
          c=mix(c,vec3(.93,.96,1.),smoothstep(.49,.78,wisps)*.35*smoothstep(.005,.16,h));
          vec2 sea=d.xz/(max(.012,-h)+.11);
          float n=fb(sea*vec2(1.4,2.7)+vec2(clock*.005,0));
          vec3 bank=mix(vec3(.61,.72,.88),vec3(.985,.96,.91),smoothstep(.27,.76,n));
          c=mix(c,bank,smoothstep(.012,.17,-h));
          vec3 sunset=mix(vec3(.99,.64,.47),vec3(.43,.38,.64),smoothstep(.02,.32,h));
          sunset=mix(sunset,vec3(.12,.17,.39),smoothstep(.28,.85,h));
          sunset+=vec3(.15,.095,.09)*smoothstep(.49,.78,wisps)*smoothstep(.01,.2,h);
          sunset=mix(sunset,bank*vec3(1.,.78,.82),smoothstep(.01,.17,-h));
          c=mix(c,sunset,dusk);
          // Move one sun across the ridge. Crossfading two independently
          // painted discs produced blue sunspots during the transition.
          float az=mix(-.756,.354,dusk);
          vec3 light=normalize(vec3(sin(az),mix(.34,.23,dusk),-cos(az)));
          float halo=clamp(dot(d,light),0.,1.);
          c+=mix(vec3(.31,.18,.065),vec3(.36,.21,.065),dusk)*pow(halo,11.);
          c+=mix(vec3(.23,.21,.15),vec3(.35,.32,.20),dusk)*pow(halo,93.);
          c+=vec3(.32,.28,.15)*pow(halo,1140.);
          c=mix(c,vec3(1.,.98,.855),smoothstep(.99942,.99962,halo));
          // Sheared bands of low cloud slide across the ridge as the whiteout
          // overtakes the rider. Keep the lower edge close to the ground fog.
          if(storm>.001){
            vec2 flow=d.xz/(max(.0,h)+.14)+vec2(clock*.115,-clock*.014);
            float front=fb(flow*vec2(1.8,3.9)+vec2(fb(flow+clock*.034)*1.62,0.));
            float scatter=fb(flow*vec2(4.1,5.3)+vec2(-clock*.067,4.81));
            float cover=smoothstep(.22,.79,.76*front+.24*scatter);
            vec3 cloud=mix(vec3(.305,.404,.551),vec3(.717,.794,.846),cover);
            vec3 stormSky=mix(vec3(.616,.706,.792),cloud,smoothstep(-.035,.18,h));
            stormSky+=vec3(.11,.115,.122)*pow(halo,9.)*(.15+.85*cover);
            c=mix(c,stormSky,storm);
          }
          gl_FragColor=vec4(c,1.);
        }`});
    const sky=new T.Mesh(new T.SphereGeometry(4900,44,20),grad); sky.renderOrder=-100;root.add(sky);
    const loader=new T.TextureLoader(), cache=new Map(), loads=[];
    function texture(path){
      if(!cache.has(path)){
        let done; loads.push(new Promise(r=>done=r));
        const tex=loader.load(path,()=>done(),undefined,()=>done());tex.anisotropy=4;cache.set(path,tex);
      }
      return cache.get(path);
    }
    function plate(path,az,arc,low,high,r,order,haze=0,opacity=1,flip=false,drift=0){
      const rad=Math.PI/180, geo=new T.PlaneGeometry(1,1,36,1), pos=geo.attributes.position;
      for(let i=0;i<pos.count;i++){
        const u=geo.attributes.uv.getX(i),v=geo.attributes.uv.getY(i),a=(az+(u-.5)*arc)*rad;
        pos.setXYZ(i,Math.sin(a)*r,r*Math.tan((low+(high-low)*v)*rad),-r*Math.cos(a));
        if(flip)geo.attributes.uv.setX(i,1-u);
      }
      geo.computeBoundingSphere();
      const mat=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,
        uniforms:{map:{value:texture(path)},dusk,storm,haze:{value:haze},alpha:{value:opacity},clock:time,wind:{value:drift}},
        vertexShader:`varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
        fragmentShader:`
        varying vec2 v; uniform sampler2D map; uniform float haze,alpha,clock,wind,dusk,storm;
        void main(){vec2 p=v;p.x+=sin(clock*.055+v.y*5.)*.009*wind;
          vec4 t=texture2D(map,clamp(p,.001,.999));float edge=smoothstep(.001,.055,min(v.x,1.-v.x));
          float foot=smoothstep(.003,.15,v.y);float a=t.a*alpha*edge*foot;if(a<.003)discard;
          vec3 c=mix(t.rgb,vec3(.72,.83,.93),haze+(.09*(1.-v.y)));
          c+=vec3(.045,.018,-.007)*smoothstep(.55,.94,max(c.r,c.b));
          float lit=smoothstep(.49,.96,c.r);
          vec3 duskC=c*mix(vec3(.63,.56,.77),vec3(1.09,.81,.69),lit);
          vec3 plate=mix(c,duskC,dusk);
          plate=mix(plate,vec3(.602,.701,.812),storm*.72);
          a*=1.-smoothstep(.06,1.,storm)*(.94-.34*abs(wind));
          gl_FragColor=vec4(plate,a);}`});
      const mesh=new T.Mesh(geo,mat);mesh.renderOrder=order;plates.add(mesh);
    }
    const far='art/strip-1-far-snow.webp',cloud='art/vista-cloud-bank.webp',wisps='art/trans-clouds.webp';
    for(let i=0;i<7;i++)plate(far,i*360/7,64,-5,5+(i%2),3400,-70,.44,1,i%2===0);
    for(let i=0;i<6;i++)plate(wisps,18+i*60,74,6+(i%2)*4,17+(i%2)*4,3300,-69,.20,.78,i%2===1,1);
    plate('art/eastern-snow.webp',-68,66,-10,20,2680,-57,.22);
    plate('art/vista-snow-sanctuary.webp',23,64,-11,14.8,2550,-56,.15);
    plate('art/vista-twin-rings-ornate.webp',-19,40,-8.5,14.8,1820,-54,.055);
    plate('art/eastern-snow.webp',130,66,-10,16,2450,-57,.35,1,true);
    plate('art/vista-snow-sanctuary.webp',-142,62,-12,14,2350,-57,.32,1,true);
    const foot='art/trans-blue-mountains.webp';
    for(let i=0;i<6;i++)plate(foot,4+i*60,78,-10,-.5+(i%3),1600,-47,.35,1,i%2===0);
    const rand=Course.random(52);
    for(let i=0;i<16;i++){
      const a=i*22.5+rand()*7; const h=3+rand()*4;
      plate(cloud,a,25+rand()*26,-10-rand()*3,-6+h,1180+rand()*260,-41+i*.01,.15,.82,i%2===0,1);
    }
    return {ready:Promise.all(loads),update(pos,t,distance,strength=0,whiteout=0){
      storm.value=whiteout;
      dusk.value=strength;
      root.position.copy(pos);time.value=t;
      plates.position.set(-pos.x*.53+35*Math.sin(distance/1200),42*Math.sin(distance/960),176*Math.sin(distance/750));
      plates.rotation.y=.065*Math.sin(distance/1330);
    }};
  }
  globalThis.PeakSky={create};
})();
