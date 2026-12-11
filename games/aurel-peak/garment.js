/* A single fabric surface runs from shoulder to cuff, or hip to boot. */
(() => {
  function fabric(T, arm) {
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 512;
    const c = canvas.getContext('2d'), w = canvas.width;
    const grad = c.createLinearGradient(0, 0, w, 0);
    const palette = arm ? ['#b65030','#dd723e','#ec8c50','#c4643d','#b65030'] :
      ['#2e464e','#395863','#4b6770','#3d5a65','#2e464e'];
    palette.forEach((col, i) => grad.addColorStop(i / 4, col));
    c.fillStyle = grad; c.fillRect(0, 0, w, 512);
    function line(points, color, width, fill = false) {
      c.beginPath(); points.forEach(([x,y],i) => i ? c.lineTo(x,y) : c.moveTo(x,y));
      if (fill) { c.closePath(); c.fillStyle=color; c.fill(); }
      else { c.strokeStyle=color; c.lineWidth=width; c.stroke(); }
    }
    if (arm) {
      line([[0,0],[512,0],[512,93],[385,70],[272,92],[185,132],[73,98],[0,93]],'#eadbb5',0,true);
      line([[0,273],[92,308],[238,288],[397,235],[512,273],[512,512],[0,512]],'#365555',0,true);
      line([[0,267],[92,302],[238,282],[397,229],[512,267]],'#e5ac65',6);
      c.fillStyle='#273d40';c.fillRect(0,453,w,59);
      c.fillStyle='#e0af70';c.fillRect(0,468,w,4);
    } else {
      for (const x of [58,321]) {
        line([[x,79],[x+106,74],[x+110,181],[x+13,196],[x,182]],'#34515a',0,true);
        line([[x-3,77],[x+109,70],[x+105,100],[x+60,112],[x+4,104]],'#526c70',0,true);
        line([[x+5,104],[x+59,111],[x+103,100]],'#283f49',5);
        c.fillStyle='#bcaa85';c.fillRect(x+52,102,12,4);
      }
      c.fillStyle='#304851';c.fillRect(0,466,w,46);
    }
    c.setLineDash([4,4]);
    for(const x of [12,255,499])line([[x,0],[x-9,142],[x+12,300],[x,512]],arm?'#af835e':'#78908b',1.8);
    c.setLineDash([]);
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
    return new T.MeshStandardMaterial({map:tex,roughness:.91,metalness:.012});
  }

  const pantRings=[
    [-.128,.001,.001],[-.109,.046,.05],[-.064,.078,.083],[0,.091,.092],[.065,.098,.101],[.16,.093,.097],[.29,.091,.087],
    [.37,.084,.086],[.41,.090,.090],[.45,.083,.082],[.49,.080,.081],
    [.54,.085,.085],[.595,.079,.080],[.68,.081,.078],[.76,.076,.074],
    [.79,.079,.080],[.85,.072,.071],[.90,.079,.079],[.945,.075,.077],[1,.072,.076]
  ];
  const armRings=[
    [-.132,.001,.001],[-.114,.039,.042],[-.064,.06,.065],[0,.066,.072],[.07,.076,.078],[.16,.073,.075],[.29,.065,.067],
    [.376,.063,.064],[.425,.067,.068],[.46,.058,.062],[.51,.061,.061],
    [.565,.063,.065],[.64,.058,.061],[.74,.054,.056],[.82,.050,.053],
    [.864,.053,.054],[.91,.047,.048],[1,.040,.044]
  ];
  function limb(T,parent,material,arm,side) {
    const shape=arm?armRings:pantRings, sectors=20, stride=sectors+1;
    const positions=new Float32Array(shape.length*stride*3),normals=new Float32Array(positions.length),uv=[],idx=[];
    const angles=Array.from({length:stride},(_,i)=>i*2*Math.PI/sectors);
    for(let j=0;j<shape.length;j++)for(let i=0;i<stride;i++){
      uv.push(side>0?i/sectors:1-i/sectors,1-shape[j][0]);
      if(i<sectors&&j<shape.length-1){const a=j*stride+i,b=a+stride;idx.push(a,b,a+1,a+1,b,b+1);}
    }
    const geo=new T.BufferGeometry(), pos=new T.BufferAttribute(positions,3).setUsage(T.DynamicDrawUsage),
      normal=new T.BufferAttribute(normals,3).setUsage(T.DynamicDrawUsage);
    geo.setAttribute('position',pos);geo.setAttribute('normal',normal);
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);
    const mesh=new T.Mesh(geo,material);mesh.frustumCulled=false;parent.add(mesh);
    const a=new T.Vector3(),b=new T.Vector3(),p=new T.Vector3(),tang=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3();
    const previous=new T.Vector3(),down=new T.Vector3(0,-1,0),end=new T.Vector3(),transport=new T.Quaternion();
    const sections=shape.map(([t,rx,rz],j)=>{
      const crease=(arm?.017:.033)*(1-Math.min(1,Math.abs(t-.53)*1.8));
      const lo=shape[Math.max(0,j-1)],hi=shape[Math.min(shape.length-1,j+1)];
      const taper=(hi[1]-lo[1])/((hi[0]-lo[0])*(arm?.46:.60));
      return angles.map(angle=>{
        const ca=Math.cos(angle),sa=Math.sin(angle);
        const fold=1+crease*(Math.cos(3*angle+t*17)+Math.cos(2*angle-t*25));
        return {ca,sa,x:ca*rx*fold,z:sa*rz*fold,lip:taper+crease*3*Math.sin(2*angle-t*25)};
      });
    });
    return function fit(start,mid,finish){
      a.subVectors(mid,start);b.subVectors(finish,mid);
      // Extend cuffs into their boot or glove, including at full flexion.
      end.copy(finish).addScaledVector(b,arm?.012:.10);b.subVectors(end,mid);
      for(let j=0;j<shape.length;j++){
        const t=shape[j][0],blend=Math.max(0,Math.min(1,(t-.39)/.22));
        if(t<.39)p.copy(start).addScaledVector(a,2*t);
        else if(t>.61)p.copy(mid).addScaledVector(b,2*t-1);
        else p.copy(mid).addScaledVector(a,-.22*(1-blend)**2).addScaledVector(b,.22*blend**2);
        tang.copy(a).lerp(b,blend).normalize();
        // Parallel transport keeps the fabric seams continuous as the elbows
        // and knees pass the camera axis.
        if(!j){u.set(1,0,0);previous.copy(down);}
        transport.setFromUnitVectors(previous,tang);
        u.applyQuaternion(transport).normalize();v.crossVectors(u,tang).normalize();
        previous.copy(tang);
        for(let i=0;i<stride;i++){
          const {ca,sa,x,z,lip}=sections[j][i],k=j*stride+i;
          const nx=u.x*ca+v.x*sa,ny=u.y*ca+v.y*sa,nz=u.z*ca+v.z*sa;
          normal.setXYZ(k,nx-lip*tang.x,ny-lip*tang.y,nz-lip*tang.z);
          pos.setXYZ(k,p.x+u.x*x+v.x*z,p.y+u.y*x+v.y*z,p.z+u.z*x+v.z*z);
        }
      }
      normal.needsUpdate=pos.needsUpdate=true;
    };
  }
  globalThis.PeakGarment={fabric,limb};
})();
