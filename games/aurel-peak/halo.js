/* Crown Ridge, a fixed-distance line. All tests and splits run at the physics clock. */
(() => {
  'use strict';
  const courseLength=1152, radius=7.2, stride=2;
  const gates=[[48,0],[102,0],[216,7],[278,-7],[394,11],[444,15],
    [564,-6],[641,-9],[766,2],[842,-17],[958,0],[1024,1]]
    .map(([s,x])=>({s,x,y:Course.height(x,-s)+1.35}));
  const key='aurel-peak.halo.v1';
  function loadBest(){
    try {
      const pb=JSON.parse(localStorage.getItem(key));
      if(!pb || !Number.isFinite(pb.score) || !Number.isFinite(pb.time) ||
        !Array.isArray(pb.splits) || pb.splits.length!==gates.length || !pb.splits.every(Number.isFinite) ||
        !Array.isArray(pb.path) || pb.path.length!==(courseLength/stride+1)*2 || !pb.path.every(Number.isFinite))return null;
      return pb;
    }catch{return null;}
  }
  function create(ride,notify){
    const {state,totals}=ride;
    let record=loadBest();
    const run={};
    function reset(trial){
      Object.assign(run,{trial,finished:false,hits:0,perfect:0,index:0,chain:0,longest:0,
        ringPoints:0,trickPoints:0,bestLanding:0,bonus:0,score:0,elapsed:0,split:null,fallCount:0,
        best:record,newBest:false,previous:null,saved:true,splits:[],path:[0,Math.round(Course.height(0,0)*10)]});
    }
    function tick(dt){
      if(run.finished)return;
      const s=-state.z,x=state.x,y=state.y,t=totals.runTime;
      ride.tick(dt);
      run.elapsed=totals.runTime;
      if(!run.trial)return;
      const next=-state.z;
      const f=at=>Course.clamp((at-s)/Math.max(1e-8,next-s),0,1);
      // Distance samples make the trail bounded even if a rider stops or brakes.
      for(let at=run.path.length/2*stride;at<=Math.min(next,courseLength);at+=stride){
        const k=f(at);
        run.path.push(Math.round((x+(state.x-x)*k)*10),Math.round((y+(state.y-y)*k)*10));
      }
      const gate=gates[run.index];
      if(gate&&next>=gate.s){
        const k=f(gate.s), dx=x+(state.x-x)*k-gate.x;
        const dy=y+(state.y-y)*k+.85-gate.y;
        const distance=Math.hypot(dx,dy);
        const passed=distance<=radius && (state.phase==='carve'||state.phase==='air');
        const perfect=passed&&distance<=2.15;
        const split=t+dt*k;
        run.split=run.best?split-run.best.splits[run.index]:null;
        run.splits.push(split);run.index++;run.bestLanding=0;
        if(passed){
          run.chain++;run.hits++;
          if(perfect)run.perfect++;
          run.longest=Math.max(run.chain,run.longest);
        }else run.chain=0;
        const points=passed?(perfect?200:120)*multiplier():0;
        run.ringPoints+=points;
        run.score+=points;
        notify('gate',{passed,perfect,points,index:run.index,split:run.split});
      }
      if(next>=courseLength){
        run.finished=true;run.elapsed=t+f(courseLength)*dt;
        run.bonus=Math.max(0,Math.round((55-run.elapsed)*35));
        run.score+=run.bonus;
        if(!record||run.score>record.score||(run.score===record.score&&run.elapsed<record.time)){
          run.newBest=true;
          record={score:run.score,time:run.elapsed,path:run.path,splits:run.splits};
          try{localStorage.setItem(key,JSON.stringify(record));}catch{run.saved=false;}
        }
        run.previous=run.best;run.best=record;
        notify('finish',run);
      }
    }
    function multiplier(){return 1+Math.min(2,Math.floor(run.chain/3));}
    function fall(){run.chain=0;run.fallCount++;}
    function landing(data){
      if(!data.points){run.chain=0;return 0;}
      if(!run.trial){
        run.chain++;
        run.longest=Math.max(run.chain,run.longest);
      }
      // Only the best landing in each interval counts. This keeps braking
      // and jumping in place from farming an unlimited timed score.
      const raw=data.points*multiplier();
      const award=run.trial?Math.max(0,raw-run.bestLanding):raw;
      run.bestLanding=Math.max(run.bestLanding,raw);
      run.trickPoints+=award;run.score+=award;
      return award;
    }
    reset(false);
    return {run,reset,tick,landing,fall,multiplier};
  }
  globalThis.Halo={create,gates,radius,courseLength,stride};
})();
