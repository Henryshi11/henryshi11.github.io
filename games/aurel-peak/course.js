/* Absolute metres along the fall line. Join geometry and collision use the same profile. */
(() => {
  const span=384, cache=new Map();
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function smooth(a,b,x){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t);}
  function random(seed){let n=seed>>>0;return ()=>{n=(Math.imul(n,1664525)+1013904223)>>>0;return n/4294967296;};}
  const center=s=>10*Math.sin(s/132)-5*Math.sin(s/68)+5*Math.sin(s/291);
  const centerSlope=s=>10/132*Math.cos(s/132)-5/68*Math.cos(s/68)+5/291*Math.cos(s/291);
  const opening=[
    [102,0,14,25,6.4,3,'First light'],[278,-7,14,30,8.6,4,'Choir loft'],
    [444,15,15,32,10,6,'Aqueduct drop'],[641,-9,24,35,10.6,7,'Wind gap'],
    [842,-17,15,29,8.2,4,'Silver birch'],[1024,1,20,34,10.4,6,'Wind lip']
  ];
  const names=['Blue Hour Bowl','Larch Traverse','Windward Cirque','Ivory Pass','Cloud Shelf','Sun Cup Glade','Silver Moraine'];
  const zones=[[0,'Crown Ridge'],[176,'Snow Rollers'],[278,'Glass Narrows'],[444,'Cathedral Pipe'],
    [641,'Wind Shelf'],[766,'Birch Divide'],[842,'Silver Bowls'],[1024,'Summit Chute']];
  function zone(s){
    if(s>=3*span)return section(Math.floor(s/span)).name;
    for(let i=zones.length-1;i>0;i--)if(s>=zones[i][0])return zones[i][1];
    return zones[0][1];
  }
  // Metres along the piste, then lateral positions at entry and exit. A shape
  // spanning two stream tiles keeps its full arc in both tiles.
  const raceBanks=[
    // start, end, x0, x1, half floor width, wall width, left and right heights, bend
    [185,274,8,-6,11,15,4,8,3],
    [305,425,-5,14,7,15,11,7,-3.5],
    [472,618,9,-8,4.6,14,11,12,2.3],
    [693,807,-6,-3,10,17,9,3,-4],
    [873,993,-15,3,8,15,5,11,5],
    [1050,1150,1,6,7,15,10,8,-2]
  ];
  const raceSnow=[
    // start, end, x0, x1, lateral footprint, height, wavelength (0 for a bowl, -1 for a spine)
    [176,216,3,9,25,1.7,23],[216,251,6,-4,25,1.65,22],
    [314,394,-5,11,19,5.2,0],[478,564,10,-6,17,4.3,0],
    [565,606,-5,-9,20,1.45,28],[687,765,-4,1,22,7.6,0],
    [767,822,0,-10,21,4.2,-1],[890,957,-12,0,28,2.5,32],
    [958,990,0,3,23,1.7,24],[1058,1140,0,5,22,5,0]
  ];
  const raceIce=[
    [185,232,1,11,6],[328,386,-5,9,9],[380,405,19,13,5],
    [525,584,6,-11,6.8],[710,766,-6,7,9],[773,802,-7,-13,5],
    [908,951,-14,-3,7.3],[962,982,12,6,6],[1083,1140,-7,8,8]
  ];
  function pipe(banks,shape){
    const [start,end,x0,x1,offset,width,left,right,bend]=shape;
    for(const side of [-1,1])banks.push({start,end,x0,x1,offset,width,h:side===1?right:left,side,bend});
  }
  function fields(start,jumps,banks,snow,ice,rng){
    // Alternate open bowls, offset bumps, gullies and paired banks in the
    // gaps between takeoffs. Fade back to bare snow before the next ramp.
    const type=Math.floor(rng()*4);
    for(const [i,lip] of jumps.entries()){
      const a=lip.s+24,b=i===0?jumps[1].s-jumps[1].run+3:start+span-2;
      const x0=(center(a)+lip.x)*.5,x1=center(b)+(rng()-.5)*10;
      const kind=(type+i*2)%4,dir=rng()<.5?-1:1;
      if(b-a>62){
        const depth=kind===0?11:6;
        pipe(banks,[a,b,x0,x1,kind===0?5:9,14+3*rng(),depth+3*rng(),depth+2*rng(),dir*4]);
      }
      const from=a+15;
      if(b-from>40){
        const rise=kind===0||kind===1?Math.min(6.6,.065*(b-from)):kind===2?1.8:3;
        snow.push([from,b,x0,x1,22,rise,kind===2?24+8*rng():kind===3?-1:0]);
        if(i===0||rng()>.42){
          const end=b-6;
          ice.push([Math.max(from,end-40-rng()*25),end,x0+dir*5,x1-dir*7,5+4*rng()]);
        }
      }
    }
  }
  function section(id){
    if(cache.has(id))return cache.get(id);
    const start=id*span,rng=random(Math.imul(id+417,45481)),jumps=[],banks=[],ice=[],snow=[];
    let name='';
    if(id>=0){
      name=id<3?['Crown Ridge','Wind Gap','Silver Glade'][id]:names[(id+Math.floor(rng()*5))%names.length];
      if(id<3){
        for(const [s,x,w,run,rise,cut,n] of opening)if(Math.floor(s/span)===id)jumps.push({s,x,w,run,rise,cut,name:n});
        if(id===0)banks.push({start:27,end:153,side:1,offset:8,width:12.5,h:7.2,phase:rng()*2});
        const intersects=shape=>shape[0]<start+span&&shape[1]>start;
        for(const shape of raceBanks)if(intersects(shape))pipe(banks,shape);
        snow.push(...raceSnow.filter(intersects));
        ice.push(...raceIce.filter(intersects));
      }else{
        for(let i=0;i<2;i++){
          const s=start+(i===0?80:260)+(rng()-.5)*56;
          const x=i===id%2?(rng()-.5)*11:center(s)+(rng()<.5?-1:1)*(12+rng()*8);
          jumps.push({s,x,w:12+rng()*8,run:23+rng()*13,rise:5.6+rng()*5.7,cut:2+rng()*5,name:i?'Powder lip':'Cornice'});
        }
        fields(start,jumps,banks,snow,ice,rng);
      }
    }
    const entry={name,jumps,banks,snow,ice,forest:.65+rng()*.85};
    cache.set(id,entry);if(cache.size>30)cache.delete(cache.keys().next().value);return entry;
  }
  function bankBase(b,s){
    const t=(s-b.start)/(b.end-b.start);
    if(b.phase!==undefined)return center(s)+b.side*(b.offset+2.6*Math.sin(t*4.2+b.phase));
    return b.x0+(b.x1-b.x0)*t+b.bend*Math.sin(Math.PI*2*t)+b.side*(b.offset+.9*Math.cos(8*t));
  }
  function strength(b,s){
    const entry=b.phase!==undefined?23:Math.min(42,(b.end-b.start)*.4);
    const exit=b.phase!==undefined?32:entry;
    return smooth(b.start,b.start+entry,s)*(1-smooth(b.end-exit,b.end,s));
  }
  function bankAt(x,s){
    for(const b of section(Math.floor(s/span)).banks){
      if(s<=b.start||s>=b.end)continue;
      const q=b.side*(x-bankBase(b,s))/b.width;
      if(q<=0||q>=1.82)continue;
      const envelope=strength(b,s);
      return {side:b.side,q,envelope,pressure:envelope*smooth(.13,.89,q)*(1-smooth(1,1.53,q))};
    }
    return null;
  }
  // The renderer and edge grip sample the same ribbons in mountain space.
  function surface(x,s){
    if(s<180)return 0;
    let ice=0;
    for(const p of section(Math.floor(s/span)).ice){
      if(s<=p[0]||s>=p[1])continue;
      const t=(s-p[0])/(p[1]-p[0]);
      const mid=p[2]+(p[3]-p[2])*t+1.35*Math.sin(s*.19);
      const half=p[4]*(.86+.12*Math.sin(.36*s)+.13*Math.cos(.074*s));
      const depth=1-smooth(.40,1,Math.abs(x-mid)/half);
      ice=Math.max(ice,depth*smooth(0,.21,t)*(1-smooth(.76,1,t)));
    }
    return ice;
  }
  function lipCrossed(oldS,s,x){
    const jumps=section(Math.floor(s/span)).jumps;
    return jumps.find(l=>oldS<l.s&&s>=l.s&&Math.abs(x-l.x)<l.w*.85);
  }
  function row(s){
    const band=section(Math.floor(s/span));
    let bank=null,opposite=null,shape=null;
    for(const b of band.banks)if(s>b.start&&s<b.end){if(!bank)bank=b;else opposite=b;}
    for(const p of band.snow)if(s>p[0]&&s<p[1]){shape=p;break;}
    const t=shape?(s-shape[0])/(shape[1]-shape[0]):0;
    return {s,c:center(s),base:-.33*s+3.4*Math.sin(s/82)+1.8*Math.cos(s/47),ledge:44+11*Math.sin(s/89),
      fall:74+16*Math.sin(s/98),shoulder:35+19*Math.sin(s/78),jumps:band.jumps,bank,opposite,
      bankX:bank?bankBase(bank,s):0,bankH:bank?bank.h*strength(bank,s):0,
      oppositeX:opposite?bankBase(opposite,s):0,oppositeH:opposite?opposite.h*strength(opposite,s):0,
      shape,mid:shape?shape[2]+t*(shape[3]-shape[2]):0,
      gain:shape?shape[5]*smooth(0,.33,t)*(1-smooth(.61,1,t)):0};
  }
  function wall(x,b,foot,h){
    const q=b.side*(x-foot)/b.width;
    if(q<=0||q>=1.82)return 0;
    return h*(q<=1?smooth(0,1,q)**1.38:1-smooth(1,1.82,q));
  }
  function drift(x,r){
    const d=x-r.mid,a=Math.abs(d),w=r.shape[4],wave=r.shape[6];
    if(a>=w)return 0;
    if(wave===0)return -r.gain*(1-smooth(.15,1,a/w));
    const gain=r.gain*(1-smooth(.61,1,a/w));
    if(wave<0)return gain*((1-smooth(.3,9.5,a))-.35*smooth(5,10,a));
    // Rounded and staggered so that riders can link the troughs between bumps.
    const crest=Math.cos((r.s-r.shape[0])*2*Math.PI/wave+d*.095);
    const lateral=Math.cos(d*.31);
    return gain*(.53*crest*lateral+.22*(crest*crest+lateral*lateral)-.15);
  }
  function elevation(x,r){
    const s=r.s,dx=x-r.c,flank=Math.abs(dx),lat=smooth(18,80,flank);
    let y=r.base-smooth(r.ledge,r.ledge+82,dx)*r.fall+smooth(26,120,-dx)*r.shoulder+smooth(115,240,-dx)*37;
    y+=(2.3*Math.sin(x/26+s/56)+1.3*Math.cos(x/14-s/45))*(.24+.76*smooth(14,70,flank));
    y+=lat*(5.4*Math.sin(s/47+x/24)+2.8*Math.cos(s/26-x/16));
    y+=(.12+.50*smooth(6,48,flank))*Math.sin(s*.17+x*.26+1.8*Math.sin(x*.07+s*.04));
    if(r.shape)y+=drift(x,r);
    for(const lip of r.jumps){
      const d=s-lip.s;if(d < -lip.run || d>53)continue;
      const mask=1-smooth(lip.w*.60,lip.w+4,Math.abs(x-lip.x));
      const ramp=d<0?((d+lip.run)/lip.run)**1.55:1-smooth(0,lip.s===102?8:16,d);
      y+=(lip.rise*ramp-lip.cut*smooth(0,lip.s===102?9:17,d)*(1-smooth(19,53,d)))*mask;
    }
    if(r.bank)y+=wall(x,r.bank,r.bankX,r.bankH);
    if(r.opposite)y+=wall(x,r.opposite,r.oppositeX,r.oppositeH);
    return y;
  }
  const height=(x,z)=>elevation(x,row(-z));
  function normal(x,z,out){
    const e=.45,r=row(-z);
    return out.set(elevation(x-e,r)-elevation(x+e,r),2*e,height(x,z-e)-height(x,z+e)).normalize();
  }
  // Connect consecutive takeoffs, leaving the first stretch after each lip
  // straight for the jump. Markers and trees respect the same coin line.
  function line(s){
    if(s<=opening[0][0])return 0;
    const id=Math.floor(s/span),pair=section(id).jumps;
    const next=pair.findIndex(j=>j.s>s);
    const a=next===0?section(id-1).jumps[1]:pair[next===1?0:1];
    const b=next<0?section(id+1).jumps[0]:pair[next];
    const len=b.s-a.s,u=smooth(a.s+Math.min(len*.32,45),b.s-Math.min(len*.15,24),s);
    // Bend the longer traverses back into the open snow before the next jump.
    const arc=clamp((len-146)/90,0,1)*.55*Math.sin(Math.PI*u);
    return (a.x+(b.x-a.x)*u)*(1-arc)+center(s)*arc;
  }
  function reserved(x,s){
    if(s>=0&&Math.abs(x-line(s))<6)return true;
    const {jumps,banks}=section(Math.floor(s/span));
    if(jumps.some(l=>Math.abs(x-l.x)<l.w+5&&s>l.s-l.run-6&&s<l.s+63))return true;
    // Paired walls curve across the natural fall line. Keep the trough
    // between them rideable even when it leaves the central tree clearing.
    return banks.some(b=>{
      if(s<=b.start-7||s>=b.end+10)return false;
      const d=b.side*(x-bankBase(b,s));
      return d>(b.phase===undefined?-b.offset-2:-4)&&d<b.width*1.85+3;
    });
  }
  globalThis.Course={span,center,centerSlope,row,elevation,height,normal,section,bankAt,reserved,line,zone,surface,
    lipCrossed,clamp,smooth,random};
})();
