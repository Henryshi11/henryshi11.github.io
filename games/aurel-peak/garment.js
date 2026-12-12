/* Continuous fabric surfaces from each shoulder to its mitten and from hip to boot. */
(() => {
  function fabric(T, arm) {
    const canvas = document.createElement('canvas');
    canvas.width = 512; canvas.height = 512;
    const c = canvas.getContext('2d'), w = canvas.width;
    const grad = c.createLinearGradient(0, 0, w, 0);
    const palette = arm ? ['#e73328','#f9562c','#ff6d3b','#fa4227','#e73328'] :
      ['#1d3960','#2e5175','#335982','#264772','#1d3960'];
    palette.forEach((col, i) => grad.addColorStop(i / 4, col));
    c.fillStyle = grad; c.fillRect(0, 0, w, 512);
    function line(points, color, width, fill = false) {
      c.beginPath(); points.forEach(([x,y],i) => i ? c.lineTo(x,y) : c.moveTo(x,y));
      if (fill) { c.closePath(); c.fillStyle=color; c.fill(); }
      else { c.strokeStyle=color; c.lineWidth=width; c.stroke(); }
    }
    if (arm) {
      const stripes=[[0,69],[100,62],[208,87],[274,91],[381,65],[512,69]];
      line([[0,0],[512,0],...stripes.slice().reverse()],'#fff0cb',0,true);
      line(stripes,'#ffb232',11);
      const panel=[[0,284],[102,314],[239,309],[385,251],[512,284]];
      line([...panel,[512,512],[0,512]],'#102a46',0,true);
      line(panel,'#28b3b6',16);
      line(panel.map(([a,b])=>[a,b-19]),'#fff2d0',9);
      for(const x of [38,289]){
        line([[x,102],[x+105,107],[x+94,193],[x+51,212],[x,193]],'#c02134',0,true);
        line([[x-2,103],[x+96,107],[x+97,126],[x+45,140],[x-2,118]],'#ff803b',0,true);
        line([[x+14,183],[x+43,149],[x+54,162],[x+66,154],[x+83,183]],'#ffeed1',12);
      }
      c.fillStyle='#3c6189';c.fillRect(0,426,w,31);
      c.fillStyle='#57dbd5';c.fillRect(0,445,w,8);
    } else {
      c.fillStyle='#193559';c.fillRect(0,207,w,82);
      line([[0,176],[79,192],[224,159],[380,191],[512,176]],'#426a92',4);
      line([[0,215],[80,221],[221,189],[355,226],[512,215]],'#2e557b',14);
      for (const x of [50,296]) {
        line([[x-9,59],[x+130,51],[x+124,158],[x+68,183],[x,159]],'#152c4d',0,true);
        line([[x-8,61],[x+124,53],[x+122,143],[x+69,168],[x+4,154]],'#255079',0,true);
        line([[x-7,60],[x+126,54],[x+119,88],[x+50,103],[x,86]],'#446790',0,true);
        line([[x,89],[x+47,104],[x+114,91]],'#192c46',7);
        line([[x+16,66],[x+83,63]],'#49c3d2',8);
        c.fillStyle='#ffb14d';c.fillRect(x+76,63,8,22);
      }
      c.fillStyle='#132743';c.fillRect(0,413,w,99);
      line([[0,429],[62,421],[224,447],[352,415],[512,429]],'#4f88a0',8);
      c.fillStyle='#49b9bd';c.fillRect(0,475,w,9);
      for(const x of [3,244]){
        line([[x,0],[x+16,144],[x,265],[x+6,397]],'#173058',18);
        line([[x,0],[x+16,144],[x,265],[x+6,397]],'#328698',6);
      }
    }
    c.setLineDash([4,4]);
    for(const x of [23,269,499])line([[x,0],[x-9,142],[x+12,300],[x,512]],arm?'#ea9565':'#7a94a3',1.7);
    c.setLineDash([]);
    const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
    return PeakKit.shell(T,0xffffff,tex,.028);
  }

  const pantRings=[
    [-.145,.001,.001],[-.128,.051,.052],[-.071,.084,.089],[0,.097,.097],[.065,.107,.107],
    [.12,.108,.106],[.16,.101,.101],[.25,.103,.101],[.29,.098,.096],
    [.358,.093,.096],[.387,.1,.1],[.405,.095,.093],[.423,.097,.097],[.45,.089,.091],[.49,.085,.086],
    [.54,.092,.092],[.595,.084,.086],[.68,.087,.083],[.76,.084,.082],
    [.79,.089,.089],[.82,.082,.08],[.85,.084,.084],[.89,.092,.091],[.91,.086,.085],[.926,.09,.088],[.967,.088,.087],[1,.078,.081]
  ];
  const armRings=[
    [-.168,.001,.001],[-.147,.043,.044],[-.099,.071,.072],[-.045,.082,.085],[0,.085,.087],
    [.07,.084,.084],[.135,.078,.08],[.165,.075,.076],[.178,.079,.08],[.29,.071,.074],
    [.365,.068,.07],[.405,.073,.075],[.425,.071,.072],[.46,.064,.068],[.51,.068,.069],
    [.565,.071,.073],[.64,.064,.067],[.74,.061,.062],[.82,.056,.058],
    [.864,.06,.061],[.91,.055,.057],[.939,.047,.05],[1,.042,.045]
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
      const crease=(arm?.046:.05)*(1-Math.min(1,Math.abs(t-.53)*1.8));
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
