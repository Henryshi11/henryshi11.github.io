/* Painted technical fabrics and a cambered, laminated board. All artwork is local. */
(() => {
  function canvasMap(T,w,h,draw){
    const canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
    draw(canvas.getContext('2d'),w,h);
    const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=4;return texture;
  }
  function path(ctx,points,fill,stroke,width=2){
    ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));
    if(fill){ctx.closePath();ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=width;ctx.stroke();}
  }
  function emblem(c,x,y,scale){
    c.save();c.translate(x,y);c.scale(scale,scale);c.strokeStyle='#f2ca77';c.lineWidth=2.3;
    c.beginPath();c.arc(0,0,21,0,Math.PI*2);c.stroke();
    path(c,[[-15,6],[-5,-9],[1,-2],[6,-7],[15,6]],null,'#f3d7a2',2.8);
    path(c,[[-14,11],[13,11]],null,'#f3d7a2',1.5);c.restore();
  }
  function jacket(T){
    return canvasMap(T,1024,512,(c,w,h)=>{
      const grad=c.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#eb904d');grad.addColorStop(.43,'#cf572e');grad.addColorStop(1,'#993c29');
      c.fillStyle=grad;c.fillRect(0,0,w,h);
      for(let k=-1;k<2;k++){const a=k*w;
        const yoke=[[a,-8],[a+w,-8],[a+w,105],[a+784,84],[a+594,140],[a+505,178],[a+416,142],[a+241,91],[a,108]];
        path(c,yoke,'#e9e0bf');
        path(c,yoke.slice(2),null,'#77533b',7);path(c,yoke.slice(2).map(([x,y])=>[x,y+5]),null,'#efb462',6);
        path(c,[[a,468],[a+126,435],[a+256,396],[a+369,428],[a+521,435],[a+790,384],[a+w,463],[a+w,512],[a,512]],'#304a49');
        for(const x of [a+125,a+877]){path(c,[[x,235],[x+22,335]],null,'#533628',9);path(c,[[x+1,235],[x+23,335]],null,'#edac62',2);}
        path(c,[[a+260,93],[a+306,217],[a+350,318],[a+348,416]],null,'#ab4c30',3);
      }
      c.save();c.setLineDash([3.5,4]);c.strokeStyle='#ecb680';c.lineWidth=1.4;
      for(let j of [438,476]){c.beginPath();c.moveTo(0,j);c.bezierCurveTo(370,j-36,698,j+15,1024,j);c.stroke();}c.restore();
      for(let x=0;x<w;x+=8){c.fillStyle='rgba(255,248,221,.035)';c.fillRect(x,0,1,h);}
      for(let y=0;y<h;y+=8){c.fillStyle='rgba(37,47,42,.04)';c.fillRect(0,y,w,1);}
      emblem(c,511,250,1.8);emblem(c,89,186,.82);
    });
  }
  function scarf(T){
    return canvasMap(T,128,512,(c,w,h)=>{
      const dyed=c.createLinearGradient(0,0,w,0);
      dyed.addColorStop(0,'#8d2627');dyed.addColorStop(.44,'#dc4430');dyed.addColorStop(1,'#a32723');
      c.fillStyle=dyed;c.fillRect(0,0,w,h);
      c.fillStyle='#f2ae63';
      for(const x of [5,w-8])c.fillRect(x,0,3,h);
      for(const y of [407,451,463])path(c,[[0,y],[65,y+22],[w,y]],null,'#f9b656',y===451?8:3);
      c.fillStyle='rgba(70,12,12,.14)';
      for(let i=0;i<h;i+=3)c.fillRect(0,i,w,1);
    });
  }
  function boardPaint(T,base){
    return canvasMap(T,256,1024,(c,w,h)=>{
      const grad=c.createLinearGradient(0,0,w,h);grad.addColorStop(0,base?'#0c353f':'#182c36');grad.addColorStop(.56,base?'#19727c':'#29615e');grad.addColorStop(1,'#0e3948');
      c.fillStyle=grad;c.fillRect(0,0,w,h);
      c.fillStyle='#d89246';c.beginPath();c.arc(126,base?328:218,base?84:58,0,Math.PI*2);c.fill();
      const ridge=(y,k,col)=>{
        const pts=[[0,y+100],[-10,y+4],[35,y-20*k],[59,y-8*k],[113,y-64*k],[137,y-40*k],[172,y-59*k],[222,y-5*k],[270,y-31*k],[270,h],[0,h]];
        path(c,pts,col);return pts;
      };
      let p=ridge(base?420:276,1.5,'#d8ddc9');path(c,p.slice(1,8),null,'#f6e7bc',4);
      p=ridge(base?458:316,1.3,'#548888');p=ridge(base?516:342,1.6,'#234c55');
      path(c,[[7,540],[250,395],[250,436],[7,586]],'#e5a454');
      path(c,[[6,599],[250,455],[250,464],[6,611]],'#dfddd0');
      for(let i=0;i<14;i++){
        const y=654+i*18;c.beginPath();c.moveTo(-5,y+27);
        c.bezierCurveTo(59,y-60,128,y+48,264,y-36);c.strokeStyle='rgba(173,202,182,.46)';c.lineWidth=1.9;c.stroke();
      }
      emblem(c,124,base?703:827,1.35);
      c.strokeStyle='#c9ac77';c.lineWidth=3;c.strokeRect(10,11,w-20,h-22);
    });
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
      new T.MeshStandardMaterial({map:boardPaint(T,false),roughness:.44,metalness:.09}),
      new T.MeshStandardMaterial({map:boardPaint(T,true),roughness:.36,metalness:.12}),
      new T.MeshStandardMaterial({color:0xdac5a7,roughness:.32,metalness:.42,side:T.DoubleSide})
    ]);
  }
  function lens(T){
    return new T.ShaderMaterial({side:T.DoubleSide,vertexShader:`varying vec3 n,w;void main(){vec4 p=modelMatrix*vec4(position,1.);
      n=normalize(mat3(modelMatrix)*normal);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader:`varying vec3 n,w;void main(){vec3 r=reflect(normalize(w-cameraPosition),normalize(n));
      float ridge=.11+.095*sin(r.x*9.+r.z*3.)+.039*sin(r.x*26.);
      vec3 glass=mix(vec3(.10,.24,.30),vec3(.86,.43,.15),smoothstep(-.52,ridge,r.y));
      glass=mix(glass,vec3(.96,.77,.52),smoothstep(ridge-.025,ridge+.012,r.y));
      glass=mix(glass,vec3(.21,.46,.63),smoothstep(ridge+.025,.89,r.y));
      glass+=vec3(.74,.61,.38)*pow(max(0.,dot(r,normalize(vec3(-.6,.55,-.5)))),28.);
      gl_FragColor=vec4(glass,1.);}`});
  }
  // Boots, bindings and helmet trim are rigid. Batch their individual parts by material.
  function batchRigid(T,root){
    root.updateWorldMatrix(true,true);
    const worldToLocal=root.matrixWorld.clone().invert(),batches=new Map(),matrix=new T.Matrix4();
    root.traverse(object=>{
      if(object.isMesh&&!Array.isArray(object.material)){
        if(!batches.has(object.material))batches.set(object.material,[]);
        batches.get(object.material).push(object);
      }
    });
    for(const [material,parts] of batches){
      if(parts.length<2)continue;
      const pos=[],norm=[],uv=[],idx=[];
      for(const part of parts){
        const g=part.geometry.clone().applyMatrix4(matrix.multiplyMatrices(worldToLocal,part.matrixWorld)),offset=pos.length/3;
        pos.push(...g.attributes.position.array);norm.push(...g.attributes.normal.array);
        if(g.attributes.uv)uv.push(...g.attributes.uv.array);
        for(let j=0;j<(g.index?g.index.count:g.attributes.position.count);j++)idx.push(offset+(g.index?g.index.getX(j):j));
        part.removeFromParent();g.dispose();part.geometry.dispose();
      }
      const merged=new T.BufferGeometry();merged.setAttribute('position',new T.Float32BufferAttribute(pos,3));
      merged.setAttribute('normal',new T.Float32BufferAttribute(norm,3));if(uv.length)merged.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
      merged.setIndex(idx);root.add(new T.Mesh(merged,material));
    }
  }
  globalThis.PeakKit={jacket,deck,lens,batchRigid,scarf};
})();
