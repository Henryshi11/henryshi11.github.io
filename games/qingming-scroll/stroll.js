/* A continuous, interruptible walk between the six original viewpoints. */
export function createStroll(api) {
  const {stops,points,player,view,routeTo,plan,road,canvas,render,lang} = api;
  const el = id=>document.getElementById(id);
  const tour=el('stroll'), light=el('afternoon'), status=el('stroll-note'), save=el('keepsake');
  const label=(english,chinese)=>lang.lang==='zh'?chinese:english;
  let running=false, index=0, phase='idle', left=0, stalled=0, lastX=0,lastZ=0;
  let warmth=0, late=false, toast=0, brief=false;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  function sync(){
    tour.textContent=running?label('Stop tour','停止漫游'):label('Auto walk','自动漫游');
    tour.setAttribute('aria-pressed',String(running));
    light.textContent=late?label('Late sun','斜阳'):label('Daylight','日照');
    light.setAttribute('aria-pressed',String(late));
    save.textContent=label('Postcard','留影');
    if(brief)describe();
  }
  function describe(){
    const stop=stops[index];
    status.textContent=lang.name(stop.id)+'  ·  '+lang.detail(stop.id);
    status.hidden=false; brief=true;
  }
  function note(msg){
    brief=false; status.textContent=msg; status.hidden=false;toast=3;
  }
  function stop(){
    if(!running)return;
    phase='idle';running=false;left=0;brief=false;status.hidden=true;routeTo([]);sync();
  }
  function atStop(){
    routeTo([]);phase='look';left=index===2?9:5.5;
    const spot=points[index];
    if(spot.angle!=null)view.yaw=spot.angle-Math.atan((road(player.x+.25)-road(player.x-.25))/.5);
    describe();
  }
  function advance(){
    if(++index===stops.length){
      stop();note(label('End of the walk. Explore the shops at your own pace.','行至卷尾，余下的街巷留给你。'));return;
    }
    status.hidden=true;brief=false;stalled=0;lastX=player.x;lastZ=player.z;
    const x=points[index].from;
    let path=[];
    for(const offset of [0,.9,-.9,1.8,-1.8]) {
      path=plan(x,road(x)+offset);
      if(path.length)break;
    }
    if(!path.length){stop();note(label('No clear path. Choose a place to resume.','前路不通，请从选段中另选一处。'));return}
    routeTo(path);phase='move';view.yaw=0;view.pitch=0;
  }
  function start(){
    if(api.paused())api.resume();
    const near=points.findIndex(p=>Math.abs(p.from-player.x)<1.6);
    if(near===points.length-1 || player.x>points.at(-1).from)api.jump(stops[0].x);
    const i=points.findIndex(p=>Math.abs(p.from-player.x)<1.6);
    running=true;toast=0;sync();view.pitch=0;
    if(i>=0){index=i;atStop()}
    else{index=points.findIndex(p=>p.from>player.x)-1;advance()}
  }
  function tick(dt){
    warmth+=(Number(late)-warmth)*(reduced.matches?1:1-Math.exp(-dt*1.9));
    if(toast>0&&(toast-=dt)<=0&&!brief)status.hidden=true;
    if(!running)return;
    if(phase==='look'){
      if(!reduced.matches) view.yaw+=Math.sin(left*.92)*dt*.09;
      if((left-=dt)<=0)advance();
      return;
    }
    if(!api.route().length){atStop();return}
    if(Math.hypot(player.x-lastX,player.z-lastZ)<.012)stalled+=dt;
    else {lastX=player.x;lastZ=player.z;stalled=0}
    if(stalled>1.8){stop();note(label('Path blocked. Tap the road to move.','前路受阻，轻点路面继续。'))}
  }
  function imprint(){
    render();
    const shot=document.createElement('canvas'),ctx=shot.getContext('2d');
    const w=canvas.width,h=canvas.height,pad=Math.max(10,Math.round(w*.021)),foot=Math.max(64,Math.round(w*.078));
    shot.width=w+pad*2;shot.height=h+pad+foot;
    ctx.fillStyle='#f7efdb';ctx.fillRect(0,0,shot.width,shot.height);ctx.drawImage(canvas,pad,pad);
    ctx.fillStyle='#373929';ctx.textBaseline='middle';
    ctx.font=Math.max(18,Math.round(w*.029))+'px Georgia, SimSun, serif';
    ctx.fillText(el('place').textContent,pad,pad+h+foot/2,w*.52);
    ctx.textAlign='right';ctx.fillStyle='#915039';ctx.font=Math.max(13,Math.round(w*.018))+'px Georgia, SimSun, serif';
    ctx.fillText(label('Along the Bian River','汴河入画'),w+pad,pad+h+foot/2,w*.43);
    shot.toBlob(blob=>{
      if(!blob){note(label('Could not save image.','留影失败。'));return}
      const a=document.createElement('a'),url=URL.createObjectURL(blob);
      a.href=url;a.download='Bian-River-'+Math.round(player.x)+'.jpg';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
    },'image/jpeg',.94);
  }
  tour.onclick=()=>running?stop():start();
  light.onclick=()=>{late=!late;sync();if(api.paused()){warmth=Number(late);api.relight();render()}};
  save.onclick=imprint;
  canvas.addEventListener('pointerdown',stop,true);
  for(const b of document.querySelectorAll('#regions,#original-button,#help,.section-jump'))b.addEventListener('click',stop,true);
  addEventListener('keydown',e=>{
    if(running && ['Escape','KeyW','KeyS','KeyA','KeyD','KeyQ','KeyE','ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.code))stop();
  },true);
  lang.onChange(sync);sync();
  return {tick,get warmth(){return warmth}};
}
