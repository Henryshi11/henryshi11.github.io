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
    [444,15,15,32,10,6,'Aqueduct drop'],[641,-9,24,35,10.6,7,'Halo gap'],
    [842,-17,15,29,8.2,4,'Silver birch'],[1024,1,20,34,10.4,6,'Wind lip']
  ];
  const names=['Blue Hour Bowl','Larch Traverse','Windward Cirque','Ivory Pass','Cloud Shelf','Sun Cup Glade','Silver Moraine'];
  function section(id){
    if(cache.has(id))return cache.get(id);
    const start=id*span,rng=random(Math.imul(id+417,45481)),jumps=[],banks=[];
    let name='';
    if(id>=0){
      name=id<3?['Crown Ridge','Halo Gap','Silver Glade'][id]:names[(id+Math.floor(rng()*5))%names.length];
      if(id<3){
        for(const [s,x,w,run,rise,cut,n] of opening)if(Math.floor(s/span)===id)jumps.push({s,x,w,run,rise,cut,name:n});
      }else{
        for(let i=0;i<2;i++){
          const s=start+(i===0?80:260)+(rng()-.5)*56;
          const x=i===id%2?(rng()-.5)*11:center(s)+(rng()<.5?-1:1)*(12+rng()*8);
          jumps.push({s,x,w:12+rng()*8,run:23+rng()*13,rise:5.6+rng()*5.7,cut:2+rng()*5,name:i?'Powder lip':'Cornice'});
        }
      }
      const side=id===0?1:id%2===0?1:-1,at=id===0?27:start+46+rng()*110;
      banks.push({start:at,end:at+(id===0?126:115+rng()*42),side,
        offset:id===0?8:9+rng()*5,width:id===0?12.5:12+rng()*3.5,h:id===0?7.2:6+rng()*3,phase:rng()*2});
    }
    const entry={name,jumps,banks,forest:.65+rng()*.85};
    cache.set(id,entry);if(cache.size>30)cache.delete(cache.keys().next().value);return entry;
  }
  function bankBase(b,s){
    const t=(s-b.start)/(b.end-b.start);
    return center(s)+b.side*(b.offset+2.6*Math.sin(t*4.2+b.phase));
  }
  function bankAt(x,s){
    const b=section(Math.floor(s/span)).banks[0];if(!b||s<=b.start||s>=b.end)return null;
    const q=b.side*(x-bankBase(b,s))/b.width;
    if(q<=0||q>=1.82)return null;
    const envelope=smooth(b.start,b.start+23,s)*(1-smooth(b.end-32,b.end,s));
    return {side:b.side,q,envelope,pressure:envelope*smooth(.13,.89,q)*(1-smooth(1,1.53,q))};
  }
  function lipCrossed(oldS,s,x){
    const jumps=section(Math.floor(s/span)).jumps;
    return jumps.find(l=>oldS<l.s&&s>=l.s&&Math.abs(x-l.x)<l.w*.85);
  }
  function row(s){
    const band=section(Math.floor(s/span)),bank=band.banks[0];
    const activeBank=bank&&s>bank.start&&s<bank.end?bank:null;
    return {s,c:center(s),base:-.33*s+3.4*Math.sin(s/82)+1.8*Math.cos(s/47),ledge:44+11*Math.sin(s/89),
      fall:74+16*Math.sin(s/98),shoulder:35+19*Math.sin(s/78),jumps:band.jumps,bank:activeBank,
      bankX:activeBank?bankBase(bank,s):0,
      bankH:activeBank?bank.h*smooth(bank.start,bank.start+23,s)*(1-smooth(bank.end-32,bank.end,s)):0};
  }
  function elevation(x,r){
    const s=r.s,dx=x-r.c,flank=Math.abs(dx),lat=smooth(18,80,flank);
    let y=r.base-smooth(r.ledge,r.ledge+82,dx)*r.fall+smooth(26,120,-dx)*r.shoulder+smooth(115,240,-dx)*37;
    y+=(2.3*Math.sin(x/26+s/56)+1.3*Math.cos(x/14-s/45))*(.24+.76*smooth(14,70,flank));
    y+=lat*(5.4*Math.sin(s/47+x/24)+2.8*Math.cos(s/26-x/16));
    y+=(.12+.50*smooth(6,48,flank))*Math.sin(s*.17+x*.26+1.8*Math.sin(x*.07+s*.04));
    for(const lip of r.jumps){
      const d=s-lip.s;if(d < -lip.run || d>53)continue;
      const mask=1-smooth(lip.w*.60,lip.w+4,Math.abs(x-lip.x));
      const ramp=d<0?((d+lip.run)/lip.run)**1.55:1-smooth(0,8,d);
      y+=(lip.rise*ramp-lip.cut*smooth(0,9,d)*(1-smooth(19,53,d)))*mask;
    }
    if(r.bank){
      const q=r.bank.side*(x-r.bankX)/r.bank.width;
      if(q>0&&q<1.82){
        const ridge=q<=1?smooth(0,1,q)**1.38:1-smooth(1,1.82,q);
        y+=r.bankH*ridge;
      }
    }
    return y;
  }
  const height=(x,z)=>elevation(x,row(-z));
  function normal(x,z,out){
    const e=.45,r=row(-z);
    return out.set(elevation(x-e,r)-elevation(x+e,r),2*e,height(x,z-e)-height(x,z+e)).normalize();
  }
  function reserved(x,s){
    const {jumps,banks}=section(Math.floor(s/span));
    if(jumps.some(l=>Math.abs(x-l.x)<l.w+5&&s>l.s-l.run-6&&s<l.s+63))return true;
    return banks.some(b=>s>b.start-7&&s<b.end+10&&b.side*(x-bankBase(b,s))> -4&&b.side*(x-bankBase(b,s))<b.width*1.85+3);
  }
  globalThis.Course={span,center,centerSlope,row,elevation,height,normal,section,bankAt,reserved,zone:s=>section(Math.max(0,Math.floor(s/span))).name,
    lipCrossed,clamp,smooth,random};
})();
