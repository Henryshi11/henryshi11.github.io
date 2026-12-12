/* Alpine sound field. Noise is synthesized once, then filtered into independent
   layers of friction, gusts and spindrift. Short events use the same mix bus. */
(() => {
  'use strict';
  const clamp=x=>Math.max(0,Math.min(1,x));
  function create() {
    let ctx=null,enabled=true,bus,snow,edge,body,wind,gale,whistle,drift;
    let channels=[];
    function route(source,position=0){
      if(!ctx.createStereoPanner){source.connect(bus);return null;}
      const p=ctx.createStereoPanner();
      p.pan.value=position;source.connect(p).connect(bus);
      return p;
    }
    function layer(type,freq,q,rate,offset){
      const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
      src.buffer=snow;src.loop=true;src.playbackRate.value=rate;
      filter.type=type;filter.frequency.value=freq;filter.Q.value=q;
      gain.gain.value=0;src.connect(filter).connect(gain);
      const pan=route(gain);
      src.start(0,offset);
      return (volume=0,hz=freq,balance=0,rate=.075)=>{
        const t=ctx.currentTime;
        gain.gain.setTargetAtTime(volume,t,rate);
        filter.frequency.setTargetAtTime(hz,t,rate);
        if(pan)pan.pan.setTargetAtTime(balance,t,.11);
      };
    }
    function init(){
      if(ctx)return;
      const AudioCtx=window.AudioContext||window.webkitAudioContext;
      if(!AudioCtx)return;
      ctx=new AudioCtx();
      bus=ctx.createGain();bus.gain.value=.86;bus.connect(ctx.destination);
      snow=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);
      const data=snow.getChannelData(0);
      let b0=0,b1=0,b2=0;
      for(let i=0;i<data.length;i++){
        const w=Math.random()*2-1;
        b0=.997*b0+w*.029;b1=.985*b1+w*.032;b2=.950*b2+w*.048;
        const splice=Math.min(1,i/256,(data.length-1-i)/256);
        data[i]=(b0+b1+b2+w*.18)*.45*splice;
      }
      edge=layer('bandpass',1150,1.1,1.13,.19);
      body=layer('lowpass',300,.55,.85,2.03);
      wind=layer('lowpass',420,.8,.73,1.68);
      gale=layer('bandpass',165,.62,.57,1.01);
      whistle=layer('bandpass',850,12,.84,2.91);
      drift=layer('bandpass',2310,.67,1.27,3.2);
      channels=[edge,body,wind,gale,whistle,drift];
    }
    function resume(){
      if(!enabled)return;
      init();if(ctx&&ctx.state==='suspended')ctx.resume().catch(()=>{});
    }
    function curve(g,t,amp,attack,length){
      g.gain.setValueAtTime(0,t);
      g.gain.linearRampToValueAtTime(amp,t+attack);
      g.gain.exponentialRampToValueAtTime(.0001,t+length);
    }
    function tone(from,to,amp,length,delay=0,pan=0){
      const t=ctx.currentTime+delay,osc=ctx.createOscillator(),g=ctx.createGain();
      osc.frequency.setValueAtTime(from,t);
      osc.frequency.exponentialRampToValueAtTime(to,t+length);
      curve(g,t,amp,.004,length);
      osc.connect(g);route(g,pan);
      osc.start(t);osc.stop(t+length+.015);
    }
    function swish(from,to,amp,length,attack,pan=0,delay=0){
      const t=ctx.currentTime+delay,src=ctx.createBufferSource(),band=ctx.createBiquadFilter(),g=ctx.createGain();
      src.buffer=snow;band.type='bandpass';band.Q.value=.76;
      band.frequency.setValueAtTime(from,t);
      band.frequency.exponentialRampToValueAtTime(to,t+length*.72);
      curve(g,t,amp,attack,length);
      src.connect(band).connect(g);route(g,pan);
      src.start(t,Math.random()*3);src.stop(t+length+.012);
    }
    function playRelease(load){
      if(!enabled||!ctx)return;
      swish(440,2400,.47*load,.30,.042);
    }
    function playPop(power=0){
      if(!enabled||!ctx)return;
      // The tail flexes and releases before the snow leaves the edge.
      tone(132,86,.117+.05*power,.103);
      swish(540,2850,.50+.18*power,.19,.016);
    }
    function playStomp(bigBonus=false,pumped=false,impact=.7){
      if(!enabled||!ctx)return;
      const force=clamp(impact);
      tone(114,34,.10+force*.19,.18);
      swish(2490,520,.51+.36*force,.32,.009,-.34);
      swish(1510,280,.37+.33*force,.36,.026,.38,.016);
      if(pumped){
        playRelease(1);
        tone(1051,1046,.047,.39,.062);
        tone(2012,2012,.012,.19,.058,.22);
      }else if(bigBonus)tone(789,784,.037,.29,.06);
    }
    const notes=[784,880,988,1175,1319,1568];
    function playCoin(index){
      if(!enabled||!ctx)return;
      const f=notes[index%notes.length];
      tone(f*.98,f,.064,.16);
      tone(f*2.04,f*2,.022,.19,.023,.15);
      tone(f*3.05,f*3,.009,.066,0,-.13);
    }
    // Slightly inharmonic overtones die out before the crystal's pitched tail.
    function crystal(hz,level,delay,pan,length){
      tone(hz*1.006,hz,level,length,delay,pan);
      tone(hz*2.63,hz*2.60,level*.30,length*.31,delay+.001,-pan);
      tone(hz*4.17,hz*4.13,level*.12,.092,delay,pan);
    }
    let nextChime=0;
    function playMerge(tier){
      if(!enabled||!ctx||!(tier>=1))return;
      const now=ctx.currentTime;
      if(tier===1){
        // A single trick may bank multiple diamonds on the same frame.
        if(now<nextChime)return;
        nextChime=now+.10;
        crystal(1175,.082,0,-.24,.26);
        crystal(1760,.068,.054,.24,.42);
        return;
      }
      nextChime=now+.36;
      // A stereo intake meets the crest as it strikes at 80 ms.
      const hit=.080,t=now+hit;
      swish(390,4400,.52,.081,.058,-.84);
      swish(510,5200,.46,.075,.052,.84,.007);
      const drum=ctx.createOscillator(),g=ctx.createGain();
      drum.frequency.setValueAtTime(228,t);
      drum.frequency.exponentialRampToValueAtTime(81,t+.034);
      drum.frequency.exponentialRampToValueAtTime(48,t+.245);
      curve(g,t,.49,.0013,.48);
      drum.connect(g);route(g);drum.start(t);drum.stop(t+.525);
      // A higher, short knock keeps the accent audible on phone speakers.
      tone(337,143,.18,.108,hit);
      swish(6100,900,.85,.186,.002,-.19,hit);
      swish(3250,580,.65,.284,.003,.27,hit+.004);
      crystal(587.33,.104,hit,-.15,.96);
      crystal(1174.66,.066,hit+.012,.26,.78);
      crystal(1760,.048,hit+.087,-.31,.92);
      tone(880,880,.041,1.17,hit+.094,.38);
      // The rarest tiers extend the same chord progressively up the register.
      if(tier>=3)crystal(740,.064,hit+.163,-.46,1.20);
      if(tier>=4)crystal(1174.66,.058,hit+.243,.49,1.26);
      if(tier>=5){
        crystal(2349.32,.041,hit+.333,-.28,1.25);
        tone(293.66,293.66,.064,1.47,hit+.336,.19);
      }
    }
    function playTrick(big){
      if(!enabled||!ctx)return;
      tone(587,587,.046,.21);
      tone(880,880,.044,.25,.054,.17);
      if(big)tone(1175,1175,.036,.34,.102,-.1);
    }
    function playRoll(beat,force,side){
      if(!enabled||!ctx)return;
      const p=side*.26,f=89+beat*12;
      tone(f*1.6,f*.63,.135*force,.13,0,p);
      tone(2.15*f,f,.033*force,.12,.026,p);
      swish(1150+beat*109,255,.54*force,.24,.016,p);
    }
    function playWhump(intensity=1){
      if(!enabled||!ctx)return;
      tone(109,38,.23*clamp(intensity),.20);
      swish(1400,320,.80*intensity,.30,.017);
      if(intensity>.6){
        tone(79,48,.088,.22,.133);
        swish(1010,150,.54,.35,.04,-.36,.164);
      }
    }
    function update(s,active){
      if(!ctx)return;
      if(!enabled||!active){for(const layer of channels)layer();return;}
      const v=clamp(s.speed/40),t=s.time||0,storm=clamp(s.storm||0);
      const bite=clamp(.72*s.edgeLoad+.54*Math.abs(s.lean)+.96*s.brakeSlide);
      const grounded=s.phase==='carve',weight=grounded?v:0;
      const vibration=.87+.084*Math.sin(s.z*2.73)+.042*Math.sin(s.z*4.1);
      const push=s.phase==='air'?1.39:1+.54*s.drivePulse+.32*s.releaseLoad;
      const gust=.54+.22*Math.sin(t*1.59)+.14*Math.sin(t*3.37+.69)+.10*Math.sin(t*5.37);
      const side=.7*(s.gust||0)+.22*Math.sin(t*.65+.28)+.08*Math.sin(t*1.45);
      const pressure=storm*(.51+.49*gust);
      const ice=clamp(s.ice||0);
      edge(weight*(.067+.22*bite+.071*ice)*vibration,682+1470*bite+v*510+1450*ice,-s.lean*.92,.048);
      body(weight*(.023+.082*bite)*vibration*(1-.74*ice),158+210*v+140*bite,s.lean*.28,.035);
      wind(Math.pow(v,1.4)*.12*push+.022*storm,310+v*723*push+gust*160,.12*side);
      // Offset noise sources ensure the howling gust, blowing ice and low
      // rumble don't sound like one noise loop when weather closes in.
      gale(pressure*.223,123+gust*153+v*48,-side*.83,.16);
      whistle(storm*gust*gust*.19,427+gust*291+v*86,side,.24);
      drift(pressure*(.066+v*.096),1760+gust*1450,side*.87,.14);
    }
    function setEnabled(on){
      enabled=on;
      if(on)resume();
      if(!ctx)return;
      if(!on)update(null,false);
      // Fade one-shots too. A coin chime must not ring through mute.
      bus.gain.setTargetAtTime(on?.86:0,ctx.currentTime,.012);
    }
    return {resume,setEnabled,get enabled(){return enabled;},playPop,playRelease,playCoin,playMerge,playTrick,playStomp,playWhump,playRoll,update};
  }
  globalThis.PeakAudio={create};
})();
