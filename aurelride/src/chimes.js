/* Eight short courses along the same surveyed trails as the open world. */
globalThis.RideChimes=function(T,scene,routes,places,terrain,audio,reduced,finish) {
  'use strict';
  const get=id=>document.getElementById(id);
  const level={
    city:      ['Morning bells', [22,57,98,142,193,235,284,340],[0,4,7,12,9,7,4,0],0x189694],
    flowers:   ['Petal waltz', [22,55,94,142,185,239,295,356],[7,4,2,4,7,9,12,7],0xca466a],
    river:     ['Silver tide', [29,86,149,233,343,460,594,731],[0,7,5,2,0,5,7,12],0x087aaf],
    plateau:   ['High wind', [29,103,193,306,420,519,618,729],[12,9,7,4,2,4,7,9],0x934bce],
    skybridge: ['Over the clouds', [21,86,196,312,436,588,711,861],[0,2,4,7,9,12,14,16],0x2674d2],
    mill:      ['Old timber', [30,91,173,251,334,430,537,644],[2,5,7,9,5,7,2,0],0xb8482a],
    vale:      ['Lavender air', [23,105,208,333,463,585,720,873],[9,12,7,5,4,2,4,7],0x7b48b6],
    bloom:     ['Fields of gold', [26,87,149,210,293,385,489,588],[4,7,9,12,16,12,9,7],0xcb591d]
  };
  const ids=Object.keys(level), key='aurelride-trails-v1';
  const log={};
  try{
    const raw=JSON.parse(localStorage.getItem(key))||{};
    for(const id of ids)if(raw[id]===null||(Number.isFinite(raw[id])&&raw[id]>0))log[id]=raw[id];
  }catch{}
  const completed=id=>Object.hasOwn(log,id);
  const count=()=>ids.filter(completed).length;
  const seconds=n=>n.toFixed(1)+' s';
  const hud=get('trail'),bars=get('trail-bars'),arrow=get('trail-arrow');
  const markerRoot=new T.Group();
  markerRoot.name='Wind Chimes';markerRoot.visible=false;
  scene.add(markerRoot);
  let gate,echo,notes,burst,run=null;
  function preview({id}){
    const [song,distances]=level[id];
    const record=log[id]?'Best '+seconds(log[id]):completed(id)?'Guided finish':'8 arches';
    get('map-chime-name').textContent=song+'   ·   '+distances[7]+' m';
    get('map-chime-detail').textContent=record+'   ·   '+count()+'/8   ·   '+(count()===8?'Vesper unlocked':'Finish all 8 for the Vesper cape');
  }
  function surface(id,x,z){
    const base=terrain(x,z);
    return id==='skybridge'?(RideWhiteBridge.deckAt(x,z)??base):base;
  }
  // One vertex-coloured mesh per arch, shared by the active gate and its
  // fainter successor. The metallic edge catches sunlight as you turn.
  function archGeometry(){
    const positions=[],colors=[],v=new T.Vector3(),c=new T.Color();
    const ivory=0xfff2b5,gold=0xeaa044,red=0xaf4e23;
    function add(geometry,x,y,z,paint,angle=0){
      const g=geometry.index?geometry.toNonIndexed():geometry;
      const a=g.getAttribute('position'),cos=Math.cos(angle),sin=Math.sin(angle);
      c.setHex(paint);
      for(let i=0;i<a.count;i++){
        v.fromBufferAttribute(a,i);
        positions.push(x+v.x*cos-v.y*sin,y+v.y*cos+v.x*sin,z+v.z);
        colors.push(c.r,c.g,c.b);
      }
      if(g!==geometry)g.dispose();
      geometry.dispose();
    }
    const r=5.25;
    for(const [radius,thickness,paint] of [[r,.101,gold],[r+.28,.046,ivory],[r-.1,.026,red]]){
      add(new T.TorusGeometry(radius,thickness,6,52,Math.PI),0,.43,0,paint);
    }
    for(const side of [-1,1]){
      for(const [size,y,h,paint] of [[.125,-.44,2.4,gold],[.20,.75,.22,red],[.24,1,.2,ivory],[.29,1.22,.12,gold]]){
        add(new T.CylinderGeometry(size,size,h,8),side*r,y,0,paint);
      }
      for(let i=0;i<3;i++) {
        const a=(.18+i*.115)*Math.PI;
        add(new T.OctahedronGeometry(.19),side*(r+.14)*Math.cos(a),.43+(r+.14)*Math.sin(a),0,ivory,.52);
      }
      for(let i=1;i<4;i++){
        const x=side*i*.49,h=.87-.17*i;
        add(new T.CylinderGeometry(.024,.024,.42,5),x,5.48-.04*i,0,gold);
        add(new T.CylinderGeometry(.061,.083,h,7),x,5.25-h/2-.04*i,0,ivory);
      }
    }
    add(new T.CylinderGeometry(.034,.034,.66,6),0,5.52,0,gold);
    add(new T.OctahedronGeometry(.40).scale(1,1.73,1),0,4.74,0,ivory);
    add(new T.OctahedronGeometry(.24).scale(1,1.87,1),0,6.11,0,gold);
    const geometry=new T.BufferGeometry();
    geometry.setAttribute('position',new T.Float32BufferAttribute(positions,3));
    geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    return geometry;
  }
  function init(){
    const geometry=archGeometry();
    gate=new T.Mesh(geometry,new T.MeshLambertMaterial({vertexColors:true,emissive:0x613009}));
    echo=new T.Mesh(geometry,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.56,depthWrite:false}));
    markerRoot.add(gate,echo);
    const silk=new T.BufferGeometry(),vertices=[],triangles=[];
    for(const sign of [-1,1])for(let i=0;i<=12;i++){
      const b=vertices.length/3;
      const t=i/12;
      for(const edge of [0,1])vertices.push(sign*(5.24-.37*edge-.6*t*t),1.14+2.38*t+(i===12?edge*.42:0),0);
      if(i<12)triangles.push(b,b+1,b+2,b+1,b+3,b+2);
    }
    silk.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
    silk.setIndex(triangles);
    const pennant=new T.Mesh(silk,new T.MeshBasicMaterial({color:0x189694,side:T.DoubleSide}));
    gate.add(pennant);
    // Instanced droplets give a riding line on tight bends. Their positions
    // stay fixed in world space, including on the raised aqueduct.
    notes=new T.InstancedMesh(new T.OctahedronGeometry(.14),new T.MeshBasicMaterial({color:0xffed90}),32);
    notes.frustumCulled=false;
    markerRoot.add(notes);
    if(!reduced){
      burst=new T.InstancedMesh(new T.OctahedronGeometry(.10),new T.MeshBasicMaterial({color:0xffd669}),64);
      burst.frustumCulled=false;
      burst.visible=false;
      markerRoot.add(burst);
    }
  }
  const dummy=new T.Object3D();
  function pointAt(id,m){
    const route=routes.get(id);
    const p=route.curve.getPointAt(m/route.length);
    p.y=surface(id,p.x,p.z);
    return p;
  }
  function placeArch(mesh,id,at){
    const p=pointAt(id,at),next=pointAt(id,at+.5);
    mesh.position.copy(p);
    // The local +Z axis is the plane normal used by the crossing test.
    mesh.rotation.y=Math.atan2(next.x-p.x,next.z-p.z);
  }
  function advance(){
    const {id,index}=run;
    const at=level[id][1][index];
    placeArch(gate,id,at);
    echo.visible=index<7;
    if(echo.visible)placeArch(echo,id,level[id][1][index+1]);
    const prev=level[id][1][index-1]||0;
    run.checkpoint=prev;run.goal=at;run.sample=null;
    notes.count=0;
    for(let m=prev+5;m<at-2&&notes.count<32;m+=5){
      dummy.position.copy(pointAt(id,m));dummy.position.y+=.67;
      dummy.rotation.set(0,0,0);dummy.scale.set(.72,1.55,.72);dummy.updateMatrix();
      notes.setMatrixAt(notes.count++,dummy.matrix);
    }
    notes.instanceMatrix.needsUpdate=true;
  }
  function start(place,time){
    const id=place.id;
    if(!gate)init();
    if(burst)burst.visible=false;
    gate.children[0].material.color.setHex(level[id][3]);
    markerRoot.visible=gate.visible=notes.visible=true;
    hud.hidden=false;
    run={id,place,time,index:0,assisted:false,collected:-10};
    get('trail-title').textContent=level[id][0];
    bars.replaceChildren(...level[id][2].map(n=>{
      const bar=document.createElement('i');
      bar.style.height=(4+n*.45)+'px';
      return bar;
    }));
    advance();
  }
  function stop(){
    run=null;markerRoot.visible=false;hud.hidden=true;
  }
  function animate(t){
    if(reduced)return;
    const pos=gate.children[0].geometry.getAttribute('position');
    for(let i=0;i<pos.count;i++){
      const n=(i%26>>1)/12;
      pos.setZ(i,.13+n*(.36*Math.sin(7*n-t*4)+.2));
    }
    pos.needsUpdate=true;
    if(!burst?.visible)return;
    const elapsed=t-run.collected;
    if(elapsed>1.4){burst.visible=false;return;}
    for(let i=0;i<burst.count;i++){
      const a=i*2.39996, side=(i%7-3)*.58,m=1+elapsed*(3+i%6);
      dummy.position.set(Math.cos(a)*m,1.7+Math.abs(Math.sin(a))*m-4.9*elapsed*elapsed,side*(elapsed+.8));
      dummy.scale.set(.78,2.4,1).multiplyScalar(1.4-elapsed);
      dummy.rotation.set(elapsed*4,a,elapsed*6+a);dummy.updateMatrix();
      burst.setMatrixAt(i,dummy.matrix);
    }
    burst.instanceMatrix.needsUpdate=true;
  }
  function tick(state){
    if(!run)return;
    const t=state.time;
    if(state.guided)run.assisted=true;
    animate(t);
    if(run.index===8){
      if(t-run.collected>=1.6)finish();
      return;
    }
    const p=gate.position,dx=p.x-state.x,dz=p.z-state.z,d=Math.hypot(dx,dz);
    const angle=Math.atan2(dx,-dz)-state.heading;
    arrow.style.transform='rotate('+angle+'rad)';
    const text=(run.assisted?'Tour':seconds(t-run.time))+'  ·  '+Math.round(d)+' m';
    if(get('trail-meters').textContent!==text)get('trail-meters').textContent=text;
    // Sweep the segment between frames through the gate's vertical plane.
    // Grazing a post or turning back before the arch must not play a note.
    const sn=Math.sin(gate.rotation.y),cs=Math.cos(gate.rotation.y);
    const along=sn*dx+cs*dz,across=cs*dx-sn*dz;
    const prev=run.sample;
    run.sample={along,across,y:state.y};
    if(!prev||prev.along*along>0||Math.abs(along-prev.along)<1e-5)return;
    const hit=prev.along/(prev.along-along);
    if(Math.abs(prev.across+(across-prev.across)*hit)>5.18||
        Math.abs(prev.y+(state.y-prev.y)*hit-p.y)>4.5)return;
    const scale=level[run.id][2];
    run.collected=t;
    if(burst){burst.position.copy(p);burst.rotation.y=gate.rotation.y;burst.visible=true;}
    bars.children[run.index].classList.add('played');
    audio.chime(run.index===7?[scale[7],...scale]:[scale[run.index]]);
    run.index++;
    if(run.index<8){advance();return;}
    gate.visible=notes.visible=false;
    const elapsed=t-run.time,prior=log[run.id];
    const record=!run.assisted&&(!prior||elapsed<prior);
    const previousCount=count();
    if(record)log[run.id]=elapsed;
    else if(!completed(run.id))log[run.id]=null;
    let local=true;
    try{localStorage.setItem(key,JSON.stringify(log));}catch{local=false;}
    const result=run.assisted?'Guided finish':(record?'New best   ·   ':'Finish   ·   ')+seconds(elapsed);
    get('trail-result').textContent=level[run.id][0];
    get('trail-count').textContent='Wind Chimes   /   '+count()+' of 8 complete';
    get('trail-reward').hidden=!(previousCount<8&&count()===8);
    get('trail-record').textContent=result+(prior?'   ·   Previous best '+seconds(prior):'')+(local?'':'   ·   Session only');
    get('trail-meters').textContent='Complete';
  }
  function next(){
    const idx=ids.indexOf(run.id);
    const order=ids.slice(idx+1).concat(ids.slice(0,idx+1));
    const id=order.find(k=>!completed(k))||order[0];
    return places.find(p=>p.id===id);
  }
  return {start,stop,tick,preview,completed,next,get current(){return run;}};
};

