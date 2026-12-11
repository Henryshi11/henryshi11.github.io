/* The fitting room borrows the game canvas while it is open. Its level floor
   and independent pose let the player inspect a bike even during a jump. */
globalThis.RideOutfitter=function(T,renderer,liveRider,onClose){
  'use strict';
  const get=id=>document.getElementById(id);
  const dialog=get('ride-atelier'),stage=get('atelier-view'),canvas=renderer.domElement;
  const home=canvas.parentNode,next=canvas.nextSibling;
  const still=document.createElement('canvas');
  still.className='atelier-world-still';still.setAttribute('aria-hidden','true');
  const originalLabel=canvas.getAttribute('aria-label');
  const groups=[
    {key:'character',list:'characters',set:'setCharacter',host:'atelier-characters'},
    {key:'bike',list:'bikes',set:'setBike',host:'atelier-bikes'},
    {key:'look',list:'looks',set:'setLook',host:'atelier-looks'}
  ];
  let room,model,eye,clock=0,angle=-2.19,targetAngle=-2.19,mode=1,previewSpeed=4,detail=0,closeView=false,drag=null,returnTo;
  let width=0,height=0;
  const pose={effort:.24,gust:.24,crosswind:.18,tailwind:.12,grade:0};
  function initialize(){
    room=new T.Scene();
    const paper=document.createElement('canvas');paper.width=8;paper.height=384;
    const ctx=paper.getContext('2d'),wash=ctx.createLinearGradient(0,0,0,paper.height);
    wash.addColorStop(0,'#a7c5c5');wash.addColorStop(.50,'#dce9d6');
    wash.addColorStop(.72,'#f2e6cb');wash.addColorStop(1,'#dcc9ac');
    ctx.fillStyle=wash;ctx.fillRect(0,0,paper.width,paper.height);
    const backdrop=new T.CanvasTexture(paper);backdrop.colorSpace=T.SRGBColorSpace;room.background=backdrop;
    room.add(new T.HemisphereLight(0xfff5dc,0xabc5d6,1.8));
    const sun=new T.DirectionalLight(0xffedd1,2.7);sun.position.set(3.5,5,-2);room.add(sun);
    eye=new T.PerspectiveCamera(31,1,.035,40);
    model=RideRider.create(T,()=>0,{preview:true});room.add(model.root);
  }
  function ensureOptions(){
    for(const g of groups){
      if(get(g.host).children.length===liveRider[g.list].length)continue;
      get(g.host).replaceChildren();
      for(const item of liveRider[g.list]){
        const b=document.createElement('button');
        b.type='button';b.dataset.equipment=g.key;b.dataset.choice=item.id;
        const pigment=item.color??item.face;
        if(pigment!=null){
          const c=document.createElement('span');c.className='swatch';c.setAttribute('aria-hidden','true');
          c.style.background=typeof pigment==='number'?'#'+pigment.toString(16).padStart(6,'0'):pigment;b.append(c);
        }
        b.append(document.createTextNode(item.name));b.onclick=()=>{model[g.set](item.id);syncOptions();};
        get(g.host).append(b);
      }
    }
  }
  function syncOptions(){
    for(const g of groups)for(const b of get(g.host).children)
      b.setAttribute('aria-pressed',String(b.dataset.choice===model[g.key].id));
    get('atelier-person-detail').textContent=model.character.description;
    get('atelier-bike-detail').textContent=model.bike.description;
  }
  function open(opener){
    if(dialog.open)return;
    if(!room)initialize();
    ensureOptions();
    for(const g of groups)model[g.set](liveRider[g.key].id);
    syncOptions();returnTo=opener||document.activeElement;
    angle=targetAngle=-2.19;drag=null;width=height=0;clock=0;
    previewSpeed=4;mode=1;detail=0;closeView=false;syncPreview();
    still.width=Math.min(960,canvas.width);still.height=Math.max(1,Math.round(still.width*canvas.height/canvas.width));
    still.getContext('2d').drawImage(canvas,0,0,still.width,still.height);home.insertBefore(still,canvas);
    stage.prepend(canvas);canvas.setAttribute('aria-label','Rider and bicycle preview, drag to rotate');
    dialog.showModal();draw(0);
    get('atelier-characters').querySelector('[aria-pressed=true]').focus({preventScroll:true});
  }
  function draw(dt){
    const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);
    if(w!==width||h!==height){
      width=w;height=h;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.6));
      renderer.setSize(w,h,false);eye.aspect=w/h;eye.updateProjectionMatrix();
    }
    clock+=dt;angle+=Math.atan2(Math.sin(targetAngle-angle),Math.cos(targetAngle-angle))*(1-Math.exp(-14*dt));
    const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    const blend=reduced?1:1-Math.exp(-9*dt);
    previewSpeed+=([0,4,14][mode]-previewSpeed)*blend;
    detail+=((closeView?1:0)-detail)*blend;
    // Keep both wheels above the controls. The tighter frame centres on the
    // rider's shoulders so that the fabric can be inspected while turning.
    const roomier=h<320?5.22:4.78;
    const full=Math.max(roomier,4.88/eye.aspect);
    const close=Math.max(2.29,2.13/eye.aspect);
    const distance=full+(close-full)*detail;
    const aimZ=.23-.16*detail;
    const aimY=.91-.06*Math.min(1,320/h)+.43*detail;
    eye.position.set(Math.sin(angle)*distance,aimY+distance*(.146+.090*detail),aimZ-Math.cos(angle)*distance);
    eye.lookAt(0,aimY,aimZ);
    pose.parked=mode===0;pose.sprint=mode===2;pose.effort=[0,.36,1][mode];
    pose.brakePressure=mode===0?Math.min(1,previewSpeed*.6):0;
    pose.windSpeed=mode===2?4.7:1.7;
    pose.crosswind=.32*Math.sin(clock*.93);
    pose.gust=.34+.2*Math.cos(clock*1.36);
    model.update(dt,previewSpeed,0,clock,pose);
    renderer.setRenderTarget(null);renderer.render(room,eye);
  }
  function close(accept){
    if(!dialog.open)return;
    if(accept){
      for(const g of groups)liveRider[g.set](model[g.key].id);
    }
    drag=null;dialog.close();home.insertBefore(canvas,next);still.remove();
    canvas.setAttribute('aria-label',originalLabel);
    onClose(accept,returnTo);
  }
  canvas.addEventListener('pointerdown',e=>{
    if(!dialog.open||drag||e.button>0)return;
    canvas.setPointerCapture(e.pointerId);drag={id:e.pointerId,x:e.clientX};
  });
  canvas.addEventListener('pointermove',e=>{
    if(!dialog.open||drag?.id!==e.pointerId)return;
    targetAngle+=(e.clientX-drag.x)*.011;drag.x=e.clientX;
  });
  canvas.addEventListener('lostpointercapture',()=>{drag=null;});
  canvas.addEventListener('pointerup',()=>{drag=null;});
  get('atelier-left').onclick=()=>{targetAngle-=Math.PI/4;};
  get('atelier-right').onclick=()=>{targetAngle+=Math.PI/4;};
  const motionButtons=['atelier-rest','atelier-motion','atelier-sprint'].map(get);
  function syncPreview(){
    motionButtons.forEach((button,index)=>button.setAttribute('aria-pressed',String(index===mode)));
    get('atelier-detail').setAttribute('aria-pressed',String(closeView));
    get('atelier-detail').textContent=closeView?'Full view':'Close up';
  }
  motionButtons.forEach((button,index)=>button.onclick=()=>{mode=index;syncPreview()});
  get('atelier-detail').onclick=()=>{closeView=!closeView;syncPreview()};
  get('atelier-equip').onclick=()=>close(true);get('atelier-close').onclick=()=>close(false);
  dialog.addEventListener('cancel',e=>{e.preventDefault();close(false);});
  return {open,close,draw,get visible(){return dialog.open;}};
};
