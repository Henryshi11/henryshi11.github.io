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
      vertexShader:`attribute float frost;attribute vec2 piste;varying vec3 p,n;varying vec2 track;varying float rim;void main(){track=piste;p=(modelMatrix*vec4(position,1.)).xyz;n=normal;rim=frost;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      uniforms:{origin:{value:0},dusk:{value:0},ice:{value:ice}},fragmentShader:`uniform float origin,dusk;uniform sampler2D ice;varying vec3 p,n;varying vec2 track;varying float rim;
      float hash(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
      void main(){
        vec3 N=normalize(n);float d=distance(cameraPosition,p);
        vec2 snowUV=p.xz-vec2(0.,origin);float wide=noise(snowUV*.025), drifts=noise(snowUV*vec2(.27,.06)+wide*2.);
        float grain=noise(snowUV*1.4); float shade=dot(N,normalize(vec3(-.63,.58,-.48)));
        float direct=smoothstep(.23,.84,shade+(.5-wide)*.14);
        float skyshade=noise(snowUV*.008+vec2(0.,31.))*.68+noise(snowUV*.026)*.32;
        vec3 col=mix(vec3(.51,.667,.855),vec3(.99,.968,.925),direct);
        col=mix(col,col*vec3(.79,.88,.97),smoothstep(.42,.80,skyshade)*.66);
        float ribs=sin(snowUV.x*1.34+snowUV.y*.41+wide*9.+drifts*3.);
        float hollow=smoothstep(.51,.84,drifts)*smoothstep(.32,.77,wide);
        col=mix(col,vec3(.70,.83,.90),hollow*.28*(1.-smoothstep(39.,135.,d)));
        vec2 wind=snowUV*vec2(1.35,.43);
        float lip=wind.x+wind.y+.68*sin(wind.y*.9)+1.65*drifts;
        float lee=pow(.5+.5*cos(lip*3.4),7.)*smoothstep(.24,.70,drifts);
        float litLip=pow(.5+.5*cos(lip*3.4+.82),8.);
        col+=((litLip*.034-lee*.070)*smoothstep(.17,.67,wide)+.014*(grain-.5))*(1.-smoothstep(9.,48.,d));
        // Wind-sculpted powder and groups of corduroy grooves. The groomed
        // lane follows the fall line. Fade subpixel ridges before they shimmer.
        float near=1.-smoothstep(5.,34.,d);
        float crust=texture2D(ice,snowUV*vec2(.032,.015625)).r;
        float crystals=texture2D(ice,snowUV*.125+vec2(.018*drifts,.006*grain)).r;
        float pack=(1.-smoothstep(7.,16.,abs(track.x)+drifts*3.))*(.19+.81*wide)*(.38+.62*smoothstep(.26,.72,drifts));
        float groom=track.x*62.83185+drifts*1.2+wide*6.;
        float ribsAA=(1.-smoothstep(1.1,4.,fwidth(groom)))*pack;
        float ridge=cos(groom)*.028+sin(groom*2.)*.008-.012;
        float blade=track.x*.34+drifts*.05+.17*wide;
        float seam=1.-smoothstep(.015,.042,abs(fract(blade)-.5));
        float fleck=smoothstep(.876,.995,crystals)*smoothstep(.28,.6,crust);
        float scuff=(crust-.5)*.089+(crystals-.55)*.044;
        col+=vec3(1.04,.87,.66)*near*(ridge*ribsAA-.045*seam*pack+scuff-.029);
        col+=vec3(.20,.22,.24)*fleck*near;
        // The blue ice at the last metres of each jump is visible from the
        // approach, even with the sun directly behind the slope.
        float lipIce=smoothstep(.06,.93,track.y);
        col=mix(col,vec3(.37,.72,.84)+direct*vec3(.18,.115,.082),
          lipIce*(.39+.27*drifts)*(1.-smoothstep(62.,164.,d)));
        col+=(.018*ribs+.056*(drifts-.5)+.034*(grain-.5))*(1.-smoothstep(42.,175.,d));
        col=mix(col,vec3(.48,.78,.84)+direct*vec3(.31,.16,.10),rim*(.19+.21*drifts));
        float rock=(1.-smoothstep(.52,.81,N.y))*smoothstep(.18,.69,wide+.13*drifts);
        col=mix(col,mix(vec3(.26,.38,.50),vec3(.54,.64,.71),wide+.16*drifts),rock);
        col=mix(col,vec3(.79,.86,.94),smoothstep(185.,615.,d)*.95);
        vec3 alpenglow=col*mix(vec3(.67,.61,.84),vec3(1.04,.78,.70),direct);
        col=mix(col,alpenglow,dusk*.83);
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
          ctx.fillStyle=light?(rand()>.42?'#efeede':'#c4d8da'):(rand()>.56?'#becfdb':'#839eae');
          ctx.beginPath();ctx.ellipse(bx,by-2,Math.max(1,6.4*scale),Math.max(.8,2.3*scale),sign*.18,0,Math.PI*2);ctx.fill();
        }
      }
    }
    for(let row=0;row<37;row++){
      const f=row/37,y=456-f*438, width=123*Math.pow((1-f),.76)+2;
      for(let j=0;j<6;j++){const sign=j%2?1:-1;bough(y+rand()*9,width*(.33+.67*rand()),sign,7+(1-f)*15,sign<0||j===5);}
    }
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;return tex;
  }
  function spruceCrown(T){
    const pos=[],uv=[],colors=[],index=[],rng=random(2529);
    for(let tier=0;tier<9;tier++){
      const t=tier/9,y=.23+.74*t,count=tier>6?5:7;
      for(let k=0;k<count;k++){
        const angle=k*2*Math.PI/count+tier*2.4+(rng()-.5)*.40;
        const dx=Math.cos(angle),dz=Math.sin(angle),reach=(.48-.38*t)*(.85+.19*rng());
        const width=(.177-.13*t)*(.90+.18*rng()),drop=.095+.10*(1-t),base=pos.length/3;
        const shade=.87+.16*(-dx*.65-dz*.35)+.15*rng();
        for(let j=0;j<4;j++)for(let i=0;i<3;i++){
          const along=j/3,across=i-1,radial=.022+reach*along;
          pos.push(radial*dx-across*width*dz,y-drop*(.7*along+.3*Math.sin(along*Math.PI*.9))-.035*Math.abs(across),radial*dz+across*width*dx);
          uv.push(i*.5,1-along);colors.push(shade,shade*(1+.055*t),shade*(.96+.07*t));
          if(j<3&&i<2){const a=base+j*3+i;index.push(a,a+3,a+1,a+3,a+4,a+1);}
        }
      }
    }
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(index);return geo;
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
    const sprayTex=new T.TextureLoader().load('art/frost-bough.webp');sprayTex.colorSpace=T.SRGBColorSpace; sprayTex.anisotropy=4;
    const crown=spruceCrown(T),crownMat=new T.MeshBasicMaterial({map:sprayTex,vertexColors:true,side:T.DoubleSide,alphaTest:.40});
    const shade=document.createElement('canvas');shade.width=96;shade.height=96;
    const cx=shade.getContext('2d'),g=cx.createRadialGradient(46,50,2,48,48,46);
    g.addColorStop(0,'rgba(29,61,99,.49)');g.addColorStop(.50,'rgba(45,83,124,.28)');g.addColorStop(1,'rgba(80,112,145,0)');
    cx.fillStyle=g;cx.fillRect(0,0,96,96);
    const flat=new T.PlaneGeometry(1,1);flat.rotateX(-Math.PI/2);
    const shadow=new T.MeshBasicMaterial({map:new T.CanvasTexture(shade),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3});
    const stoneTex=new T.TextureLoader().load('art/rock-face.webp');stoneTex.wrapS=stoneTex.wrapT=T.RepeatWrapping;
    const granite=new T.IcosahedronGeometry(1,1);
    const rockPos=granite.attributes.position;
    for(let i=0;i<rockPos.count;i++){
      const x=rockPos.getX(i),y=rockPos.getY(i),z=rockPos.getZ(i);
      const seam=.10*Math.sin(x*5.4+y*2.1)*Math.cos(z*4.6-y*3.2);
      rockPos.setXYZ(i,x*(1+seam)+.13*y,Math.min(y,.59+.20*x-.09*z)+seam*.47,z*(1.01-seam)+.11*x);
    }
    granite.computeVertexNormals();
    const stoneMat=new T.ShaderMaterial({uniforms:{map:{value:stoneTex}},vertexShader:`
      varying vec3 n,local,w;void main(){local=position;mat3 b=mat3(instanceMatrix);
        n=normalize(b*(normal/vec3(dot(b[0],b[0]),dot(b[1],b[1]),dot(b[2],b[2]))));
        vec4 wp=modelMatrix*instanceMatrix*vec4(position,1.);w=wp.xyz;gl_Position=projectionMatrix*viewMatrix*wp;}`,
      fragmentShader:`uniform sampler2D map;varying vec3 n,local,w;void main(){
        float tex=texture2D(map,vec2(local.x+local.z*.6,local.y)*1.35).r;
        float l=dot(normalize(n),normalize(vec3(-.63,.58,-.48)))*.5+.5;
        vec3 rock=mix(vec3(.26,.37,.45),vec3(.68,.70,.69),l*(.42+.66*tex));
        vec3 snow=mix(vec3(.64,.77,.87),vec3(.98,.96,.92),l);
        float snowline=n.y+.43*(tex-.50)+local.y*.42+.09*sin(local.x*11.+local.z*7.);
        vec3 c=mix(rock,snow,smoothstep(.45,.79,snowline));
        gl_FragColor=vec4(mix(c,vec3(.76,.85,.93),smoothstep(95.,485.,distance(cameraPosition,w))),1.);}`});
    const pole=new T.CylinderGeometry(.035,.06,2.1,7);pole.translate(0,1.05,0);
    const flagGeo=new T.BufferGeometry();flagGeo.setAttribute('position',new T.Float32BufferAttribute([0,2.10,0,1.05,1.94,.12,0,1.65,0],3));
    const flagMat=new T.MeshBasicMaterial({color:0xce653b,side:T.DoubleSide});
    const poleMat=new T.MeshLambertMaterial({color:0x987850});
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
      for(const [key,size] of [['position',3],['normal',3],['frost',1],['piste',2]])geo.setAttribute(key,new T.BufferAttribute(new Float32Array(n*size),size).setUsage(T.DynamicDrawUsage));
      geo.setIndex(coarse);
      const ground=new T.Mesh(geo,snow);group.add(ground);
      return {id:NaN,group,ground,geo,objects:[],structure:null,
        trees:inst(treePlane,fir,240,group),crowns:inst(crown,crownMat,68,group),shadows:inst(flat,shadow,134,group),
        stones:inst(granite,stoneMat,50,group),grass:inst(tuft,grassMat,115,group),
        poles:inst(pole,poleMat,8,group),flags:inst(flagGeo,flagMat,8,group)};
    }
    function setMatrix(mesh,x,y,z,sx,sy,sz,angle=0){
      if(mesh.count>=mesh.instanceMatrix.count)return;
      dummy.position.set(x,y,z);dummy.rotation.set(0,angle,0);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();
      mesh.setMatrixAt(mesh.count++,dummy.matrix);
    }
    function decorate(t,start){
      for(const m of [t.trees,t.crowns,t.shadows,t.stones,t.grass,t.poles,t.flags])m.count=0;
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
        const full=Math.abs(x-center(s))<46&&h>5.4;
        if(full)setMatrix(t.crowns,x,y,z,width,h,width,angle);
        for(let j=0;j<3;j++)setMatrix(t.trees,x,y,z,width*(full?.84:1),h,1,angle+j*Math.PI/3);
        const shadeX=x+h*.50,shadeS=s-h*.24;
        dummy.position.set(shadeX,localH(shadeX,shadeS)+.065,start-shadeS);
        dummy.quaternion.setFromUnitVectors(up,Course.normal(shadeX,-shadeS,norm));dummy.rotateY(-1.02);
        dummy.scale.set(width*.91,1,h*1.58);dummy.updateMatrix();t.shadows.setMatrixAt(t.shadows.count++,dummy.matrix);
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
        const sx=x+h*.31,ss=s-h*.23;
        dummy.position.set(sx,localH(sx,ss)+.065,start-ss);
        dummy.quaternion.setFromUnitVectors(up,Course.normal(sx,-ss,norm));
        dummy.rotateY(-1.02);dummy.scale.set(w*2.37,1,w*2.81);
        dummy.updateMatrix();t.shadows.setMatrixAt(t.shadows.count++,dummy.matrix);
        t.objects.push({x,z:-s,y:y-.33*start,r:w*.65,h:h*.66,kind:'stone'});
      }
      for(let i=0;i<97;i++){
        const s=start+r()*LENGTH,x=center(s)+(r()<.5?-1:1)*(6+r()*51);
        if(Course.reserved(x,s))continue;
        const size=.37+r()*.95;setMatrix(t.grass,x,localH(x,s)-.04,start-s,size,size,size,r()*6.28);
      }
      for(const l of sec.jumps)if(l.s>=start&&l.s<start+LENGTH)for(const sign of [-1,1]){
        const x=l.x+sign*(l.w+1),y=localH(x,l.s);setMatrix(t.poles,x,y,start-l.s,1,1,1);setMatrix(t.flags,x,y,start-l.s,1,1,1,sign<0?Math.PI:0);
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
      for(const m of [t.trees,t.crowns,t.shadows,t.stones,t.grass,t.poles,t.flags]){m.instanceMatrix.needsUpdate=true;m.computeBoundingSphere();}
    }
    function populate(t,id){
      t.id=id;const start=id*LENGTH,p=t.geo.attributes.position,n=t.geo.attributes.normal,f=t.geo.attributes.frost,piste=t.geo.attributes.piste,e=.42;
      for(let j=0;j<=rows;j++){
        const s=start+j*2,r=Course.row(s),back=Course.row(s+e),front=Course.row(s-e);
        const lip=r.jumps.find(l=>s<=l.s+1&&s>l.s-7);
        for(let i=0;i<stride;i++){
          const x=xs[i],k=j*stride+i;
          const ice=lip?smooth(lip.s-7,lip.s,s)*(1-smooth(lip.w*.54,lip.w*.92,Math.abs(x-lip.x))):0;
          piste.setXY(k,x-r.c,ice);
          p.setXYZ(k,x,Course.elevation(x,r)+.33*start,-j*2);
          norm.set(Course.elevation(x-e,r)-Course.elevation(x+e,r),2*e,Course.elevation(x,back)-Course.elevation(x,front)).normalize();
          n.setXYZ(k,norm.x,norm.y,norm.z);
          const q=r.bank?r.bank.side*(x-r.bankX)/r.bank.width:0;
          f.setX(k,r.bankH/8*smooth(.41,.93,q)*(1-smooth(1.02,1.32,q)));
        }
      }
      p.needsUpdate=n.needsUpdate=f.needsUpdate=piste.needsUpdate=true;t.geo.computeBoundingSphere();decorate(t,start);
    }
    for(let i=0;i<COUNT;i++)slots.push(slot());
    const index=id=>((id%COUNT)+COUNT)%COUNT;
    let previous=NaN;
    function updateGround(z,origin,dusk=0){
      snow.uniforms.dusk.value=dusk;
      const focus=Math.floor(-z/LENGTH);
      if(focus!==previous){
        for(let id=focus-BEHIND;id<=focus+AHEAD;id++){
          const t=slots[index(id)];if(t.id!==id)populate(t,id);
          t.crowns.visible=Math.abs(id-focus)<=2;
          const wanted=Math.abs(id-focus)<3?fine:coarse;if(t.geo.index!==wanted)t.geo.setIndex(wanted);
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
