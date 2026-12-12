/* Sunbird kit. All graphics are painted in garment coordinates, once at startup. */
(() => {
  const tau=2*Math.PI;
  function canvasMap(T,w,h,draw){
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    draw(canvas.getContext('2d'),w,h);
    const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
    texture.anisotropy=4;return texture;
  }
  function path(c,points,fill,stroke,width=2){
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if(fill){c.closePath();c.fillStyle=fill;c.fill();}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}
  }
  function disc(c,x,y,r,col){
    c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
  }
  function sunbird(c,x,y,k,plume='#fff6d6',sun='#ffc23f'){
    c.save();c.translate(x,y);c.scale(k,k);
    disc(c,0,-5,30,sun);
    for(const side of [-1,1]){
      c.save();c.scale(side,1);
      path(c,[[0,3],[35,-14],[107,-45],[84,-16],[40,0],[88,-10],[67,8],[31,13],[61,15],[42,24],[19,23],[0,48]],plume);
      c.restore();
    }
    path(c,[[-10,10],[-8,-10],[0,-19],[13,-10],[5,-10],[6,10]],plume);
    c.restore();
  }
  function jacket(T){
    return canvasMap(T,1024,512,(c,w,h)=>{
      const grad=c.createLinearGradient(0,0,0,h);
      grad.addColorStop(0,'#ff9453');grad.addColorStop(.33,'#ff502d');grad.addColorStop(.74,'#f93723');grad.addColorStop(1,'#ca2142');
      c.fillStyle=grad;c.fillRect(0,0,w,h);
      const yoke=[[0,135],[69,135],[143,85],[221,78],[299,78],[405,120],[512,181],[619,120],[725,78],[803,78],[881,85],[955,135],[1024,135]];
      path(c,[[0,0],[1024,0],...yoke.slice().reverse()],'#fff4d4');
      path(c,yoke,null,'#feaa3d',12);path(c,yoke.map(([x,y])=>[x,y+13]),null,'#8d2936',4);
      for(const side of [0,1]){
        c.save();if(side){c.translate(w,0);c.scale(-1,1);}
        // Folded seam, underarm vent, waist pocket and cord channel.
        path(c,[[163,50],[246,22],[306,37],[341,323],[390,452],[153,437],[207,302]],'#ce2437');
        path(c,[[205,31],[278,24],[311,338],[361,456],[174,447],[256,312]],'#af2235');
        path(c,[[283,265],[320,338],[514,428],[517,512],[107,512],[232,378]],'#182f53');
        path(c,[[302,319],[384,369],[514,401]],null,'#ffae39',9);
        path(c,[[122,287],[81,391]],null,'#912136',19);
        path(c,[[122,287],[81,391]],null,'#421d3b',8);path(c,[[122,287],[81,391]],null,'#ffb455',3);
        path(c,[[121,292],[129,320]],null,'#ffe2a1',7);
        c.setLineDash([4,4]);path(c,[[159,104],[204,299],[164,441]],null,'#ffb38b',1.6);
        c.setLineDash([]);c.restore();
      }
      c.fillStyle='#172b48';c.fillRect(0,435,w,77);c.fillStyle='#377386';c.fillRect(0,449,w,5);
      c.fillStyle='#54ded3';c.fillRect(0,462,w,10);
      c.fillStyle='#1c344b';c.fillRect(0,0,10,h);c.fillRect(1014,0,10,h);
      c.fillStyle='#f3d69b';c.fillRect(4,0,2,h);c.fillRect(1018,0,2,h);
      sunbird(c,512,287,1.32,'#af233f','#af233f');
      sunbird(c,512,280,1.32);
      sunbird(c,939,198,.47);
      for(let i=0;i<3;i++)path(c,[[54+i*18,184],[65+i*18,167]],null,'#fff0c5',10);
      for(let x=0;x<w;x+=9){c.fillStyle='rgba(255,248,221,.038)';c.fillRect(x,0,1,h);}
      for(let y=0;y<h;y+=8){c.fillStyle='rgba(37,47,42,.036)';c.fillRect(0,y,w,1);}
    });
  }
  function strap(T){
    return canvasMap(T,512,64,(c,w,h)=>{
      c.fillStyle='#132949';c.fillRect(0,0,w,h);
      c.fillStyle='#4acdc9';c.fillRect(0,5,w,7);
      c.fillStyle='#ffbb51';c.fillRect(0,54,w,4);
      for(const x of [4,154,283,436])for(let j=0;j<3;j++)
        path(c,[[x+16*j,46],[x+16*j+14,18]],null,j===2?'#ff4535':'#fff3d1',9);
      sunbird(c,128,34,.37);
    });
  }
  function scarf(T){
    return canvasMap(T,128,512,(c,w,h)=>{
      const dyed=c.createLinearGradient(0,0,w,0);
      dyed.addColorStop(0,'#ef6424');dyed.addColorStop(.41,'#ffbc27');dyed.addColorStop(1,'#fc8016');
      c.fillStyle=dyed;c.fillRect(0,0,w,h);
      c.fillStyle='#fff0b4';
      for(const x of [3,w-8])c.fillRect(x,0,5,h);
      for(const y of [348,399,435])path(c,[[0,y],[65,y+37],[w,y]],null,y===399?'#e23431':'#fff2c8',y===399?30:12);
      c.fillStyle='#f34430';c.fillRect(0,492,w,20);
      c.fillStyle='rgba(105,34,12,.16)';
      for(let i=0;i<h;i+=4)c.fillRect(0,i,w,1);
    });
  }
  function boardPaint(T,base){
    return canvasMap(T,256,1024,(c,w,h)=>{
      const grad=c.createLinearGradient(0,0,w,h);
      grad.addColorStop(0,'#44e6e1');grad.addColorStop(.36,'#147491');grad.addColorStop(1,'#172142');
      c.fillStyle=grad;c.fillRect(0,0,w,h);
      disc(c,128,184,74,'#ffaf36');
      function ridge(y,k,col){
        const pts=[[0,y+100],[-10,y+4],[35,y-20*k],[59,y-8*k],[113,y-64*k],[137,y-40*k],[172,y-59*k],[222,y-5*k],[270,y-31*k],[270,h],[0,h]];
        path(c,pts,col);return pts;
      }
      ridge(243,1.7,'#fff4db');ridge(268,1.45,'#46cae2');ridge(316,1.87,'#22568b');ridge(361,1.9,'#162e59');
      for(let j=0;j<7;j++){
        path(c,[[12,331+j*24],[128,390+j*24],[243,331+j*24]],null,'#22608b',3);
      }
      path(c,[[0,812],[256,620],[256,1024],[0,1024]],'#ff4834');
      path(c,[[0,793],[256,601]],null,'#ffcb4b',14);path(c,[[0,772],[256,580]],null,'#f6f0d0',6);
      for(let j=0;j<5;j++)path(c,[[8,940+17*j],[247,762+17*j]],null,'#e02431',5);
      sunbird(c,128,875,.77);
      if(base){
        c.save();c.translate(126,484);c.rotate(-Math.PI/2);c.textAlign='center';c.fillStyle='#fff6de';
        c.font='italic 900 112px Arial, sans-serif';c.fillText('AUREL',0,36,386);c.restore();
      }else sunbird(c,128,501,.93,'#6be0da');
      c.strokeStyle='#f9df9e';c.lineWidth=4;c.strokeRect(7,5,w-14,h-10);
    });
  }
  // Soft blue snow bounce, a gold edge light and two broad planes of value.
  // The helmet and powder suit keep their color when the sun is behind them.
  function shell(T,color=0xffffff,map=null,gloss=.04,sides=T.FrontSide,paint=false){
    const mat=new T.ShaderMaterial({
      side:sides,vertexColors:paint,
      uniforms:{tint:{value:new T.Color(color)},gloss:{value:gloss},print:{value:map}},
      defines:{...(map?{PRINTED:1}:{}),...(paint?{PIGMENT:1}:{})},
      vertexShader:`
        varying vec3 n,p;
        varying vec2 st;
        #ifdef PIGMENT
          attribute float varnish;
          varying vec4 pigment;
        #endif
        void main(){
          #ifdef PIGMENT
            pigment=vec4(color,varnish);
          #endif
          p=(modelViewMatrix*vec4(position,1.)).xyz;
          n=normalMatrix*normal;
          st=uv;
          gl_Position=projectionMatrix*vec4(p,1.);
        }`,
      fragmentShader:`
        uniform vec3 tint;
        uniform float gloss;
        varying vec3 n,p;
        varying vec2 st;
        #ifdef PRINTED
          uniform sampler2D print;
        #endif
        #ifdef PIGMENT
          varying vec4 pigment;
        #endif
        void main(){
          vec3 N=normalize(n);
          if(!gl_FrontFacing)N=-N;
          vec3 V=normalize(-p);
          vec3 base=tint;
          float finish=gloss;
          #ifdef PIGMENT
            base=pigment.rgb;finish=pigment.a;
          #endif
          #ifdef PRINTED
            base*=texture2D(print,st).rgb;
          #endif
          vec3 key=normalize(mat3(viewMatrix)*vec3(-.63,.58,-.48));
          vec3 cold=normalize(mat3(viewMatrix)*vec3(.28,.81,.47));
          float nl=dot(N,key),sky=dot(N,cold)*.5+.5,front=clamp(dot(V,N),0.,1.);
          float light=.52*smoothstep(-.16,.17,nl)+.52*max(0.,nl);
          float reflected=pow(max(0.,dot(N,normalize(key+V))),36.);
          vec3 shaded=base*mix(vec3(.40,.32,.52),vec3(.86,.91,1.08),sky);
          shaded+=vec3(.005,.009,.021)*(1.-light)+vec3(.12,.016,.007)*base.r;
          vec3 lit=mix(shaded,base*vec3(1.38,1.18,1.05),light);
          float edge=pow(1.-front,3.5);
          lit+=vec3(1.,.88,.54)*smoothstep(-.18,.72,nl)*edge*.60;
          lit+=vec3(.35,.64,1.)*edge*.12;
          lit+=finish*(vec3(1.,.93,.76)*reflected+vec3(.22,.32,.45)*smoothstep(.92,.99,sky));
          gl_FragColor=vec4(lit,1.);
          #include <colorspace_fragment>
        }`
    });
    mat.userData.solid=!map&&!paint;
    return mat;
  }
  function deck(T){
    const rows=64,cols=6,pos=[],uv=[],idx=[],geometry=new T.BufferGeometry();
    function half(t){const k=Math.abs(t);
      return (.152+.025*k*k)*Math.sqrt(Math.max(.0005,1-Math.pow(k,10)));
    }
    for(let face=0;face<2;face++){
      for(let j=0;j<=rows;j++){const t=j/rows*2-1,z=t*.93;
        const rise=.013*(1-t*t)+.105*Math.pow(Math.max(0,(Math.abs(t)-.68)/.32),2);
        for(let i=0;i<=cols;i++){const u=i/cols;pos.push((u*2-1)*half(t),rise+(face?0:.021),z);uv.push(u,j/rows);}
      }
      const start=idx.length,off=face*(rows+1)*(cols+1);
      for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
        const a=off+j*(cols+1)+i,b=a+cols+1;
        if(face)idx.push(a,a+1,b,b,a+1,b+1);else idx.push(a,b,a+1,b,b+1,a+1);
      }
      geometry.addGroup(start,idx.length-start,face);
    }
    const st=idx.length,off=(rows+1)*(cols+1);
    for(let j=0;j<rows;j++)for(const side of [0,cols]){
      const a=j*(cols+1)+side,b=a+cols+1;idx.push(a,b,b+off,a,b+off,a+off);
    }
    geometry.addGroup(st,idx.length-st,2);geometry.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geometry.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geometry.setIndex(idx);geometry.computeVertexNormals();
    return new T.Mesh(geometry,[
      shell(T,0xffffff,boardPaint(T,false),.22),
      shell(T,0xffffff,boardPaint(T,true),.24),
      shell(T,0xe5ebef,null,.62,T.DoubleSide)
    ]);
  }
  function lens(T){
    return new T.ShaderMaterial({side:T.DoubleSide,
      vertexShader:`varying vec3 n,w;void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        n=normalize(mat3(modelMatrix)*normal);w=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader:`
        varying vec3 n,w;
        void main(){
          vec3 V=normalize(cameraPosition-w),N=normalize(n);
          vec3 r=reflect(-V,N);
          float u=atan(r.x,r.z);
          float ridge=.13+.11*sin(u*7.)+.063*sin(u*17.+1.)+.025*sin(u*38.);
          float frost=smoothstep(ridge-.03,ridge+.015,r.y);
          vec3 glass=mix(vec3(.008,.12,.25),vec3(.015,.76,.93),smoothstep(-1.,-.26,r.y));
          glass=mix(glass,vec3(.066,.027,.134),smoothstep(-.32,ridge,r.y));
          vec3 heavens=mix(vec3(1.85,1.08,.38),vec3(1.07,.24,.11),smoothstep(ridge,.56,r.y));
          heavens=mix(heavens,vec3(.23,.063,.3),smoothstep(.5,1.,r.y));
          glass=mix(glass,heavens,frost);
          glass+=vec3(1.12,1.,.73)*pow(max(0.,dot(r,normalize(vec3(-.53,.48,-.74)))),36.);
          float edge=pow(1.-clamp(dot(N,V),0.,1.),3.);
          gl_FragColor=vec4(mix(glass,vec3(.11,.88,.87),edge),1.);
          #include <colorspace_fragment>
        }`});
  }
  // Bake colored rigid details into one draw per parent. Preserve any mapped
  // meshes (deck, strap) and the separate reflective visor.
  function batchRigid(T,root){
    root.updateWorldMatrix(true,true);
    const inv=root.matrixWorld.clone().invert(),m=new T.Matrix4(),parts=[];
    root.traverse(o=>{if(o.isMesh&&o.material?.userData?.solid)parts.push(o);});
    if(parts.length<2)return;
    const pos=[],norm=[],idx=[],color=[],finish=[];
    for(const part of parts){
      const g=part.geometry.clone().applyMatrix4(m.multiplyMatrices(inv,part.matrixWorld));
      const offset=pos.length/3,u=part.material.uniforms,c=u.tint.value;
      pos.push(...g.attributes.position.array);norm.push(...g.attributes.normal.array);
      for(let i=0;i<g.attributes.position.count;i++){color.push(c.r,c.g,c.b);finish.push(u.gloss.value);}
      for(let i=0;i<(g.index?g.index.count:g.attributes.position.count);i++)idx.push(offset+(g.index?g.index.getX(i):i));
      part.removeFromParent();g.dispose();part.geometry.dispose();
    }
    const merged=new T.BufferGeometry();
    for(const [name,a,n] of [['position',pos,3],['normal',norm,3],['color',color,3],['varnish',finish,1]])
      merged.setAttribute(name,new T.Float32BufferAttribute(a,n));
    merged.setIndex(idx);
    root.add(new T.Mesh(merged,shell(T,0xffffff,null,0,T.FrontSide,true)));
  }
  globalThis.PeakKit={jacket,deck,lens,batchRigid,scarf,shell,strap};
})();
