/* A single integer is the collection. Each base-ten digit is an item stack,
   so a trick can skip over a threshold without losing the remainder. */
(() => {
  'use strict';
  const key='aurel-peak.collection.v1';
  const titles=['Star coins','Diamonds','Crowns','Winged crests','Phoenixes','Celestial orreries'];
  const accents=['#ffc448','#55eeff','#ffbc22','#da88ff','#ff7931','#8bceff'];
  const last=titles.length-1;
  const amount=(total,tier)=>Math.floor(total/10**tier);
  const count=(total,tier)=>tier===last?amount(total,tier):amount(total,tier)%10;
  function read(){
    try{
      const n=Number(localStorage.getItem(key));
      if(Number.isSafeInteger(n)&&n>=0)return n;
    }catch{}
    return 0;
  }
  function loadSheet(){
    let total=read();
    function sync(){total=Math.max(total,read());}
    function earn(value){
      sync();
      const before=total;
      total=Math.min(Number.MAX_SAFE_INTEGER,total+value);
      try{localStorage.setItem(key,String(total));}catch{} // Still playable on a private tab.
      let tier=last;
      while(tier&&amount(total,tier)===amount(before,tier))tier--;
      return {tier,gain:amount(total,tier)-amount(before,tier),first:amount(before,tier)===0};
    }
    return {sync,earn,get total(){return total;}};
  }
  const clamp=t=>Math.min(1,Math.max(0,t)),smooth=(a,b,t)=>{const x=clamp((t-a)/(b-a));return x*x*(3-2*x);};
  const $=id=>document.getElementById(id);
  function create(audio,reduced){
    const bank=loadSheet(),root=$('gems'),fx=$('promotion'),prize=$('prize'),exchange=$('exchange');
    const canvas=fx.querySelector('canvas'),brush=canvas.getContext('2d');
    const icon=PeakJewels.icon;
    let event=null;
    const cells=titles.map((title,i)=>{
      const cell=document.createElement('div'),gem=icon(i),number=document.createElement('b'),track=document.createElement('i');
      cell.className='stack';cell.style.setProperty('--jewel',accents[i]);
      cell.setAttribute('role','img');
      cell.append(gem,number,track);root.append(cell);
      return {cell,gem,number,track,hit:-10};
    });
    function refresh(){
      const n=bank.total;
      let top=last;
      while(top>0&&!amount(n,top))top--;
      root.dataset.slots=Math.min(top+2,cells.length);
      cells.forEach(({cell,number,track},i)=>{
        cell.hidden=i>top+1;
        if(cell.hidden)return;
        const locked=i>top,qty=count(n,i);
        cell.classList.toggle('mystery',locked);
        number.textContent=locked?'?':qty.toLocaleString('en-CA');
        track.hidden=locked||i===last;
        track.style.setProperty('--filled',(qty*10)+'%');
        cell.setAttribute('aria-label',locked?'Collect ten to unlock the next treasure':titles[i]+' '+qty+(i===last?'':' of 10'));
      });
    }
    function start(){
      event=null;fx.hidden=true;
      bank.sync();refresh();
      for(const c of cells){c.hit=-10;c.gem.style.transform='';}
    }
    window.addEventListener('storage',e=>{if(e.key===key){bank.sync();refresh();}});
    function add(value,time){
      const {tier,gain,first}=bank.earn(value);
      refresh();
      cells[tier].hit=time;
      if(!tier)return 0;
      audio.playMerge(tier);
      // A small follow-up conversion should never interrupt a crown strike.
      if(event&&event.tier>tier&&time-event.time<1.13)return tier;
      const major=tier>=2;
      const life=major?1.19:first?.86:.60;
      prize.style.transform='';
      prize.replaceChildren(icon(tier));
      exchange.replaceChildren();
      const label=document.createElement('b');
      if(tier===1&&gain>1){
        label.textContent='+'+gain;exchange.append(label);
      }else{
        label.textContent='10';
        exchange.append(label,icon(tier-1),document.createTextNode('→'),icon(tier));
      }
      fx.style.setProperty('--jewel',accents[tier]);
      fx.classList.toggle('major',major);
      fx.hidden=false;
      const badge=prize.getBoundingClientRect(),target=cells[tier].gem.getBoundingClientRect();
      event={time,life,tier,major,first,dx:target.left+target.width/2-badge.left-badge.width/2,
        dy:target.top+target.height/2-badge.top-badge.height/2};
      return tier;
    }
    function kick(cam,now){
      if(reduced||!event||!event.major)return;
      const t=now-event.time-.08;
      if(t<0||t>.26)return;
      const j=Math.exp(-15*t)*Math.min(1.25,1+.08*(event.tier-2));
      // No changes to physics, heading or elapsed time.
      cam.rotateX(.013*j*Math.cos(t*62));
      cam.rotateZ(-.008*j*Math.cos(t*48));
    }
    function update(now){
      if(!reduced)for(const c of cells){
        if(c.hit<0)continue;
        const t=clamp((now-c.hit)/.32);
        c.gem.style.transform=t>=1?'':'scale('+(1+.24*Math.sin(4.6*t)*Math.pow(1-t,1.4))+')';
        if(t>=1)c.hit=-10;
      }
      if(!event)return;
      const {time,life,tier,major,dx,dy}=event;
      const age=now-time;
      if(age>=life||age<0){
        event=null;fx.hidden=true;
        prize.style.transform='';return;
      }
      const exit=smooth(.73,1,age/life),hit=major?.08:.025,t=Math.max(0,age-hit);
      const recoil=major?.29:.18;
      const impact=1+recoil*Math.exp(-9*t)*Math.cos(23*t);
      const approach=major?1.9-.61*smooth(0,hit,age):.46+.72*smooth(0,hit,age);
      const size=reduced?1:(age<hit?approach:impact)*(1-.77*exit);
      const angle=reduced?0:(major?-12:12)*(1-smooth(0,hit+.09,age));
      prize.style.transform='translate('+(reduced?0:dx*exit)+'px,'+(reduced?0:dy*exit)+'px) rotate('+angle+'deg) scale('+size+')';
      prize.style.opacity=String((.16+.84*smooth(0,hit,age))*(1-smooth(.88,1,exit)));
      exchange.style.opacity=String(smooth(.02,.11,t)*(1-smooth(.61,.8,age/life)));
      if(reduced){canvas.hidden=true;return;}
      drawBurst(brush,t,age<hit,major,accents[tier],1-exit);
    }
    return {start,add,kick,update};
  }
  // A short spray of sharp glints, a broken circular seal and swept wing tips.
  // Rasterise only inside the badge, never tint the whole viewport.
  function drawBurst(g,t,charging,major,ink,alpha){
    const tau=Math.PI*2,blast=1-(1-clamp(t/.38))**3,fade=1-smooth(.15,.66,t);
    g.clearRect(0,0,640,640);
    if(charging||alpha<=0)return;
    g.save();g.translate(320,320);
    const glow=g.createRadialGradient(0,0,8,0,0,245);
    glow.addColorStop(0,'#fffadd');glow.addColorStop(.36,ink+'be');
    glow.addColorStop(.74,ink+'35');glow.addColorStop(1,ink+'00');
    g.globalAlpha=alpha*(.46+.54*fade);g.fillStyle=glow;g.fillRect(-250,-250,500,500);
    function arc(r,start,end,width,color){
      g.strokeStyle=color;g.lineWidth=width;g.beginPath();g.arc(0,0,r,start,end);g.stroke();
    }
    g.globalAlpha=alpha*fade;
    arc(82+195*blast,0,tau,2+9*(1-blast),'#fffbe2');
    if(major)arc(78+145*blast,0,tau,4,ink);
    if(major){
      // Faceted gold wings unfold from the centre at impact.
      for(const side of [1,-1]){
        g.save();g.scale(side*(.35+.65*blast),1);
        g.globalAlpha=alpha*(1-smooth(.47,.86,t));
        for(let j=2;j>=0;j--){
          const x=295-j*32,y=-79+j*64;
          g.beginPath();g.moveTo(66,25+j*21);g.lineTo(138,-17+j*38);
          g.lineTo(x,y);g.lineTo(x-50,y+52);g.lineTo(139,30+j*32);g.closePath();
          g.fillStyle=j===1?'#fffcda':ink;g.fill();g.strokeStyle='#97501b';g.lineWidth=4;g.stroke();
          g.beginPath();g.moveTo(137,-8+j*38);g.lineTo(x-7,y+4);g.lineTo(130,7+j*36);
          g.fillStyle='#fffff8';g.fill();
        }
        g.restore();
      }
      g.globalAlpha=.94*alpha;
      for(let i=0;i<8;i++){
        const p=i*tau/8+t*.85;
        arc(141,p,p+.64,8,'#593417');arc(141,p,p+.64,5,ink);arc(134,p,p+.48,3,'#fffdd3');
      }
    }
    for(let i=0;i<(major?34:18);i++){
      const speed=.73+((i*43)%19)/42,f=clamp(t*speed/(major?.79:.47));
      if(f===1)continue;
      const r=88+(.85+.15*Math.sin(i*7.92))*(1-(1-f)**3)*(i%3?202:150);
      g.save();
      g.globalAlpha=alpha*(1-f*f);
      g.rotate(i*2.39996+.35*t);g.translate(r,0);
      const span=5+(i%5)*1.7+(i%2?76:32)*(1-f)**5;
      g.beginPath();g.moveTo(-span,0);g.lineTo(0,-5);g.lineTo(11,0);g.lineTo(0,5);g.closePath();
      g.fillStyle=i%3===1?'#fff':ink;g.fill();
      if(i%3===0){
        g.beginPath();g.moveTo(0,-17);g.lineTo(3,0);g.lineTo(0,17);g.lineTo(-3,0);g.closePath();
        g.fillStyle='#fff';g.fill();
      }
      g.restore();
    }
    g.restore();
  }
  globalThis.PeakTreasure={create};
})();
