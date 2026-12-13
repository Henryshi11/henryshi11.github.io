
/* Local physical actors; metres, kg and seconds, Y up. Arcade-scale mass and
   grip are tuned for the simulation, not a reconstruction of a real incident. */
(()=>{
'use strict';
window.CGY_DYNAMIC_PARKING=true;
const T=THREE,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),TAU=2*Math.PI;
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z),mix=(a,b,t)=>a+(b-a)*t;
const normalized=a=>Math.atan2(Math.sin(a),Math.cos(a));
const approach=(a,b,v)=>a+clamp(b-a,-v,v);
const scale=a=>a.scale||1;
const halfWidth=a=>a.halfWidth||.967*scale(a);
const halfLength=a=>a.halfLength||2.322*scale(a);
const extent=a=>a.halfLength?Math.hypot(halfLength(a),halfWidth(a))+.13:2.88;
const inCar=(x,z,p,r=0)=>{
 const s=Math.sin(p.yaw),c=Math.cos(p.yaw),u=x-p.x,v=z-p.z;
 return Math.abs(u*c-v*s)<halfWidth(p)+r&&Math.abs(u*s+v*c)<halfLength(p)+r;
};
const blank=()=>Array.from({length:17},()=>new T.Vector3());
// Two steps per cycle, in metres. At maximum pace each foot supports
// the body for roughly 95 ms before leaving the ground again.
const strideCycle=speed=>1.48+2.54*clamp((speed-1.7)/6.85,0,1);
// Free-foot arc following toe off. Normalized swing time, longitudinal
// offset from the pelvis, sole clearance and toe pitch in radians. The
// heel first folds back, then travels under the hip as the knee drives.
const recovery=[
  [0,-.523,0,-.69],[.082,-.677,.116,-1.17],[.18,-.658,.31,-1.52],
  [.297,-.49,.507,-1.68],[.405,-.278,.528,-1.59],[.515,-.059,.434,-1.24],
  [.63,.186,.316,-.787],[.749,.39,.259,-.33],[.855,.504,.152,.028],
  [.943,.446,.042,.092],[1,.287,0,.065]
];
function swingSample(u,i,k){
  const a=recovery[i],b=recovery[i+1],l=recovery[i-1]||a,r=recovery[i+2]||b;
  const width=b[0]-a[0],t=(u-a[0])/width;
  const q=i===0?(k===1?-3.21:0):(b[k]-l[k])/(b[0]-l[0]);
  const v=i===recovery.length-2?(k===1?-3.21:0):(r[k]-a[k])/(r[0]-a[0]);
  return mix(a[k],b[k],t*t*(3-2*t))+width*t*(t-1)*((t-1)*q+t*v);
}
// Body landmarks in world space: pelvis, neck, head, two arm chains,
// two leg chains. Shoes use a toe anchor so that a relaxed foot can rotate.
function stand(a,y,pose,weight=1){
 const h=scale(a),c=Math.cos(a.yaw),s=Math.sin(a.yaw);
 const set=(i,r,u,f)=>pose[i].set(a.x+h*(c*r-s*f),y+h*u,a.z+h*(-s*r-c*f));
 const pace=clamp(a.speed/1.25,0,1)*weight,t=a.phase;
 const roll=.027*Math.cos(t)*pace,tilt=.029*Math.sin(t)*pace;
 const belt=.917-.056*Math.cos(t)**2*pace;
 set(0,roll,belt,0);set(1,roll*.74,belt+.544,.022+.024*pace);
 set(2,roll*.58,belt+.694,.044+.022*pace);
 for(let side=0;side<2;side++){
   const sign=side?1:-1,i=3+side*3,j=9+side*4;
   const turn=sign*tilt,arm=Math.cos(t)*sign*pace;
   set(i,roll*.8+sign*.193,belt+.455-turn*.26,.022-turn);
   set(i+1,roll*.66+sign*.223,belt+.169+.047*arm*arm,-.025-arm*.151-turn);
   set(i+2,roll*.45+sign*.222,belt-.083+.092*arm*arm+.042*arm,.043-arm*.285-turn);
   const phase=((t/TAU+side*.5)%1+1)%1;
   const swing=phase>.5?(phase-.5)*2:0;
   const f=(phase<.5?1-4*phase:-Math.cos(Math.PI*swing))*.316*pace;
   const lift=Math.sin(Math.PI*swing)*(.092+.019*Math.min(a.speed,2))*pace,hip=.098*sign+roll;
   const ankle=.094*sign,ay=.094+lift;
   const down=belt-ay,span=f-turn,leg=Math.hypot(down,span);
   const bend=Math.sqrt(Math.max(.0002,.418**2-(leg*.5)**2));
   set(j,hip,belt,turn);
   set(j+1,(hip+ankle)*.5+sign*.009,belt-down*.5+bend*span/leg,(f+turn)*.5+bend*down/leg);
   set(j+2,ankle,ay,f);
   set(j+3,ankle+.01*sign,.054+lift*(.74+.24*swing),f+.165);
 }
 return pose;
}
const radius=[.143,.137,.128,.101,.071,.057,.101,.071,.057,.094,.083,.077,.061,.094,.083,.077,.061];
const invMass=[.32,.32,.55,.68,1.4,1.75,.68,1.4,1.75,.52,.7,1.4,2,.52,.7,1.4,2];
function ragdoll(a,y,hit,vx,vz){
 const p=stand(a,y,blank()),v=blank(),links=[],h=scale(a);
 const fix=(i,j,stiffness=1,min=null,max=null)=>{
   const d=p[i].distanceTo(p[j]);links.push([i,j,min==null?d:min*h,max==null?d:max*h,stiffness]);
 };
 fix(0,1);fix(1,2);fix(3,6);fix(9,13);fix(0,3);fix(0,6);
 fix(9,6);fix(13,3);fix(1,9);fix(1,13);
 for(let side=0;side<2;side++){
   const i=3+side*3,j=9+side*4;
   fix(i,1);fix(i,2,.84,.208,.382);fix(i,i+1);fix(i+1,i+2);fix(i,i+2,.53,.144,.59);
   fix(i,j);fix(i+1,0,.47,.19,.77);fix(i+2,0,.58,.205,.995);
   fix(0,j);fix(j,j+1);fix(j+1,j+2);fix(j+2,j+3);
   fix(j+1,j+3,.9,.39,.58);fix(j,j+2,.84,.214,.85);
   fix(j+1,1,.8,.47,1.1);fix(j+2,0,.59,.22,.93);
 }
 fix(10,14,.86,.134,.68);fix(11,15,.58,.135,1.15);fix(4,7,.61,.16,1.08);
 fix(0,2,.91,.56,.725);
 const dv=Math.min(22,Math.hypot(hit.vx,hit.vz)),kick=Math.min(3.5,dv*.18);
 for(let i=0;i<p.length;i++){
   const vertical=clamp((p[i].y-y)/h,0,1.8);
   // First impulse originates at bumper level. The body then pitches and
   // loses height under gravity; limbs retain their own inertial motion.
   const touch=.63+.61*Math.exp(-((vertical-.64)**2)/.24);
   const swirl=clamp(hit.spin||0,-4,4),dx=p[i].x-a.x,dz=p[i].z-a.z;
   v[i].set(vx+hit.vx*touch+swirl*dz,kick*(.48+.53*vertical)-.18,
     vz+hit.vz*touch-swirl*dx);
 }
 return {p,v,prev:blank(),links,t:0,rest:0,up:0,recovering:false,goal:blank(),levels:new Float32Array(p.length)};
}
function projectBody(p,links,pass){
 const flip=pass&1;
 for(let k=0;k<links.length;k++){
   const [i,j,lo,hi,kf]=links[flip?links.length-1-k:k],u=p[i],w=p[j];
   const x=u.x-w.x,y=u.y-w.y,z=u.z-w.z,sq=x*x+y*y+z*z;
   if(sq<1e-12||sq>=lo*lo&&sq<=hi*hi)continue;
   const d=Math.sqrt(sq),f=(1-(d>hi?hi:lo)/d)*kf/(invMass[i]+invMass[j]);
   const di=f*invMass[i],dj=f*invMass[j];
   u.x-=x*di;u.y-=y*di;u.z-=z*di;w.x+=x*dj;w.y+=y*dj;w.z+=z*dj;
 }
}
function fallStep(a,state,dt,floor,solid,player){
 const {p,v,prev,links,levels}=state,h=scale(a);
 state.t+=dt;
 if(state.recovering){
   state.up=Math.min(1,state.up+dt/1.54);
   const u=state.up*state.up*(3-2*state.up);
   const base=floor(a.x,a.z);
   stand(a,base,state.goal,0);
   const bend=Math.sin(Math.PI*u)*h;
   for(let i=0;i<p.length;i++){
     const leg=i>=9,torso=i<3;
     const j=i===0||leg?u*u:1-(1-u)**1.3;
     p[i].lerpVectors(state.start[i],state.goal[i],j);
     // Brace on the forearms, then draw both knees under the hips.
     const lean=(i===10||i===14?.24:torso&&i!==0?.137:0)*bend;
     p[i].x-=Math.sin(a.yaw)*lean;p[i].z-=Math.cos(a.yaw)*lean;
     if(i===5||i===8)p[i].y-=bend*.246;
     levels[i]=floor(p[i].x,p[i].z);
   }
   for(let pass=0;pass<5;pass++){
     projectBody(p,links,pass);
     for(let j=0;j<p.length;j++)p[j].y=Math.max(p[j].y,levels[j]+radius[j]*h);
   }
   for(let i=0;i<p.length;i++)p[i].lerp(state.goal[i],Math.max(0,4*u-3));
   return state.up>=1;
 }
 for(let i=0;i<p.length;i++){
   prev[i].copy(p[i]);v[i].y-=9.81*dt;v[i].multiplyScalar(1-.27*dt);p[i].addScaledVector(v[i],dt);
   levels[i]=floor(p[i].x,p[i].z);
 }
 // Project length and bend constraints and terrain contacts together.
 for(let pass=0;pass<6;pass++){
   projectBody(p,links,pass);
   for(let i=0;i<p.length;i++){
     const u=p[i],r=radius[i]*h,baseline=levels[i];
     u.y=Math.max(baseline+r,u.y);
     // Contacts at hood and windshield height. Low limbs can slide on the
     // pavement. No visual part can be pinned to the moving vehicle.
     if((pass&1)&&inCar(u.x,u.z,player,r)&&u.y>baseline+.71){
       const front=-(u.x-player.x)*Math.sin(player.yaw)-(u.z-player.z)*Math.cos(player.yaw);
       const roof=clamp(1.5-Math.max(0,Math.abs(front)-.65)*.43,.84,1.5);
       u.y+=Math.max(0,baseline+roof+r-u.y)*.27;
     }
   }
 }
 let energy=0;
 for(let i=0;i<p.length;i++){
   const u=p[i],r=radius[i]*h,before=prev[i],speed=v[i],oldY=speed.y;
   if(solid(u.x,u.z,r)&&!solid(before.x,before.z,r)){
     if(!solid(before.x,u.z,r))u.x=before.x;
     else if(!solid(u.x,before.z,r))u.z=before.z;
     else {u.x=before.x;u.z=before.z;}
   }
   speed.subVectors(u,before).multiplyScalar(1/dt).clampLength(0,30);
   // Depenetrating the hood must not become an unbounded launch impulse
   // on a frame that contains both front-bumper and windshield contact.
   speed.y=Math.min(speed.y,5.6);
   if(u.y<=levels[i]+r+.001){
     speed.y=oldY<-.9?-oldY*.13:Math.max(0,speed.y);
     const drag=Math.max(0,1-(.64*9.81*dt+.17*Math.max(0,-oldY))/Math.max(.001,Math.hypot(speed.x,speed.z)));
     speed.x*=drag;speed.z*=drag;
   }
   energy+=speed.lengthSq();
 }
 const priorX=a.x,priorZ=a.z;
 a.x=p[0].x;a.z=p[0].z;
 a.vx=(a.x-priorX)/dt;a.vz=(a.z-priorZ)/dt;
 a.speed=Math.hypot(a.vx,a.vz);a.yawRate=0;
 state.rest=energy/p.length<.34?state.rest+dt:0;
 return false;
}

// A small spatial index is shared by detached-body ground queries. The normal
// route-following update does not sample every road for every pedestrian.
function roadQuery(paths,ground){
 const cells=new Map(),size=34;
 const key=(i,j)=>i*100000+j;
 for(const s of paths){
   const x=s.x+s.len*s.dx,z=s.z+s.len*s.dz,w=s.r.width*.5+6;
   for(let i=Math.floor((Math.min(s.x,x)-w)/size);i<=Math.floor((Math.max(s.x,x)+w)/size);i++)
   for(let j=Math.floor((Math.min(s.z,z)-w)/size);j<=Math.floor((Math.max(s.z,z)+w)/size);j++){
     const k=key(i,j);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(s);
   }
 }
 return (x,z)=>{
   const cell=cells.get(key(Math.floor(x/size),Math.floor(z/size)));
   let best=1e6;
   if(cell)for(const s of cell){
     const u=clamp((x-s.x)*s.dx+(z-s.z)*s.dz,0,s.len);
     const d=Math.hypot(x-s.x-u*s.dx,z-s.z-u*s.dz)-s.r.width*.5;
     if(d<best)best=d;
   }
   const curb=best<=0?.125:best<3.98?.229:.062;
   return ground(x,z)+curb;
 };
}
function create(agents,network,ground,district,onImpact){
 const {people,vehicles}=agents,parked=vehicles.filter(v=>v.parked),active=new Set(),cars=new Set();
 const moving=vehicles.filter(v=>!v.parked).concat(people),all=moving.concat(parked);
 const statics=new Map(),hash=(i,j)=>i*100000+j,cellSize=26;
 for(const a of parked){
   const id=hash(Math.floor(a.x/cellSize),Math.floor(a.z/cellSize));
   if(!statics.has(id))statics.set(id,[]);
   statics.get(id).push(a);
 }
 function nearby(x,z,r=12){
   const out=[],within=a=>!a.fleetOut&&Math.abs(x-a.x)<=r&&Math.abs(z-a.z)<=r;
   for(const a of moving)if(!a.arc?.gate&&within(a))out.push(a);
   for(const a of cars)if(a.parked&&within(a))out.push(a);
   for(let i=Math.floor((x-r)/cellSize);i<=Math.floor((x+r)/cellSize);i++)
   for(let j=Math.floor((z-r)/cellSize);j<=Math.floor((z+r)/cellSize);j++){
     const batch=statics.get(hash(i,j));if(!batch)continue;
     for(const a of batch)if(!a.knocked&&within(a))out.push(a);
   }
   return out;
 }
 const solver=window.CG?.vehicleDynamics;
 const frame=a=>solver.frame(a,halfWidth(a),halfLength(a));
 const solid=district&&window.CG?.makeSolids?CG.makeSolids(district):()=>false;
 const floor=roadQuery((district?.lines||[]).filter(s=>s.r.kind!=='rail'),ground);
 let simulationTime=0;
 function track(a,dt){
   const speed=a.speed||0;
   a.vx=-Math.sin(a.yaw)*speed;a.vz=-Math.cos(a.yaw)*speed;
   a.yawRate=dt>0?clamp(normalized(a.yaw-(a.lastHeading??a.yaw))/dt,-3.5,3.5):0;
   a.lastHeading=a.yaw;
 }
 for(const person of people) person.foot=true;
 for(const a of all){
   a.mass=a.foot?74:a.mass||1570*scale(a)**3;
   a.inertia=a.foot?11.2:a.inertia||2600*scale(a)**5;
   a.prone=false;a.damage=0;a.knocked=false;a.crash=null;
   track(a,0);
 }
 const remove=a=>{
   const node=a.lane?.e.b;
   node?.busy.delete(a);node?.crossers.delete(a);
   active.add(a);a.knocked=true;
   if(!a.foot)cars.add(a);
 };
 const release=a=>{
   active.delete(a);cars.delete(a);a.crash=null;
   a.knocked=a.prone=false;a.lastHeading=a.yaw;track(a,0);
 };
 // Store the strongest panel crush in the vehicle's own space. The same
 // state survives spin, simulation sleep and near/far rendering switches.
 function dent(a,x,z,nx,nz,energy){
   if(!(energy>950)||!Number.isFinite(x+z+nx+nz)||a.dent?.energy>energy)return;
   const c=Math.cos(a.yaw),s=Math.sin(a.yaw);
   const dx=(x-a.x)/scale(a),dz=(z-a.z)/scale(a);
   const f=clamp(Math.sqrt((energy-950)/245000),.025,1);
   const w=halfWidth(a)/scale(a),l=halfLength(a)/scale(a);
   a.dent={x:clamp(dx*c-dz*s,-w,w),z:clamp(dx*s+dz*c,-l,l),
     u:(nx*c-nz*s)*f,v:(nx*s+nz*c)*f,energy};
 }
 function impact(a,hit){
   if(!a||a.fleetOut||!hit||!Number.isFinite(hit.vx+hit.vz)||a.prone)return false;
   const dv=Math.hypot(hit.vx,hit.vz);
   if(dv<.025&&Math.abs(hit.spin||0)<.02)return false;
   if(!a.knocked){
     a.preCrash={lane:a.lane,next:a.next,d:a.d,arc:a.arc,x:a.x,z:a.z,yaw:a.yaw};
     remove(a);
   }
   const vx=a.vx,vz=a.vz;
   a.vx+=hit.vx;a.vz+=hit.vz;a.yawRate=clamp(a.yawRate+(hit.spin||0),-5,5);
   a.speed=Math.hypot(a.vx,a.vz);
   if(a.foot){
     a.onTrafficHit?.(hit);
     if(dv>1.12||a.speed>2.85||a.down){
       a.prone=true;
       a.crash=ragdoll(a,floor(a.x,a.z),hit,vx,vz);
       a.crash.wait=1.1+Math.min(2.4,dv*.17);
     }else a.crash={t:0,stagger:.5};
   }else{
     dent(a,hit.x,hit.z,hit.nx,hit.nz,hit.energy);
     a.damage=clamp(a.damage+Math.max(0,dv-.73)*.063,0,1);
     a.braking=false;
     a.crash={t:0,rest:0,sleeping:false,flash:0,roll:0,rollV:clamp(-Math.cos(a.yaw)*hit.vx+Math.sin(a.yaw)*hit.vz,-3,3)*.31,
       pitch:0,pitchV:clamp(Math.sin(a.yaw)*hit.vx+Math.cos(a.yaw)*hit.vz,-3,3)*.29};
   }
   return true;
 }
 function resetCrashes(){
   for(const a of active){
     if(a.foot&&a.down)continue;
     Object.assign(a,a.preCrash);
     a.speed=0;a.damage=0;a.braking=!a.foot&&!a.parked;
     if(a.arc)(a.foot?a.lane.e.b.crossers:a.lane.e.b.busy).add(a);
     release(a);
   }
   for(const v of vehicles){v.damage=0;v.dent=null;}
 }
 function effect(a,b,x,z,nx,nz,speed,energy){
   if(speed<1.28||!onImpact)return;
   if((a.fxAt||-1)>simulationTime-.14)return;
   a.fxAt=simulationTime;
   onImpact({x,z,nx,nz,speed,energy,kind:b?.foot?'pedestrian':b?'vehicle':'wall',secondary:true});
 }
 function wallHit(a,hit){
   const {x,z,nx,nz,depth}=hit,arm=(z-a.z)*nx-(x-a.x)*nz;
   const closing=a.vx*nx+a.vz*nz+a.yawRate*arm;
   const adjust=clamp(depth-.001,0,.35);
   a.x-=adjust*nx;a.z-=adjust*nz;
   if(closing<=0)return;
   const J=closing*(1+.142*clamp(closing/2,0,1))/(1/a.mass+arm*arm/a.inertia);
   a.vx-=J*nx/a.mass;a.vz-=J*nz/a.mass;a.yawRate-=arm*J/a.inertia;
   const lateralArm=-(z-a.z)*nz-(x-a.x)*nx;
   const drag=clamp((-a.vx*nz+a.vz*nx+a.yawRate*lateralArm)/(1/a.mass+lateralArm**2/a.inertia),-.33*J,.33*J);
   a.vx+=nz*drag/a.mass;a.vz-=nx*drag/a.mass;a.yawRate-=lateralArm*drag/a.inertia;
   a.damage=clamp(a.damage+closing*.053,0,1);
   dent(a,x,z,-nx,-nz,closing*J*.43);
   effect(a,null,x,z,nx,nz,closing,closing*J*.43);
 }
 function carVsWall(a,dt){
   // Use exactly the player's oriented vehicle contacts for displaced cars.
   if(solver&&solid.nearby){
     a.x+=a.vx*dt;a.z+=a.vz*dt;a.yaw+=a.yawRate*dt;
     const nearby=solid.nearby(a.x,a.z);
     const reach=extent(a);
     let box=frame(a);
     if(nearby)for(const b of nearby){
       if(a.x+reach<b.x0||a.x-reach>b.x1||a.z+reach<b.z0||a.z-reach>b.z1)continue;
       const hit=b.box?solver.boxes(box,b.box):solver.polygon(box,b);
       if(hit){wallHit(a,hit);box=frame(a);}
     }
     for(const {d,nx,nz} of solid.limits(a.x,a.z)){
       const projection=box.w*Math.abs(nx*box.rx+nz*box.rz)+box.h*Math.abs(nx*box.fx+nz*box.fz);
       if(d<projection)wallHit(a,{x:a.x+nx*d,z:a.z+nz*d,nx,nz,depth:projection-d});
     }
     return;
   }
   const c=Math.cos(a.yaw),s=Math.sin(a.yaw),r=halfWidth(a);
   const x=a.x+a.vx*dt,z=a.z+a.vz*dt,yaw=a.yaw+a.yawRate*dt;
   const sn=Math.sin(yaw),cs=Math.cos(yaw);
   for(const d of [1.34,-1.34,0,.67,-.67]){
     const lever=d*(halfLength(a)-r)/1.34,X=x+lever*sn,Z=z+lever*cs;
     if(!solid(X,Z,r))continue;
     let nx=0,nz=0;
     for(let i=0;i<12;i++){
       const ux=Math.cos(TAU*i/12),uz=Math.sin(TAU*i/12);
       if(!solid(X+ux*.34,Z+uz*.34,r)){nx+=ux;nz+=uz}
     }
     if(Math.abs(nx)+Math.abs(nz)<1e-6){
       nx=a.x+lever*s-X;nz=a.z+lever*c-Z;
     }
     const n=Math.hypot(nx,nz)||1;nx/=n;nz/=n;
     const leverX=lever*s,leverZ=lever*c;
     const arm=leverZ*nx-leverX*nz;
     const closing=-(a.vx*nx+a.vz*nz+arm*a.yawRate);
     if(closing>0){
       const J=1.17*closing/(1/a.mass+arm*arm/a.inertia);
       a.vx+=nx*J/a.mass;a.vz+=nz*J/a.mass;a.yawRate+=arm*J/a.inertia;
       const friction=clamp((a.vx*nz-a.vz*nx)*a.mass,-J*.39,J*.39);
       a.vx-=nz*friction/a.mass;a.vz+=nx*friction/a.mass;
       a.damage=clamp(a.damage+closing*.053,0,1);
       effect(a,null,X-nx*r,Z-nz*r,-nx,-nz,closing,closing*J*.43);
     }
     // Preserve the remaining tangential motion on the next sub-step.
     a.x+=nx*.004;a.z+=nz*.004;
     return;
   }
   a.x=x;a.z=z;a.yaw=yaw;
 }
 function carVsActor(a,b){
   const foot=!!b.foot,reach=extent(a)+(foot?.42:extent(b));
   if(a===b||b.prone||Math.abs(b.x-a.x)>reach||Math.abs(b.z-a.z)>reach)return;
   if(foot){
     const c=Math.cos(a.yaw),s=Math.sin(a.yaw),dx=b.x-a.x,dz=b.z-a.z;
     const w=halfWidth(a),l=halfLength(a),r=.285*scale(b);
     const u=clamp(dx*c-dz*s,-w,w),v=clamp(dx*s+dz*c,-l,l);
     const rx=u*c+v*s,rz=v*c-u*s,d=Math.hypot(dx-rx,dz-rz);
     if(d>=r)return;
     const nx=d>1e-6?(dx-rx)/d:-s,nz=d>1e-6?(dz-rz)/d:-c;
     const arm=rz*nx-rx*nz;
     const speed=(a.vx-b.vx)*nx+(a.vz-b.vz)*nz+arm*a.yawRate;
     if(speed<.08)return;
     const j=1.04*speed/(1/a.mass+1/b.mass+arm*arm/a.inertia);
     a.vx-=j*nx/a.mass;a.vz-=j*nz/a.mass;a.yawRate-=j*arm/a.inertia;
     const x=a.x+rx,z=a.z+rz,energy=speed*j*.47;
     impact(b,{x,z,nx,nz,vx:j*nx/b.mass,vz:j*nz/b.mass,spin:0,energy});
     effect(a,b,x,z,nx,nz,speed,energy);
     return;
   }
   if(solver){
     const hit=solver.boxes(frame(a),frame(b));if(!hit)return;
     const {nx,nz,x,z,depth}=hit;
     const A=(z-a.z)*nx-(x-a.x)*nz,B=(z-b.z)*nx-(x-b.x)*nz;
     const closing=(a.vx-b.vx)*nx+(a.vz-b.vz)*nz+a.yawRate*A-b.yawRate*B;
     const correction=clamp(depth-.001,0,.3)/(1/a.mass+1/b.mass);
     a.x-=correction*nx/a.mass;a.z-=correction*nz/a.mass;
     if(b.knocked){b.x+=correction*nx/b.mass;b.z+=correction*nz/b.mass;}
     if(closing<.14)return;
     const J=(1+.18*clamp(closing/2,0,1))*closing/(1/a.mass+1/b.mass+A*A/a.inertia+B*B/b.inertia);
     const energy=closing*J*.42;
     a.vx-=J*nx/a.mass;a.vz-=J*nz/a.mass;a.yawRate=clamp(a.yawRate-A*J/a.inertia,-5,5);
     a.damage=clamp(a.damage+J/a.mass*.049,0,1);
     impact(b,{x,z,nx,nz,vx:J*nx/b.mass,vz:J*nz/b.mass,spin:J*B/b.inertia,energy});
     dent(a,x,z,-nx,-nz,energy);
     effect(a,b,x,z,nx,nz,closing,energy);
     return;
   }
   const sa=Math.sin(a.yaw),ca=Math.cos(a.yaw),sb=Math.sin(b.yaw),cb=Math.cos(b.yaw);
   const ra=halfWidth(a),rb=halfWidth(b),R=ra+rb;
   // Capsules approximate fenders. Select one closest pair for one impulse
   // even if more than one circle overlaps on this fixed substep.
   let closest=R*R,nx=0,nz=0,l=0,m=0;
   for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++){
     const da=i*(halfLength(a)-ra)*.5,db=j*(halfLength(b)-rb)*.5;
     const dx=b.x+db*sb-a.x-da*sa,dz=b.z+db*cb-a.z-da*ca,d2=dx*dx+dz*dz;
     if(d2<closest){closest=d2;nx=dx;nz=dz;l=da;m=db;}
   }
   if(closest>=R*R||closest<1e-10)return;
   const d=Math.sqrt(closest);nx/=d;nz/=d;
   const A=l*(ca*nx-sa*nz),B=m*(cb*nx-sb*nz);
   const approach=(a.vx-b.vx)*nx+(a.vz-b.vz)*nz+a.yawRate*A-b.yawRate*B;
   const I=1/a.mass+1/b.mass;
   const adjust=Math.max(0,R-d-.004)*.56;
   a.x-=nx*adjust/(a.mass*I);a.z-=nz*adjust/(a.mass*I);
   if(b.knocked){ b.x+=nx*adjust/(b.mass*I);b.z+=nz*adjust/(b.mass*I); }
   if(approach<.145)return;
   const J=1.18*approach/(I+A*A/a.inertia+B*B/b.inertia);
   const x=a.x+l*sa+ra*nx,z=a.z+l*ca+ra*nz,energy=approach*J*.42;
   a.vx-=nx*J/a.mass;a.vz-=nz*J/a.mass;a.yawRate=clamp(a.yawRate-A*J/a.inertia,-5,5);
   a.damage=clamp(a.damage+J/a.mass*.049,0,1);
   impact(b,{x,z,nx,nz,vx:J*nx/b.mass,vz:J*nz/b.mass,spin:J*B/b.inertia,energy});
   effect(a,b,x,z,nx,nz,approach,energy);
 }
 function carStep(a,dt){
   const r=a.crash;
   r.t+=dt;r.flash=r.t%.87;
   if(r.sleeping)return;
   const c=Math.cos(a.yaw),s=Math.sin(a.yaw);
   let f=a.vx*s+a.vz*c,l=a.vx*c-a.vz*s;
   const braking=a.parked?.85:clamp((r.t-.25)/.47,0,1);
   const rolling=.24+braking*5.52,side=Math.sqrt(Math.max(0,7.7**2-rolling**2));
   l=approach(l,0,side*dt);f=approach(f,0,rolling*dt);
   a.vx=s*f+c*l;a.vz=c*f-s*l;
   a.yawRate=approach(a.yawRate,0,(1.12+braking*1.18)*dt);
   a.speed=Math.hypot(a.vx,a.vz);a.braking=!a.parked&&braking>.2;
   for(const k of ['pitch','roll']){
     r[k+'V']+=(-124*r[k]-10*r[k+'V'])*dt;r[k]+=r[k+'V']*dt;
   }
   carVsWall(a,dt);
   for(const b of nearby(a.x,a.z,extent(a)+4.61))carVsActor(a,b);
   if(a.speed<.025&&Math.abs(a.yawRate)<.025)r.rest+=dt;else r.rest=0;
   if(r.rest>.67){
     r.sleeping=true;a.vx=a.vz=a.yawRate=a.speed=0;r.roll=r.pitch=0;
   }
 }
 function clear(a,player,margin){
   if(inCar(a.x,a.z,player,margin))return false;
   for(const v of nearby(a.x,a.z,7))if(!v.foot&&v!==a&&inCar(a.x,a.z,v,margin))return false;
   return true;
 }
 function rejoin(a,player,dt){
   const r=a.crash;
   if(!r.target){
     if(r.nextSearch>simulationTime)return;
     r.nextSearch=simulationTime+1.26;
     let best=Infinity;
     for(const path of network.walks){
       if(path.len<4||!path.options.length)continue;
       const {dx,dz}=path.e,d=clamp((a.x-path.x)*dx+(a.z-path.z)*dz,1.3,path.len-1.3);
       const x=path.x+dx*d,z=path.z+dz*d;
       const yaw=angleOf(dx,dz),distance=Math.hypot(x-a.x,z-a.z),score=distance+Math.abs(normalized(yaw-a.yaw))*.08;
       if(score>=best||solid(x,z,.24))continue;
       // A straight return to the nearest pavement can cut through a
       // shop corner or pole. Check the whole corridor before committing.
       let blocked=false;
       for(let s=.24;s<distance;s+=.34){
         const f=s/distance;
         if(solid(mix(a.x,x,f),mix(a.z,z,f),Math.min(.24,.13+s*.17))){blocked=true;break;}
       }
       if(blocked)continue;
       best=score;r.target={x,z,yaw,path,d,startX:a.x,startZ:a.z};
     }
   }
   const b=r.target;if(!b)return;
   if(!clear(a,player,.78)){a.vx=a.vz=a.speed=a.yawRate=0;return;}
   const gap=dist(a,b),yaw=gap>.1?angleOf(b.x-a.x,b.z-a.z):b.yaw;
   const turn=clamp(normalized(yaw-a.yaw),-3.6*dt,3.6*dt);
   a.yaw+=turn;a.yawRate=turn/dt;
   const velocity=Math.min(1.28,gap*3)*clamp((Math.cos(yaw-a.yaw)+.35)*1.6,0,1);
   if(gap>.014){
     const f=velocity/gap,x=a.x+(b.x-a.x)*f*dt,z=a.z+(b.z-a.z)*f*dt;
     const progress=Math.hypot(x-b.startX,z-b.startZ);
     if(!solid(x,z,Math.min(.24,.13+progress*.17))){
       a.vx=(x-a.x)/dt;a.vz=(z-a.z)/dt;a.speed=velocity;a.x=x;a.z=z;
       a.phase+=velocity*dt*4.92;
     }else{r.target=null;a.vx=a.vz=a.speed=0;}
   }else if(Math.abs(normalized(b.yaw-a.yaw))<.025){
     a.lane=b.path;a.next=b.path.options[0];a.arc=null;a.d=b.d;
     a.lateral=a.pass=a.turning=a.speed=0;release(a);
   }
 }
 function angleOf(x,z){return Math.atan2(-x,-z)}
 function step(dt,player){
   simulationTime+=dt;
   if(!active.size)return;
   const n=Math.ceil(dt*120),step=dt/n;
   for(let i=0;i<n;i++){
     for(const a of cars)carStep(a,step);
     for(const a of active)if(a.foot){
       const r=a.crash;
       if(a.prone){
         if(a.down&&(r.rest>.31||r.t>6))continue;
         if(fallStep(a,r,step,floor,solid,player)){
           a.prone=false;a.crash={t:0,stagger:0};a.speed=a.vx=a.vz=a.yawRate=0;
         }else if(!a.down&&!r.recovering&&r.t>r.wait&&(r.rest>.31||r.t>6)&&clear(a,player,1.25)){
           r.recovering=true;r.start=r.p.map(p=>p.clone());
           a.speed=a.vx=a.vz=a.yawRate=0;
         }
       }else if(r.stagger>0){
         r.stagger-=step;
         const x=a.x+a.vx*step,z=a.z+a.vz*step;
         if(!solid(x,z,.24)){a.x=x;a.z=z;}
         a.vx*=1-5*step;a.vz*=1-5*step;
         a.speed=Math.hypot(a.vx,a.vz);a.phase+=step*a.speed*5;
       }
     }
   }
   for(const a of active)if(a.foot&&!a.prone&&a.crash.stagger<=0){
     if(a.held)release(a);
     else rejoin(a,player,dt);
   }
 }
 return {impact,resetCrashes,track,step,active,cars,floor,solid,nearby};
}

// Only active instances occupy the leading part of each reusable buffer.
// Skipping the unused tail saves large per-frame GPU transfers on this map.
function upload(attr,count){
 if(!attr||count<=0)return;
 if(attr.addUpdateRange){
   attr.clearUpdateRanges();
   attr.addUpdateRange(0,count*attr.itemSize);
 }
 attr.needsUpdate=true;
}

// Generate clothing, shoes, hair, collars and articulated limbs locally. A
// cross section stores height, tangent radii, and front-to-back centre.
function crowd(batch,makeGeometry,contact,shadowMaterial,people){
 const unit=new T.SphereGeometry(1,8,6);
 // Dress the standing skeleton for display only. The simulation and the
 // 17-point ragdoll retain their original constraints and impact response.
 const solesY=[0,0],load=[0,0],toeBias=[0,0];
 function stride(a,id,p,h,ground,y,range){
   const c=Math.cos(a.yaw),s=Math.sin(a.yaw),t=a.phase;
   const pace=clamp(a.speed/1.17,0,1),pursuit=a.motion?.kind==='chase';
   const drive=a.drive||0,land=a.land||0,crouch=a.crouch||0;
   const raw=pursuit?clamp((a.speed-1.7)/6.85,0,1):a.run||0;
   const run=clamp(raw*1.32,0,1),air=a.airPose||0,level=(a.lift||0)/h;
   const stance=pursuit?(.52*1.48+.04*raw)/strideCycle(a.speed):a.stance||.52;
   const sway=Math.sin(t)*(.026-.012*run)*pace*(1-air);
   const compression=.103*land+.127*crouch;
   const beltHeight=mix(.914-.053*Math.cos(t)**2*pace,.869-.055*Math.cos(2*t-stance*TAU),run);
   const belt=y+h*(mix(beltHeight,.846,air)+level-compression);
   const angle=.03+.054*pace+.194*run+.139*drive*run+.206*land+.24*crouch+.083*air;
   const lean=Math.sin(angle),up=Math.cos(angle),relax=Math.sin(id*13.4)*.007;
   const reach=.177+.009*Math.sin(id*3.13);
   const set=(i,r,u,f)=>p[i].set(a.x+h*(c*r-s*f),belt+h*u,a.z+h*(-s*r-c*f));
   set(0,sway,0,0);set(1,sway*.68,.544*up,.544*lean);
   set(2,sway*.56,.544*up+.153,.544*lean+.016+.005*Math.sin(t*2)*pace);
   const groundY=range<24&&!a.knocked?ground(a.x,a.z):0;
   for(let j=0;j<2;j++){
     const sign=j?1:-1,i=3+j*3,carrying=id%7===4&&!j&&!a.motion;
     // Contact follows the ground at body velocity. The rear shoe rotates
     // about its toe before release. Heel folding occurs only in recovery.
     const hip=9+4*j,phase=((t/TAU+j*.5)%1+1)%1,contact=phase<stance;
     const swingU=clamp((phase-stance)/(1-stance),0,1),arc=Math.sin(Math.PI*swingU);
     const path=contact?stance*.5-phase:stance*.5*(2*swingU*swingU*(3-2*swingU)-1)
       -(1-stance)*swingU*(1-swingU)*(1-2*swingU)/(1+5*run*arc);
     const moving=clamp((a.speed-.04)/.84,0,1);
     const cycle=pursuit?strideCycle(a.speed):a.cycleMetres||TAU/4.92;
     const progress=phase/stance,lead=a.lead===sign;
     let travel=path*cycle/h,clearance=arc*arc*(.066+.019*pace)*moving;
     let pitch=pace*(contact?.154*clamp(1-progress/.198,0,1)-.287*clamp((progress-.79)/.21,0,1):
       -.287+.441*swingU-.19*Math.sin(TAU*swingU));
     if(run){
       let k=0;while(k<recovery.length-2&&recovery[k+1][0]<swingU)k++;
       const swing=contact?.287-.81*progress:swingSample(swingU,k,1);
       const point=contact?.065*clamp(1-progress/.21,0,1)-.69*clamp((progress-.47)/.53,0,1)**1.72:swingSample(swingU,k,3);
       travel=mix(travel,swing*stance*cycle/(.81*h),run);
       pitch=mix(pitch,point,run);
       clearance=mix(clearance,contact?0:swingSample(swingU,k,2),run);
     }
     let f=mix(-sign*.035,travel,moving);
     const lateral=sign*(.077+.007*arc+.031*air);
     if(air){
       const release=clamp(((a.jump||0)-.48)*2,0,1);
       f=mix(f,lead?.244+.113*release:-.507+.151*release,air);
       pitch=mix(pitch,lead?-.704+.56*release:-1.19+.52*release,air);
       clearance=mix(clearance,lead?.371-.214*release:.232-.13*release,air);
     }
     const x=a.x+h*(c*lateral-s*f),z=a.z+h*(-s*lateral-c*f);
     const road=range<24&&!a.knocked?clamp(ground(x,z)-groundY,-.073,.073)*clamp((24-range)/5,0,1)*(1-air):0;
     const pivot=Math.sin(pitch),sole=.1*Math.cos(pitch)+Math.max(.084*pivot,-.209*pivot);
     const swing=mix(sign*Math.cos(t-.1+run*1.02)*pace,lead?-.9:1,air);
     const twist=-(.033+.027*run)*swing,hipSide=sway+sign*.081;
     // Two fixed-length leg segments. Cap the step on drops and steep
     // slopes before the IK solve so the shin never stretches or flips.
     const sideDelta=lateral-hipSide,down=Math.min(.832,(belt-y-road)/h-sole-clearance-level);
     const maxF=Math.sqrt(Math.max(0,.8355**2-down*down-sideDelta*sideDelta));
     const forward=clamp(f-twist,-maxF,maxF);f=twist+forward;
     const d=Math.hypot(down,forward);
     const knee=Math.sqrt(Math.max(0,.418**2-(d*d+sideDelta**2)*.25))/Math.max(.01,d);
     set(hip,hipSide,0,twist);
     set(hip+1,(hipSide+lateral)*.5,-down*.5+knee*forward,(twist+f)*.5+knee*down);
     set(hip+2,lateral,-down,f);
     set(hip+3,lateral,-down-.04+.166*pivot,f+.166*Math.cos(pitch));
     solesY[j]=y+road+.013;load[j]=clamp(1-(clearance+level)*19,0,1);toeBias[j]=clamp(.36-pivot*1.83,-.16,.95);
     // The trailing elbow drives back as the opposite knee rises. Fold the
     // forward arm high, keep the head stable and counter-rotate the chest.
     const effort=Math.max(run,air),wind=.28*crouch+.12*land;
     const f0=lean*.455+(.037+.041*effort)*swing;
     const y0=.455*up+sign*relax-.011*Math.sin(t)*sign*pace+.024*effort*swing;
     const upper=carrying?-.19-.038*swing:mix(-.163+.438*swing,-.333+1.158*swing,effort)+relax*3-wind;
     const lower=carrying?1.34+.046*swing:mix(.251+.458*swing,1.47+1.035*swing,effort)+relax*4-wind;
     const shoulder=sway*.71+sign*reach;
     const open=.052+.021*effort,fold=carrying?-.023:-.006-.09*effort*clamp(swing,0,1);
     const l1=Math.sqrt(.304**2-open**2),l2=Math.sqrt(.284**2-fold**2);
     const y1=y0-l1*Math.cos(upper),f1=f0+l1*Math.sin(upper);
     const y2=y1-l2*Math.cos(lower),f2=f1+l2*Math.sin(lower);
     set(i,shoulder,y0,f0);
     set(i+1,shoulder+sign*open,y1,f1);
     set(i+2,shoulder+sign*(open+fold),y2,f2);
   }
 }
 // Close pedestrians use a continuous face. The eye and mouth ribbons
 // are projected onto the same surface as the cheek and jaw, so their
 // edges stay attached in profile. All dimensions are model metres.
 function portrait(fine){
   const points=[],indices=[],colors=[],tone=new T.Color();
   function sheet(nx,ny,sample){
     const start=points.length/3;
     for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
       const [x,y,z,color,power=1]=sample(i/nx,j/ny);
       points.push(x,y,z);tone.set(color).multiplyScalar(power);
       colors.push(tone.r,tone.g,tone.b);
       if(i&&j){
         const q=start+j*(nx+1)+i;
         indices.push(q-nx-2,q-1,q-nx-1,q-1,q,q-nx-1);
       }
     }
   }
   // Height, horizontal half-width, anterior and posterior extent.
   const rows=[[-.12,.012,.087,-.055],[-.116,.029,.097,-.026],[-.106,.046,.103,.003],
      [-.091,.058,.102,.027],[-.076,.067,.104,.046],[-.054,.073,.101,.067],
      [-.034,.08,.102,.081],[-.018,.083,.103,.094],[0,.083,.099,.103],
      [.017,.084,.105,.108],[.04,.085,.106,.108],[.062,.083,.101,.105],
      [.083,.079,.092,.097],[.101,.067,.079,.087],[.117,.049,.057,.068],
      [.128,.03,.034,.048],[.134,.004,.001,.014]];
   function width(y,k){
     let i=1;while(i<rows.length-1&&y>rows[i][0])i++;
     const a=rows[i-1],b=rows[i],l=rows[Math.max(i-2,0)],r=rows[Math.min(i+1,rows.length-1)];
     const t=clamp((y-a[0])/(b[0]-a[0]),0,1);
     return a[k]+.5*t*(b[k]-l[k]+t*(2*l[k]-5*a[k]+4*b[k]-r[k]+t*(3*(a[k]-b[k])+r[k]-l[k])));
   }
   const gauss=(x,y)=>Math.exp(-x*x-y*y);
   function skinAt(x,y,back=false){
     const X=Math.abs(x),base=width(y,1),front=width(y,2),rear=width(y,3);
     const d=Math.max(0,1-(x/base)**2),c=(rear-front)*.5,D=(rear+front)*.5;
     if(back)return c+D*Math.sqrt(d);
     const brow=.0038*gauss((X-.031)/.024,(y-.016)/.012);
     const orbit=.003*gauss((X-.034)/.022,(y+.001)/.011);
     const cheek=.0042*gauss((X-.046)/.026,(y+.026)/.02);
     const nose=.013*gauss(x/.009,(y+.018)/.035)+.014*gauss(x/.011,(y+.041)/.012)+
       .009*gauss((X-.013)/.007,(y+.044)/.008);
     const philtrum=.0021*gauss((X-.005)/.003,(y+.059)/.009);
     const chin=.004*gauss(x/.021,(y+.097)/.011)-.0025*gauss(x/.018,(y+.085)/.006);
     return c-D*d**.405-(nose*(fine?.85:1)+brow+cheek+chin+philtrum-orbit)*Math.min(1,d*4);
   }
   const flesh=fine?0xe5b39a:0xdaa889,lip=fine?0xac5e52:0xb17162;
   sheet(80,59,(u,v)=>{
     const a=(u-.5)*TAU,y=-.12+v*.254,x=width(y,1)*Math.sin(a),back=Math.cos(a)<0;
     const shade=1-.29*gauss((Math.abs(x)-.033)/.027,(y+.002)/.014)
       -.37*gauss(x/.018,(y+.051)/.005)-.123*gauss(x/.026,(y+.081)/.01)
       -.17*gauss((Math.abs(x)-.029)/.011,(y+.074)/.019);
     const blush=gauss((Math.abs(x)-.047)/.025,(y+.03)/.02);
     const col=new T.Color(flesh).lerp(new T.Color(0xc87463),back?0:.28*blush);
     if(!fine&&y<-.051)col.lerp(new T.Color(0x736465),Math.min(1,(-y-.051)*27)*.31);
     return [x, y,skinAt(x,y,back),col,(back?.82:shade)*(.81+.19*clamp((y+.125)*20,0,1))];
   });
   function oval(x,y,z,sx,sy,sz,color,r=12,n=7){
     sheet(r,n,(u,v)=>{
       const a=u*TAU,b=(v-.5)*Math.PI,k=Math.cos(b);
       return [x+sx*k*Math.sin(a),y+sy*Math.sin(b),z-sz*k*Math.cos(a),color];
     });
   }
   sheet(24,6,(u,v)=>{
     const a=u*TAU,w=.055-.005*Math.sin(v*Math.PI);
     return [Math.sin(a)*w,-.213+.141*v,.017-.061*Math.cos(a),flesh,.62-.12*v];
   });
   for(const sign of [-1,1]){
     oval(.082*sign,-.019,.002,.012,.031,.018,flesh);
     oval(.091*sign,-.019,.001,.004,.019,.011,0xaa654e);
     oval(.092*sign,-.018,.002,.004,.011,.006,0xd99e7f);
     oval(.009*sign,-.048,skinAt(.009*sign,-.048),.004,.0018,.0018,0x743c31);
     function lid(u,v){
       const t=2*u-1,x=.032*sign+.014*t,arch=Math.max(0,1-t*t);
       const y=.0003+.0009*t*sign+(.009*v-.004)*arch**.68;
       return [x,y,skinAt(x,y)-.001-.003*arch];
     }
     sheet(18,6,(u,v)=>{
       const [x,y,z]=lid(u,v);return [x,y,z,0xdcc9b8,.43+.36*Math.sin(v*Math.PI)];
     });
     const eye=.0317*sign;
     oval(eye,.0012,skinAt(eye,0)-.004,.00575,.0049,.0016,0x412e24);
     oval(eye,.0009,skinAt(eye,0)-.0052,.0026,.0029,.0012,0x151315,10,6);
     oval(eye-.0016,.0021,skinAt(eye,0)-.0065,.00085,.00068,.00043,0xe6e5dc,6,4);
     sheet(16,2,(u,v)=>{
       const [x,y,z]=lid(u,1);return [x,y+v*.0015,z-.0006,0x603c2c];
     });
     sheet(15,3,(u,v)=>{
       const t=2*u-1,x=.034*sign+.0235*t,y=.015+.0042*(1-(t-.1*sign)**2)+(.0046*v-.002)*Math.sqrt(1-t*t);
       return [x,y,skinAt(x,y)-.0014,0x624334,1-.26*Math.sin(u*19+v*.7)];
     });
   }
   sheet(30,8,(u,v)=>{
     const t=2*u-1,x=t*.0245,bulge=1-t*t;
     const y=-.071+.0017*t*t+bulge*(v-.5)*(.012+.004*Math.sin(Math.abs(t)*Math.PI));
     const z=skinAt(x,y)-.0005-bulge*(.001+.003*Math.abs(Math.sin(v*TAU)));
     return [x,y,z,lip,v===.5?.39:v>.5?.74:.99];
   });
   // Skin-tight scalp at the temples, tapering over the nape. Fine
   // ridges sweep backwards from the part without camera-facing cards.
   sheet(88,24,(u,v)=>{
     const a=(u-.5)*TAU,side=Math.cos(a),L=Math.abs(a);
     const line=.062-.009*Math.cos(a*4)-.047*clamp((L-.61)/.56,0,1)
       -.025*gauss((L-1.19)/.117,0)-.102*clamp((L-1.49)/.8,0,1);
     const b=Math.max(0,(v*24-1)/23)*Math.PI*.5,k=Math.cos(b),y=line+(.146-line)*Math.sin(b);
     const r=(.004+.0012*Math.sin(32*a+v*12)+.0017*Math.cos(a*6-v*7))*k;
     const q=Math.min(.134,y-.012*clamp((y-.065)/.081,0,1));
     const x=Math.sin(a)*(width(q,1)+r+.002*k)-.003*Math.sin(v*Math.PI);
     const depth=width(q,side>0?2:3);
     const shade=.84+.135*Math.sin(a*28+v*8)+.074*Math.sin(a*57+v*18);
     const end=v===1?0:v===0?.79:1;
     const z=(width(q,3)-width(q,2))*.5;
     return [x*end,y,z-side*(depth+z*Math.sign(side)+r+.003*k)*end,fine?0x53372b:0x352723,shade];
   });
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(points,3));
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
   g.setIndex(indices);g.computeVertexNormals();return g;
 }
 const sections=new Map();
 function contour(g,color,raw,segments=8,caps=true){
   if(!sections.has(g))sections.set(g,{raw,segments});
   const geo=new T.BufferGeometry(),p=[],index=[];
   raw.forEach(([y,x,z,offset=0],j)=>{
     for(let i=0;i<segments;i++){
       const a=i*TAU/segments;
       p.push(Math.sin(a)*x,y,Math.cos(a)*z+offset);
       if(j){
         const k=j*segments+i,b=j*segments+(i+1)%segments;
         index.push(k-segments,b-segments,k,k,b-segments,b);
       }
     }
   });
   for(let i=1;caps&&i<segments-1;i++){
     const end=p.length/3-segments;
     index.push(0,i+1,i,end,end+i,end+i+1);
   }
   geo.setIndex(index);geo.setAttribute('position',new T.Float32BufferAttribute(p,3));geo.computeVertexNormals();
   g.bake(geo,color);geo.dispose();
 }
 const white=0xffffff,dark=0x232632,stitch=0xb2b8c4;
 const top=makeGeometry(),face=makeGeometry(),thigh=makeGeometry(),shin=makeGeometry();
 const shoe=makeGeometry(),sleeve=makeGeometry(),cuff=makeGeometry(),hand=makeGeometry(),pack=makeGeometry();
 // Torso extends from pelvis to neck base. Layered hem, lapel and raised collar.
 contour(top,white,[[-.096,.181,.146],[-.066,.186,.147],[.027,.179,.137],[.046,.175,.136],
   [.085,.163,.126],[.19,.151,.119],[.315,.181,.137,-.008],[.404,.199,.129],
   [.456,.184,.113],[.494,.138,.103],[.51,.088,.085]],14);
 contour(top,0xb5b9c2,[[-.107,.183,.146],[-.092,.184,.147],[-.078,.186,.147]],12);
 contour(top,0xc7cbd4,[[.461,.128,.109],[.528,.115,.109],[.55,.099,.099]],12);
 contour(top,0x474e59,[[.535,.109,.109],[.554,.105,.105],[.558,.088,.091]],12);
 top.box(0x9499a5,0,.075,-.139,.009,.34,.014,-.048);
 top.box(0x9499a5,0,.271,-.139,.009,.097,.014,.21);
 top.box(0x9499a5,0,.35,-.143,.009,.132,.012,-.081);
 top.box(0x9499a5,0,.455,-.12,.009,.103,.012,.334);
 for(const side of [-1,1]){
   top.box(stitch,.103*side,.066,-.105,.013,.145,.01,.02,0,-.42*side);
   top.box(0xb7c0c2,.082*side,.378,-.121,.093,.014,.01,.03,side*-.37);
   top.box(0x878e99,.108*side,.253,.095,.012,.329,.012,.077,0,-.122*side);
 }
 // Jaw, cheekbones and eye sockets taper separately. The neck meets the
 // shirt even when the head turns. Skin colours multiply this base tone.
 contour(face,0xe6b091,[[-.127,.032,.045,-.045],[-.109,.061,.074,-.023],
   [-.075,.077,.091,-.012],[-.032,.086,.104,-.007],[.006,.087,.102,-.006],
   [.032,.091,.111,-.003],[.067,.09,.108],[.101,.076,.087],[.12,.045,.058]],16);
 contour(face,0xd79777,[[-.221,.063,.063,.014],[-.136,.058,.058,.012],[-.067,.062,.068,.012]],12);
 contour(face,0x3d2b24,[[.051,.095,.109],[.098,.091,.104,.006],[.131,.068,.077,.012],[.145,.029,.033,.016]],14);
 face.bake(unit,0x382a24,0,.017,.059,.093,.114,.067);
 face.bake(unit,0x503937,-.012,.081,-.057,.064,.038,.046,.24,.11,-.18);
 for(const side of [-1,1]){
   face.bake(unit,0xe1a485,side*.087,-.021,.005,.013,.033,.021);
   face.bake(unit,0xb96c50,side*.097,-.017,.002,.005,.02,.011);
   face.bake(unit,0x392d29,side*.081,.032,-.032,.012,.049,.027,.17);
   face.bake(unit,0xb67d63,side*.036,.001,-.099,.027,.014,.008,.05,-side*.37);
   face.bake(unit,0xf2e5dc,side*.035,.001,-.102,.018,.0055,.008,.03,-side*.32);
   face.bake(unit,0x382c29,side*.034,.002,-.109,.006,.006,.004);
   face.bake(unit,0x523328,side*.036,.018,-.104,.025,.005,.006,.07,-side*.42,-side*.075);
 }
 face.bake(unit,0xe2aa87,0,-.019,-.112,.012,.038,.014,.21);
 face.bake(unit,0xd99479,0,-.042,-.119,.017,.012,.014);
 face.bake(unit,0xa05a4b,0,-.073,-.104,.024,.005,.004);
 face.bake(unit,0xc77f66,0,-.079,-.103,.022,.005,.005);
 contour(thigh,white,[[-.041,.061,.079],[.011,.071,.082],[.052,.069,.085],[.165,.079,.093],
   [.243,.08,.093],[.307,.076,.086],[.35,.066,.071],[.388,.052,.055],[.421,.041,.038]],10);
 contour(shin,white,[[-.029,.061,.065],[.015,.068,.074],[.042,.063,.061,-.004],
   [.063,.069,.068],[.095,.06,.063],[.222,.069,.074,.009],[.288,.074,.081,.013],
   [.38,.067,.068],[.408,.071,.083,-.006],[.443,.061,.071]],10);
 contour(shoe,white,[[-.092,.066,.142,-.057],[-.071,.069,.15,-.062],[-.043,.067,.139,-.06],
   [-.014,.065,.112,-.025],[.027,.06,.083],[.053,.058,.069]],12);
 for(let j=0;j<3;j++)shoe.box(0x969ba1,0,-.021-j*.007,-.111-j*.02,.086,.007,.009,.31);
 contour(sleeve,white,[[-.049,.046,.048],[-.014,.068,.072],[.023,.065,.066],[.069,.069,.071],
   [.171,.07,.073],[.264,.073,.08],[.313,.068,.071],[.347,.052,.053],[.36,.03,.032]],10);
 contour(cuff,white,[[.002,.048,.049],[.041,.053,.055],[.15,.065,.066],[.21,.058,.062],
   [.233,.068,.07],[.282,.062,.066],[.314,.056,.058]],10);
 contour(cuff,0x969fae,[[.001,.059,.062],[.02,.059,.061]]);
 hand.bake(unit,0xe4b193,0,-.044,0,.032,.071,.044);
 hand.bake(unit,0xe4b193,0,-.054,-.04,.022,.032,.018,.375);
 for(let k=0;k<4;k++)hand.bake(unit,0xd99e7f,.003,-.099+.002*(k-1)**2,.026-.019*k,.018,.034,.011,.04);
 contour(pack,0x687078,[[.041,.121,.053,.156],[.079,.154,.091,.174],[.285,.153,.092,.165],
   [.376,.14,.088,.157],[.438,.102,.069,.141],[.463,.055,.043,.128]],12);
 contour(pack,0x444b50,[[.044,.124,.055,.162],[.078,.156,.094,.174],[.102,.157,.093,.174]],12);
 contour(pack,0x70757c,[[.087,.103,.026,.248],[.108,.122,.047,.242],[.207,.123,.041,.238],[.23,.101,.036,.233]]);
 pack.box(0x22282e,0,.211,.28,.208,.012,.009);
 pack.box(0xbdc4bd,0,.312,.26,.051,.011,.01);
 for(const sign of [-1,1]){
   pack.box(dark,.134*sign,.308,-.093,.041,.343,.029,.067,0,sign*.153);
   pack.box(0x313740,.123*sign,.471,-.008,.048,.042,.201,-.012);
   pack.box(0x171c20,.155*sign,.161,.032,.025,.032,.203,-.23);
   pack.box(0xa69578,.105*sign,.188,.283,.01,.037,.008);
 }
 function layer(builder,count=1){
   return batch(builder.finish(),people.length*count);
 }
 const layers=[layer(top),layer(face),layer(thigh,2),layer(shin,2),layer(shoe,2),layer(sleeve,2),layer(cuff,2),layer(hand,2)];
 // The orange work jacket is readable in traffic without a floating badge.
 // A single instanced layer follows the same pelvis/neck basis as the coat,
 // including during boarding, arm swings and physical falls.
 const tape=makeGeometry();
 for(const [y,x,z,dx,dz] of [[.087,.173,.136,-.008,-.005],[.244,.174,.137,.017,.01]]){
   const row=t=>[y+.071*t,x+dx*t,z+dz*t,y>.2?-.004-.004*t:0];
   for(const [a,b,color] of [[0,.22,0xd6e738],[.22,.78,0xf0f0df],[.78,1,0xd6e738]]){
     contour(tape,color,[row(a),row(b)],22,false);
   }
 }
 const bands=layer(tape);
 bands.name='Pedestrians / reflective bands';
 const fists=window.FightPoses?[-1,1].map(r=>{
   const glove=batch(FightPoses.fistGeometry(r),people.length);
   glove.name='Pedestrians / closed hand '+r;
   return glove;
 }):null;
 const portraits=[batch(portrait(false),people.length),batch(portrait(true),people.length)];
 const profileTotal=[0,0];
 portraits.forEach((m,i)=>m.name='Pedestrians / close portrait '+i);
 // Re-sample only the first (fabric) loft near the camera. Preserve
 // the original cuffs, collars and pockets, with the same joint frame.
 function tailored(builder,layerIndex){
   const {raw,segments}=sections.get(builder),base=layers[layerIndex].geometry;
   const first=raw.length*segments,skip=6*((raw.length-1)*segments+segments-2);
   const p=[],c=[],indices=[],coat=layerIndex===0,leg=layerIndex===2||layerIndex===3;
   const around=coat?32:18,rows=coat?42:25,lo=raw[0][0],hi=raw.at(-1)[0];
   for(let j=0;j<=rows;j++){
     const ratio=j/rows,y=mix(lo,hi,ratio);let n=1;
     while(n<raw.length-1&&raw[n][0]<y)n++;
     const a=raw[n-1],b=raw[n],v=(y-a[0])/(b[0]-a[0]);
     const X=mix(a[1],b[1],v),Z=mix(a[2],b[2],v),O=mix(a[3]||0,b[3]||0,v);
     for(let i=0;i<around;i++){
       const t=i*TAU/around,x=Math.sin(t),z=Math.cos(t),phi=3*x+2*z;
       const centre=coat?.14:layerIndex===2?.084:layerIndex===3?.269:layerIndex===5?.057:.198;
       const strength=Math.exp(-(((y-centre)/(coat?.18:.098))**2));
       const crease=Math.sin(y*(coat?66:108)+phi*1.5+2*Math.sin(t*3+y*15));
       const ridge=Math.cos(t*(coat?13:7)+5*y+2.1*Math.sin(11*y+phi));
       const depth=(.0024*ridge+.0046*strength*crease)*Math.sin(Math.PI*ratio)**.48*(coat&&z<-.955?.22:1);
       const shade=(.923+.065*ridge+.118*strength*crease)*(leg?.965:1);
       p.push(x*(X+depth),y,z*(Z+depth)+O);
       c.push(shade,shade,shade);
       if(j){
         const k=j*around+i,l=j*around+(i+1)%around;
         indices.push(k-around,l-around,k,k,l-around,l);
       }
     }
   }
   for(let i=1;i<around-1;i++)indices.push(0,i+1,i,rows*around,rows*around+i,rows*around+i+1);
   const offset=p.length/3-first;
   p.push(...base.attributes.position.array.subarray(first*3));
   c.push(...base.attributes.color.array.subarray(first*3));
   for(const k of base.index.array.subarray(skip))indices.push(k+offset);
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.Float32BufferAttribute(p,3));
   g.setAttribute('color',new T.Float32BufferAttribute(c,3));
   g.setIndex(indices);g.computeVertexNormals();
   const m=batch(g,people.length*(coat?1:2));
   m.name='Pedestrians / folded fabric '+layerIndex;return m;
 }
 const tailoredParts=[tailored(top,0),null,tailored(thigh,2),tailored(shin,3),null,tailored(sleeve,5),tailored(cuff,6)];
 sections.clear();
 const packs=layer(pack),sole=makeGeometry(),cup=makeGeometry(),specs=makeGeometry();
 contour(sole,0xa9a9a5,[[-.097,.065,.147,-.063],[-.092,.07,.151,-.062],[-.075,.071,.151,-.063]],12);
 contour(sole,0x4f5557,[[-.1,.06,.141,-.06],[-.096,.066,.146,-.063]],12);
 contour(cup,0xeeeae0,[[-.063,.032,.032],[.073,.045,.045]],12);
 contour(cup,0xbd9665,[[-.033,.036,.036],[.029,.043,.043]],12);
 contour(cup,0x333338,[[.066,.049,.049],[.077,.049,.049],[.084,.043,.043]],12);
 for(const sign of [-1,1]){
   specs.bake(unit,0x22252a,.04*sign,-.002,-.108,.041,.022,.007,.044,-.35*sign);
   specs.box(0x33302d,.084*sign,.005,-.043,.005,.006,.111,.108,sign*.092);
 }
 specs.box(0x262828,0,.004,-.116,.034,.005,.005);
 const soles=layer(sole,2),cups=layer(cup),glasses=layer(specs);
 soles.name='Pedestrians / outsoles';cups.name='Pedestrians / takeaway cups';glasses.name='Pedestrians / shades';
 const wool=makeGeometry(),visor=makeGeometry(),hair=makeGeometry();
 contour(wool,white,[[.037,.11,.129],[.096,.108,.129],[.142,.092,.102,.013],[.174,.064,.078,.017],[.192,.029,.035,.025]],20);
 contour(wool,0xd3d0cb,[[.026,.112,.134,-.002],[.032,.115,.137],[.074,.116,.135],[.08,.11,.131]],20);
 contour(visor,white,[[.035,.107,.128],[.062,.108,.133],[.097,.098,.116],[.127,.087,.103],[.153,.062,.074],[.166,.023,.033]],24);
 const bill=new T.SphereGeometry(1,22,8);
 visor.bake(bill,white,0,.044,-.114,.095,.006,.078,.116);
 visor.bake(unit,0xc1c2bf,0,.166,0,.013,.006,.013);
 visor.bake(unit,0xc8c7c4,0,.084,-.125,.009,.009,.003,.36);
 bill.dispose();
 contour(hair,white,[[.039,.101,.118],[.085,.1,.116],[.13,.087,.097],[.151,.057,.069],[.163,.015,.02]],22);
 // Curved, overlapping sections follow the nape and taper at different
 // lengths. Each lock shares the head transform, including on recovery.
 for(let i=0;i<19;i++){
   const a=-1.85+i*(3.7/18),t=Math.abs(a)/1.85,d=.25-.11*t+.024*Math.sin(i*4.59);
   const strip=new T.BufferGeometry(),p=[],ix=[];
   for(let j=0;j<=10;j++){
     const v=j/10,w=.005+.017*Math.sin(v*Math.PI*.87+.1);
     const y=-d+(.114+d)*v,twist=a+.087*Math.sin(v*5+i*.357);
     for(let k=0;k<7;k++){
       const f=twist+w*Math.sin(k*TAU/7)/.106,r=.106+w*.63*Math.cos(k*TAU/7)-.023*v**6;
       p.push(Math.sin(f)*r,y,Math.cos(f)*r+.036*(1-v)+.009*Math.sin(i+v*4));
       if(j){
         const u=j*7+k,q=j*7+(k+1)%7;
         ix.push(u-7,q-7,u,u,q-7,q);
       }
     }
   }
   strip.setAttribute('position',new T.Float32BufferAttribute(p,3));strip.setIndex(ix);strip.computeVertexNormals();
   hair.bake(strip,i%3===0?0xdad4d0:i%3===1?0xf4f1ef:0xffffff);strip.dispose();
 }
 const hats=[layer(wool),layer(visor),layer(hair)],hatCount=[0,0,0];
 // Break up the fringe and crown with a swept part; tuck the roots
 // beneath the long strands instead of leaving a level band above the eyes.
 {
   const g=hats[2].geometry,b=g.attributes.position,tint=g.attributes.color;
   for(let i=0;i<110;i++){
     const a=(i%22)*TAU/22,v=Math.floor(i/22)/4;
     const X=b.getX(i),Y=b.getY(i),Z=b.getZ(i),front=Math.max(0,-Math.cos(a));
     const fold=(.0045*Math.sin(a*7+v*2)+.003*Math.cos(a*4-v*3))*(1-v);
     b.setXYZ(i,X*(.958+fold*6),Y+(1-v)**2*(.026*front-.022*(1-front)+.012*Math.sin(a*3-.4)),Z*.951+fold);
     const s=.72+.12*Math.cos(a*8+v*3)+.06*Math.sin(a*4);
     tint.setXYZ(i,s,s,s);
   }
   g.computeVertexNormals();
 }
 const shades=[0x473527,0xb6855d,0x241f23,0x7b5043,0x4b3023,0x282429,0x6e5044,0x948780];
 const woolColours=[0x653639,0x505461,0xc7b192,0x1f3957,0x3d4846,0xad4a26,0x323132];
 const silhouette=makeGeometry(),cap=makeGeometry(),limb=makeGeometry();
 contour(silhouette,white,[[-.098,.175,.136],[.365,.204,.134],[.476,.177,.12],[.526,.088,.093]],6);
 contour(cap,0xe5aa8b,[[-.154,.064,.071],[-.015,.101,.122],[.114,.086,.103]],6);
 contour(cap,0x392e2a,[[.016,.101,.114],[.121,.087,.098],[.16,.047,.059]],6);
 contour(limb,white,[[-.05,.064,.067],[.25,.089,.109],[.83,.091,.108]],5);
 const far=[layer(silhouette),layer(cap),layer(limb,2),layer(limb,2)];
 const shadows=batch(contact,people.length,shadowMaterial);
 const footprint=batch(contact,people.length*2,shadowMaterial);
 footprint.name='Pedestrians / heel contacts';
 // The crowd owns this texture. Radial falloff removes the rectangular
 // corners of the contact patch beside a shoe.
 const tex=shadowMaterial.map?.image;
 if(tex?.data instanceof Uint8Array&&tex.data.length===tex.width*tex.height*4){
   for(let i=0;i<tex.width*tex.height;i++){
     const u=2*((i%tex.width+.5)/tex.width-.5),v=2*((Math.floor(i/tex.width)+.5)/tex.height-.5);
     tex.data[i*4+3]=140*Math.max(0,1-u*u-v*v)**2;
   }
   shadowMaterial.map.needsUpdate=true;
 }
 const mat=new T.Matrix4(),d=new T.Vector3(),up=new T.Vector3(),right=new T.Vector3(),back=new T.Vector3();
 const col=new T.Color(),vec=new T.Vector3(),basePose=blank();
 const skin=[0xffffff,0xd4ac98,0xbd8566,0x936954,0xefa786,0xffe4dc];
 const jeans=[0x263347,0x253857,0x29262f,0x575b62,0x675b4e,0x242936,0x2d3e4c];
 const shoes=[0x424449,0x684b3b,0x2c2c2e,0x293648,0x91918d,0x561d21,0x151617];
 const packsTint=[0x899194,0x939ba4,0xdb996b,0x96aeb6,0xe4b184,0x6a736d,0xb19284];
 function basis(bottom,top,side,width,normalLength){
   d.subVectors(top,bottom);
   const k=d.length();
   up.copy(d).multiplyScalar(1/Math.max(1e-6,k));
   back.crossVectors(side,up);
   if(back.lengthSq()<.0001)back.set(0,0,1);
   back.normalize();right.crossVectors(up,back).normalize();
   mat.makeBasis(right,up,back).scale(vec.set(width,normalLength>0?k/normalLength:width,width)).setPosition(bottom);
   return mat;
 }
 function tint(mesh,i,m,color){
   mesh.setMatrixAt(i,m);mesh.setColorAt(i,col.set(color));
 }
 function commit(mesh,n){
   mesh.count=n;upload(mesh.instanceMatrix,n);upload(mesh.instanceColor,n);
 }
 const side=new T.Vector3(),headPoint=new T.Vector3(),normalUp=new T.Vector3(),look=new T.Matrix4();
 function draw(player,ground,dynamics,inSight){
   let n=0,k=0,s=0,bags=0,drinks=0,shadesCount=0,feet=0,midHeads=0,dressed=0,open=0,closed=0,hiVis=0;
   profileTotal[0]=profileTotal[1]=0;
   hatCount.fill(0);
   for(let entry=0;entry<people.length;entry++){
     const a=people[entry],id=a.lookIndex??entry,range=dist(a,player);
     if(a.hidden||range>425)continue;
     const h=scale(a),skinTone=skin[id%skin.length],trousers=a.trousers??jeans[id%jeans.length];
     const y=a.knocked?dynamics.floor(a.x,a.z):
       ground(a.x,a.z)+(a.groundOffset??(a.arc&&a.lane.e.b.junction&&a.lane.e.dx*a.next.e.dx+a.lane.e.dz*a.next.e.dz>.7?.13:.228));
     if(inSight&&range>12&&!inSight(a.x,y,a.z,6))continue;
     const p=a.prone?a.crash.p:stand(a,y,basePose);
     const close=range<68||a.prone;
     if(close&&!a.prone)stride(a,id,p,h,ground,y,range);
     const pursuit=a.motion?.kind==='chase';
     const engaged=close&&!a.prone&&a.motion&&(pursuit||window.FightPoses?.action(a,p,h,y,ground));
     const landing=engaged&&!pursuit&&FightPoses.falling(a.motion);
     if(a.perform)a.perform(p);
     if(a.pose)for(let j=0;j<17;j++)a.pose[j].copy(p[j]);
     const clenched=fists&&!landing&&(engaged||a.controlled&&(a.run>.33||a.airPose>.12));
     side.subVectors(p[6],p[3]).normalize();
     const meshes=close?layers:far,idx=close?n++:k++;
     const custom=range<16,cloth=custom?tailoredParts:meshes,ci=custom?dressed++:close?idx-dressed:idx;
     const coat=a.strong?0xff6214:a.color;
     const build=h*(a.strong?1.09:1+.064*Math.sin(id*3.13));
     basis(p[0],p[1],side,build,.544);
     tint(cloth[0],ci,mat,coat);
     if(close&&a.strong)bands.setMatrixAt(hiVis++,mat);
     else if(close&&(id%4===1||id%7===4))tint(packs,bags++,mat,packsTint[id%7]);
     headPoint.subVectors(p[2],p[1]).add(p[2]);
     // Keep eyes on the opponent while the shoulders rotate through the arc.
     const gaze=(engaged&&!landing||a.controlled)?normalUp.set(Math.cos(a.yaw),0,-Math.sin(a.yaw)):side;
     basis(p[2],headPoint,gaze,h,0);
     if(close){
       if(!a.prone&&!engaged){
         const yaw=Math.atan2(a.x-(a.notice?.x??player.x),a.z-(a.notice?.z??player.z))-a.yaw;
         const watch=a.controlled?0:a.notice?.x!=null ? .96 : clamp((7-range)*.35,0,1)*clamp((Math.cos(yaw)-.23)*3,0,1);
         const glance=mix(Math.sin(a.phase*.34+id)*.127,clamp(normalized(yaw),-.62,.62),watch);
         mat.multiply(look.makeRotationY(glance));
         mat.multiply(look.makeRotationX(-.035+.068*Math.sin(id*2.2+a.phase*.19)));
       }
       const style=a.controlled?-1:[0,2,-1,1,-1,2,-1,2,0,-1,1][id%11];
       if(a.strong)tint(hats[0],hatCount[0]++,mat,0x232b3c);
       else if(style>=0)tint(hats[style],hatCount[style]++,mat,style===2?shades[id%shades.length]:woolColours[id%woolColours.length]);
       if(id%5===3)glasses.setMatrixAt(shadesCount++,mat);
     }
     if(a.mascot){
       // The fitted, animated potato head replaces the ordinary face.
     }else if(range<16){
       const v=id%11===1||id%11===5||id%11===7||id%4===1?1:0;
       mat.scale(vec.set((v?.957:1)+Math.sin(.4*id)*.036,1+.035*Math.sin(id*4.1),1));
       tint(portraits[v],profileTotal[v]++,mat,skinTone);
     }else tint(meshes[1],close?midHeads++:idx,mat,skinTone);
     for(let j=0;j<2;j++){
       const leg=j*4+9,arm=j*3+3,o=idx*2+j;
       if(close){
         const co=ci*2+j;
         tint(cloth[2],co,basis(p[leg+1],p[leg],side,h,.418),trousers);
         tint(cloth[3],co,basis(p[leg+2],p[leg+1],side,h,.418),trousers);
         normalUp.subVectors(p[leg+3],p[leg+2]);normalUp.y+=.04*h;
         const footSide=engaged&&!landing||a.controlled?vec.set(Math.cos(a.yaw),0,-Math.sin(a.yaw)):side;
         normalUp.cross(footSide).negate().normalize().add(p[leg+2]);
         tint(meshes[4],o,basis(p[leg+2],normalUp,footSide,h,0),shoes[id%7]);
         soles.setMatrixAt(o,mat);
         const brace=engaged&&!pursuit&&FightPoses.attack(a.motion);
         const toe=brace&&p[leg+3].y-p[leg+2].y<-.046*h;
         const weight=brace?(toe?.81:clamp(1-(p[leg+2].y-y-.1*h)*12,.27,1)):load[j];
         if(!a.prone&&!landing&&weight>.01){
           const bias=toe?.95:toeBias[j];
           const x=mix(p[leg+2].x,p[leg+3].x,bias),z=mix(p[leg+2].z,p[leg+3].z,bias);
           mat.makeRotationY(a.yaw).scale(vec.set(.31*h*weight,1,.567*h*weight));
           mat.setPosition(x,brace?y+.013+clamp(ground(x,z)-ground(a.x,a.z),-.065,.065):solesY[j],z);
           footprint.setMatrixAt(feet++,mat);
         }
         tint(cloth[5],co,basis(p[arm+1],p[arm],side,h,.304),coat);
         tint(cloth[6],co,basis(p[arm+2],p[arm+1],side,h,.284),a.strong?0x232b3c:coat);
         if(clenched){
           const f=a.motion?.kind==='hook'&&j||a.motion?.kind==='jab'&&!j;
           const t=a.motion?.t||0,peak=a.motion?.kind==='hook'?.58:.42;
           const drive=f?Math.max(0,1-Math.abs(t-peak)/.32):0;
           mat.multiply(look.makeRotationY((j?-1:1)*(.64-.56*drive)));
           tint(fists[j],closed,mat,a.gloved?0x34455b:skinTone);
           if(j)closed++;
         }else tint(meshes[7],open++,mat,a.gloved?0x34455b:skinTone);
         if(j===0&&id%7===4&&!a.prone&&!engaged){
           mat.makeRotationY(a.yaw).scale(vec.setScalar(h));
           mat.setPosition(p[arm+2].x-.117*h*Math.sin(a.yaw),p[arm+2].y+.014*h,
             p[arm+2].z-.117*h*Math.cos(a.yaw));
           cups.setMatrixAt(drinks++,mat);
         }
       }else{
         tint(meshes[2],o,basis(p[leg+2],p[leg],side,h,.833),trousers);
         tint(meshes[3],o,basis(p[arm+2],p[arm],side,h*.82,.83),coat);
       }
     }
     const low=a.prone||landing&&a.motion.kind!=='fly';
     const sh=low?p[1]:p[0];
     const dir=low?Math.atan2(sh.x-a.x,sh.z-a.z):a.yaw;
     const cast=h/(1+.17*(landing?a.motion.lift||0:a.lift||0));
     mat.makeRotationY(dir).scale(vec.set(1.04*cast,1,(low?2.41:1.48)*cast));
     mat.setPosition((a.x+sh.x)*.5,y+.014,(a.z+sh.z)*.5);
     shadows.setMatrixAt(s++,mat);
   }
   portraits.forEach((m,i)=>commit(m,profileTotal[i]));
   tailoredParts.forEach((m,i)=>{if(m)commit(m,dressed*(i<2?1:2))});
   layers.forEach((m,i)=>commit(m,i===1?midHeads:i===7?open:(tailoredParts[i]?n-dressed:n)*(i<2?1:2)));
   if(fists)for(const m of fists)commit(m,closed);
   commit(bands,hiVis);
   far.forEach((m,i)=>commit(m,k*(i<2?1:2)));
   commit(shadows,s);commit(footprint,feet);commit(packs,bags);commit(soles,n*2);commit(cups,drinks);commit(glasses,shadesCount);
   hats.forEach((mesh,i)=>commit(mesh,hatCount[i]));
 }
 layers.forEach((m,i)=>m.name='Pedestrians / '+['coat','face','upper leg','lower leg','shoes','upper sleeve','lower sleeve','hands'][i]);
 packs.name='Pedestrians / day packs';
 hats.forEach((m,i)=>m.name='Pedestrians / '+['knit caps','visors','hair'][i]);
 unit.dispose();
 return draw;
}

// Use the shared daylight probe for both traffic and the player's body.
// The analytic panorama keeps the vehicle module usable in isolation.
function finish(glass=false,base=0xffffff){
 const m=new T.MeshPhongMaterial({color:base,vertexColors:true,shininess:glass?185:107,
   specular:glass?0x424b4e:0x343737});
 m.userData.automotive=glass?'autoGlass':'paint';
 if(window.CGY_LIGHT)return m;
 m.customProgramCacheKey=()=>glass?'cgy-tinted-glass':'cgy-clear-coat';
 m.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 vCoatPos;\n'+shader.vertexShader.replace('#include <begin_vertex>',
      '#include <begin_vertex>\nvCoatPos=position;');
   shader.fragmentShader='varying vec3 vCoatPos;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',[
     'vec3 dir=normalize(vViewPosition);',
     'vec3 mirrorDir=inverseTransformDirection(reflect(-dir,normal),viewMatrix);',
     'float fres=pow(clamp(1.-dot(dir,normal),0.,1.),3.5);',
     'float u=atan(mirrorDir.x,mirrorDir.z)*5.9+vCoatPos.x*.033;',
     'float roof=fract(sin(floor(u)*44.268+3.)*8193.46)*.47+.08;',
     'float glint=fract(21.*mirrorDir.y+.12);',
     'float edge=smoothstep(.0,.12,fract(u));',
     'float windows=step(.36,glint)*step(.09,fract(u*11.));',
     'float sky=smoothstep(roof-.012,roof+.006,mirrorDir.y);',
     'vec3 street=mix(vec3(.038,.047,.053),vec3(.085,.115,.133),smoothstep(-.19,.09,mirrorDir.y));',
     'vec3 skyline=street*(.63+.42*windows+.39*edge);',
     'vec3 reflected=mix(skyline,mix(vec3(.72,.83,.92),vec3(.14,.34,.58),clamp(mirrorDir.y,0.,1.)),sky);',
     glass?'outgoingLight=mix(outgoingLight*.58,reflected*vec3(.82,.91,.99),.54+.39*fres);':
         'outgoingLight=outgoingLight*.95+reflected*(.093+.33*fres);',
     '#include <opaque_fragment>'
   ].join('\n'));
 };
 return m;
}
window.CityActors={create,crowd,finish,upload,ragdoll,fallStep,strideCycle};
})();

