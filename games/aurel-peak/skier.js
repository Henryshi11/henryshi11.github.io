/* Shared alpine ski kit. Each rider has a palette and fourteen articulated
   segments, submitted as a single mesh. Local downhill is negative Z. */
(() => {
  'use strict';
  const palettes=[
    [0x00bcaf,0x12557e,0xffce35,0xe5fbff],
    [0x6650df,0x2b2559,0xfa7395,0xfff2d8],
    [0xed4565,0x732454,0x65ece1,0x192444],
    [0xffb018,0x1d435d,0xe45439,0x214467],
    [0x008de9,0x12335b,0xe2ff5d,0xddeef9],
    [0x95ce30,0x21526a,0x00dbda,0x243a5c]
  ];
  const main=0,deep=1,accent=2,cap=3,ink=4,white=5,pants=6,metal=7,lens=8;
  let kit;
  function build(T){
    const xyz=[],faces=[],part=[],tone=[];
    const v=(n,c,x,y,z)=>{xyz.push(x,y,z);part.push(n);tone.push(c);};
    function shell(n,c,rows,count=12){
      const start=part.length;
      for(const [j,[y,w,d,z=0,x=0]] of rows.entries()){
        for(let i=0;i<count;i++){
          const a=2*Math.PI*i/count;
          v(n,c,x+w*Math.sin(a),y,z+d*Math.cos(a));
          if(j){
            const b=start+j*count+i,a=b-count,k=i===count-1?1-count:1;
            faces.push(a,a+k,b,b,a+k,b+k);
          }
        }
      }
      const top=start+(rows.length-1)*count;
      for(let i=1;i<count-1;i++)faces.push(start,start+i+1,start+i,top,top+i,top+i+1);
    }
    function shape(n,c,g){
      const start=part.length,p=g.attributes.position;
      for(let i=0;i<p.count;i++)v(n,c,p.getX(i),p.getY(i),p.getZ(i));
      for(const i of g.index.array)faces.push(start+i);
      g.dispose();
    }
    function oval(n,c,x,y,z,w,h,d){
      shape(n,c,new T.SphereGeometry(1,10,7).scale(w,h,d).translate(x,y,z));
    }
    function rod(n,c,a,b,r){
      const p=new T.Vector3(...a),q=new T.Vector3(...b),dir=q.clone().sub(p);
      const g=new T.CylinderGeometry(r,r,dir.length(),6);
      g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),dir.normalize()));
      shape(n,c,g.translate(...p.lerp(q,.5).toArray()));
    }
    // Powder skirt, raised hood, zipper and crossed shoulder panels.
    shell(0,pants,[[-.078,.11,.08],[-.052,.181,.129],[.02,.186,.141],[.11,.145,.118]],16);
    shell(0,deep,[[.004,.191,.148],[.019,.211,.157],[.075,.208,.166],[.087,.203,.157]],16);
    shell(0,main,[[.078,.215,.17],[.115,.212,.166],[.132,.201,.153],[.158,.205,.157],[.195,.191,.145],
      [.264,.196,.154],[.397,.222,.162],[.465,.214,.139],[.50,.149,.12]],18);
    shell(0,white,[[.332,.217,.164],[.352,.219,.166]],18);
    shell(0,deep,[[.435,.222,.158],[.47,.207,.146],[.51,.153,.123],[.543,.105,.106]],18);
    shell(0,accent,[[.485,.136,.148],[.517,.15,.148],[.551,.131,.14]],14);
    shell(0,deep,[[.345,.075,.042,.151],[.395,.157,.074,.138],[.448,.18,.071,.12],[.518,.12,.041,.101]],14);
    shell(0,main,[[.371,.113,.058,.164],[.402,.168,.072,.145],[.432,.181,.066,.149],[.457,.172,.061,.144]],14);
    rod(0,ink,[0,.025,-.163],[0,.445,-.163],.008);
    oval(0,accent,0,.377,-.17,.012,.024,.008);
    for(const s of [-1,1]){
      rod(0,deep,[.147*s,.14,-.111],[.123*s,.231,-.123],.008);
      rod(0,accent,[.103*s,.268,.135],[.014*s,.305,.158],.012);
      rod(0,white,[.108*s,.266,.136],[.023*s,.204,.151],.009);
    }
    // Helmet shell, ears, a racing stripe and a continuous curved visor.
    shell(1,ink,[[-.022,.099,.092],[.021,.101,.121,-.015],[.077,.106,.126,-.014],[.141,.115,.124]],14);
    shell(1,cap,[[.073,.11,.111,.017],[.118,.129,.145],[.175,.133,.145],[.218,.114,.127],[.244,.086,.105],[.265,.043,.058],[.27,.011,.017]],18);
    shell(1,ink,[[.101,.132,.148],[.144,.137,.15]],16);
    shell(1,main,[[.107,.136,.153],[.125,.138,.154]],16);
    for(const s of [-1,1]){
      oval(1,ink,.119*s,.09,.013,.022,.065,.058);
      oval(1,accent,.138*s,.093,.006,.008,.026,.032);
      const stripe=[[.048*s,.17,.14],[.045*s,.218,.12],[.039*s,.246,.096],[.032*s,.267,.038],
        [.032*s,.267,-.038],[.039*s,.246,-.096],[.045*s,.218,-.12],[.05*s,.17,-.14]];
      for(let i=1;i<stripe.length;i++)rod(1,main,stripe[i-1],stripe[i],.008);
    }
    function visor(c,width,h,z){
      const count=16,start=part.length;
      for(let j=0;j<=4;j++)for(let i=0;i<=count;i++){
        const u=2*i/count-1,t=j*.25;
        v(1,c,u*width,.128+(t-.5)*h*(1-.39*u**6)+.026*(1-t)*Math.exp(-47*u*u),
          z+.104*u*u-.01*Math.sin(t*Math.PI));
        if(i<count&&j<4){const a=start+j*(count+1)+i,b=a+count+1;faces.push(a,b,b+1,a,b+1,a+1);}
      }
    }
    visor(ink,.143,.137,-.166);visor(lens,.135,.11,-.177);
    for(let i=0;i<2;i++){
      const s=i*2-1,boot=2+i;
      // Sidecut, upturned tips and layered edges of a pair of skis.
      const path=[[-.95,.018,.115],[-.92,.057,.085],[-.855,.063,.035],[-.775,.063,.01],[-.59,.056,.009],
        [-.12,.045,.016],[.28,.046,.014],[.65,.057,.009],[.715,.052,.022],[.746,.042,.049]];
      for(let j=1;j<path.length;j++){
        const base=part.length;
        for(const [z,w,y] of [path[j-1],path[j]]){
          v(boot,ink,-w,y,z);v(boot,ink,w,y,z);
          v(boot,white,w,y+.012,z);v(boot,white,-w,y+.012,z);
        }
        for(let k=0;k<3;k++) {
          const a=base+[0,1,3][k],b=base+[1,2,0][k];
          faces.push(a,b,b+4,a,b+4,a+4);
        }
        const c=[ink,accent,main,ink,main,deep,main,accent,main,ink][j];
        for(const [z,w,y] of [path[j-1],path[j]])for(const u of [-1,1])v(boot,c,u*w,y+.013,z);
        faces.push(base+8,base+10,base+9,base+10,base+11,base+9);
      }
      shell(boot,ink,[[.026,.048,.21,-.04],[.059,.056,.215,-.04],[.079,.057,.151,-.04]]);
      shell(boot,white,[[.064,.065,.157,-.046],[.117,.065,.142,-.041],[.16,.074,.075],[.225,.071,.074,-.013]]);
      shell(boot,deep,[[.084,.068,.143,-.052],[.116,.071,.137,-.05],[.138,.061,.126,-.045]]);
      shell(boot,accent,[[.152,.077,.086,-.005],[.175,.078,.083,-.009]]);
      // Segments from proximal to distal. Gussets overlap at full flex.
      shell(4+i,pants,[[-.035,.056,.052],[.008,.083,.092],[.072,.086,.086],[.115,.074,.076],
        [.132,.081,.078],[.19,.074,.073],[.26,.066,.071],[.28,.078,.079],[.33,.08,.08]]);
      shell(4+i,deep,[[.225,.075,.077],[.263,.076,.078]]);
      shell(4+i,accent,[[.261,.078,.08],[.281,.081,.081]]);
      shell(6+i,pants,[[-.064,.074,.073],[0,.105,.106],[.12,.1,.107],[.24,.09,.096],[.26,.097,.095],
        [.291,.088,.101],[.332,.093,.095],[.382,.061,.057],[.4,.025,.028]]);
      oval(6+i,deep,.061*s,.145,.016,.046,.08,.079);
      shell(8+i,main,[[-.069,.03,.03],[-.047,.064,.069],[.01,.088,.083],[.1,.08,.078],[.173,.07,.068],
        [.19,.074,.072],[.25,.065,.069],[.288,.053,.054],[.303,.014,.015]]);
      shell(8+i,white,[[.08,.088,.087],[.106,.086,.085]]);
      shell(8+i,accent,[[.106,.086,.085],[.137,.083,.082]]);
      shell(10+i,main,[[-.045,.032,.042],[.01,.069,.073],[.104,.068,.065],[.145,.057,.063],[.17,.06,.062],[.234,.046,.049]]);
      shell(10+i,deep,[[.147,.064,.067],[.183,.062,.064],[.23,.051,.054]]);
      shell(10+i,accent,[[.18,.064,.067],[.193,.062,.065]]);
      // Glove, pole grip, tapered carbon shaft, tip and snow basket.
      const hand=12+i;
      oval(hand,ink,0,0,0,.057,.075,.06);
      oval(hand,deep,-s*.045,.006,0,.023,.045,.032);
      shell(hand,ink,[[-.11,.022,.022],[.105,.021,.021]],8);
      shell(hand,accent,[[.087,.027,.027],[.107,.026,.026]],8);
      shell(hand,metal,[[-1.065,.007,.007],[-.098,.012,.012]],7);
      shell(hand,main,[[-.38,.011,.011],[-.094,.014,.014]],7);
      shell(hand,ink,[[-1.005,.052,.052],[-.989,.052,.052]],9);
    }
    const g=new T.BufferGeometry();
    g.setAttribute('position',new T.Float32BufferAttribute(xyz,3));
    g.setAttribute('joint',new T.Float32BufferAttribute(part,1));
    g.setAttribute('tone',new T.Float32BufferAttribute(tone,1));
    g.setIndex(faces);g.computeVertexNormals();
    g.boundingSphere=new T.Sphere(new T.Vector3(0,.78,0),1.9);
    return g;
  }

  function create(T,scene,index){
    if(!kit)kit=build(T);
    const {sin,cos,sqrt,min,max,abs}=Math,V=T.Vector3;
    const up=new V(0,1,0),right=new V(),back=new V(),basis=new T.Matrix4();
    const root=new T.Group(),body=new T.Group();
    scene.add(root);root.add(body);
    const rig=Array.from({length:14},()=>new T.Matrix4());
    const colors=[...palettes[index%palettes.length],0x111d38,0xfff7e3,0x213454,0x86a3b5,0x00dcee].map(c=>new T.Color(c));
    const sun=scene.children.find(o=>o.isDirectionalLight);
    const material=new T.ShaderMaterial({
      transparent:true,fog:true,uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),
        rig:{value:rig},swatch:{value:colors},light:{value:1}},
      vertexShader:`
        uniform mat4 rig[14];
        uniform vec3 swatch[9];
        attribute float joint,tone;
        varying vec3 N,E,albedo;
        varying float gloss;
        #include <fog_pars_vertex>
        void main(){
          mat4 world=modelMatrix*rig[int(joint)];
          vec4 pos=world*vec4(position,1.);
          vec4 mvPosition=viewMatrix*pos;
          N=normalize(mat3(world)*normal);
          E=cameraPosition-pos.xyz;
          albedo=swatch[int(tone)];
          gloss=tone>7.5?2.:joint==1.||joint==2.||joint==3.?.52:.09;
          gl_Position=projectionMatrix*mvPosition;
          #include <fog_vertex>
        }`,
      fragmentShader:`
        uniform float light;
        varying vec3 N,E,albedo;
        varying float gloss;
        #include <fog_pars_fragment>
        void main(){
          vec3 n=normalize(N),v=normalize(E),l=normalize(vec3(-.63,.58,-.48));
          float rim=pow(1.-abs(dot(n,v)),3.);
          vec3 c=albedo*(vec3(.58,.73,.95)*(.91+.20*n.y)+light*vec3(1.,.89,.72)*max(0.,dot(l,n)));
          c+=vec3(1.,.88,.61)*light*(gloss*pow(max(0.,dot(n,normalize(v+l))),38.)+.13*rim);
          if(gloss>1.5){
            vec3 r=reflect(-v,n);
            float ridge=.025+.073*sin(r.x*17.)+.04*sin(31.*r.x);
            c=mix(vec3(.03,.63,.92),vec3(.011,.074,.17),smoothstep(-.42,0.,r.y));
            c=mix(c,mix(vec3(1.,.75,.22),vec3(.76,.13,.33),smoothstep(.1,.48,r.y)),smoothstep(ridge-.03,ridge+.01,r.y));
            c+=vec3(1.,.85,.61)*pow(max(0.,dot(r,normalize(vec3(-.41,.24,-.8)))),45.);
          }
          float coverage=smoothstep(1.45,4.1,1./gl_FragCoord.w);
          if(coverage<.02)discard;
          gl_FragColor=vec4(c,coverage);
          #include <colorspace_fragment>
          #include <fog_fragment>
        }`
    });
    body.add(new T.Mesh(kit,material));
    const shadow=new T.Mesh(new T.PlaneGeometry(1.8,2.3).rotateX(-Math.PI*.5),new T.ShaderMaterial({
      transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,
      uniforms:{alpha:{value:1},stance:{value:.185}},
      vertexShader:`varying vec2 at; void main(){at=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 at;uniform float alpha,stance;
        void main(){
          vec2 p=at-vec2(.18,.11);
          float h=exp(-dot(p,p)*6.)*.34;
          float r=abs(abs(at.x)-stance);
          float edge=(1.-smoothstep(.025,.11,r))*(1.-smoothstep(.54,.86,abs(at.y+.045)));
          gl_FragColor=vec4(.09,.22,.39,alpha*(h+.28*edge));
        }`
    }));
    root.add(shadow);
    const hip=new V(),knee=new V(),boot=new V(),elbow=new V(),hand=new V(),shoulder=new V(),pelvis=new V(),neck=new V();
    const delta=new V(),bend=new V(),scale=new V(),turn=new T.Quaternion(),angles=new T.Euler();
    function set(j,p,x,y,z){
      turn.setFromEuler(angles.set(x,y,z,'YXZ'));
      rig[j].compose(p,turn,scale.set(1,1,1));
    }
    function segment(j,a,b,len){
      delta.subVectors(b,a);const distance=delta.length();
      turn.setFromUnitVectors(up,delta.normalize());
      rig[j].compose(a,turn,scale.set(1,distance/len,1));
    }
    function joint(a,b,out,dx,dy,dz,len){
      delta.subVectors(b,a);
      const d=delta.length();
      delta.normalize();
      bend.set(dx,dy,dz);bend.addScaledVector(delta,-delta.dot(bend)).normalize();
      out.lerpVectors(a,b,.5).addScaledVector(bend,sqrt(max(0,len*len-d*d*.25)));
    }
    const groundQ=new T.Quaternion(),u=new V();
    function update(dt,p,normal){
      const t=p.time,phase=index*2.36,air=p.air,land=p.landing,wave=p.wave,tuck=p.tuck*(1-wave);
      const lean=max(-.75,min(.75,p.lean)),carve=abs(lean),bob=.013*sin(4.52*t+phase)+.006*sin(8*t);
      const h=p.heading,v=min(1,p.speed/30),gap=max(0,p.y-p.groundY);
      const side=p.side||1;
      // In the air the hips follow the velocity, not the bank below.
      function tangent(n,q){
        back.set(sin(h),0,cos(h));right.crossVectors(n,back).normalize();back.crossVectors(right,n);
        q.setFromRotationMatrix(basis.makeBasis(right,n,back));
      }
      root.position.set(p.x,p.y,p.z);
      tangent(normal,groundQ);shadow.quaternion.copy(groundQ);
      shadow.position.set(0,.042-gap,0);
      shadow.material.uniforms.alpha.value=max(0,1-gap*.46);
      shadow.visible=gap<2.1;
      tangent(u.copy(normal).lerp(up,air).normalize(),body.quaternion);
      material.uniforms.light.value=sun?sun.intensity*.55:1;
      const stance=.179+.029*carve-.045*tuck-.038*air,bendLoad=.11*tuck+.145*land+.095*air;
      shadow.material.uniforms.stance.value=stance;
      const twist=lean*.37+side*wave*.87+air*.22*sin(phase);
      pelvis.set(lean*.43,.765+bob-.17*carve-bendLoad,.048+.085*tuck+.085*land+.036*carve);
      set(0,pelvis,-.24-.14*v-.32*tuck-.16*land+.19*wave,twist,-lean*.46);
      neck.set(0,.525,-.012).applyMatrix4(rig[0]);
      set(1,neck,-.093-.09*tuck+.07*wave,lean*.17+side*wave*2.11,-lean*.27);
      for(let i=0;i<2;i++){
        const s=2*i-1,inside=max(0,s*lean);
        boot.set(s*stance,.025+air*(.19+.11*s*sin(phase)),s*(.17*lean+air*.074)-.012);
        set(2+i,boot,.09*air*(1+s*sin(phase)),s*.027+air*.21*sin(phase),-.73*lean);
        boot.set(0,.136,-.012).applyMatrix4(rig[2+i]);
        hip.set(.10*s,0,0).applyMatrix4(rig[0]);
        joint(hip,boot,knee,.15*s+.35*lean,.12,-1,.341);
        segment(4+i,knee,boot,.34);segment(6+i,hip,knee,.34);
        shoulder.set(s*.203,.43,-.015).applyMatrix4(rig[0]);
        const salute=s===-side?wave:0;
        const swing=.029*sin(t*4.52+phase+i*Math.PI);
        hand.copy(shoulder);
        hand.x+=s*(.171+.12*inside+.202*air-.15*tuck+.052*salute);
        hand.y+=-.279-.16*inside+.175*tuck+.15*air+swing+.584*salute;
        hand.z+=-.235-.16*tuck+.193*air-.05*s*lean+.32*salute;
        joint(shoulder,hand,elbow,s,-.12,1,.264);
        segment(8+i,shoulder,elbow,.264);segment(10+i,elbow,hand,.264);
        // The ski-pole basket just grazes the snow on the inside turn.
        const reach=max(.05,min(.925,(hand.y-.044-.105*tuck-.13*air)/1.065));
        const pitch=-Math.acos(reach)-.36*salute;
        set(12+i,hand,pitch,s*(.17+.28*air),s*(.18+.04*carve));
      }
    }
    return {root,update};
  }
  globalThis.PeakSkier={create};
})();
