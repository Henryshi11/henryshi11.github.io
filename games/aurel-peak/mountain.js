(() => {
  const {height,center,random,smooth}=Course;
  function snowMaterial(T){
    // Mipmapped wind crust avoids the bright aliasing of per-pixel noise at speed.
    // Two scales of this seamless tile also pick out little ice inclusions.
    const side=256,grain=new Uint8Array(side*side),rng=random(7919);
    for(let i=0;i<grain.length;i++)grain[i]=Math.floor(rng()*256);
    const ice=new T.DataTexture(grain,side,side,T.RedFormat);
    ice.wrapS=ice.wrapT=T.RepeatWrapping;
    ice.generateMipmaps=true;ice.minFilter=T.LinearMipmapLinearFilter;
    ice.magFilter=T.LinearFilter;ice.needsUpdate=true;
    return new T.ShaderMaterial({
      vertexShader:`
        attribute vec2 frost;
        attribute vec2 piste;
        attribute vec4 kicker;
        varying vec3 p,n;
        varying vec2 track;
        varying vec4 launch;
        varying float rim,blackIce;
        void main(){
          p=(modelMatrix*vec4(position,1.)).xyz;n=normal;
          rim=frost.x;blackIce=frost.y;track=piste;launch=kicker;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,
      uniforms:{origin:{value:0},dusk:{value:0},storm:{value:0},ice:{value:ice}},fragmentShader:`
      uniform float origin,dusk,storm;uniform sampler2D ice;
      varying vec3 p,n;varying vec2 track;varying vec4 launch;varying float rim,blackIce;
      float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      float stroke(float d,float radius,float aa){
        return (1.-smoothstep(max(0.,radius-aa),radius+aa,abs(d)))*min(1.,radius/aa);
      }
      void main(){
        vec3 N=normalize(n);float d=distance(cameraPosition,p);
        vec2 snowUV=p.xz-vec2(0.,origin);
        float wide=noise(snowUV*.025), drifts=noise(snowUV*vec2(.27,.06)+wide*2.);
        float grain=noise(snowUV*1.4);float shade=dot(N,normalize(vec3(-.63,.58,-.48)));
        float direct=smoothstep(.14,.84,shade+(.5-wide)*.13);
        float skyshade=noise(snowUV*.008+vec2(0.,31.))*.68+noise(snowUV*.026)*.32;
        float cloud=smoothstep(.32,.78,skyshade)*.72;
        float light=direct*(1.-cloud*.55);
        vec3 col=mix(vec3(.436,.628,.871),vec3(1.,.985,.953),light);
        col+=.023*wide;
        float ribs=sin(snowUV.x*1.34+snowUV.y*.41+wide*9.+drifts*3.);
        float hollow=smoothstep(.42,.80,drifts)*smoothstep(.23,.76,wide);
        float powder=smoothstep(5.,11.,abs(track.x)+drifts*2.);
        col=mix(col,vec3(.57,.76,.91),hollow*(.13+.21*powder)*(1.-smoothstep(56.,144.,d)));
        vec2 wind=snowUV*vec2(1.35,.43);
        float lip=wind.x+wind.y+.68*sin(wind.y*.9)+1.65*drifts;
        float lee=pow(.5+.5*cos(lip*3.4),7.)*smoothstep(.24,.70,drifts);
        float litLip=pow(.5+.5*cos(lip*3.4+.82),8.);
        col+=((litLip*.059-lee*.096)*(.31+.69*powder)+.022*(grain-.5))*(1.-smoothstep(9.,48.,d));

        // Two-scale wind crust, anti-aliased corduroy, and several shallow old
        // cuts in the snow following the natural curve of the fall line.
        float near=1.-smoothstep(6.,34.,d);
        float crust=texture2D(ice,snowUV*vec2(.032,.015625)).r;
        float crystals=texture2D(ice,snowUV*.125+vec2(.018*drifts,.006*grain)).r;
        float pack=(1.-smoothstep(7.,16.,abs(track.x)+drifts*3.))*(.56+.44*wide)*(.61+.39*smoothstep(.26,.72,drifts));
        float groom=track.x*45.41+drifts*.42+wide*2.;
        float ribsAA=(1.-smoothstep(1.,4.,fwidth(groom)))*pack;
        float ridge=cos(groom)*.041+sin(groom*2.)*.012-.004;
        float blade=track.x*.295+drifts*.021+.071*wide;
        float seam=1.-smoothstep(.011,.036,abs(fract(blade)-.5));
        float fleck=smoothstep(.856,.985,crystals)*smoothstep(.26,.60,crust);
        float scuff=(crust-.5)*.091+(crystals-.55)*.052;
        col+=vec3(1.04,.87,.66)*near*(ridge*ribsAA-.068*seam*pack+scuff-.021);
        col+=vec3(.23,.24,.25)*fleck*near;
        float scrape=track.x+.57*sin(snowUV.y*.35)+1.7*sin(snowUV.y*.11)+wide;
        float aa=clamp(fwidth(scrape),.012,.35);
        float scar=abs(scrape)-4.61;
        float left=stroke(scar,.048,aa)+stroke(scar-.41,.052,aa);
        float right=stroke(scar+.075,.024,aa)+stroke(scar-.32,.029,aa);
        col+=vec3(.16,.121,.07)*(.56*right-left)*(.37+.63*drifts)*(1.-smoothstep(10.,37.,d));
        col+=(.018*ribs+.058*(drifts-.5)+.034*(grain-.5))*(1.-smoothstep(42.,175.,d));
        col=mix(col,vec3(.30,.69,.83)+direct*vec3(.32,.16,.10),rim*(.25+.33*drifts));
        float rock=(1.-smoothstep(.50,.805,N.y))*smoothstep(.18,.69,wide+.13*drifts);
        col=mix(col,mix(vec3(.26,.38,.55),vec3(.57,.65,.75),wide+.16*drifts),rock);

        // Transparent blue ice polished by the wind. Anisotropic striations,
        // fissures, and glints from the sky make it readable even at dusk.
        if(blackIce>.01){
          float coverage=smoothstep(.065,.72,blackIce+.165*(drifts-.5)+.191*(grain-.5));
          float streak=noise(snowUV*vec2(2.1,.38)+drifts*1.08);
          vec3 viewer=normalize(cameraPosition-p);
          vec3 facet=normalize(N+vec3(streak-.5,.0,grain-.5)*.161);
          float facing=1.-abs(dot(facet,viewer));
          vec3 ref=reflect(-viewer,facet);
          float haze=smoothstep(-.25,.29,ref.y);
          float sparkle=pow(max(.0,dot(ref,normalize(vec3(-.31,.34,-.86)))),23.);
          vec3 iceCol=mix(vec3(.135,.45,.695),vec3(.294,.716,.858),drifts*.72+streak*.28);
          float vein=abs(noise(snowUV*vec2(.58,.33)+grain*.091)-.54);
          float cracks=(1.-smoothstep(.008,.042,vein))*(.14+.26*streak)*(1.-smoothstep(15.,46.,d));
          vec3 sky=mix(vec3(.87,.98,1.),vec3(.26,.53,.87),haze);
          iceCol=mix(iceCol,sky,.71*facing*facing);
          iceCol+=vec3(.73,.83,.91)*(cracks+.28*sparkle+.086*streak*streak+.14*fleck);
          iceCol*=.77+.22*light;
          col=mix(col,iceCol,coverage*.97);
        }
        // Track dye is part of the snow shader. The lip stripes cannot float
        // off the snow or flicker as the terrain switches level of detail.
        float u=abs(launch.x),v=launch.y,w=launch.z;
        float fx=clamp(fwidth(launch.x),.025,.49),fy=clamp(fwidth(v),.038,1.);
        if(launch.w>.99 && v<49. && v>-.65 && u<w+1.){
          float a=u-w*.61-.013*v;
          float fadeLane=1.-smoothstep(25.,45.,v);
          float lane=stroke(a,.147,fx)+.60*stroke(a+.42,.052,fx);
          float dash=stroke(fract(v*.165)-.5,.296,fy*.165);
          float ice=smoothstep(-.51,.74,v)*(1.-smoothstep(3.,14.,v))*(1.-smoothstep(-.11,.56,a));
          col=mix(col,vec3(.28,.69,.82)+direct*vec3(.23,.16,.11),ice*(.46+.32*drifts));
          float chevron=abs(v-.72*u-7.2);
          float ticks=max(stroke(chevron,.67,fy),stroke(chevron-3.51,.57,fy)*step(7.2,v-.72*u));
          ticks*=1.-smoothstep(2.22,2.48,u);
          float border=stroke(v-1.1,.41,fy)*(1.-smoothstep(-.15,.15,a));
          float dye=max(ticks,lane*fadeLane*(.44+.56*dash)*smoothstep(-.5,.41,v));
          vec3 teal=mix(vec3(.025,.33,.47),vec3(.03,.62,.73),light);
          float pigment=.71+.22*grain+.07*crust;
          col=mix(col,teal,pigment*min(1.,dye));
          col=mix(col,vec3(.98,.255,.123),pigment*border);
        }
        col*=1.-vec3(.405,.268,.092)*track.y;
        col=mix(col,vec3(.73,.846,.972),smoothstep(156.,564.,d)*.98);
        vec3 alpenglow=col*mix(vec3(.685,.635,.90),vec3(1.043,.786,.704),light);
        col=mix(col,alpenglow,dusk*.87);
        float veil=1.-exp(-.000119*d*d);
        col=mix(col,col*vec3(.79,.846,.927)+vec3(.045,.048,.066),storm);
        col=mix(col,vec3(.616,.706,.792),storm*veil);
        gl_FragColor=vec4(col,1.);}`
    });
  }
  function spruceTexture(T){
    const canvas=document.createElement('canvas');canvas.width=300;canvas.height=512;
    const ctx=canvas.getContext('2d'),rand=random(481), axis=148;
    ctx.fillStyle='#594f52';ctx.beginPath();ctx.moveTo(axis-5,508);ctx.lineTo(axis,11);ctx.lineTo(axis+5,509);ctx.fill();
    function bough(y,reach,sign,drop,light){
      const n=10+Math.floor(Math.abs(reach)*.20);
      for(let j=0;j<n;j++){
        const t=j/n, bx=axis+sign*reach*t, by=y+drop*Math.sin(t*1.85)-t*t*11;
        const scale=(1-t*.70)*(.6+y/600);
        for(let k=0;k<4;k++){
          const x=bx+(rand()-.5)*7, yy=by+(rand()-.5)*7;
          const len=(6+rand()*14)*scale;
          ctx.strokeStyle=k<2?(light?'#315865':'#243e50'):(light?'#527776':'#395665');
          ctx.lineWidth=(2.2+rand()*2.7)*scale;ctx.beginPath();ctx.moveTo(x,yy);
          ctx.quadraticCurveTo(x+sign*len*.6,yy+len*.66,x+sign*len,yy+len*(.45+rand()*.53));ctx.stroke();
        }
        if(t>.06&&rand()>.13){
          ctx.fillStyle=light?(rand()>.42?'#efeede':'#d4e6f0'):(rand()>.56?'#becfdb':'#90acca');
          ctx.beginPath();ctx.ellipse(bx,by-2,Math.max(1,7.85*scale),Math.max(.8,4.3*scale),sign*.18,0,Math.PI*2);ctx.fill();
        }
      }
    }
    for(let row=0;row<37;row++){
      const f=row/37,y=456-f*438, width=123*Math.pow((1-f),.76)+2;
      for(let j=0;j<6;j++){const sign=j%2?1:-1;bough(y+rand()*9,width*(.33+.67*rand()),sign,7+(1-f)*15,sign<0||j===5);}
    }
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;return tex;
  }
  // Each tier carries a whorl of curved, upswept boughs. The rim of each
  // bough rolls over the tips of the needles, exposing a dark underside.
  function spruceCrown(T){
    const pos=[],index=[],tint=[],rng=random(2529),tau=Math.PI*2;
    for(let tier=0;tier<9;tier++){
      const t=tier/9,y=.259+.746*t,count=tier>6?5:7;
      for(let k=0;k<count;k++){
        const a=k*tau/count+tier*2.4+(rng()-.5)*.43;
        const dx=Math.cos(a),dz=Math.sin(a),reach=(.479-.391*t)*(.81+.31*rng());
        const width=(.118-.082*t)*(.90+.19*rng()),drop=(.174-.1*t)*(.83+.27*rng());
        const base=pos.length/3,alt=y+(rng()-.5)*.057,thickness=.031-.011*t;
        const profile=[.55,.98,.84,.08],weight=.7+rng()*.3;
        // A needle skirt beneath each snow load gives every branch a broken
        // silhouette even when viewed from a low camera looking through it.
        for(let j=0;j<3;j++)for(let i=-1;i<=1;i++){
          const u=.34+.465*j,side=i*width*1.87;
          const y=alt-drop*(.99*u+.14*Math.sin(3*u))-.038*Math.abs(i);
          pos.push(reach*u*dx-side*dz,y,reach*u*dz+side*dx);
          tint.push(-1,(i+1)*.5,1-j*.5);
          if(i<1&&j<2){
            const b=base+j*3+i+1;
            index.push(b,b+1,b+3,b+3,b+1,b+4);
          }
        }
        for(let j=0;j<profile.length;j++){
          const u=j/(profile.length-1),swelling=profile[j]*weight,radius=.006+reach*u;
          const cy=alt-drop*(.88*u+.23*Math.sin(u*2.82))+.017*Math.sin(u*9+a);
          const snow=.76+.19*rng();
          for(let i=0;i<6;i++){
            const side=[0,-.84,-1,0,1,.84][i]*width*swelling*(.9+.2*rng());
            const top=[1,.57,-.08,-.78,-.08,.57][i];
            const x=radius*dx-side*dz,z=radius*dz+side*dx;
            pos.push(x,cy+(thickness*top-Math.abs(side)*.17)*swelling,z);
            tint.push(i===3?.025:i===2||i===4?.12:snow, .31+.53*u+.16*t,weight);
            if(j){
              const b=base+9+6*j+i,c=base+9+6*j+(i+1)%6;
              index.push(b-6,c-6,b,b,c-6,c);
            }
          }
        }
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('snowcap',new T.Float32BufferAttribute(tint,3));
    geo.setIndex(index);geo.computeVertexNormals();return geo;
  }
  function crownMaterial(T,dusk,storm){
    const needles=new T.TextureLoader().load('art/frost-bough.webp');
    return new T.ShaderMaterial({side:T.DoubleSide,uniforms:{dusk,storm,needles:{value:needles}},
      vertexShader:`
        attribute vec3 snowcap;
        varying vec3 glaze; varying vec3 normalWS; varying vec3 world; varying vec3 bough;
        void main(){
          mat3 m=mat3(instanceMatrix);
          vec3 q=normal/vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
          normalWS=normalize(m*q);
          vec4 wp=modelMatrix*instanceMatrix*vec4(position,1.);
          glaze=snowcap;bough=position;world=wp.xyz;
          gl_Position=projectionMatrix*viewMatrix*wp;
        }`,
      fragmentShader:`
        uniform float dusk,storm;uniform sampler2D needles;
        varying vec3 glaze; varying vec3 normalWS; varying vec3 world; varying vec3 bough;
        void main(){
          float d=distance(cameraPosition,world);
          if(d<1.65)discard;
          vec3 n=normalize(normalWS);
          if(n.y<0.)n=-n;
          float wrap=smoothstep(-.37,.86,dot(n,vec3(-.63,.58,-.48)));
          float tuft=sin(113.*bough.x+12.*cos(13.*bough.z))+sin(110.*bough.z);
          float cap=smoothstep(.22,.38,glaze.r+tuft*.042);
          float shade=clamp(.91*wrap+.13*glaze.g,0.,1.);
          vec3 ice=mix(vec3(.43,.62,.82),vec3(1.,.975,.92),shade);
          vec3 fir=mix(vec3(.045,.136,.201),vec3(.18,.40,.40),wrap);
          ice*=.51+glaze.g*.50;
          ice+=vec3(.08,.05,.02)*smoothstep(.84,.96,glaze.g)*wrap;
          vec3 c=mix(fir,ice,cap)*(.81+.20*glaze.b);
          if(glaze.x<0.){
            vec4 tex=texture2D(needles,glaze.yz);
            if(tex.a<.37)discard;
            c=tex.rgb*vec3(.74,1.05,.95)*(.72+.63*wrap)+vec3(.015,.052,.057);
          }
          c=mix(c,c*mix(vec3(.65,.63,.86),vec3(1.05,.76,.69),wrap),dusk);
          c=mix(c,mix(vec3(.72,.84,.93),vec3(.77,.66,.81),dusk),smoothstep(62.,349.,d));
          gl_FragColor=vec4(mix(c,vec3(.616,.706,.792),storm*(1.-exp(-.000119*d*d))),1.);
        }`});
  }
  // Wind-cut granite. Several tilted blocks share a foot, but their fracture
  // lines and cornices get their own height and slope.
  function outcrop(T,coarse=false){
    const p=[],idx=[],frost=[],rng=random(15428);
    function rock(x,z,r,h,slant){
      const seg=coarse?7:11,start=p.length/3,phase=rng()*6.28;
      const run=coarse?[.97,.91,.81,.72,.045]:[.96,1.02,.90,.924,.825,.85,.79,.57,.04];
      const climb=coarse?[-1.34,.27,.79,.94,1.08]:[-1.34,.12,.31,.36,.81,.834,.94,1.014,1.08];
      const cap=coarse?[0,.03,.09,.87,1]:[0,0,0,.08,.025,.44,.91,1,1];
      const unit=a=>Math.sign(a)*Math.pow(Math.abs(a),.65);
      for(let i=0;i<seg;i++){
        const a=phase+i*Math.PI*2/seg,dx=unit(Math.cos(a)),dz=unit(Math.sin(a)),r0=r*(.76+.32*rng());
        const notch=(rng()-.5)*.29;
        for(let j=0;j<run.length;j++){
          const reach=r0*run[j],bias=climb[j],delta=(.16*dx+notch)*run[j];
          p.push(x+dx*reach+slant*bias,h*(bias+delta),z+.87*dz*reach-.12*slant*bias);
          frost.push(cap[j],.76+Math.min(1,bias)*.2);
          if(j){
            const at=start+i*run.length+j,n=start+((i+1)%seg)*run.length+j;
            idx.push(at-1,at,n,n,n-1,at-1);
          }
        }
      }
    }
    rock(-.17,-.13,.73,.93,.17);
    rock(.52,.22,.48,.64,.084);
    if(!coarse){rock(-.42,.51,.39,.51,.06);rock(.25,-.65,.32,.51,.067);}
    const geo=new T.BufferGeometry();
    geo.setAttribute('position',new T.Float32BufferAttribute(p,3));
    geo.setAttribute('frost',new T.Float32BufferAttribute(frost,2));
    geo.setIndex(idx);geo.computeVertexNormals();
    return geo;
  }
  function graniteMaterial(T,stoneTex,dusk,storm){
    return new T.ShaderMaterial({uniforms:{map:{value:stoneTex},dusk,storm},vertexShader:`
      varying vec3 n,local,w;varying vec2 cap;attribute vec2 frost;
      void main(){local=position;mat3 b=mat3(instanceMatrix);
        n=normalize(b*(normal/vec3(dot(b[0],b[0]),dot(b[1],b[1]),dot(b[2],b[2]))));
        vec4 wp=modelMatrix*instanceMatrix*vec4(position,1.);w=wp.xyz;cap=frost;
        gl_Position=projectionMatrix*viewMatrix*wp;}`,
      fragmentShader:`uniform sampler2D map;uniform float dusk,storm;
        varying vec3 n,local,w;varying vec2 cap;
        void main(){
          vec3 face=normalize(cross(dFdx(w),dFdy(w)));
          vec3 N=normalize(mix(face,normalize(n),.31+.63*cap.x));
          vec2 uv=vec2(local.x+local.z*.71,local.y-local.x*.17);
          float tex=texture2D(map,uv*1.82).r;
          float crack=texture2D(map,uv*vec2(1.2,4.8)).r;
          float l=smoothstep(-.52,.94,dot(N,vec3(-.63,.58,-.48)));
          vec3 rock=mix(vec3(.224,.333,.465),vec3(.63,.64,.71),(.25+.75*l)*(.37+.96*tex));
          rock*=.75+.79*crack;
          rock+=vec3(.018,.023,.032)*sin(uv.y*32.+tex*17.);
          float chip=texture2D(map,uv*vec2(4.6,3.23)).b;
          rock*=.72+.65*chip;
          vec3 snow=mix(vec3(.46,.643,.85),vec3(1.,.972,.91),l);
          float cover=max(cap.x,smoothstep(.38,.94,N.y)*.64)+.54*(tex-.54)+.068*sin(uv.x*29.);
          vec3 c=mix(rock,snow,smoothstep(.28,.49,cover))*clamp(cap.y,.53,1.);
          c=mix(c,c*mix(vec3(.67,.61,.84),vec3(1.04,.78,.70),l),dusk);
          vec3 haze=mix(vec3(.75,.835,.95),vec3(.82,.67,.78),dusk);
          float d=distance(cameraPosition,w);
          c=mix(c,haze,smoothstep(58.,390.,d));
          gl_FragColor=vec4(mix(c,vec3(.616,.706,.792),storm*(1.-exp(-.000119*d*d))),1.);}`});
  }
  // A compact builder bakes each assembly into a single instanced mesh. The
  // fourth paint channel identifies glazed windows and lamp glass at twilight.
  function summitDetails(T,light){
    const snow=0xf6f7f4,gilt=0xedac4a,oak=0x343d54,ivory=0xe4e4ea,blue=0x3b6993,
          coral=0xe44323,gold=0xffe097,slate=0x293955,ceramic=0x5183a3;
    const pos=[],normal=[],paint=[],m=new T.Matrix4(),v=new T.Vector3(),tint=new T.Color();
    function part(geo,x,y,z,c,angle=0,lit=0,tilt=0){
      tint.setHex(c,T.LinearSRGBColorSpace);
      m.makeRotationFromEuler(new T.Euler(0,angle,tilt,'YXZ'));
      const p=geo.attributes.position,n=geo.attributes.normal;
      for(let j=0;j<(geo.index?geo.index.count:p.count);j++){
        const i=geo.index?geo.index.getX(j):j;
        v.fromBufferAttribute(p,i).applyMatrix4(m);pos.push(v.x+x,v.y+y,v.z+z);
        v.fromBufferAttribute(n,i).transformDirection(m);normal.push(v.x,v.y,v.z);
        paint.push(tint.r,tint.g,tint.b,lit);
      }
      geo.dispose();
    }
    function finish(){
      const geometry=new T.BufferGeometry();
      for(const [name,values,size] of [['position',pos,3],['normal',normal,3],['paint',paint,4]]){
        geometry.setAttribute(name,new T.Float32BufferAttribute(values,size));values.length=0;
      }
      return geometry;
    }
    function taper(x,y,z,top,base,h,c,sides=8,lit=0){
      part(new T.CylinderGeometry(top,base,h,sides,1,false,Math.PI/sides),x,y+h*.5,z,c,0,lit);
    }
    function bar(x,y,z,w,h,d,c,a=0,lit=0){
      part(new T.BoxGeometry(w,h,d),x,y,z,c,a,lit);
    }
    function tower(x,z,r,h,roof,windows){
      const sides=8,theta=Math.PI*2/sides;
      taper(x,-59,z,r,r*1.44,59+h,ivory,sides);
      taper(x,h-.96*r,z,1.13*r,r,.26*r,snow);
      taper(x,h-.72*r,z,1.13*r,1.13*r,.14*r,gilt);
      taper(x,h-.58*r,z,r,1.16*r,.56*r,blue);
      taper(x,h,z,r*1.2,r*.99,.19*r,snow);
      taper(x,h+.19*r,z,r*.87,r*1.18,.54*r,roof);
      taper(x,h+.72*r,z,r*.07,r*.88,2.07*r,roof);
      taper(x,h+2.76*r,z,0,.109*r,.76*r,gilt,6);
      taper(x,h-.97*r,z,1.13*r,1.164*r,.054*r,gilt);
      taper(x,h+.22*r,z,r*1.15,r*1.19,.066*r,snow);
      taper(x,h+.725*r,z,r*.83,r*.89,.082*r,gilt);
      taper(x,h+2.41*r,z,r*.11,r*.216,.29*r,snow);
      taper(x,h-3.58*r,z,1.11*r,1.08*r,.09*r,gilt);
      taper(x,h-3.49*r,z,1.14*r,1.13*r,.12*r,snow);
      for(let j=0;j<sides;j++){
        const a=theta*j,s=Math.sin(a),c=Math.cos(a),xx=x+r*.936*s,zz=z+r*.936*c;
        bar(xx,h-2.25*r,zz,.33*r,2.28*r,.15*r,slate,a);
        if(windows&&j%3!==0)bar(x+r*.99*s,h-2.29*r,z+r*.99*c,.215*r,2.01*r,.074*r,gold,a,.8);
        bar(x+1.03*r*s,h-.321*r,z+1.03*r*c,.344*r,.388*r,.089*r,gold,a,1);
        const sn=Math.sin(a+theta*.5),cs=Math.cos(a+theta*.5);
        bar(xx,h-2.86*r,zz,.45*r,.065*r,.26*r,ivory,a);
        bar(xx,h-1.69*r,zz,.45*r,.065*r,.26*r,ivory,a);
        const edgeX=sn*r*.476,edgeZ=cs*r*.476;
        const edge=new T.CylinderGeometry(.018*r,.056*r,2.24*r,4);
        edge.rotateX(-.38);
        part(edge,x+edgeX,h+1.75*r,z+edgeZ,snow,a+theta*.5);
        taper(x+sn*r,h-4.66*r,z+cs*r,.065*r,.11*r,3.74*r,snow,5);
        taper(x+sn*1.13*r,h+.12*r,z+cs*1.13*r,.017*r,.104*r,.84*r,gilt,5);
      }
    }
    tower(-6,0,4.1,22,ceramic,true);
    tower(5,2,3.44,15.5,blue,true);
    tower(-16,-4,2.6,10.2,blue,false);
    tower(13,-4,2.3,9.42,ceramic,false);
    const arch=new T.Shape();
    arch.moveTo(-3,3.6);arch.lineTo(-3,-43);arch.lineTo(-2.25,-43);arch.lineTo(-2.25,0);
    arch.quadraticCurveTo(-2.17,1.51,0,2.83);arch.quadraticCurveTo(2.17,1.51,2.25,0);
    arch.lineTo(2.25,-43);arch.lineTo(3,-43);arch.lineTo(3,3.6);arch.closePath();
    for(let i=-4;i<=4;i++){
      const x=i*6;
      part(new T.ExtrudeGeometry(arch,{depth:3.2,bevelEnabled:false,curveSegments:4}),x,0,5,ivory);
      taper(x+3,-28,8,.49,.98,32.8,snow);
      taper(x+3,4.75,8,0,.45,1.26,gilt,5);
      bar(x,3.94,8.18,6,.34,.52,gilt);
      bar(x,4.24,6.61,6,.36,4.12,snow);
    }
    const court=finish();
    taper(0,-.22,0,.095,.17,.54,oak);
    taper(0,.32,0,.052,.067,1.5,slate);
    taper(0,.97,0,.071,.082,.78,coral);
    taper(0,1.14,0,.084,.084,.071,snow);
    taper(0,1.27,0,.084,.084,.071,snow);
    taper(0,1.74,0,.172,.075,.163,oak);
    taper(0,1.87,0,.145,.144,.065,gilt);
    taper(0,1.92,0,.133,.137,.41,gold,8,1);
    taper(0,2.33,0,.063,.201,.154,slate);
    taper(0,2.39,0,.033,.194,.127,snow);
    for(const dx of [-.096,.096])for(const dz of [-.096,.096])
      bar(dx,2.12,dz,.023,.418,.023,oak);
    const beacon=finish();
    const mat=new T.ShaderMaterial({uniforms:{dusk:light.dusk,storm:light.storm},
      vertexShader:`
        attribute vec4 paint;varying vec4 hue;varying float d;
        uniform float dusk,storm;
        void main(){
          vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
          vec3 n=normalize(mat3(instanceMatrix)*normal);
          float key=smoothstep(-.32,.78,dot(n,normalize(vec3(-.63,.58,-.48))));
          vec3 tint=mix(vec3(.54,.672,.88),vec3(1.1,1.03,.96),key);
          tint*=mix(vec3(1.),mix(vec3(.85,.74,.91),vec3(1.09,.82,.71),key),dusk);
          tint=mix(tint,vec3(.73,.806,.91),storm*.69);
          hue=vec4(mix(paint.rgb*tint,paint.rgb*(1.1+.28*storm),paint.a),paint.a);
          d=length(cameraPosition-p.xyz);
          gl_Position=projectionMatrix*viewMatrix*p;
        }`,
      fragmentShader:`
        varying vec4 hue;varying float d;uniform float dusk,storm;
        void main(){
          vec3 haze=mix(vec3(.747,.851,.977),vec3(.90,.723,.802),dusk);
          haze=mix(haze,vec3(.616,.706,.792),storm);
          float density=mix(.0035,.011,storm)*(1.-hue.a*.25);
          gl_FragColor=vec4(mix(haze,hue.rgb,exp(-d*d*density*density)),1.);
        }`});
    // Screen-facing pools of amber light identify the route in a whiteout.
    const glow=new T.ShaderMaterial({uniforms:{storm:light.storm,dusk:light.dusk},
      depthWrite:false,transparent:true,blending:T.AdditiveBlending,vertexShader:`
        varying vec2 v;varying float fog;
        void main(){
          vec4 p=modelViewMatrix*instanceMatrix*vec4(0.,2.12,0.,1.);
          p.xy+=position.xy*3.15;p.z+=.18;
          fog=1.-smoothstep(44.,127.,-p.z);
          v=uv-.5;
          gl_Position=projectionMatrix*p;
        }`,
      fragmentShader:`
        varying vec2 v;varying float fog;uniform float storm,dusk;
        void main(){
          float r=length(v);
          float core=(.26+.74*max(storm,dusk))*fog;
          gl_FragColor=vec4(1.,.61,.19,core*(exp(-17.*r)+.26*exp(-8.*r)));
        }`});
    return {court,beacon,mat,glow};
  }
  function landmarks(T){
    const brass=new T.MeshStandardMaterial({color:0xcd9451,roughness:.72});
    const limestone=new T.MeshLambertMaterial({color:0xe1daca}),cap=new T.MeshLambertMaterial({color:0xf2edde});
    const stonework=new T.TextureLoader().load('art/ashlar.webp');
    stonework.wrapS=stonework.wrapT=T.RepeatWrapping;stonework.anisotropy=4;
    limestone.onBeforeCompile=shader=>{
      shader.uniforms.blockwork={value:stonework};
      shader.vertexShader='varying vec3 stonePos;\n'+shader.vertexShader.replace('#include <worldpos_vertex>','#include <worldpos_vertex>\n stonePos=(modelMatrix*vec4(transformed,1.)).xyz;');
      shader.fragmentShader='varying vec3 stonePos; uniform sampler2D blockwork;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
        float stoneGrain=texture2D(blockwork,vec2(stonePos.x+stonePos.z*.61,stonePos.y)*.19).r;
        diffuseColor.rgb*=mix(vec3(.76,.79,.85),vec3(1.12,1.09,1.04),stoneGrain);`);
    };
    function viaduct(startX,s,count,spacing,angle){
      const viaduct=new T.Group();
      const block=(x,y,w,h,depth,mat)=>{const m=new T.Mesh(new T.BoxGeometry(w,h,depth),mat);m.position.set(x,y,0);viaduct.add(m);};
      const radius=spacing*.40;
      for(let i=0;i<count;i++){
        const x=i*spacing,shape=new T.Shape();shape.moveTo(-spacing/2,-24);shape.lineTo(-radius,-24);shape.lineTo(-radius,-7);
        shape.absarc(0,-7,radius,Math.PI,0,true);shape.lineTo(radius,-24);shape.lineTo(spacing/2,-24);shape.lineTo(spacing/2,4);shape.lineTo(-spacing/2,4);shape.closePath();
        const g=new T.ExtrudeGeometry(shape,{depth:3.2,bevelEnabled:false,curveSegments:12});const m=new T.Mesh(g,limestone);m.position.set(x,0,-1.6);viaduct.add(m);
        block(x,4.5,spacing+.02,.9,4.1,cap);block(x+spacing/2,-20,2.8,42,4.6,limestone);
        if(i%3===0){block(x+spacing/2,7.2,2.4,5,3.4,cap);const needle=new T.Mesh(new T.ConeGeometry(1.55,5,4),brass);needle.position.set(x+spacing/2,12,0);viaduct.add(needle);}
      }
      return viaduct;
    }
    const halo=new T.Group();
    const r=28;
    function archivolt(rad,thick,depth,mat){
      const from=-.055*Math.PI,to=1.055*Math.PI,shape=new T.Shape();
      shape.absarc(0,0,rad+thick/2,from,to,false);
      shape.absarc(0,0,rad-thick/2,to,from,true);shape.closePath();
      const g=new T.ExtrudeGeometry(shape,{depth,bevelEnabled:false,curveSegments:72});g.translate(0,0,-depth/2);
      halo.add(new T.Mesh(g,mat));
    }
    archivolt(r-1.20,1.22,3.18,limestone);
    archivolt(r-1.77,.22,3.55,cap);
    archivolt(r-.68,.18,3.44,brass);
    archivolt(r+2.24,.52,3.24,cap);
    const bays=28,spacing=Math.PI*r/bays;
    for(let i=0;i<bays;i++){
      const a=(i+.5)*Math.PI/bays,w=spacing*.50,opening=w*.72;
      const shape=new T.Shape();shape.moveTo(-w,-.79);shape.lineTo(-opening,-.79);shape.lineTo(-opening,.23);
      shape.quadraticCurveTo(-opening,1.20,0,1.72);shape.quadraticCurveTo(opening,1.20,opening,.23);
      shape.lineTo(opening,-.79);shape.lineTo(w,-.79);shape.lineTo(w,2.24);shape.lineTo(-w,2.24);shape.closePath();
      const g=new T.ExtrudeGeometry(shape,{depth:2.14,bevelEnabled:false,curveSegments:5});g.translate(0,0,-1.07);
      const bay=new T.Mesh(g,limestone);bay.position.set(Math.cos(a)*r,Math.sin(a)*r,0);bay.rotation.z=a-Math.PI/2;halo.add(bay);
      if(i%3===0){
        const fin=new T.Mesh(new T.ConeGeometry(.53,2.7,4),cap);
        fin.position.set(Math.cos(a)*(r+3.65),Math.sin(a)*(r+3.65),0);fin.rotation.z=a-Math.PI/2;halo.add(fin);
      }
    }
    for(const side of [-1,1]){
      const x=side*r,depth=32;
      const pier=new T.Mesh(new T.CylinderGeometry(1.8,3.4,depth,8),limestone);
      pier.position.set(x,-depth*.5,0);halo.add(pier);

    }
    function merge(group){
      const batches=new Map();
      for(const mesh of [...group.children]){
        mesh.updateMatrix();
        const g=mesh.geometry.index?mesh.geometry.toNonIndexed():mesh.geometry.clone();g.applyMatrix4(mesh.matrix);
        if(!batches.has(mesh.material))batches.set(mesh.material,{pos:[],normal:[]});
        const dst=batches.get(mesh.material);dst.pos.push(...g.attributes.position.array);dst.normal.push(...g.attributes.normal.array);
        mesh.geometry.dispose();g.dispose();group.remove(mesh);
      }
      for(const [mat,data] of batches){const geo=new T.BufferGeometry();
        geo.setAttribute('position',new T.Float32BufferAttribute(data.pos,3));geo.setAttribute('normal',new T.Float32BufferAttribute(data.normal,3));group.add(new T.Mesh(geo,mat));}
      return group;
    }
    return {halo:merge(halo),bridge:merge(viaduct(0,0,8,17,0))};
  }
  const LENGTH=96,BEHIND=3,AHEAD=8,COUNT=BEHIND+AHEAD+1;
  function create(T,scene){
    const snow=snowMaterial(T),structures=landmarks(T),slots=[];
    const buildings=summitDetails(T,snow.uniforms),disk=new T.PlaneGeometry(1,1);
    const xs=[-610,-420,-275,-180,-118,-84,-66];
    for(let x=-60;x<=60;x+=1.5)xs.push(x);
    xs.push(66,84,118,180,275,420,610);
    const stride=xs.length,rows=48,up=new T.Vector3(0,1,0),norm=new T.Vector3(),dummy=new T.Object3D();
    function indices(step){
      const list=[];
      for(let j=0;j<rows;j+=step)for(let i=0;i<stride-1;i++){
        const a=j*stride+i,b=a+step*stride;list.push(a,a+1,b,b,a+1,b+1);
      }
      return new T.Uint16BufferAttribute(list,1);
    }
    const fine=indices(1),coarse=indices(4);
    const treePlane=new T.PlaneGeometry(1,1);treePlane.translate(0,.50,0);
    const firMap=spruceTexture(T);
    const fir=new T.MeshBasicMaterial({map:firMap,alphaTest:.35,side:T.DoubleSide,color:0xf0f6ed});
    const crown=spruceCrown(T),crownMat=crownMaterial(T,snow.uniforms.dusk,snow.uniforms.storm);
    const stoneTex=new T.TextureLoader().load('art/rock-face.webp');stoneTex.wrapS=stoneTex.wrapT=T.RepeatWrapping;
    const granite=outcrop(T),scree=outcrop(T,true),stoneMat=graniteMaterial(T,stoneTex,snow.uniforms.dusk,snow.uniforms.storm);
    const pole=new T.CylinderGeometry(.041,.077,4.42,8);pole.translate(0,2.03,0);
    const flagGeo=new T.PlaneGeometry(1,1,10,7),fp=flagGeo.attributes.position;
    for(let i=0;i<fp.count;i++){
      const u=flagGeo.attributes.uv.getX(i),v=flagGeo.attributes.uv.getY(i);
      fp.setXYZ(i,u*(1.11+.18*v),1.41+v*2.76+.31*u-.18*Math.sin(u*2.8),.18*Math.sin(5*u+v*.87)*u);
    }
    const flagMat=new T.ShaderMaterial({side:T.DoubleSide,uniforms:{storm:snow.uniforms.storm},vertexShader:`
      varying vec2 st;varying float dist;
      void main(){st=uv;dist=distance(cameraPosition,(modelMatrix*instanceMatrix*vec4(position,1.)).xyz);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 st;varying float dist;uniform float storm;
        void main(){
          vec3 c=mix(vec3(.99,.31,.12),vec3(.03,.36,.48),step(.32,st.y));
          float arrow=1.-smoothstep(.04,.059,abs(st.y-.726+.30*abs(st.x-.5)));
          arrow+=1.-smoothstep(.036,.05,abs(st.y-.59+.30*abs(st.x-.5)));
          c=mix(c,vec3(1.,.96,.78),max(arrow*step(.12,st.x)*step(st.x,.88),1.-smoothstep(.018,.024,abs(st.y-.313))));
          c*=.85+.15*sin(st.x*6.28);gl_FragColor=vec4(mix(c,vec3(.616,.706,.792),storm*(1.-exp(-.000071*dist*dist))),1.);
        }`});
    const poleMat=new T.MeshLambertMaterial({color:0x414c5f});
    // Each clump is one instanced mesh of curved seed heads and bent grass blades.
    const tuftPos=[],tuftCols=[],rand=random(838),color=new T.Color();
    for(let k=0;k<24;k++){
      const dx=(rand()-.5)*.60,dz=(rand()-.5)*.54,h=.12+rand()*.45,w=.013+rand()*.016,bend=.07+rand()*.14;
      color.set(k%4===0?0x9d795a:0xb49971);
      tuftPos.push(dx-w,0,dz,dx+w,0,dz,dx+bend*.45,h*.73,dz+.04,dx+w,0,dz,dx+bend,h,dz+.08,dx+bend*.45,h*.73,dz+.04);
      for(let i=0;i<6;i++){const f=i===4?1.16:.93;tuftCols.push(color.r*f,color.g*f,color.b*f);}
    }
    const tuft=new T.BufferGeometry();tuft.setAttribute('position',new T.Float32BufferAttribute(tuftPos,3));tuft.setAttribute('color',new T.Float32BufferAttribute(tuftCols,3));
    const grassMat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});
    function inst(geometry,material,max,parent){
      const m=new T.InstancedMesh(geometry,material,max);m.count=0;m.instanceMatrix.setUsage(T.DynamicDrawUsage);parent.add(m);return m;
    }
    function slot(){
      const group=new T.Group();scene.add(group);
      const geo=new T.BufferGeometry(),n=(rows+1)*stride;
      for(const [key,size] of [['position',3],['normal',3],['frost',2],['piste',2],['kicker',4]])geo.setAttribute(key,new T.BufferAttribute(new Float32Array(n*size),size).setUsage(T.DynamicDrawUsage));
      geo.setIndex(coarse);
      const ground=new T.Mesh(geo,snow);group.add(ground);
      return {id:NaN,group,ground,geo,objects:[],structure:null,
        spire:inst(buildings.court,buildings.mat,1,group),
        glow:inst(disk,buildings.glow,8,group),markers:inst(buildings.beacon,buildings.mat,8,group),
        trees:inst(treePlane,fir,240,group),crowns:inst(crown,crownMat,68,group),
        stones:inst(granite,stoneMat,66,group),grass:inst(tuft,grassMat,115,group),
        poles:inst(pole,poleMat,8,group),flags:inst(flagGeo,flagMat,8,group)};
    }
    function setMatrix(mesh,x,y,z,sx,sy,sz,angle=0){
      if(mesh.count>=mesh.instanceMatrix.count)return;
      dummy.position.set(x,y,z);dummy.rotation.set(0,angle,0);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();
      mesh.setMatrixAt(mesh.count++,dummy.matrix);
    }
    function decorate(t,start){
      for(const m of [t.spire,t.markers,t.glow,t.trees,t.crowns,t.stones,t.grass,t.poles,t.flags])m.count=0;
      t.objects.length=0;
      const r=random(Math.imul(t.id+9823,48817)),sec=Course.section(Math.floor(start/Course.span));
      // Place scenery on the rendered triangles, including the wide cells on the far slopes.
      const terrain=t.geo.attributes.position;
      function localH(x,s){
        let lo=0,hi=stride-1;
        while(hi-lo>1){const m=(lo+hi)>>1;if(xs[m]<=x)lo=m;else hi=m;}
        const u=Course.clamp((x-xs[lo])/(xs[hi]-xs[lo]),0,1);
        const row=Course.clamp((s-start)/2,0,rows),j=Math.min(rows-1,Math.floor(row)),v=row-j;
        const a=j*stride+lo,b=a+stride;
        if(u+v<=1)return terrain.getY(a)*(1-u-v)+terrain.getY(a+1)*u+terrain.getY(b)*v;
        return terrain.getY(b+1)*(u+v-1)+terrain.getY(b)*(1-u)+terrain.getY(a+1)*(1-v);
      }
      function tree(x,s,h){
        if(Course.reserved(x,s)||Math.abs(x-center(s))<10)return;
        const y=localH(x,s)-.12,z=start-s,width=h*(.43+r()*.18),angle=r()*Math.PI;
        const full=Math.abs(x-center(s))<42&&h>4.9;
        if(full)setMatrix(t.crowns,x,y,z,width,h,width,angle);
        for(let j=0;j<3;j++)setMatrix(t.trees,x,y-.025*h,z,width*(full?.94:1),h,1,angle+j*Math.PI/3);
        t.objects.push({x,z:-s,y:y-.33*start,r:h*.04,h:h*.83,kind:'fir'});
      }
      for(let i=0;i<Math.floor(9*sec.forest)+4;i++){
        const clusterS=start+3+r()*(LENGTH-6),side=r()<.58?-1:1;
        const x=center(clusterS)+side*(20+Math.pow(r(),1.32)*130),n=2+Math.floor(r()*3);
        for(let j=0;j<n;j++){
          const s=Course.clamp(clusterS+(r()-.5)*18,start+.1,start+LENGTH-.1);
          tree(x+(r()-.5)*15,s,4+r()*8.6);
        }
      }
      if(t.id===0){tree(-14,21,10);tree(-18,52,7);tree(26,13,10);}
      for(let i=0;i<28;i++){
        const s=start+r()*LENGTH,x=center(s)+(r()<.5?-1:1)*(23+r()*122);
        if(Course.reserved(x,s))continue;
        const w=1.3+Math.pow(r(),1.4)*6,h=w*(.39+r()*.48),y=localH(x,s);
        setMatrix(t.stones,x,y-h*.25,start-s,w,h,w*.77,r()*Math.PI);
        t.objects.push({x,z:-s,y:y-.33*start,r:w*.65,h:h*.66,kind:'stone'});
      }
      for(let i=0;i<97;i++){
        const s=start+r()*LENGTH,x=center(s)+(r()<.5?-1:1)*(6+r()*51);
        if(Course.reserved(x,s))continue;
        const size=.33+r()*.86,angle=r()*6.28;
        if(Math.abs(x-center(s))<12||Course.surface&&Course.surface(x,s)>.06)continue;
        setMatrix(t.grass,x,localH(x,s)-.04,start-s,size,size,size,angle);
      }
      for(const l of sec.jumps)if(l.s>=start&&l.s<start+LENGTH)for(const sign of [-1,1]){
        const x=l.x+sign*(l.w*.739),y=localH(x,l.s);setMatrix(t.poles,x,y,start-l.s,1,1,1);setMatrix(t.flags,x,y,start-l.s,1,1,1,sign<0?Math.PI:0);
      }
      // Illuminated, flexible piste markers sit outside the riding line.
      // Gaps keep each pair of launch pennants easy to tell apart.
      for(let j=0;j<4;j++)for(const side of [-1,1]){
        const s=start+12+24*j,spot=Course.section(Math.floor(s/Course.span));
        if(spot.jumps.some(l=>Math.abs(s-l.s)<22))continue;
        const grade=Course.row(s);
        const wall=grade.bank&&grade.bank.side===side?grade.bank:grade.opposite;
        const wallX=wall===grade.bank?grade.bankX:grade.oppositeX;
        const gates=globalThis.Halo?.gates;
        const next=gates?gates.findIndex(g=>g.s>s):-1;
        const base=next<0?center(s):!next?gates[0].x:
          gates[next-1].x+(gates[next].x-gates[next-1].x)*smooth(gates[next-1].s,gates[next].s,s);
        const x=wall?wallX+side*(wall.width+.31):base+side*(12.5+Math.cos(s*.049+side));
        if(Math.abs(x-base)<10.5||Course.surface&&Course.surface(x,s)>.08)continue;
        const y=localH(x,s);
        if(t.objects.some(o=>Math.abs(x-o.x)<2&&Math.abs(s+o.z)<2))continue;
        setMatrix(t.markers,x,y,start-s,1,1,1);
        setMatrix(t.glow,x,y,start-s,1,1,1);
      }
      // Paired escarpments flank the forest edge but stay outside the playable
      // rim. A second random stream keeps every obstacle and hitbox stable.
      const relief=random(Math.imul(t.id+927,41561));
      const distantX=side=>side*(76+relief()*70);
      for(let k=0;k<6;k++){
        const sign=k%4===2?1:-1,s=start+11+relief()*72;
        const x=center(s)+distantX(sign),w=7.3+relief()*13;
        setMatrix(t.stones,x,localH(x,s)-.14*w,start-s,w,w*(.52+.79*relief()),w,relief()*2.67);
      }
      for(let k=0;k<23;k++){
        const s=start+relief()*LENGTH,x=center(s)+distantX(k%4===1?1:-1);
        const y=localH(x,s),h=4.1+relief()*12,angle=relief()*Math.PI;
        for(let b=0;b<2;b++)setMatrix(t.trees,x,y-.38,start-s,h*.52,h,1,angle+b*Math.PI*.5);
      }
      if(t.id>=0&&t.id%4===0){
        const s=start+85,x=center(s)+84;
        const y=localH(center(s),s)+3.2;
        setMatrix(t.spire,x,y,start-s,1,1,1,-1.014);
      }else if(t.id>0&&t.id%4===2){
        const s=start+32,x=center(s)-94;
        setMatrix(t.spire,x,localH(x,s)-4,start-s,.8,.81,.8,.912);
      }
      if(t.structure){t.group.remove(t.structure);t.structure=null;}
      const sid=Math.floor(start/Course.span),s0=sid*Course.span;
      const type=sid===0||sid===2?'bridge':sid===1?'halo':sid>2&&sid%5===2?'halo':sid>2&&sid%3===0?'bridge':'';
      const sLoc=sid===0?354:sid===1?665:sid===2?897:type==='halo'?sec.jumps[1].s+23:s0+220;
      if(type&&sLoc>=start&&sLoc<start+LENGTH){
        const obj=structures[type].clone(),x=type==='halo'?sec.jumps[1].x:center(sLoc)+65;
        obj.rotation.y=type==='halo'?-.18:.37;obj.position.set(x,localH(x,sLoc)+(type==='halo'?6:18),start-sLoc);
        t.group.add(obj);t.structure=obj;
        if(type==='halo')for(const side of [-1,1]){
          const xx=x+side*28*Math.cos(obj.rotation.y),ss=sLoc+side*28*Math.sin(obj.rotation.y);
          t.objects.push({x:xx,z:-ss,y:height(xx,-ss),r:2.3,h:31,kind:'stone'});
        }
      }
      for(const m of [t.spire,t.markers,t.glow,t.trees,t.crowns,t.stones,t.grass,t.poles,t.flags]){m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();}
    }
    // Stamp projected silhouettes into the terrain itself. Unlike flat shadow
    // planes this follows banks, won't clip through ridges, and costs no draws.
    function shadeTile(t){
      const start=t.id*LENGTH,row=t.geo.attributes.piste;
      for(let i=0;i<row.count;i++)row.setY(i,0);
      function stamp(x,s,w,h,tree){
        if(Math.abs(x)>98||s<start-h-5||s>start+LENGTH+h+5)return;
        const a=Math.max(0,Math.floor((s-start-h-w)/2));
        const b=Math.min(rows,Math.ceil((s-start+w)/2));
        let lo=0,hi=stride-1;
        while(lo<hi&&xs[lo]<x-w*1.7)lo++;
        while(hi>lo&&xs[hi]>x+h*1.45+w*1.7)hi--;
        for(let j=a;j<=b;j++)for(let i=lo;i<=hi;i++){
          const k=j*stride+i,dx=xs[i]-x,dz=s-start-j*2;
          const ex=.818*dx+.576*dz,ez=.818*dz-.576*dx;
          const ambient=.75*Math.max(0,1-(dx*dx+dz*dz)/(w*w*1.7));
          const q=tree?ex/(h*1.09):ex/(.44*h+w);
          const width=tree?w*(.98-.55*q):w*1.12;
          const silhouette=Math.max(0,1-Math.abs(ez)/Math.max(.02,width))*smooth(-.18,.08,q)*(1-smooth(.68,1.1,q));
          const v=Math.max(ambient,Math.min(.92,1.17*silhouette));
          if(v>row.getY(k))row.setY(k,v);
        }
      }
      for(const tile of slots){
        if(Math.abs(t.id-tile.id)>1)continue;
        for(const o of tile.objects){
          if(o.kind==='fir')stamp(o.x,-o.z,Math.max(1.8,o.h*.32),o.h,true);
          else if(o.h<27)stamp(o.x,-o.z,o.r*1.71,o.h,false);
        }
      }
      row.needsUpdate=true;
    }
    function populate(t,id){
      t.id=id;const start=id*LENGTH,p=t.geo.attributes.position,n=t.geo.attributes.normal,f=t.geo.attributes.frost,piste=t.geo.attributes.piste,e=.42;
      for(let j=0;j<=rows;j++){
        const s=start+j*2,r=Course.row(s),back=Course.row(s+e),front=Course.row(s-e);
        let lip;
        for(let id=Math.floor(s/Course.span);id<=Math.floor((s+55)/Course.span)&&!lip;id++)
          lip=Course.section(id).jumps.find(l=>s<=l.s+5&&s>=l.s-55);
        for(let i=0;i<stride;i++){
          const x=xs[i],k=j*stride+i;
          piste.setXY(k,x-r.c,0);
          if(lip)t.geo.attributes.kicker.setXYZW(k,x-lip.x,lip.s-s,lip.w,1);
          else t.geo.attributes.kicker.setXYZW(k,0,0,0,0);
          p.setXYZ(k,x,Course.elevation(x,r)+.33*start,-j*2);
          norm.set(Course.elevation(x-e,r)-Course.elevation(x+e,r),2*e,Course.elevation(x,back)-Course.elevation(x,front)).normalize();
          n.setXYZ(k,norm.x,norm.y,norm.z);
          const q=r.bank?r.bank.side*(x-r.bankX)/r.bank.width:0;
          const v=r.opposite?r.opposite.side*(x-r.oppositeX)/r.opposite.width:0;
          const edge=Math.max(r.bankH/8*smooth(.41,.93,q)*(1-smooth(1.02,1.32,q)),
            r.opposite?r.oppositeH/8*smooth(.41,.93,v)*(1-smooth(1.02,1.32,v)):0);
          f.setXY(k,edge,Course.surface?Course.surface(x,s):0);
        }
      }
      t.geo.attributes.kicker.needsUpdate=p.needsUpdate=n.needsUpdate=f.needsUpdate=piste.needsUpdate=true;t.geo.computeBoundingSphere();decorate(t,start);
    }
    for(let i=0;i<COUNT;i++)slots.push(slot());
    const index=id=>((id%COUNT)+COUNT)%COUNT;
    let previous=NaN;
    function updateGround(z,origin,dusk=0,storm=0){
      snow.uniforms.storm.value=storm;
      snow.uniforms.dusk.value=dusk;
      const focus=Math.floor(-z/LENGTH);
      if(focus!==previous){
        for(let id=focus-BEHIND;id<=focus+AHEAD;id++){
          const t=slots[index(id)];if(t.id!==id)populate(t,id);
          t.crowns.visible=Math.abs(id-focus)<=1;
          const stoneLOD=Math.abs(id-focus)<=1?granite:scree;
          if(t.stones.geometry!==stoneLOD){t.stones.geometry=stoneLOD;t.stones.computeBoundingSphere();}
          t.glow.visible=t.markers.visible=t.grass.visible=Math.abs(id-focus)<=1;
          t.spire.visible=Math.abs(id-focus)<=5;
          const wanted=Math.abs(id-focus)<3?fine:coarse;if(t.geo.index!==wanted)t.geo.setIndex(wanted);
        }
        if(!Number.isFinite(previous)||Math.abs(previous-focus)>1){
          for(const tile of slots)shadeTile(tile);
        }else{
          const edge=focus>previous?focus+AHEAD:focus-BEHIND,direction=Math.sign(focus-previous);
          for(const id of [edge,edge-direction,focus+(direction>0?-BEHIND:AHEAD)])shadeTile(slots[index(id)]);
        }
        previous=focus;
      }
      snow.uniforms.origin.value=origin%65536;
      for(const t of slots){const offset=t.id*LENGTH-origin;t.group.position.set(0,-.33*offset,-offset);}
    }
    function contact(x,z,y){
      const focus=Math.floor(-z/LENGTH);
      for(let id=focus-1;id<=focus+1;id++){
        const t=slots[index(id)];if(t.id!==id)continue;
        for(const o of t.objects){const dx=x-o.x,dz=z-o.z,r=o.r+.36;
          if(y<o.y+o.h&&dx*dx+dz*dz<r*r)return o;
        }
      }
      return null;
    }
    // At the current downhill coordinate, join any overlapping trunks or rocks into
    // one solid interval. Both returned exits are clear of the whole cluster.
    function clearance(x,z,y,first){
      let left=x,right=x,changed;
      const focus=Math.floor(-z/LENGTH);
      do{
        changed=false;
        for(let id=focus-1;id<=focus+1;id++){
          const t=slots[index(id)];if(t.id!==id)continue;
          for(const o of t.objects){
            const dz=z-o.z,r=o.r+.43;
            if(Math.abs(dz)>=r||y>=o.y+o.h&&o!==first)continue;
            const w=Math.sqrt(r*r-dz*dz),lo=o.x-w,hi=o.x+w;
            if(hi<left||lo>right)continue;
            if(lo<left){left=lo;changed=true;}if(hi>right){right=hi;changed=true;}
          }
        }
      }while(changed);
      return {left,right};
    }
    updateGround(0,0);return {updateGround,contact,clearance};
  }
  globalThis.Mountain={create};

})();
