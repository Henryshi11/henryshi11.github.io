
/* Ninth Avenue south frontage, Calgary. Original architectural studies, not
   as-built plans. See City of Calgary's Stephen Avenue walking tour W16,
   skyscrapercenter.com/building/fairmont-palliser-hotel/47258, Vertigo's
   venue directions and Aspen Properties' Tower Centre/Palliser One profiles.
   X east, Y up, Z south. Main entrance faces -Z on each block.
   Street checks (photos consulted, no photo pixels used):
   https://www.travelalberta.com/listings/fairmont-palliser-1110
   https://www.thehotelguru.com/hotel/fairmont-palliser-calgary
   https://signarama.ca/en/locations/ab-calgary-central/our-work/calgary-tower-illuminated-channel-letters */
(()=>{
'use strict';
const T=window.THREE, pi=Math.PI;
const cream=0xe1cfb4, light=0xf2e6cf, stone=0xc3ae91, shadow=0x8e806c,
      iron=0x223f3c, bronze=0xb79955, brass=0xe4c589, slate=0x49545a,
      white=0xffffff, silver=0xb6bfc0, charcoal=0x27323a, red=0xc32830, steel=0x98a7aa;
const regions={plain:[2000,1950,32,32]};
let atlas;
function makeAtlas(){
  if(atlas) return atlas;
  if(typeof document==='undefined') return null;
  const el=document.createElement('canvas');
  el.width=el.height=2048;
  const c=el.getContext('2d');
  let seed=56123;
  const rand=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
  const rect=(col,x,y,w,h)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
  const stroke=(col,x,y,w,h,t=1)=>{c.strokeStyle=col;c.lineWidth=t;c.strokeRect(x,y,w,h)};
  const grad=(x,y,w,h,palette)=>{
    const g=c.createLinearGradient(x,y,x+w*.12,y+h);
    palette.forEach((p,i)=>g.addColorStop(i/(palette.length-1),p));
    rect(g,x,y,w,h);
  };
  const tile=(name,x,y,w,h,fn)=>{
    regions[name]=[x,y,w,h];
    c.save();c.translate(x,y);c.beginPath();c.rect(0,0,w,h);c.clip();
    fn(w,h);c.restore();
  };
  rect('white',0,0,2048,2048);
  for(const [i,name] of ['ashlar','brick'].entries()){
    tile(name,i*512,0,512,512,(w,h)=>{
      const W=i?512/14:128,H=i?512/46:64;
      rect(i?'#988775':'#998e82',0,0,w,h);
      for(let j=0;j<h/H;j++)for(let k=-1;k<w/W;k++){
        const x=(k+j%2/2)*W,y=j*H;
        const v=Math.round((i?183:195)+rand()*(i?27:19));
        rect('rgb('+v+','+(v-16)+','+(v-34)+')',x+1,y+1,W-1.2,H-1.6);
        rect('#fff9e666',x+1,y+1,W,.9);
        rect('#64513e55',x+1,y+H-1.5,W,1);
      }
      for(let k=0;k<26000;k++)rect(rand()<.5?'#503c2512':'#fff0d920',rand()*w,rand()*h,1.5,1.5);
      for(let k=0;k<230;k++){
        const x=rand()*w,y=rand()*h;
        rect('#5a412617',x,y,rand()*4,rand()*29);
        rect('#fff7dc12',x+2,y,rand()*6,rand()*27);
      }
    });
  }
  for(let i=0;i<16;i++){
    tile('win'+i,1024+i%8*128,Math.floor(i/8)*256,128,256,(w,h)=>{
      const top=['#58727e','#6a8995','#698286','#6f8b91'][i%4];
      grad(0,0,w,h,['#1d272c',top,'#43525a','#242d32']);
      for(let k=0;k<5;k++){
        const y=79+rand()*89;
        rect('#24384470',24*k,y,24,h-y);
        for(let u=y+8;u<h;u+=13)rect('#d8cfad40',24*k,u,19,3);
      }
      if(i<9){
        const edge=10+rand()*18;
        for(const x of [8,w-8-edge]) {
          rect('#dcc7a380',x,8,edge,h-17);
          for(let a=1;a<edge;a+=4)rect('#6b5b492f',x+a,8,1,h-17);
        }
        const blind=8+rand()*84;
        rect('#d8cfb988',7,8,w-14,blind);
        for(let y=10;y<blind+6;y+=5)rect('#fff9de4a',7,y,w-14,2);
      }
      if(i<10){
        const cloth=rand()*21+5;
        if(i===4||i===8)grad(8,8,w-16,h-16,['#96836d','#d4c5a3','#7d6e57']);
        for(const u of [8,w-8-cloth]){
          for(let j=0;j<cloth;j+=3)rect(j%2?'#d2cbb584':'#736d6273',u+j,9,3,h-18);
        }
        for(let j=0;j<3;j++)rect('#aecce428',7+j*41,61+rand()*70,36,121);
        rect('#101b2388',0,0,w,h);
        rect('#222222',8,118,w-16,8);rect('#7f796e',8,125,w-16,1.8);
        for(const x of [45,83])rect('#1a2326',x,8,3,111);
        rect('#202428',8,64,w-16,3);
        stroke('#1c1e1f',5,5,w-10,h-10,9);stroke('#515253',11,10,w-22,h-20,3);
      }else{
        stroke('#302e29',3,3,w-6,h-6,8);
        stroke('#b9b29f',8,8,w-16,h-16,4);
      }
      rect('#0f15194f',9,9,w-18,13);
      rect('#0f15194f',8,9,5,h-18);
    });
  }
  const lettering=[
    ['hotel','Fairmont','#1a1a1a','#f6e8ce','italic 103px Georgia'],
    ['palliser','P A L L I S E R','#1a1a1a','#ede8de','49px Arial'],
    ['hawthorn','H A W T H O R N','#172023','#deb784','44px Georgia'],
    ['coffee','STARBUCKS','#124635','#ffffff','bold 52px Arial'],
    ['cgy','CALGARY TOWER','#393a3c','#ee1828','900 98px Arial'],
    ['steak','RUTH’S CHRIS','#902c30','#ffffff','bold 60px Georgia'],
    ['house','S T E A K   H O U S E','#17191a','#f3f1e9','bold 53px Arial'],
    ['west','1 3 1    /    TOWER CENTRE','#323c3e','#f2eee3','bold 30px Arial'],
    ['westside','TOWER CENTRE  /  WEST','#e8dcbd','#244134','bold 36px Arial'],
    ['park','P    PARKADE    →','#285881','#ffffff','bold 42px Arial'],
    ['east','1 1 5    /    TOWER CENTRE','#323c3e','#f2eee3','bold 30px Arial'],
    ['vertigo','VERTIGO','#532b3f','#fff0d8','bold 70px Georgia'],
    ['play','THE PLAYHOUSE   /   THE STUDIO','#ebe8db','#263840','bold 28px Arial'],
    ['one','PALLISER  ONE','#2e383d','#f1f0ec','bold 47px Arial'],
    ['no','1 2 5','#2e383d','#f1f0ec','bold 64px Arial'],
    ['pet','THE PETROPOLITAN','#273638','#ffffff','bold 40px Arial']
  ];
  lettering.forEach(([name,label,bg,fg,font],i)=>{
    tile(name,i%4*512,512+(i>>2)*128,512,128,(w,h)=>{
      rect(bg,0,0,w,h);
      c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';c.font=font;
      if(name==='cgy'){
        c.fillStyle='#57101a';c.fillText(label,w/2+2,h/2+9,w-22);c.fillStyle=fg;
      }
      c.fillText(label,w/2,h/2+4,w-26);
    });
  });
  for(let i=0;i<3;i++){
    tile('lobby'+i,512*i,1024,512,640,(w,h)=>{
      grad(0,0,w,h,['#1b2626','#4d5a57','#675940','#2e2b23','#7b7869']);
      for(let j=0;j<6;j++){
        const x=44+j*85;
        const beam=c.createRadialGradient(x,219,2,x,219,58);
        beam.addColorStop(0,'#ffe6a8d9');beam.addColorStop(1,'#fcaa4c00');
        rect(beam,x-58,161,116,116);rect('#ffdf9f',x-14,215,28,6);
        for(let a=0;a<4;a++)rect('#211b1688',x-33,320+a*23,67,4);
      }
      for(let x=0;x<w;x+=85){
        const height=72+rand()*157;
        rect('#80a0ad3b',x,86,85,height);
        for(let y=80;y<height+80;y+=26)rect('#bdd3d922',x,y,72,4);
      }
      rect('#15252969',0,380,w,76);
      rect('#dae8e33a',0,441,w,8);
      for(let j=0;j<=4;j++) {
        const x=j*w/4;
        rect('#1b2427',x-5,0,10,h);
        rect('#a5a191',x-5,0,2,h);
      }
      [205,295,545].forEach(y=>{
        rect('#172226',0,y,w,8);rect('#958c74',0,y+6,w,2);
      });
      if(i===0){
        // A semicircular fanlight and radiating voussoirs over the lobby.
        for(let k=0;k<15;k++){
          const a=pi+k*pi/15,b=a+pi/15-.006;
          c.fillStyle=k%2?'#c8b294':'#d4c2a6';
          c.beginPath();c.arc(256,256,302,a,b);c.arc(256,256,242,b,a,true);c.closePath();c.fill();
          c.strokeStyle='#47483e';c.lineWidth=3;c.beginPath();c.moveTo(256,256);
          c.lineTo(256+239*Math.cos(a),256+239*Math.sin(a));c.stroke();
        }
      }
      if(i===1)for(const x of [230,282]){
        rect('#dec18a',x-4,342,7,127);
        rect('#f8e6be',x-4,342,2,127);
      }
      stroke('#181f23',4,4,w-8,h-8,12);
    });
  }
  tile('coffeeBlade',1536,1024,160,896,(w,h)=>{
    grad(0,0,w,h,['#00392f','#00513e','#002e24']);
    stroke('#a89a73',6,6,w-12,h-12,3);
    c.fillStyle='#fffcf0';c.textAlign='center';c.textBaseline='middle';
    c.font='bold 86px Arial';
    for(const [j,k] of [...'STARBUCKS'].entries())c.fillText(k,w/2,81+j*92,w-23);
  });
  tile('bladeSteak',1712,1664,188,356,(w,h)=>{
    rect('#121213',0,0,w,h);
    c.textAlign='center';c.textBaseline='middle';c.fillStyle='#fff7db';
    c.font='700 62px Georgia';
    ['S','T','E','A','K'].forEach((ch,j)=>c.fillText(ch,58,51+j*65));
    c.font='700 39px Georgia';
    ['H','O','U','S','E'].forEach((ch,j)=>c.fillText(ch,136,60+j*60));
  });
  tile('grille',1908,1664,128,224,(w,h)=>{
    rect('#141918',0,0,w,h);
    for(let x=4;x<w;x+=10){rect('#433d31',x,0,4,h);rect('#786c4f',x,0,1,h)}
    for(let y=9;y<h;y+=34){rect('#2a2a22',0,y,w,3);rect('#847556',0,y,w,1)}
  });
  tile('railway',0,1928,1504,112,(w,h)=>{
    grad(0,0,w,h,['#232d32','#415154','#1c282d']);
    rect('#bcb99e',0,4,w,3);rect('#bdbba2',0,h-7,w,3);
    c.fillStyle='#fffcdd';c.textAlign='center';c.textBaseline='middle';c.font='bold 76px Georgia';
    c.fillText('C A N A D I A N   P A C I F I C   R A I L W A Y',w/2,h/2+3,w-35);
  });
  tile('pavilion',1712,1024,320,620,(w,h)=>{
    grad(0,0,w,h,['#10212a','#658898','#374d59','#8ba8b0','#283c42']);
    for(let j=0;j<9;j++){
      const y=48+rand()*254;
      rect('#09171752',j*39,y,39,h-y);
      for(let b=y+12;b<h;b+=20)rect('#c8e8e544',j*39,b,34,6);
    }
    for(let x=0;x<=w;x+=w/4)rect('#263539',x-4,0,8,h);
    for(let y=142;y<h;y+=112)rect('#263539',0,y,w,7);
    stroke('#1b292c',5,5,w-10,h-10,9);
  });
  // Original small flag motifs over the Palliser canopy.
  for(const [i,name] of ['canada','alberta','usa'].entries())tile(name,i*512,1664,512,256,(w,h)=>{
    rect(['#f3f0e9','#174a89','#f5f3e6'][i],0,0,w,h);
    if(i===0){
      rect('#cf2634',0,0,128,256);rect('#cf2634',384,0,128,256);
      c.fillStyle='#cf2634';c.beginPath();
      const pts=[[0,-99],[17,-68],[36,-80],[29,-17],[61,-49],[68,-29],[95,-35],
        [88,-7],[100,2],[49,44],[55,61],[4,52],[6,93]];
      [...pts,...pts.slice().reverse().map(([x,y])=>[-x,y])].forEach(([x,y])=>c.lineTo(256+x,128+y));c.fill();
    }else if(i===1){
      rect('#dcb466',202,51,108,145);rect('#e9e2ce',206,55,100,38);rect('#b2242e',249,55,14,38);
      rect('#b2242e',206,66,100,12);rect('#7da3c8',206,93,100,38);rect('#50743e',206,128,100,35);
    }else{
      for(let j=0;j<13;j+=2)rect('#a22739',0,j*h/13,w,h/13);
      rect('#243f68',0,0,220,7*h/13);
      for(let row=0;row<9;row++) for(let col=0;col<6-row%2;col++)rect('white',14+col*36+18*(row%2),7+row*15,4,4);
    }
  });
  atlas=new T.CanvasTexture(el);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=8;
  return atlas;
}
// One small, local detail atlas for the walk-up distance. Coordinates match
// the 2K facade atlas, rendered at half resolution. No network or image data.
let porticoMap;
function porticoTexture(){
  if(porticoMap||typeof document==='undefined')return porticoMap||null;
  const e=document.createElement('canvas');e.width=e.height=1024;
  const c=e.getContext('2d');c.scale(.5,.5);
  let seed=14510;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  function tile(key,x,y,w,h,draw){
    regions[key]=[x,y,w,h];c.save();c.translate(x,y);
    c.beginPath();c.rect(0,0,w,h);c.clip();draw(w,h);c.restore();
  }
  function rect(x,y,w,h,t){c.fillStyle=t;c.fillRect(x,y,w,h)}
  rect(1976,1936,72,96,'white');
  const grad=(w,h,cols)=>{
    const g=c.createLinearGradient(0,0,0,h);
    for(const [u,col] of cols)g.addColorStop(u,col);
    rect(0,0,w,h,g);
  };
  function patina(w,h,streak){
    for(let i=0;i<80;i++){
      const x=random()*w,y=random()*h,r=random()*w*.23;
      const g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,random()<.5?'#774b2524':'#fff6db29');g.addColorStop(1,'#93704400');
      rect(x-r,y-r,2*r,2*r,g);
    }
    for(let i=0;i<w*h/49;i++){
      rect(random()*w,random()*h,1+random()*3,1+random()*3,random()<.45?'#2e1f155c':'#fffffc4c');
    }
    for(let i=0;i<180;i++)rect(random()*w,random()*h,2+random()*8,random()*streak,'#52331a14');
  }
  tile('drum',0,0,1024,1024,(w,h)=>{
    grad(w,h,[[0,'#938578'],[.15,'#ddd5c9'],[.63,'#e7dbc7'],[.97,'#c2ad96'],[1,'#8a7863']]);
    patina(w,h,87);
    for(let i=1;i<6;i++){
      const y=h*i/6;
      rect(0,y,w,2.8,'#64543ba3');rect(0,y+3,w,2,'#fffdebdf');
    }
  });
  tile('riser',1024,0,1024,256,(w,h)=>{
    grad(w,h,[[0,'#473f36'],[.19,'#aea597'],[.41,'#bfb7aa'],[.86,'#a69a87'],[1,'#70685e']]);patina(w,h,44);
  });
  tile('tread',1024,256,1024,256,(w,h)=>{
    grad(w,h,[[0,'#796f62'],[.29,'#c0b8a8'],[.84,'#cec6b7'],[1,'#ddd5c7']]);patina(w,h,18);
    for(let i=0;i<3;i++)rect(0,177+i*9,w,3,'#665c4ca6');
  });
  tile('oak',1024,512,1024,512,(w,h)=>{
    grad(w,h,[[0,'#7f482d'],[.3,'#aa7446'],[.8,'#67472e'],[1,'#392d23']]);
    for(let i=0;i<870;i++)rect(random()*w,0,random()*4,h,random()<.45?'#e4bd6a1f':'#36170c2c');
    for(let i=0;i<8;i++){rect(i*128,0,8,h,'#41291c');rect(i*128+8,0,3,h,'#b89462')}
  });
  tile('soffit',1536,1024,504,896,(w,h)=>{
    grad(w,h,[[0,'#302a25'],[.21,'#493d31'],[.71,'#4b3927'],[1,'#231f1b']]);
    for(let i=0;i<7;i++){
      const x=i*72;
      rect(x,0,3,h,'#161616');rect(x+3,0,1.8,h,'#72604c');
      rect(x+4,0,67,h,random()<.47?'#c7a5790e':'#0e091719');
    }
    for(const x of [65,440]){
      const g=c.createRadialGradient(x,235,2,x,235,200);
      g.addColorStop(0,'#ffd68a91');g.addColorStop(.27,'#f4b36547');g.addColorStop(1,'#ffa04b00');
      rect(x-202,33,404,404,g);
    }
  });
  // Small hanging petunia stems. Cutout faces are used for the petals
  // and leaves, never for an entire basket or a tree.
  for(let n=0;n<6;n++)tile('spray'+n,n%3*512,1024+Math.floor(n/3)*512,512,512,(w,h)=>{
    const oval=(x,y,rx,ry,a,col)=>{
      c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,a,0,2*pi);c.fill();
    };
    const count=n<4?5:0;
    const stems=[];
    for(let i=0;i<11;i++){
      const x=82+random()*346,y=78+random()*286;
      stems.push([x,y]);
      c.strokeStyle='#42542a';c.lineWidth=6;c.beginPath();c.moveTo(256,485);c.quadraticCurveTo(x,315,x,y);c.stroke();
      for(let j=0;j<6;j++){
        const s=j%2?1:-1,k=.05+random()*.79,xx=x+(256-x)*k*k,yy=y+(473-y)*k;
        const g=c.createLinearGradient(xx,yy,xx+52*s,yy-42);
        g.addColorStop(0,'#183516');g.addColorStop(.52,'#657c3a');g.addColorStop(1,'#97a84a');
        oval(xx+s*17,yy-17,18+random()*6,27+random()*17,s*.84,g);
      }
    }
    for(let i=0;i<count;i++){
      const [x,y]=stems[i],v=27+random()*17;
      const g=c.createRadialGradient(x,y,1,x,y,v*1.41);
      g.addColorStop(0,'#501336');g.addColorStop(.52,['#9a246d','#693d9b','#cf526a','#ad588c'][n]);
      g.addColorStop(1,['#ff9ccc','#ddaaff','#ffe1de','#fccee3'][n]);
      for(let k=0;k<5;k++){
        const a=k*2*pi/5;
        oval(x+v*.58*Math.cos(a),y+v*.58*Math.sin(a),v*.83,v*.58,a,g);
      }
      oval(x,y,4,5,0,'#ffdc8e');
    }
  });
  porticoMap=new T.CanvasTexture(e);porticoMap.colorSpace=T.SRGBColorSpace;porticoMap.anisotropy=8;
  return porticoMap;
}
function porticoMaterial(k,map){
  if(k===3){
    const brass=new T.MeshPhongMaterial({vertexColors:true,shininess:92,specular:0xfbe3ae});
    // Small polished details see the warm canopy above them, the cold
    // daylight strip at the street and the paving below. Shift with view.
    brass.onBeforeCompile=shader=>{
      shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 V=normalize(vViewPosition);
        vec3 R=inverseTransformDirection(reflect(-V,normal),viewMatrix);
        float rim=pow(1.-abs(dot(normal,V)),3.);
        float glint=exp(-pow(abs(R.y-.12)*10.,2.))+exp(-pow(abs(R.x+.52)*24.,2.));
        float band=.055+.141*smoothstep(-.11,-.01,-R.y)+.158*smoothstep(.06,.2,-R.z);
        outgoingLight=outgoingLight*.38+diffuseColor.rgb*(band+glint*.91)+vec3(.32,.26,.21)*rim;
        #include <opaque_fragment>`);
    };
    return brass;
  }
  if(k===4)return new T.MeshBasicMaterial({vertexColors:true,color:new T.Color(3.8,3.4,3.05),side:T.DoubleSide});
  if(k===5)return new T.MeshPhongMaterial({vertexColors:true,transparent:true,opacity:.586,depthWrite:false,shininess:116,specular:0xc7d5d8});
  if(k===6)return new T.MeshPhongMaterial({map,vertexColors:true,alphaTest:.36,side:T.DoubleSide,shininess:10,specular:0x11110c});
  return new T.MeshPhongMaterial({map,vertexColors:true,shininess:13,specular:0x28251f});
}
const colorCache=new Map();
const color=h=>{if(!colorCache.has(h)) colorCache.set(h,new T.Color(h));return colorCache.get(h)};
class Frontage {
  constructor(){
    this.group=new T.Group();this.tex=makeAtlas();
    this.batches=Array.from({length:8},()=>({pos:[],uv:[],col:[],idx:[]}));
  }
  layer(kind,fn){
    const previous=this.coat;this.coat=kind;fn();this.coat=previous;
  }
  quad(a,b,c,d,hex,tex='plain',kind=0){
    kind=this.coat??kind;
    const g=this.batches[kind],i=g.pos.length/3;
    const [x,y,w,h]=regions[tex]||regions.plain,t=2048,k=1.65;
    const C=color(hex);
    for(const v of [a,b,c,d]){g.pos.push(...v);g.col.push(C.r,C.g,C.b)}
    g.uv.push((x+k)/t,1-(y+h-k)/t,(x+k)/t,1-(y+k)/t,(x+w-k)/t,1-(y+k)/t,(x+w-k)/t,1-(y+h-k)/t);
    g.idx.push(i,i+1,i+2,i,i+2,i+3);
  }
  // Front faces are wound outward on every side. North faces read right-to-left
  // along world X because the observer is north looking south.
  front(x,y,z,w,h,tex,hex=white,side=0,kind=1){
    const a=[1,0,-1,0][side],b=[0,1,0,-1][side];
    const at=(u,v)=>[x+a*u,y+v,z+b*u];
    this.quad(at(-w/2,-h/2),at(-w/2,h/2),at(w/2,h/2),at(w/2,-h/2),hex,tex,kind);
  }
  sign(x,y,z,w,h,tex){
    // A rotated plane compensates for the reversed world X at the north face.
    const g=this.batches[2],i=g.uv.length;
    this.front(x,y,z,w,h,tex,white,0,2);
    const u0=g.uv[i],u1=g.uv[i+4];
    g.uv[i]=g.uv[i+2]=u1;g.uv[i+4]=g.uv[i+6]=u0;
  }
  box(x,y,z,w,h,d,c,tex='plain'){
    const a=x-w/2,b=x+w/2,u=y-h/2,v=y+h/2,l=z-d/2,r=z+d/2;
    this.front(x,y,l,w,h,tex,c,0,0);this.front(b,y,z,d,h,tex,c,1,0);
    this.front(x,y,r,w,h,tex,c,2,0);this.front(a,y,z,d,h,tex,c,3,0);
    this.quad([a,v,l],[a,v,r],[b,v,r],[b,v,l],c);
    this.quad([a,u,l],[b,u,l],[b,u,r],[a,u,r],c);
  }
  beam(a,b,r,c,n=6,r2=r){
    const start=new T.Vector3(...a),end=new T.Vector3(...b);
    const dir=end.clone().sub(start).normalize();
    const side=new T.Vector3(0,1,0);
    if(Math.abs(dir.y)>.9)side.set(0,0,1);
    side.cross(dir).normalize();
    const up=dir.clone().cross(side);
    const ring=(center,rad)=>Array.from({length:n},(_,j)=>{
      const theta=j*2*pi/n;
      return center.clone().addScaledVector(side,rad*Math.cos(theta)).addScaledVector(up,rad*Math.sin(theta)).toArray();
    });
    const base=ring(start,r),top=ring(end,r2);
    for(let i=0;i<n;i++){
      const j=(i+1)%n;
      this.quad(base[i],base[j],top[j],top[i],c);
    }
  }
  finish(name){
    this.group.name=name;
    this.batches.forEach((b,k)=>{
      if(!b.idx.length)return;
      const g=new T.BufferGeometry();
      for (const [label,values,n] of [['position',b.pos,3],['uv',b.uv,2],['color',b.col,3]])
        g.setAttribute(label,new T.Float32BufferAttribute(values,n));
      g.setIndex(b.idx);g.computeVertexNormals();g.computeBoundingSphere();
      const mat=k>=3?porticoMaterial(k,porticoTexture()):new T.MeshPhongMaterial({map:this.tex,vertexColors:true,shininess:[12,74,16][k],
        specular:[0x12110e,name==='palliser'?0x26313a:0x4c626b,0x171813][k],emissive:[0x080705,0x081315,0x0d0c09][k]});
      if(k===2&&this.tex){mat.emissiveMap=this.tex;mat.emissive.set(0x9c9c9c);mat.side=T.DoubleSide}
      const mesh=new T.Mesh(g,mat);
      mesh.name=['stone and trim','glazing','street signs','Brasswork','Lanterns','Palliser Lobby Glazing','Petunias','Masonry and joinery'][k];
      mesh.castShadow=k===0||k===7;mesh.receiveShadow=k!==2&&k!==4;
      this.group.add(mesh);
    });
    return this.group;
  }
}
function windowBand(m,x,z,w,d,y,cols,rows,{sides=[0,1,2,3],floor=3.85,winH=2.24,modern=false,sills=false,opening=.52}={}){
  for (const side of sides){
    const n=side%2?Math.round(d/(w/cols)):cols;
    const pitch=(side%2?d:w)/n,winW=pitch*(modern ? .88 : opening);
    const dx=[0,1,0,-1][side],dz=[-1,0,1,0][side];
    for(let j=0;j<rows;j++)for(let i=0;i<n;i++){
      const along=(i-(n-1)/2)*pitch;
      const X=x+dx*(w/2+.055)-dz*along,Z=z+dz*(d/2+.055)+dx*along,Y=y+j*floor;
      const idx=((i*71+j*47+i*j*13+side*9)% (modern?6:10))+(modern?10:0);
      m.front(X,Y,Z,winW,winH,'win'+idx,white,side);
      if(sills) {
        const a=winW+.22;
        m.box(X+dx*.05,Y-winH*.5-.06,Z+dz*.05,side%2 ? .32 : a,.15,side%2 ? a : .32,light);
      }
    }
  }
}
// Author a feature facing north and turn just its new vertices onto another
// face. UV orientation, sign lettering and the three shared batches survive.
function turn(m,x,z,angle,build){
  const mark=m.batches.map(b=>b.pos.length),c=Math.cos(angle),s=Math.sin(angle);
  build();
  m.batches.forEach(({pos},i)=>{
    for(let j=mark[i];j<pos.length;j+=3){
      const a=pos[j],b=pos[j+2];
      pos[j]=x+c*a+s*b;
      pos[j+2]=z-s*a+c*b;
    }
  });
}
function arch(m,x,z,y,w,h,hotel) {
  const r=w/2,k=y+h-r, steps=hotel?15:10;
  const p=(angle,radius,q)=>[x+Math.cos(angle)*radius,k+Math.sin(angle)*radius,z-q];
  const inner=r-.11,outer=r+.2;
  m.front(x,y+h*.5,z,w,h,'lobby2');
  for(let j=0;j<steps;j++){
    const a=j*pi/steps,b=(j+1)*pi/steps;
    const upper=[x+r*Math.cos(a),k+r+.27,z-.03];
    const next=[x+r*Math.cos(b),k+r+.27,z-.03];
    m.quad(p(a,r,.03),p(b,r,.03),next,upper,hotel?stone:silver);
    const q=hotel&&j===7 ? .34 : .23;
    const shade=hotel?(j===7?light:j%2?cream:0xd8c4a5):0xc9c6bd;
    m.quad(p(a,inner,q),p(b,inner,q),p(b,outer,q),p(a,outer,q),shade);
    m.quad(p(a,inner,0),p(b,inner,0),p(b,inner,q),p(a,inner,q),shadow);
    m.quad(p(a,outer,q),p(b,outer,q),p(b,outer,0),p(a,outer,0),cream);
  }
  for(const s of [-1,1])m.box(x+s*(r+.05),(y+k)/2,z-.11,.29,k-y,.28,hotel?cream:0xc9c6bd);
  if(!hotel)return;
  const frame=0x232426;
  // Dark inset fascia, pivoting casements and framed transom. Preserve
  // enough room for the flag and restaurant signs in front of the arch.
  m.box(x,k-.329,z-.115,w-.19,.507,.121,0x222426);
  m.box(x,k-.613,z-.146,w-.13,.049,.16,0x9b8866);
  m.box(x,y+.83,z-.134,w-.12,.116,.13,0x262622);
  m.box(x,y+.39,z-.12,w-.132,.769,.136,0x262723,'grille');
  for(const dx of [-.5,0,.5])m.box(x+dx*r,(y+k)/2,z-.083,.064,k-y,.091,frame);
  m.box(x,k,z-.09,w,.142,.153,frame);
  m.box(x,k-.61,z-.074,w,.054,.109,frame);
  for(let i=1;i<8;i++)m.beam([x,k,z-.097],p(i*pi/8,inner,.097),.034,frame,4);
  for(let i=0;i<12;i++)m.beam(p(i*pi/12,r*.42,.121),p((i+1)*pi/12,r*.42,.121),.027,frame,4);
  for(const dx of [-1,1]){
    m.box(x+dx*(r+.05),k-.018,z-.18,.442,.166,.37,light);
    m.box(x+dx*(r+.05),y+.143,z-.169,.407,.27,.357,cream);
    for(let j=1;j<6;j++)m.box(x+dx*(r+.065),y+(k-y)*j/6,z-.235,.32,.033,.058,shadow);
  }
  m.box(x,y+h+.037,z-.179,.426,.432,.404,cream);
  m.box(x,y+h+.181,z-.36,.49,.099,.242,light);
  m.beam([x,y+h-.044,z-.36],[x,y+h-.044,z-.511],.117,stone,8,.092);
  m.box(x,y-.04,z-.2,w+.535,.22,.49,light);
}
// Rusticated blocks align with the arched bays rather than stretching a
// single block pattern across an entire storey.
function stoneBay(m,x,z,width,portal=false) {
  if(portal)m.front(x,5.792,z,width,1.32,'ashlar',white,0,0);
  else m.front(x,3.924,z,width,5.06,'ashlar',white,0,0);
  m.front(x,9.26,z,width,3.83,'ashlar',white,0,0);
  if(!portal){
    m.front(x,.662,z-.275,width,1.23,'ashlar',0xb0aaa1,0,0);
    m.box(x,.316,z-.3,width,.19,.079,0x797166);
    m.box(x,1.14,z-.314,width,.095,.13,0xb9ad9e);
  }
  m.box(x,7.602,z-.135,width,.17,.283,0xd9cbb9);
  m.box(x,11.31,z-.182,width,.104,.363,0x867a69);
  m.box(x,11.44,z-.219,width,.153,.414,0xddd0bd);
  for(let i=0;i<8;i++){
    const b=i===7?.425:i%2?.203:.317;
    m.box(x-width/2,1.725+i*.63,z-.093,b,.593,.192,0xcdbaa0);
  }
}
// Municipal roof 1427231 includes a semi-circular extension across 1 St SW
// to the Palliser. Rebuild only the suspended section trimmed at street level.
// Glazing and signage reference: Grant Metal Products, CPR +15, Calgary.
function railwayPavilion(m){
  const frame=0x273b42,edging=0x85979a,roof=0x3a555f;
  const x=-46.32,z=21.38,R=6.3;
  m.box(-46.4,5.87,23.04,22.9,.69,8.63,frame);
  m.box(-46.4,11.25,23.04,22.9,.42,8.63,roof);
  for(const q of [-1,1])m.box(-46.4,5.576,23+q*3.12,22.86,.225,.427,0x26363b);
  function panel(a,b){
    const cx=(a[0]+b[0])*.5,cz=(a[1]+b[1])*.5;
    const w=Math.hypot(b[0]-a[0],b[1]-a[1]);
    turn(m,cx,cz,Math.atan2(a[1]-b[1],b[0]-a[0]),()=>{
      m.front(0,8.51,0,w,4.99,'pavilion');
      m.box(0,6.152,0,w+.07,.32,.29,edging);
      m.box(0,11.03,0,w+.07,.32,.31,frame);
      m.box(0,9.67,-.047,w,.088,.118,frame);
      m.box(-w*.5,8.55,0,.149,5.25,.261,frame);
      const pt=i=>[Math.cos(pi*i/10)*w*.454,9.64+Math.sin(pi*i/10)*.96,-.117];
      for(let j=0;j<10;j++)m.beam(pt(j),pt(j+1),.049,edging,5);
      const rose=i=>[.261*Math.cos(i*pi/6),10.105+.261*Math.sin(i*pi/6),-.131];
      for(let j=0;j<12;j++)m.beam(rose(j),rose(j+1),.034,edging,4);
      for(const t of [-1,1])m.box(t*w*.452,8,-.117,.089,3.28,.121,edging);
    });
  }
  const point=(a,r=R)=>[x+r*Math.sin(a),z-r*Math.cos(a)];
  const L=point(-1.14),H=point(1.14);
  for(const [a,b] of [[-57.88,L[0]],[H[0],-34.95]]){
    for(let j=0;j<3;j++)panel([a+(b-a)*j/3,L[1]],[a+(b-a)*(j+1)/3,L[1]]);
  }
  for(let i=0;i<7;i++)panel(point(-1.14+i*2.28/7),point(-1.14+(i+1)*2.28/7));
  for(let i=0;i<11;i++)panel([-34.95-i*2.08,27.4],[-34.95-(i+1)*2.08,27.4]);
  for(const [height,radius,side] of [[5.58,R,1],[14.32,.46,-1]]){
    const ring=i=>[x+Math.sin(i*pi/10)*radius,height,z-Math.cos(i*pi/10)*radius];
    for(let i=0;i<20;i+=2)m.quad([x,height,z],ring(i*side),ring((i+1)*side),ring((i+2)*side),frame);
  }
  for(const [lo,hi,r1,r2,col] of [[5.58,6.04,R,R,frame],[11.13,11.94,R+.13,R+.13,frame],
    [11.94,12.12,R+.21,R+.21,edging],[12.12,12.83,R,5.72,roof],[12.83,13.75,5.72,3.89,0x67818a],
    [13.75,14.17,3.89,.88,0x536d78],[14.17,14.32,.94,.46,frame]]){
    m.beam([x,lo,z],[x,hi,z],r1,col,20,r2);
    if(lo>=12)for(let j=0;j<20;j++){
      const a=j*pi/10,A=point(a,r1),B=point(a,r2);
      m.beam([A[0],lo,A[1]],[B[0],hi,B[1]],.065,frame,4);
    }
  }
  // The sign is curved around the drum. Split its atlas coordinates so that
  // it reads continuously across panels when viewed from 9 Avenue.
  for(let i=0;i<16;i++){
    const a=-1.08+i*2.16/16,b=a+2.16/16;
    const A=point(a,6.49),B=point(b,6.49),g=m.batches[2],k=g.uv.length;
    m.quad([A[0],11.215,A[1]],[A[0],11.9,A[1]],[B[0],11.9,B[1]],[B[0],11.215,B[1]],white,'railway',2);
    const l=g.uv[k],r=g.uv[k+4];
    g.uv[k]=g.uv[k+2]=r-(r-l)*i/16;
    g.uv[k+4]=g.uv[k+6]=r-(r-l)*(i+1)/16;
  }
}
function flag(m,x,tex){
  const z=-26.4,y=9.6;
  m.beam([x,y-3.7,z+1.8],[x,y+1.4,z-1.5],.048,bronze);
  const g=m.batches[2], start=g.uv.length, count=10;
  for(let i=0;i<count;i++){
    const p=(n,v)=>[x-2.38*n,y+1.34-1.14*v-.26*n+.08*Math.sin(6*n),z-1.46+.71*v+.19*Math.sin(10*n)];
    const L=i/count,R=(i+1)/count;
    m.quad(p(L,1),p(L,0),p(R,0),p(R,1),white,tex,2);
    const j=start+8*i,a=g.uv[j],b=g.uv[j+4];
    g.uv[j]=g.uv[j+2]=a+(b-a)*L;g.uv[j+4]=g.uv[j+6]=a+(b-a)*R;
  }
}
function crown(m,x,z,w,d,y){
  for(const [off,h,extra,c] of [[.03,.18,.16,shadow],[.2,.16,.52,cream],[.48,.42,.28,stone],[.82,.22,.86,light],[1,.18,1.18,cream],[1.12,.09,1.2,slate]])
    m.box(x,y+off,z,w+extra,h,d+extra,c);
  for(let u=-w/2+.3;u<w/2;u+=.72)m.box(x+u,y+.58,z-d/2-.22,.31,.26,.32,light);
}
function corbels(m,z,w,y){
  const count=Math.floor(w/1.36);
  for(let i=0;i<count;i++){
    const x=w*((i+.5)/count-.5);
    m.box(x,y+.55,z-.287,.299,.361,.381,cream);
    m.box(x,y+.724,z-.356,.417,.118,.396,light);
    m.box(x,y+.31,z-.209,.219,.177,.287,stone);
    m.beam([x,y+.3,z-.21],[x,y+.626,z-.484],.095,0xe7d7bc,5,.129);
  }
}
// Map a separate brick or limestone wall to each room. The four pieces
// around a recess share exactly one tile so mortar lines cross the jambs.
// The recessed glass and real returns are important at grazing angles.
function guestWall(m,span,count,seed,balconies){
  const pitch=span/count;
  let state=(seed+521)*8231>>>0;
  const rand=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296);
  for(let i=0;i<count;i++){
    const X=(i+.5)*pitch-span/2;
    for(let j=0;j<9;j++){
      const tex=(j===0||j===8)?'ashlar':'brick';
      const lo=12.71+4.02*j,hi=lo+4.02,h=lo+1.89;
      const hw=Math.min(.698,pitch*.214),hh=j===8?1.04:1.167;
      const L=X-hw,R=X+hw,B=h-hh,A=h+hh,U=X-pitch/2,V=X+pitch/2;
      const front=-.223,back=-.061;
      const v=Math.round(244+rand()*11);
      const tint=(v<<16)|(v<<8)|v;
      const panel=(l,b,r,a,shadeBottom,shadeTop)=>{
        m.front((l+r)*.5,(b+a)*.5,front,r-l,a-b,tex,tint,0,0);
        const g=m.batches[0],k=g.uv.length-8,q=g.col.length-12;
        const left=g.uv[k],bt=g.uv[k+1],w=g.uv[k+4]-left,d=g.uv[k+3]-bt;
        g.uv[k]=g.uv[k+2]=left+w*(l-U)/pitch;
        g.uv[k+4]=g.uv[k+6]=left+w*(r-U)/pitch;
        g.uv[k+1]=g.uv[k+7]=bt+d*(b-lo)/4.02;
        g.uv[k+3]=g.uv[k+5]=bt+d*(a-lo)/4.02;
        for(let n=0;n<12;n++)g.col[q+n]*=(n<3||n>=9)?shadeBottom:shadeTop;
      };
      const upper=j===8?.49:j===0||j===5?.74:1;
      panel(U,lo,L,hi,1,upper);panel(R,lo,V,hi,1,upper);
      panel(L,lo,R,B,1,.69);panel(L,A,R,hi,1,upper);
      m.quad([L,B,front],[L,A,front],[L,A,back],[L,B,back],0x9c8e7d);
      m.quad([R,B,back],[R,A,back],[R,A,front],[R,B,front],0x9c8e7d);
      m.quad([L,A,front],[L,A,back],[R,A,back],[R,A,front],0x756655);
      m.quad([L,B,back],[L,B,front],[R,B,front],[R,B,back],cream);
      const idx=Math.floor(rand()*10);
      m.front(X,h,back,hw*2,hh*2,'win'+idx,white);
      m.box(X,B-.057,-.217,hw*2+.235,.129,.332,0xd9cbb5);
      if(j===0||j===8||j===5){
        m.box(X,A+.081,-.229,hw*2+.309,.171,.171,cream);
        if(j!==5)for(const s of [-1,1])m.box(X+s*(hw+.06),h,-.232,.13,hh*2+.15,.153,0xd8c8ae);
      }else{
        m.front(X,A+.114,-.236,hw*2+.2,.23,'ashlar',0xfff9ee,0,0);
      }
      if(balconies&&j===5&&(i===0||i===count-1||i===Math.floor(count/2))){
        const width=pitch*.82;
        m.box(X,B-.044,-.513,width,.17,.853,light);
        for(const s of [-1,1]){
          const px=X+s*width*.332;
          m.box(px,B-.254,-.44,.263,.436,.474,cream);
          m.beam([px,B-.63,-.25],[px,B-.17,-.807],.097,stone,6,.14);
          m.box(X+s*width*.48,B+.42,-.576,.06,.843,.06,iron);
          m.box(X+s*width*.48,B+.81,-.576,.065,.073,.687,iron);
        }
        for(const y of [B+.11,B+.7,B+.82])m.box(X,y,-.913,width,.053,.068,0x322f29);
        for(let k=-6;k<=6;k++)m.box(X+k*width*.079,B+.425,-.916,.035,.79,.045,0x302f25);
      }
    }
  }
  for(const [y,t,d,c] of [[16.57,.19,.41,cream],[32.33,.09,.36,shadow],[32.48,.176,.46,cream],
    [36.69,.17,.39,shadow],[36.84,.13,.52,light],[44.78,.3,.47,cream],[48.73,.24,.5,stone]])
    m.box(0,y,-d*.54,span+.06,t,d,c);
  for(const s of [-1,1]){
    m.box(s*(span*.5-.18),30.78,-.16,.464,36.19,.345,stone);
    for(let k=0;k<22;k++){
      const width=k%2?.44:.706;
      m.box(s*(span*.5-width*.5+.086),17.1+1.221*k,-.257,width,.554,.235,0xdac8ae);
    }
  }
}
function hotelLamp(m,x,z){
  const dark=0x252421;
  const post=(lo,hi,r,s,col=dark)=>m.beam([x,lo,z],[x,hi,z],r,col,10,s);
  post(.06,.19,.237,.234);post(.19,.85,.195,.15);post(.85,1.07,.164,.1);
  post(1.07,3.05,.084,.068);post(3.05,3.26,.111,.255);
  m.layer(4,()=>{
    post(3.21,3.57,.2,.304,0xffe2a1);post(3.57,3.67,.304,.174,0xffd08e);
  });
  post(3.67,3.79,.165,.035);
  post(3.56,3.607,.325,.29);post(3.651,3.684,.206,.172);
  for(const [h,r] of [[.22,.206],[.82,.168],[1.06,.125],[2.86,.093],[3.12,.19]])post(h,h+.045,r,r*.97,0x5b5137);
  for(let k=0;k<10;k++){
    const a=k*pi/5;
    m.beam([x+.215*Math.cos(a),3.24,z+.215*Math.sin(a)],[x+.31*Math.cos(a),3.58,z+.31*Math.sin(a)],.012,dark,5);
  }
  for(const s of [-1,1]){
    const u=x+s*.478;
    m.beam([x,2.81,z],[u,2.81,z],.032,dark);
    m.beam([x,2.41,z],[u,2.81,z],.023,dark);
    m.beam([u,2.105,z],[u,2.21,z],.131,dark,14,.238);
    m.beam([u,2.21,z],[u,2.41,z],.238,dark,14,.305);
    m.beam([u,2.36,z],[u,2.405,z],.319,0x483829,14,.321);
    for(const t of [-1,1])m.beam([u,2.81,z],[u+.246*t,2.391,z],.009,dark,4);
    let seed=s+10+(x<0?31:84);
    const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
    m.layer(6,()=>{
      for(let n=0;n<108;n++){
        const a=n*2.4,C=Math.cos(a),S=Math.sin(a),p=n%3;
        const r=.166+p*.082+rand()*.052,w=.105+rand()*.103;
        const h=.205+rand()*.173,lean=.06+rand()*.116,up=p===2?-1:1;
        const y=2.357+rand()*.104,twist=(rand()-.5)*.074;
        const pt=(t,k)=>[u+C*(r+lean*k)+S*t*w,y+up*k*h+t*twist,z+S*(r+lean*k)-C*t*w];
        m.quad(pt(-1,0),pt(-1,1),pt(1,1),pt(1,0),p?white:0xc2c79e,
          'spray'+(rand()<.44?Math.floor(rand()*4):4+Math.floor(rand()*2)));
      }
    });
  }
}
// Hand-built entrance study. The hall behind the glass supplies parallax
// and warm depth only, not a measured or navigable interior.
function vestibule(m){
  const burnish=0xb18554,moulding=0x71492e;
  m.box(0,.406,-19.112,13.962,.89,10.239,0x494137);
  m.box(0,5.057,-19.05,13.97,.26,10.1,0x8c7355);
  m.layer(7,()=>{
    for(let i=0;i<14;i++)for(let j=0;j<10;j++){
      const w=.994,px=-6.956+i*w,pz=-24.114+j;
      const tint=(i+j)%2?0xc2ac88:0x96816b;
      m.quad([px,.873,pz],[px,.873,pz+.994],[px+w-.007,.873,pz+.994],[px+w-.007,.873,pz],tint,'drum');
    }
    for(const s of [-1,1])m.box(s*6.87,2.89,-19.11,.184,4.13,10.16,0xdac6a8,'oak');
    m.front(0,2.902,-14.11,13.886,4.06,'oak',0xcdb390);
    for(const x of [-4.65,0,4.65]){
      m.box(x,.889,-19.65,2.34,.022,7.49,0x65251c);
      m.box(x,2.31,-14.23,2.62,2.92,.24,0x664830,'oak');
      for(const s of [-1,1]){
        m.box(x+s*.627,2.3,-14.402,1.209,2.75,.132,0xb59c78,'oak');
        m.box(x+s*.613,2.69,-14.49,.938,1.465,.06,0x755740,'oak');
        m.box(x+s*.613,1.45,-14.49,.938,.737,.06,0x73513b,'oak');
      }
    }
  });
  for(const x of [-4.65,0,4.65]){
    for(const s of [-1,1]){
      m.box(x+s*1.064,.906,-19.65,.044,.008,7.48,0xb5955e);
      m.box(x+s*.13,2.11,-14.55,.054,.482,.134,bronze);
    }
    for(const z of [-17.81,-22.05]){
      // Warm pool on the coffer, brass chain and fluted chandelier.
      m.box(x,4.87,z,3.892,.139,3.53,0xceb18d);
      m.beam([x,4.86,z],[x,4.286,z],.026,bronze);
      m.beam([x,4.287,z],[x,4.22,z],.102,0xa97c44,12,.364);
      m.layer(4,()=>{
        m.beam([x,4.22,z],[x,4.05,z],.363,0xf9ba6a,12,.191);
        m.beam([x,4.05,z],[x,3.994,z],.191,0xffe9a5,12,.013);
      });
      for(let j=0;j<6;j++){
        const a=j*pi/3,u=x+.463*Math.cos(a),w=z+.463*Math.sin(a);
        m.beam([x,4.075,z],[u,4.13,w],.017,bronze,4);
        m.layer(4,()=>m.beam([u,4.121,w],[u,4.3,w],.079,0xffd891,8,.051));
      }
    }
  }
  for(const x of [-6.49,-2.33,2.33,6.49]){
    m.box(x,2.96,-14.73,.25,2.286,.27,0xb49468);
    m.layer(4,()=>m.front(x,2.97,-14.889,.17,1.81,'plain',0xffc475));
    for(const z of [-21.14,-16.92]){
      m.layer(7,()=>m.box(x,2.83,z,.488,4.02,.492,0xdfc297,'oak'));
      for(const h of [1.02,4.531,4.702])m.box(x,h,z,.664,.158,.688,moulding);
      m.box(x,2.897,z-.34,.284,.749,.193,moulding);
      m.layer(4,()=>m.beam([x,2.677,z-.451],[x,3.134,z-.451],.131,0xffd482,8,.101));
    }
    m.box(x,4.747,-19.103,.32,.345,10.15,0x735539);
  }
  for(const z of [-16.92,-21.14,-23.71]){
    m.box(0,4.694,z,13.87,.31,.341,0x735539);
    m.box(0,4.523,z,13.87,.048,.389,0xc2a780);
  }
  // Bronze-framed paired glass doors, with projecting returned handles
  // and a shallow threshold under a separate three-light transom.
  for(const x of [-4.66,0,4.66]){
    m.layer(5,()=>m.front(x,2.922,-24.245,3.944,4.058,'plain',0x638092));
    m.layer(3,()=>{
      for(const [y,h,tint] of [[.89,.064,0x9e815b],[1.047,.263,burnish],[3.731,.081,moulding],
        [3.83,.152,burnish],[3.943,.071,0xe2bb82],[4.743,.094,moulding],[4.839,.13,burnish]]){
        m.box(x,y,-24.29,3.988,h,.128,tint);
      }
      for(const s of [-1,1]){
        for(const off of [.043,1.023,1.922]){
          m.box(x+s*off,2.42,-24.285,.078,2.96,.112,burnish);
          m.box(x+s*off,2.42,-24.352,.031,2.96,.021,0xcba978);
        }
        for(const off of [.521,1.47])m.box(x+s*off,4.364,-24.299,.041,.89,.086,bronze);
        const u=x+s*.165;
        for(const h of [1.708,2.716]){
          m.beam([u,h,-24.25],[u,h,-24.451],.028,brass,10);
          m.beam([u,h,-24.26],[u,h,-24.298],.062,burnish,12);
        }
        m.beam([u,1.662,-24.451],[u,2.763,-24.451],.034,brass,12);
        for(const h of [1.66,2.745])m.beam([u,h,-24.45],[u,h+.024,-24.45],.038,0x765733,12);
        m.box(x+s*.738,3.644,-24.35,.469,.129,.158,0x7d603c);
      }
    });
  }
}
function stair(m){
  for(let i=0;i<4;i++){
    const y=.315+i*.19,z=-26.525+i*.34,end=i<3?z+.34:-24.17;
    const span=13.4-i*.33,d=end-z;
    m.box(0,y-.114,(z+end)*.5,span,.201,d,0x625e54);
    for(let j=0;j<11;j++){
      const w=span/11-.011,x=(j-5)*span/11,l=x-w/2,r=x+w/2;
      const v=241+(i*7+j*17)%15,tint=(v<<16)|(v<<8)|v;
      m.layer(7,()=>{
        m.front(x,y-.102,z-.003,w,.18,'riser',tint);
        m.quad([l,y,z-.019],[l,y,end],[r,y,end],[r,y,z-.019],tint,'tread');
      });
      m.box(x,y-.025,z-.008,w,.035,.037,0xcabfac);
      m.box(x,y-.051,z-.007,w,.013,.022,0x685e50);
    }
  }
}
function hotel(m){
  porticoTexture();
  // Two public floors fill the site. Above them three projecting guest-room
  // wings and a rear connecting bar surround two open light courts.
  // The middle three openings are physically cut through the masonry.
  // Columns conceal the return, leaving the full vestibule visible.
  m.box(0,8.78,0,70.8,7.32,48,white,'ashlar');
  m.box(0,2.56,5,70.8,5.12,38,white,'ashlar');
  for(const s of [-1,1]){
    m.box(s*21.19,2.56,-19,28.42,5.12,10,white,'ashlar');
    m.box(s*21.328,.63,0,28.695,1.26,48.55,shadow);
    m.box(s*21.247,1.3,0,28.506,.25,48.2,cream);
  }
  for(const [y,h,dx,c] of [[6.55,.23,.4,shadow],[6.82,.36,.64,light],[7.2,.28,.46,stone],[11.1,.45,.44,cream]])
    m.box(0,y,0,70.8+dx,h,48+dx,c);
  for(let i=-7;i<=7;i++){
    const x=4.66*i;
    stoneBay(m,x,-24.027,4.66,Math.abs(i)<=1);
    if(Math.abs(i)>1){
      arch(m,x,-24.1,1.42,3.01,4.9,true);
      if(Math.abs(i)===2||Math.abs(i)===3)m.sign(x,4.482,-24.304,2.61,.419,'hawthorn');
    }
    m.front(x,9.22,-24.1,1.92,2.63,'win'+(i+11)%9);
    m.box(x,7.85,-24.25,2.34,.25,.5,cream);
    m.box(x,10.67,-24.25,2.46,.23,.51,light);
  }
  for(const x of [-34.6,-21,21,34.6])
    m.box(x,9.23,-24.3,.51,3.6,.52,cream);
  turn(m,0,0,pi/2,()=>{
    for(let i=-5;i<=5;i++){
      const x=i*4.34;
      stoneBay(m,x,-35.433,4.34);
      arch(m,x,-35.504,1.42,2.916,4.9,true);
      if(i===5)m.sign(x,4.53,-35.715,2.49,.42,'coffee');
      m.front(x,9.22,-35.495,1.84,2.65,'win'+(i+13)%9);
      m.box(x,7.85,-35.57,2.251,.235,.4,cream);
      m.box(x,10.67,-35.57,2.32,.22,.459,light);
    }
    corbels(m,-35.4,48,11.45);
  });
  corbels(m,-24,70.8,11.45);
  windowBand(m,0,0,70.8,48,3.9,17,1,{sides:[1],winH:4.42,modern:true});
  windowBand(m,0,0,70.8,48,9.2,17,1,{sides:[1],winH:2.64,sills:true,opening:.416});
  windowBand(m,0,0,70.8,48,3.9,17,2,{sides:[2],winH:3.2,floor:5});
  crown(m,0,0,70.8,48,11.45);
  m.box(0,12.7,0,70.7,.2,47.9,slate);
  const wing=(x,z,w,d,n,sides,front)=>{
    m.box(x,31.2,z,w,37.1,d,white,'brick');
    m.box(x,14.37,z,w+.07,3.36,d+.07,white,'ashlar');
    m.box(x,16.42,z,w+.44,.34,d+.44,cream);
    m.box(x,36.76,z,w+.34,.33,d+.34,light);
    m.box(x,44.67,z,w+.36,.37,d+.36,cream);
    m.box(x,46.83,z,w+.07,3.9,d+.07,white,'ashlar');
    const exposed=sides.filter(s=>s===0||(s===3&&x<=-27)||(s===1&&x>=27)||(!front&&s!==2));
    const inner=sides.filter(s=>!exposed.includes(s));
    windowBand(m,x,z,w,d,14.46,n,9,{floor:4.03,sides:inner,sills:false,winH:2.43,opening:.416});
    for(const side of exposed){
      const span=side?d:w,cols=side?Math.round(d/3.07):n;
      const dx=[0,1,0,-1][side],dz=[-1,0,1,0][side];
      turn(m,x+dx*w/2,z+dz*d/2,-side*pi/2,()=>guestWall(m,span,cols,Math.round(7*x+z*3+side),front));
    }
    crown(m,x,z,w,d,48.85);
    m.box(x,50.04,z,w-.7,.14,d-.7,slate);
  };
  wing(0,15.6,70.25,16.3,22,[2,1,3],false);
  for(const x of [-27.715,0,27.715]){
    const center=x===0;
    const z=center?-8.29:-7.91,w=center?19.5:14.82,d=center?31.55:30.8;
    wing(x,z,w,d,center?7:5,[0,1,3],true);
    turn(m,x,z,0,()=>corbels(m,-d/2,w,48.85));
  }
  turn(m,0,.24,pi/2,()=>corbels(m,-35.125,46.87,48.85));
  m.box(0,53,13.5,35,5.9,15.4,white,'ashlar');
  windowBand(m,0,13.5,35,15.4,53,10,1,{winH:3.1,sills:true});
  crown(m,0,13.5,35,15.4,55.77);
  m.box(0,58.4,14,13.1,2.94,8.4,stone);m.box(0,59.92,14,13.4,.16,8.6,light);
  for(const x of [-26,26]){
    m.box(x,51.21,12,7.2,2.3,8.8,stone);
    m.box(x,52.41,12,7.3,.24,9.1,slate);
  }
  // Recessed glazed doors, stone Ionic columns, a projecting cast-metal
  // marquee, pendants and a curved entrance stair.
  vestibule(m);stair(m);
  for(const x of [-7,-2.33,2.33,7]){
    // Preserve horizontal drum joints and grime in world-sized UVs.
    // Cast shadow and weathering darken the feet under the torus moulding.
    const col=Math.abs(x)>3?0xe2cabb:0xf8f3df;
    m.layer(7,()=>{
      m.box(x,1.05,-24.52,1.04,1,.96,col,'drum');
      const count=40,g=m.batches[7];
      const start=g.uv.length;
      m.beam([x,1.819,-24.55],[x,6.42,-24.55],.429,col,count,.36);
      for(let j=0;j<count;j++){
        const k=start+j*8,a=g.uv[k],b=g.uv[k+4],lo=g.uv[k+1],hi=g.uv[k+3];
        const beg=(j/count+x*.191+2)%1;
        const u=a+(b-a)*Math.min(beg,1-1/count),v=u+(b-a)/count;
        g.uv.splice(k,8,u,lo,v,lo,v,hi,u,hi);
      }
    });
    for(const [lo,hi,r,s,c] of [[1.55,1.62,.526,.506,0x988775],[1.62,1.66,.485,.52,light],
      [1.66,1.718,.52,.478,cream],[1.718,1.743,.478,.441,shadow],[1.743,1.826,.455,.472,cream],
      [1.826,1.871,.472,.433,light],[1.871,1.89,.433,.43,shadow]])
      m.beam([x,lo,-24.55],[x,hi,-24.55],r,c,32,s);
    for(const [y,w] of [[.931,1.12],[1.526,1.077],[6,.9],[6.21,1.06],[6.43,1.23]])
      m.box(x,y,-24.54,w,.126,w,0xcbbaa3);
    for(const s of [-1,1])m.beam([x+s*.4,6.12,-24.83],[x+s*.4,6.12,-25.19],.165,cream,9);
  }
  m.box(0,4.93,-26.97,14.98,.15,5.67,0x1f2423);
  m.layer(7,()=>{
    for(const x of [-5.5,-2.75,0,2.75,5.5]){
      const l=x-1.37,r=x+1.37,h=4.848;
      m.quad([l,h,-24.21],[l,h,-29.674],[r,h,-29.674],[r,h,-24.21],0xede1ca,'soffit');
    }
  });
  m.box(0,5.04,-26.98,14.77,.1,5.49,0x698b7c);
  m.box(0,5,-29.81,15.02,.81,.15,0x1f2021);
  for(const s of [-1,1]){
    m.box(s*7.44,5,-27,.15,.81,5.68,0x1f2021);
    for(const y of [4.62,5.32])m.box(s*7.51,y,-27,.09,.065,5.81,bronze);
    for(let i=0;i<9;i++){
      const z=-29.5+i*.61;
      m.box(s*7.53,4.98,z,.073,.624,.041,bronze);
      m.beam([s*7.54,4.91,z],[s*7.54,5.27,z+.245],.022,bronze,4);
      m.beam([s*7.54,4.91,z],[s*7.54,5.27,z-.245],.022,bronze,4);
    }
    // Cast-iron finials and scrolls along the canopy ridge.
    for(let i=0;i<12;i++){
      const x=s*(.61*i+.1);
      m.beam([x,5.36,-29.8],[x,5.8,-29.8],.045,0x1e2423,5,.017);
      const loop=k=>[x+.283*s*(1-Math.cos(k*pi/6)),5.41+.246*Math.sin(k*pi/6),-29.8];
      for(let k=0;k<6;k++)m.beam(loop(k),loop(k+1),.026,0x242523,4);
      m.beam([x,5.76,-29.8],[x,5.846,-29.8],.052,brass,5,.017);
    }
    m.layer(3,()=>{
      for(const x of [2.37,6.31]){
        const u=s*x;
        m.beam([u,.14,-26.58],[u,1.115,-26.58],.033,bronze,12);
        m.beam([u,.76,-25.1],[u,1.766,-25.1],.033,bronze,12);
        m.beam([u,1.103,-26.6],[u,1.765,-25.084],.042,brass,12);
        for(const [z,y] of [[-26.58,.178],[-25.1,.885]]){
          m.beam([u,y,z],[u,y+.031,z],.088,0x7e6845,14,.072);
          m.beam([u,y+.031,z],[u,y+.098,z],.054,bronze,12,.033);
        }
      }
    });
    hotelLamp(m,s*6.54,-27.021);
  }
  for(const y of [4.62,5.32]){
    m.layer(3,()=>m.box(0,y,-29.9,15.07,.073,.12,bronze));
    m.box(0,y+.056,-29.929,15.07,.022,.061,0x322923);
  }
  for(let i=0;i<4;i++)m.box(0,4.837,-25.45-i*1.26,14.82,.085,.098,0x3e3a2f);
  for(let x=-7.3;x<=7.4;x+=.72) {
    m.box(x,5.13,-27,.054,.12,5.56,iron);
    if(Math.abs(x)>2)for(const side of [-1,1])m.beam([x,4.67,-29.92],[x+side*.31,5.27,-29.92],.022,bronze,4);
  }
  for (const x of [-6.66,-4.34,4.34,6.66]){
    m.beam([x,5.34,-29.4],[x,8.05,-24.2],.044,iron);
    m.beam([x,4.843,-28.3],[x,4.792,-28.3],.174,0x796039,12,.134);
    m.beam([x,4.792,-28.3],[x,4.757,-28.3],.133,0x483723,12,.062);
    m.beam([x,4.87,-28.3],[x,4.42,-28.3],.057,bronze);
    m.layer(4,()=>m.beam([x,4.42,-28.3],[x,4.07,-28.3],.18,0xffe4b3,8,.12));
    m.beam([x,4.409,-28.3],[x,4.458,-28.3],.201,0x332d26,8,.134);
    m.beam([x,4.095,-28.3],[x,4.01,-28.3],.134,bronze,8,.041);
    for(let j=0;j<8;j++){
      const a=j*pi/4;
      m.beam([x+.181*Math.cos(a),4.418,-28.3+.181*Math.sin(a)],[x+.122*Math.cos(a),4.068,-28.3+.122*Math.sin(a)],.012,0x463b2d,4);
    }
  }
  m.box(0,4.759,-29.94,3.46,1.02,.12,0x141615);
  m.sign(0,4.92,-30.014,3.36,.692,'hotel');
  m.sign(0,4.42,-30.015,3.1,.302,'palliser');
  for(const [x,name] of [[-5,'usa'],[.9,'canada'],[6.4,'alberta']])flag(m,x,name);
  // A projecting vertical sign at the northwest corner is visible along
  // both 9 Avenue and 1 Street. Keep the arches behind it unobstructed.
  turn(m,-35.4,-24,pi*.25,()=>{
    for(const h of [3.56,6.016])m.box(0,h,-.51,.126,.13,1.65,iron);
    m.box(0,4.922,-1.191,1.078,4.523,.292,0x0b2823);
    m.sign(0,4.922,-1.355,1.017,4.451,'coffeeBlade');
  });
  railwayPavilion(m);
  for(const x of [-8.28,8.28]){
    // Tapered cast planter with dense, individually angled cedar sprays.
    const z=-25.6;
    m.beam([x,.13,z],[x,.21,z],.383,0x3e4743,16,.392);
    m.beam([x,.21,z],[x,.91,z],.37,0x26312f,16,.503);
    m.beam([x,.91,z],[x,.977,z],.538,0x42433b,16,.543);
    m.beam([x,.971,z],[x,1.062,z],.532,0x1c2118,16,.43);
    m.beam([x,1.06,z],[x,2.816,z],.409,0x22311c,14,.031);
    let seed=x>0?365:173;
    const random=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
    for(let j=0;j<390;j++){
      const u=1-Math.sqrt(random()),a=j*2.3998;
      const r=(.428+random()*.109)*(1-u)+.04;
      const c=Math.cos(a),s=Math.sin(a),y=.999+u*1.765;
      const w=.062+random()*.056,h=.142+random()*.137;
      const pt=(t,b,v)=>[x+c*(r+b)+s*t,y+v,z+s*(r+b)-c*t];
      const tint=[0x314723,0x4d632e,0x4e682e,0x5d773e,0x668048,0x2d4021][Math.floor(random()*6)];
      m.quad(pt(-w,-.037,0),pt(w,-.03,.012),pt(.012,.042,h),pt(-w*.41,.031,h*.7),tint);
    }
  }
}
function towerEntry(m) {
  // Deliberately attach to the existing tower rather than creating a second
  // shaft. The former small lobby is inside this larger, glazed base.
  m.box(0,6.8,1.85,37.82,13.6,53.68,0x31434a);
  for(let i=0;i<16;i++){
    const x=(i-7.5)*2.34;
    m.front(x,9.57,-25.045,2.3,8.26,'win'+(10+i%6),0xe0f4ff);
    m.box(x-1.17,9.5,-25.14,.085,8.27,.24,0x89979a);
    m.front(x,2.86,-25.06,2.3,5.32,Math.abs(x)<7?'lobby1':'lobby2');
    m.box(x-1.17,2.88,-25.13,.14,5.4,.26,0x455259);
    if (Math.abs(x)<6.6) m.box(x,2.57,-25.2,.074,4.67,.24,steel);
  }
  for(const y of [5.24,8.27,11.06,13.65])m.box(0,y,-25.23,37.76,.17,.42,slate);
  m.box(0,13.89,1.79,37.94,.38,53.79,silver);
  m.box(0,14.13,1.79,37.32,.16,53.1,slate);
  for(const z of [-24.92,28.55])m.box(0,14.28,z,37.97,.44,.36,silver);
  for(const x of [-18.71,18.71])m.box(x,14.28,1.79,.42,.44,53.15,silver);
  // Low steel canopy on the west half of the entrance and polished
  // cylindrical revolving-door enclosure. The red letters sit on gray.
  const u=-2.76;
  m.box(u,4.18,-26.29,15.88,.32,3.34,0x545758);
  m.box(u,4.82,-27.87,15.95,1.47,.3,0x373a3c);
  m.sign(u,4.83,-28.04,15.71,1.38,'cgy');
  for(const s of [-1,1]){
    m.box(u+s*7.62,2.13,-27.5,.16,4.26,.19,silver);
    m.box(u+s*7.89,4.82,-26.42,.15,1.47,3.17,0x373a3c);
    m.box(u+s*2.79,1.88,-25.49,.095,3.61,.29,silver);
    m.box(u+s*3.31,1.32,-25.48,.043,1.09,.29,0xd1d9da);
  }
  for(const x of [-6,-3,0,3,6]) m.box(u+x,4,-26.75,1.62,.073,.24,0xffedcd);
  for(let j=0;j<10;j++){
    const a=(j-5)*pi/10,b=a+pi/10;
    const X=t=>u+2.09*Math.sin(t),Z=t=>-25.1-2.09*Math.cos(t);
    turn(m,(X(a)+X(b))*.5,(Z(a)+Z(b))*.5,-(a+b)*.5,()=>{
      m.front(0,1.58,0,.659,3.15,'lobby2',0xb3ccde);
      for(const y of [.26,2.97])m.box(0,y,-.033,.682,.137,.132,silver);
      m.box(0,3.54,-.022,.69,1.045,.21,0xabb2af);
      m.box(-.324,1.6,-.038,.064,2.75,.099,0xa5aeaf);
    });
  }
  m.box(-13.89,5.98,-25.43,6.13,1.3,.32,charcoal);
  m.sign(-13.89,6.25,-25.61,6.04,.727,'steak');
  m.sign(-13.89,5.62,-25.61,6.04,.485,'house');
  // The projecting double-sided steakhouse blade is easy to identify
  // while approaching along 9 Ave. Both sides have independent lettering.
  for(const y of [6.3,9.15])m.box(-10.88,y,-26.37,.19,.14,2.81,charcoal);
  m.box(-10.88,7.67,-27.09,.36,4.16,1.92,0x1f2022);
  for(const s of [-1,1])turn(m,-10.88,-27.09,s*pi/2,()=>{
    m.sign(0,9.23,-.198,1.86,.8,'steak');
    m.sign(0,7.21,-.198,1.86,3.19,'bladeSteak');
  });
  for(const s of [-1,1])windowBand(m,0,1.85,37.82,53.68,3.42,13,3,{sides:[s<0?3:1],modern:true,floor:4.13,winH:3.66});
  windowBand(m,0,1.85,37.82,53.68,3.42,13,3,{sides:[2],modern:true,floor:4.13,winH:3.66});
}
function roofUnit(m,x,y,z){
  m.box(x,y+.19,z,8.2,.38,4.16,charcoal);
  m.box(x,y+.46,z,8.08,.21,4.03,steel);
  for(const u of [-2.62,0,2.62]){
    const ring=(j,r,h)=>[x+u+r*Math.cos(j*pi/8),y+h,z+r*Math.sin(j*pi/8)];
    for(let k=0;k<16;k++) {
      m.quad(ring(k,1.15,.58),ring(k,.21,.58),ring(k+1,.21,.58),ring(k+1,1.15,.58),charcoal);
      m.quad(ring(k,1.15,.58),ring(k,1.06,.64),ring(k+1,1.06,.64),ring(k+1,1.15,.58),silver);
    }
    for(let i=0;i<4;i++)m.beam(ring(2*i,.99,.63),ring(2*i+8,.99,.63),.052,steel,4);
  }
}
function centre(m,east) {
  const width=east?70:36, n=east?12:6, top=east?17.5:15.5;
  const w=width-.45,step=w/n,lip=0xc3bdb1;
  m.box(0,(top-1.3)/2,.66,w,top-1.3,58.4,0x8f7663);
  m.box(0,2.65,.66,w,5.3,58.5,slate);
  windowBand(m,0,.66,w,58.4,6.97,n*2,3,{sides:[1,2,3],modern:true,floor:(top-6.9)/3,winH:2.24});
  const pitch=(top-6.4)/3;
  for(let i=0;i<n;i++){
    const x=step*(i-(n-1)/2);
    arch(m,x,-28.73,.31,step-1.09,4.78,false);
    for(let j=0;j<3;j++){
      const y=5.5+j*pitch;
      m.box(x,y+.29,-28.76,step-.27,.76,.52,0x927562);
      for(let k=0;k<3;k++) {
        const pane=(step-.6)/3;
        m.front(x+(k-1)*pane,y+pitch*.5+.36,-28.78,pane-.055,pitch-.79,
          'win'+(10+(i*5+k*4+j)%6),0xd5dfe2);
      }
    }
    for(const x0 of i===0?[x-step/2+.11,x+step/2]:[x+step/2-.11]){
      m.box(x0,top/2-.32,-29.01,.37,top-.65,1.18,lip);
      m.box(x0,top/2-.32,-29.6,.165,top-.65,.08,cream);
      m.box(x0,1.07,-29.21,.69,1.92,.98,shadow);
    }
  }
  m.box(0,top-.87,.52,w+.32,.48,58.86,lip);
  m.box(0,top-.54,.53,w,.22,58.72,slate);
  for(const z of [-28.93,29.82])m.box(0,top-.36,z,w,.72,.26,lip);
  for(const x of [-w/2+.16,w/2-.16])m.box(x,top-.36,.52,.3,.72,58.43,lip);
  if (east){
    m.box(-16.95,4.89,-29.51,18.1,2.84,.56,0x574146);
    m.sign(-16.95,5.48,-29.807,17.93,1.57,'vertigo');
    m.sign(-16.95,4.14,-29.807,17.93,1.02,'play');
    m.sign(14.54,4.45,-29.6,10.58,1.11,'east');
    m.box(14.54,4.44,-29.43,10.7,1.23,.3,charcoal);
  }else{
    for(const [x,text,w] of [[-11.81,'westside',8.68],[-.04,'west',10.68],[11.84,'pet',9.41]]){
      m.box(x,4.2,-29.37,w+.1,.91,.8,charcoal);
      m.sign(x,4.2,-29.79,w,.89,text);
    }
    m.box(-15.58,6.95,-29.24,4,.98,.76,slate);
    m.sign(-15.58,6.94,-29.66,3.96,.94,'park');
  }
  // Mechanical trays are lowered into the roof screen.
  for (const x of east?[-21,-10,15]:[-9,4]) {
    m.box(x,top-.42,8,8.9,.26,14.8,0x757e81);
    for(const z of [3.7,12.3])roofUnit(m,x,top-.64,z);
  }
}
function palliserOne(m){
  const w=43.9,d=35.4,z=4.4,step=3.88,shade=[0xc0c6c8,0x8e9b9e,0xaab4b9,0x65787e];
  m.box(0,6.6,1.01,53.53,13.2,57.53,slate);
  windowBand(m,0,1.01,53.53,57.53,2.47,18,3,{floor:4.34,modern:true,winH:3.99});
  m.box(0,13.25,1.01,53.9,.55,57.96,steel);
  m.box(0,13.56,1.01,53.29,.13,57.38,charcoal);
  for(let i=-8;i<=8;i++)m.box(i*3.09,6.74,-27.97,.22,13.48,.6,silver);
  m.box(0,4.93,-28.8,16.8,.32,2.25,slate);
  m.box(0,5.47,-29.8,16.8,1.22,.19,charcoal);
  m.sign(-1.4,5.47,-29.91,12.2,1.13,'one');m.sign(6.39,5.47,-29.91,3.14,1.13,'no');
  m.box(0,60.09,z,w,93.11,d,0x65737c);
  // Three podium storeys under a 24-floor curtain wall with projecting
  // aluminium fins and lighter perimeter bands.
  windowBand(m,0,z,w,d,15.58,22,24,{floor:step,modern:true,winH:2.86});
  for(let k=0;k<24;k++)m.box(0,13.67+k*step,z,w+.17,.42,d+.17,0x8b979d);
  for(const s of [-1,1]){
    for(let i=-11;i<=11;i++)m.box(i*w/22,60.23,z+s*(d/2+.16),.25,93.4,.48,shade[(i+11)%4]);
    for(let i=-9;i<=9;i++)m.box(s*(w/2+.16),60.23,z+i*d/18,.48,93.4,.25,shade[(19+i)%4]);
    for(const v of [-1,1])m.box(s*w/2,60.23,z+v*d/2,.55,93.4,.55,0xe1e1d9);
  }
  m.box(0,106.84,z,w+.66,.56,d+.66,0xb4bdbd);
  m.box(0,107.19,z,w-.54,.28,d-.54,slate);
  for(const s of [-1,1]) {
    m.box(0,107.56,z+s*(d/2-.11),w,.86,.38,silver);
    m.box(s*(w/2-.11),107.56,z,.38,.86,d,silver);
    m.box(8.31*s,107.91,z,8.9,1.18,16.78,steel);
    for(let j=-2;j<=2;j++)m.box(8.31*s,108.48,z+j*2.96,7.9,.04,1.93,slate);
  }
}
const builders={palliser:hotel,towerentry:towerEntry,towerwest:m=>centre(m,false),
  towereast:m=>centre(m,true),palliserone:palliserOne};
window.createSouth=type=>{
  if(!Object.prototype.hasOwnProperty.call(builders,type))throw Error('Unknown 9 Avenue building '+type);
  const m=new Frontage();builders[type](m);return m.finish(type);
};
})();

