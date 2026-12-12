/* The same instructions drive desktop, touch and the repeatable training jump. */
(() => {
  'use strict';
  const $=id=>document.getElementById(id),touch=()=>document.body.classList.contains('touch');
  const moves=[
    ['method','Z','Grab','Method grab'],['spin','X','Spin','Spin 360°'],
    ['flip','C','Flip','Backflip'],['nose','W + Z','↑ + Grab','Nose grab'],
    ['cork','F','Cork','Cork 720°'],['boost','Space','Jump','Landing boost']
  ];
  const set=(e,value)=>{if(e.textContent!==value)e.textContent=value;};
  const key=m=>m[touch()?2:1];
  const names=Object.fromEntries(moves.map(m=>[m[0],m[3]]));
  function create(ride){
    const {state:s,input}=ride;
    const coach=$('coach'),cue=$('cue'),lesson=$('lesson'),label=cue.querySelector('span'),cap=cue.querySelector('b');
    const landing=$('landing'),meter=landing.querySelector('i'),conditions=$('conditions');
    const pads={spin:$('tspin'),flip:$('tflip'),cork:$('tcork'),method:$('tgrab'),nose:$('tgrab')};
    const actions=[...$('moves').querySelectorAll('li')];
    const training={active:false,index:0,score:0,attempts:0,elapsed:0,delay:0,ok:false};
    let hints=true,timed=false;
    function toggle(){
      hints=!hints;document.body.classList.toggle('hideHints',!hints);
      $('hints').setAttribute('aria-pressed',String(hints));set($('hints'),hints?'Hints on':'Hints off');
      $('unfold').hidden=hints;
      if($('guide').hidden)$('world').focus({preventScroll:true});
    }
    $('hints').onclick=$('fold').onclick=$('unfold').onclick=toggle;
    function reset(active){
      Object.assign(training,{active,index:0,score:0,attempts:0,elapsed:0,delay:0,ok:false});
      document.body.classList.toggle('school',active);
      coach.hidden=conditions.hidden=landing.hidden=true;timed=false;
      $('tjump').classList.remove('window');
      for(const item of actions)item.className='';
    }
    function practice(){
      // Repeat one approach. It always launches from the actual lip, with
      // normal gravity and the same landing window as a regular run.
      ride.reset();ride.start();s.z=-56;s.speed=22;
      s.y=s.groundY=Course.height(0,s.z);
      training.delay=0;training.ok=false;timed=false;
    }
    function result(data){
      if(!training.active||training.delay>0)return;
      const m=moves[training.index][0];
      training.attempts++;
      training.ok=!!(data&&data.points&&(data.moves.includes(m)||data.grab===m||(m==='boost'&&data.pumped)));
      if(training.ok)training.score+=data.points;
      training.delay=1.48;
    }
    function step(dt){
      if(!training.active)return;
      training.elapsed+=dt;
      if(!training.delay)return;
      if(s.phase==='tumble'||s.phase==='recover'){training.delay=.50;return;}
      training.delay=Math.max(0,training.delay-dt);
      if(training.delay)return;
      if(training.ok)training.index++;
      return training.index>=moves.length?'finish':'repeat';
    }
    function hint(action,text,type=''){
      coach.hidden=false;set(cap,action);set(label,text);
      if(coach.dataset.type!==type)coach.dataset.type=type;
    }
    function update(active){
      if(!active){coach.hidden=conditions.hidden=true;return;}
      const school=training.active,move=moves[training.index],air=s.phase==='air',jump=touch()?'Jump':'Space';
      const pumping=air&&!s.braking&&s.speed>7&&s.airTime+s.landingETA>.36&&s.landingETA<Ride.cueTime;
      timed=pumping&&s.landingETA<=Ride.pumpWindow;
      landing.hidden=!pumping;
      $('tjump').classList.toggle('window',timed);
      if(pumping)meter.style.transform='scaleX('+Course.clamp(1-s.landingETA/Ride.cueTime,0,1)+')';
      const wind=s.gust<0?'←':'→';
      const windText=s.warning||(s.storm>.55?'Snow squall  '+wind:Math.abs(s.gust)>.21?'Crosswind  '+wind:'');
      const alert=s.ice>.28?(s.storm>.55?'Blue ice · wind '+wind:'Blue ice · turn early'):windText;
      conditions.hidden=!alert||school;
      if(alert)set(conditions.querySelector('span'),alert);
      lesson.hidden=!school;
      if(school)set(lesson,'Lesson '+(training.index+1)+' / '+moves.length+'   ·   '+move[3]);
      const spare=s.airLeft-s.remaining;
      const selected=s.grabBlend>.14?s.grabStyle:'';
      for(const item of actions){
        const m=item.dataset.act,span=Ride.durations[m]||.20;
        const lit=selected===m||s.maneuver===m;
        const flag=lit?'lit':s.nextMove===m?'queued':school&&m===move[0]?'target':air&&spare<span*.90?'short':'';
        if(item.className!==flag)item.className=flag;
      }
      if(touch()){
        for(const m of ['spin','flip','cork','method']){
          const pad=pads[m];
          const on=m==='method'?!!selected:s.maneuver===m;
          pad.classList.toggle('lit',on);
          pad.classList.toggle('target',!on&&school&&pads[move[0]]===pad);
        }
      }
      set($('jumpLabel'),air?'Land':'Jump');
      if(s.phase==='tumble'||s.phase==='recover'){
        coach.hidden=true;
      }else if(school&&training.delay>0){
        hint(training.ok?'✓':'Retry',training.ok?(training.index===moves.length-1?'All six landed':'Landed · next jump'):'Same jump again',training.ok?'ready':'hold');
      }else if(!school&&!hints&&!pumping){coach.hidden=true;}
      else if(pumping){
        hint(jump, s.absorb>.2?'Landing set':timed?'Tap now for a boost':'Tap when gold',timed?'gold':'');
      }else if(school){
        if(!air)hint(key(move),move[0]==='boost'?'Watch for gold on descent':'Auto jump · get ready');
        else if(move[0]==='boost')hint(jump,'Wait for the gold bar');
        else if(s.maneuver===move[0]||selected===move[0]||s.scoredGrab===move[3]||s.airName===move[3])hint('✓','Let the board level out','ready');
        else if(move[0]==='nose')hint(key(move),touch()?'Push up and grab':'Tuck and grab together','ready');
        else hint(key(move),'Try '+move[3].toLowerCase()+' now','ready');
      }else if(s.nextMove)hint('Queued',names[s.nextMove],'ready');
      else if(air){
        if(s.maneuver)hint(key(moves[0]),selected?'Keep holding for style':'Add a grab');
        else if(selected)hint('Grab','Release to level out','ready');
        else if(spare>=Ride.durations.spin)hint(key(moves[1]),'Spin 360°','ready');
        else hint(key(moves[0]),'Grab the board','ready');
      }else if(input.held)hint(jump,s.crouch>.8?'Release to jump':'Hold to charge',s.crouch>.8?'ready':'');
      else{
        let ramp=null;
        const d=-s.z,id=Math.floor(d/Course.span);
        for(let i=id;i<=id+1&&!ramp;i++)ramp=Course.section(i).jumps.find(l=>l.s>d&&l.s-d<Math.max(46,s.speed*1.95)&&Math.abs(l.x-s.x)<l.w*.85);
        if(ramp&&!input.brake&&s.speed>11)hint('Auto jump',Math.ceil(ramp.s-d)+' m · '+(touch()?'tap Spin':'press X')+' in air');
        else if(touch()&&d<29)hint('Steer','Drag the pad · up to tuck');
        else if(ride.totals.runTime<16||s.speed<4||s.ice>.32)hint(s.ice>.32?(touch()?'Pad':'A / D'):jump,s.ice>.32?'Steer early on ice':'Hold, then release to jump');
        else coach.hidden=true;
      }
    }
    return {training,update,result,practice,step,reset,toggle,count:moves.length};
  }
  globalThis.PeakCoach={create};
})();
