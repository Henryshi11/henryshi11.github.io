
// North-up map and driving guidance for the streamed Calgary districts.
window.makeNorthMap=function(api){
 'use strict';
 const {$,grid,actor,car,teleport,notify,keys}=api;
 const panel=$('mapPanel'),mini=$('mini'),guide=$('guide'),places=grid.places;
 const {hypot,min,max,abs,atan2}=Math;
 const mint='#77f9d6',orange='#ffaf7b',ink='#132e3d';
 const sites=window.NorthSites?.list||[],siteIds=new Set(sites.map(s=>s.id));
 const bridges=window.NorthBridges,spans=bridges?.list||[],bridgeIds=new Set(bridges?.places.map(q=>q.id)||[]);
 const deckColor='#f7d089';
 // Keep road selection and guidance on the active level of a crossing.
 function deckRoad(d,x,z){
   // The same physical deck has two municipal names across the survey seam.
   return d.id==='centre'&&d.station(x,z)>d.drawStart?'CENTRE ST N':d.road;
 }
 function below(deck,x,z){
   if(deck.id==='centre'){const low=window.LowerRoads?.nearest(x,z,2.5);if(low)return low.road.name}
   const s=deck.station(x,z);
   if(min(s,deck.length-s)<13||CityRiver.shore(x,z)<0)return null;
   const hit=grid.closest(x,z,12,r=>!r.riverDeck&&r.name&&r.name!==deck.road&&!r.alley);
   return hit&&hit.dist<=hit.s.r.width/2+1.5?hit.s.r.name:null;
 }
 function actorRoad(p){
   if(p.deck)return p.deck.river?deckRoad(p.deck,p.x,p.z):p.deck.road;
   const deck=window.CityRiver?.onDeck?.(p.x,p.z);
   if(deck)return below(deck,p.x,p.z);
   const b=bridges?.inside(p.x,p.z);
   return b&&abs(b.station(p.x,p.z))<=b.cut+1?b.low:undefined;
 }
 const parks=window.NorthParks,lagoon=(window.NorthRecreation?.lagoon||[]).map(ring=>{
   const X=ring.map(a=>a[0]),Z=ring.map(a=>a[1]);
   return {ring,name:'Bowness Lagoon',water:true,loX:min(...X),hiX:max(...X),loZ:min(...Z),hiZ:max(...Z)};
 });
 const parkIds=new Set(['nosehill','bownesspark','jaycee']);
 const markerColor=q=>q.fuel?'#ffba65':q.region==='DT'?'#ffdc9d':bridgeIds.has(q.id)?(q.id.endsWith('top')?deckColor:'#bbe0f2'):q.region==='YYC'||siteIds.has(q.id)?'#ffda94':parkIds.has(q.id)?'#a1f2c2':'#f1f9fa';
 const clamp=(n,a,b)=>min(b,max(a,n));
 const dist=(a,b)=>hypot(a.x-b.x,a.z-b.z);
 const units=n=>n>=1000?(n/1000).toFixed(1)+' km':Math.round(n)+' m';
 const text=(id,str)=>{if($(id).textContent!==str)$(id).textContent=str;};
 const button=(label,title,action)=>{
   const b=document.createElement('button');b.textContent=label;b.title=title;b.setAttribute('aria-label',title);
   b.onclick=action;return b;
 };
 panel.classList.add('northAtlas');
 panel.querySelector('h2').textContent='Calgary map';
 panel.querySelector('.small').textContent='CALGARY   /   CITY MAP';
 panel.querySelector('footer').innerHTML='Mint arrow · You &nbsp; / &nbsp; White square · Car &nbsp; / &nbsp; Blue P · Parking &nbsp; / &nbsp; Amber pump · Fuel<br>City of Calgary open data · Fuel locations © <a target="_blank" rel="noopener noreferrer" href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a> via Mapcarta · Simulation only';
 panel.querySelector('.mapCols').innerHTML=
  '<div class="mapFrame"><canvas id="bigMap" aria-label="Calgary map. Select a street or landmark to set your start or destination."></canvas>'+
  '<div class="naTools"><button id="current">◎ Locate me</button><button id="fitTrip" hidden>Full route</button><button id="inspectTrip" hidden>Route steps</button></div><div class="zooms">'+
  '<button id="zoomIn" aria-label="Zoom in">＋</button><button id="zoomOut" aria-label="Zoom out">−</button>'+
  '<button id="fit">Fit</button></div><span class="mapCaption">Pick a point · Drag to pan · Scroll to zoom</span>'+
  '<div id="naBook" hidden><button id="prevNote" aria-label="Previous step">‹</button>'+
  '<div aria-live="polite"><small id="noteIndex"></small><b id="noteRoad"></b><span id="notePlace"></span><button id="practiceNote" hidden></button></div>'+
  '<button id="nextNote" aria-label="Next step">›</button><button id="closeNotes" aria-label="Close route steps">×</button></div></div>'+
  '<aside><div class="naDetail">'+
  '<div class="naStops"><button id="selectA"><i>A</i><span id="from">My location</span></button>'+
  '<button id="selectB"><i>B</i><span id="to">Choose a destination</span></button>'+
  '<button id="swap" title="Swap start and destination" aria-label="Swap start and destination">⇅</button></div>'+
  '<div class="naInfo"><strong id="routeStats"></strong><button id="hereStart" hidden>Start here</button></div>'+
  '<div id="routeNote" class="muted" role="status"></div>'+
  '<div class="pair" id="floorSwitch" hidden><button id="swapLevel"></button></div>'+
  '<div class="pair"><button id="go" class="primary">Start</button><button id="free">Go here</button></div></div>'+
  '<div class="naActions"><button id="noHints">Hide hints</button><button id="endTrip" hidden>End route</button></div>'+
  '<input type="search" autocomplete="off" id="findArea" placeholder="Search streets, fuel or bus stops" aria-label="Search by community, campus, landmark or bus stop number">'+
  '<div class="naTabs" id="naTabs"></div><div id="presets" class="naList"></div></aside>';
 const big=$('bigMap'),list=$('presets');
 const mapTools=panel.querySelector('.naTools'),mapCaption=panel.querySelector('.mapCaption');
 // Reserve the toolbar's measured footprint even when long labels wrap.
 function reserve(view){
   const {w,h}=view,top=min(w,20+(mapTools.offsetWidth||(draft?288:100)));
   const bottom=note<0?mapCaption:$('naBook'),height=bottom.offsetHeight||(note<0?34:120);
   return {hasRoom:w-top>142,top,toolHeight:(mapTools.offsetHeight||32)+20,
     bottom:h-height-18,edge:(bottom.offsetWidth||(note<0?250:370))+20};
 }
 const curbStops=grid.stops||[];
 let note=-1,leadIn=null;
 function leaveNotes(){
   note=-1;leadIn=null;$('naBook').hidden=true;$('inspectTrip').setAttribute('aria-pressed','false');
 }
 function showNote(i){
   if(!draft?.stages?.length)return;
   note=clamp(i,0,draft.stages.length-1);
   const s=draft.stages[note];
   leadIn=RouteNotes.approach(draft,s,grid);
   $('practiceNote').hidden=!leadIn;
   if(leadIn)text('practiceNote','Practise from '+units(leadIn.behind)+' back');
   $('naBook').hidden=false;$('inspectTrip').setAttribute('aria-pressed','true');
   $('prevNote').disabled=!note;$('nextNote').disabled=note===draft.stages.length-1;
   text('noteIndex',(note+1)+' / '+draft.stages.length+'  ·  '+units(s.at)+' from start');
   text('noteRoad',s.icon+'  '+s.title+(s.kind==='turn'?' onto ':' ')+(s.kind==='end'?draft.q.name:pretty(s.road)||'connector'));
   text('notePlace',[s.area,s.stop?'Route 3 · '+s.stop.dir+' #'+s.stop.code:''].filter(Boolean).join('   /   ')||'Calgary');
   scale=clamp(min(big.clientWidth/226,big.clientHeight/218),.48,2.2);
   cam={x:s.x,z:s.z+min(53,big.clientHeight*.19)/scale};schedule();
 }
 $('practiceNote').onclick=()=>{if(leadIn&&draft)go(draft.q,leadIn)};
 $('prevNote').onclick=()=>showNote(note-1);
 $('nextNote').onclick=()=>showNote(note+1);
 $('closeNotes').onclick=()=>fitRoute();
 $('inspectTrip').onclick=()=>note<0?showNote(0):fitRoute();
 list.removeAttribute('id');
 guide.classList.add('northGuide');
 const {minX,maxX,minZ,maxZ}=grid.bounds||CGY_NORTH_INFO.bounds;
 const spanX=maxX-minX+1200,spanZ=maxZ-minZ+1200;
 const center={x:(minX+maxX)/2,z:(minZ+maxZ)/2};
 let cam={...center},scale=0,region='DT',target=null,trip=null,lastDraw=-Infinity,lastTrack=-Infinity;
 let start=null,draft=null,editing='B',chosen='B',hints=true;
 let dragging=null,overview=null,pending=0,rows=[],pins=[];
 const coreBounds=window.CGY_BOUNDS;
 const district=()=>grid.district||api.district;
 const inCore=(p,margin=0)=>coreBounds&&p.x>=coreBounds.minX-margin&&p.x<=coreBounds.maxX+margin&&p.z>=coreBounds.minZ-margin&&p.z<=coreBounds.maxZ+margin;
 const northBank=x=>window.CityRiver?.bank?.(x,-1)??CG.river(x)-97.8;
 const isDT=p=>inCore(p)&&p.z>=northBank(p.x)-18;
 const zone=p=>p.region||(isDT(p)?'DT':p.z>0&&window.CitySouth?'S':p.x<0?'NW':'NE');
 const practice=window.FieldTrips?.routes(places)||[];
 const cityZones=[['DT','Downtown'],['YYC','YYC'],['NE','NE'],['NW','NW']];
 if(window.CitySouth)cityZones.push(['S','South']);
 if(practice.length)cityZones.push(['trips','Practice']);
 if(window.FuelService?.places.length)cityZones.push(['fuel','Fuel']);
 function fitScale(){return min(big.clientWidth/spanX,big.clientHeight/spanZ);}
 function home(){
   leaveNotes();
   const p=actor(),nearest=places.reduce((a,b)=>dist(a,p)<dist(b,p)?a:b);
   const d=dist(p,nearest);
   region=isDT(p)?'DT':d<1000?nearest.region:zone(p);
   cam={x:p.x,z:p.z};
   const atBridge=spans.some(b=>hypot(p.x-b.cx,p.z-b.cz)<150);
   const width=atBridge?760:region==='DT'?1370:region==='YYC'?1450:d<400&&siteIds.has(nearest.id)?2200:3500;
   scale=clamp(big.clientWidth/width,.12,atBridge?1.35:.74);
   renderList();paint();
 }
 function fitRoute(){
   leaveNotes();
   if(!panel.open||!draft)return;
   let loX=Infinity,loZ=Infinity,hiX=-Infinity,hiZ=-Infinity;
   for(const [x,z] of draft.points){
     loX=min(loX,x);hiX=max(hiX,x);loZ=min(loZ,z);hiZ=max(hiZ,z);
   }
   cam={x:(loX+hiX)*.5,z:(loZ+hiZ)*.5};
   scale=clamp(min((big.clientWidth-110)/(hiX-loX+105),(big.clientHeight-136)/(hiZ-loZ+105)),fitScale(),2.25);
   schedule();
 }
 function viewport(canvas,where,k) {
   const w=canvas.clientWidth,h=canvas.clientHeight,dpr=min(2,window.devicePixelRatio||1);
   if(!w||!h||!(k>0))return null;
   const W=Math.round(w*dpr),H=Math.round(h*dpr);
   if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}
   const c=canvas.getContext('2d');
   c.setTransform(dpr,0,0,dpr,0,0);
   c.fillStyle=ink;c.fillRect(0,0,w,h);
   return {c,w,h,k,x:u=>(u-where.x)*k+w/2,z:v=>(v-where.z)*k+h/2,where};
 }
 // Keep geometry in map metres. The small map queries only nearby parcels,
 // while the zoomed-out view bakes the same layers into one static canvas.
 const paths=new WeakMap();
 function shape(ring,holes){
   if(paths.has(ring))return paths.get(ring);
   const path=new Path2D();
   for(const loop of [ring,...(holes||[])]){
     if(loop.length<3)continue;
     path.moveTo(...loop[0]);
     for(let i=1;i<loop.length;i++)path.lineTo(...loop[i]);
     path.closePath();
   }
   paths.set(ring,path);return path;
 }
 // The centre and the north share the same metre projection. Keep building
 // polygons in spatial batches, so the miniature never walks the entire survey.
 const namedParks={BLN007:'Central Memorial Park',BLN008:'Haultain Park',BLN003:'Thomson Family Park',
   DNC130:'Century Gardens',EAU121:'Eau Claire Plaza',CHN115:'Sien Lok Park',DNC105:'Harmony Park',
   DNW134:'Cowboys Park',DNE200:'The Confluence',DNC014:'City Hall Plaza'};
 const downtownParks=(window.CGY_PARKS||[]).map(p=>({...p,name:namedParks[p.id]||p.name}));
 const nonRoads=(window.CityRoads?.core||[]).filter(r=>['walk','lrt','rail'].includes(r.kind));
 const clips=(b,p,d)=>b.loX<=p.x+d&&b.hiX>=p.x-d&&b.loZ<=p.z+d&&b.hiZ>=p.z-d;
 let tiles=[],buildings=null,garages=[],lotData=null;
 const tints=['#294453','#324e60','#3c5e70','#496c80','#9e805c'];
 function updateDistrict(){
   const d=district(),objects=d?.all||window.CGY_SURVEY||[];
   if(buildings!==objects){
     const bins=new Map();
     buildings=objects;
     for(const b of objects){
       if(!b.ring?.length)continue;
       const [bx,bz]=b.ring[0],i=Math.floor(bx/265),j=Math.floor(bz/265),key=i*1024+j;
       let tile=bins.get(key);
       if(!tile){
         tile={loX:Infinity,loZ:Infinity,hiX:-Infinity,hiZ:-Infinity,batches:[]};
         bins.set(key,tile);
       }
       const grade=b.source==='landmark'?4:b.height>100?3:b.height>40?2:b.height>16?1:0;
       const path=tile.batches[grade]??=new Path2D();
       path.moveTo(bx,bz);
       for(const [x,z] of b.ring){
         tile.loX=min(tile.loX,x);tile.hiX=max(tile.hiX,x);tile.loZ=min(tile.loZ,z);tile.hiZ=max(tile.hiZ,z);
         path.lineTo(x,z);
       }
       path.closePath();
     }
     tiles=[...bins.values()];
   }
   if(d?.parkingPolygons&&lotData!==d.parkingPolygons){
     lotData=d.parkingPolygons;
     garages=lotData.filter(a=>a.entrance).map((p,i)=>{
       const [x,z]=p.entrance;
       const q=grid.snap(x,z,r=>r.downtown&&r.name===p.street);
       const lane=hypot(x-q.x,z-q.z)<11?q:grid.snap(x,z,r=>!r.private);
       const name=/\b(Parkade|Parking|Garage)\b/i.test(p.name)?p.name:p.name+' · '+(p.kind==='surface'?'Parking lot':'Parkade');
       return {...lane,region:'DT',id:'lot-'+i,parking:p,name,entry:{x,z}};
     });
   }
 }
 let cityRivers;
 function waterDetails(){
   if(cityRivers)return cityRivers;
   const bow=[],elbow=window.CGY_ELBOW||[],holes=[];
   // Split the channels at every gap so the water under the Centre Street
   // deck remains continuous between Prince's and St. Patrick's Islands.
   if(window.CityRiver?.island){
     let north=[],south=[];
     for(let x=-2240;x<=2085;x+=5){
       const pair=x<=2080&&CityRiver.island(x);
       if(pair){
         north.push([x,pair[0]]);south.push([x,pair[1]]);
       }else if(north.length){
         holes.push(north.concat(south.reverse()));north=[];south=[];
       }
     }
   }
   for(const side of [-1,1])for(let i=0;i<=432;i++){
     const x=side<0?-2240+i*10:2080-i*10;
     bow.push([x,window.CityRiver?.bank?.(x,side)??(CG.river(x)+side*97.8)]);
   }
   const branch=[...elbow.map(([x,z])=>[x-26,z]),...elbow.map(([x,z])=>[x+26,z]).reverse()];
   cityRivers=[{name:'Bow River',ring:bow,holes},{name:'Elbow River',ring:branch}].filter(p=>p.ring.length);
   for(const p of cityRivers){
     const X=p.ring.map(a=>a[0]),Z=p.ring.map(a=>a[1]);
     Object.assign(p,{water:true,loX:min(...X),hiX:max(...X),loZ:min(...Z),hiZ:max(...Z)});
   }
   return cityRivers;
 }
 function drawCore(c,where,k,d,nearby){
   if(!coreBounds||!inCore(where,d+680))return;
   const water=waterDetails();
   c.fillStyle='#245847';
   for(const hole of water[0]?.holes||[])c.fill(shape(hole));
   for(const p of downtownParks){
     if(!clips(p,where,d))continue;
     c.fillStyle='#245847';c.fill(shape(p.ring,p.holes),'evenodd');
     if(p.name)nearby.push(p);
   }
   if(k>=.42){
     // Surveyed lawns, paths and plazas give public spaces their street edges.
     for(const data of [window.CGY_TURF,window.CGY_PAVING]){
       for(const p of data||[]){
         if(p.area*k*k<16||!clips(p,where,d))continue;
         c.fillStyle=data===window.CGY_TURF?'#2b604d':
           p.type==='PLAZA'?'#576061':p.type==='PARKING LOT'?'#2a465b':'#43686b';
         c.fill(shape(p.ring,p.holes),'evenodd');
       }
     }
   }
   c.fillStyle='#207c9f';
   for(const p of water)if(clips(p,where,d)){
     c.fill(shape(p.ring,p.holes),'evenodd');
     nearby.push(p);
   }
   if(k<.17)return;
   updateDistrict();
   for(const tile of tiles){
     if(!clips(tile,where,d+2))continue;
     for(let i=0;i<tile.batches.length;i++){
       const path=tile.batches[i];if(!path||k<.29&&i<2)continue;
       c.fillStyle=tints[i];c.fill(path);
       if(k>.52||i===4){
         c.strokeStyle=i===4?'#f0cb8f':'#182f3b';c.lineWidth=i===4?1.3/k:1/k;c.stroke(path);
       }
     }
   }
   if(k>.29)for(const q of garages){
     const p=q.parking;
     if(dist(where,q)>d+150)continue;
     if(p.kind==='surface'&&p.ring){
       const ring=shape(p.ring);c.fillStyle='#295577';c.fill(ring);
       c.strokeStyle='#659ac2';c.lineWidth=1/k;c.stroke(ring);
     }
     if(p.apron){c.fillStyle='#6d9cbc';c.fill(shape(p.apron))}
   }
   c.lineJoin=c.lineCap='round';
   for(const r of nonRoads){
     c.beginPath();for(const [u,v] of r.points)c.lineTo(u,v);
     const rail=r.kind!=='walk';
     c.strokeStyle=rail?'#b89779':'#55a28f';c.lineWidth=max(rail?4.2:3,1.1/k);c.stroke();
     if(rail&&k>.52){c.setLineDash([4,3]);c.strokeStyle=ink;c.lineWidth=2.1;c.stroke();c.setLineDash([])}
   }
 }
 // The same low-detail building generators used by the streamed streets
 // emit their ground footprints through solid(). Cache just the 2D paths.
 const neighbourhood=new Map();window.CGY_RINGS?.subscribe?.(k=>neighbourhood.delete(k));
 function blockPaths(i,j){
   const key=grid.key(i,j);
   if(neighbourhood.has(key))return neighbourhood.get(key);
   const paths=[];
   for(const row of window.CitySurvey?.tile(i,j,grid)||[]){
     const grade=row.style==='home'||row.style==='garage'?0:1;
     const path=paths[grade]??=new Path2D();
     path.moveTo(...row.ring[0]);for(const p of row.ring.slice(1))path.lineTo(...p);path.closePath();
   }
   for(const lot of grid.lots(i,j)){
     const {x,z,w,d,yaw,commercial,seed,style}=lot;
     const c=Math.cos(yaw),s=Math.sin(yaw),index=commercial?1:0;
     const g={box(){},tri(){},solid(u,v,a,b,angle=0,kind='building'){
       if(kind!=='building')return;
       const px=x+c*u+s*v,pz=z-s*u+c*v;
       const co=Math.cos(yaw+angle),si=Math.sin(yaw+angle);
       const dx=co*a/2,dz=-si*a/2,ex=si*b/2,ez=co*b/2;
       const path=paths[index]??=new Path2D();
       path.moveTo(px-dx-ex,pz-dz-ez);path.lineTo(px+dx-ex,pz+dz-ez);
       path.lineTo(px+dx+ex,pz+dz+ez);path.lineTo(px-dx+ex,pz-dz+ez);path.closePath();
     }};
     if(style==='industrial'&&window.warehouseLot)warehouseLot(g,lot,0,grid);
     else if(commercial)NorthLots.commercial(g,w,d,seed,0,style);
     else NorthLots.house(g,w,d,seed,0,style);
   }
   neighbourhood.set(key,paths);
   if(neighbourhood.size>640)neighbourhood.delete(neighbourhood.keys().next().value);
   return paths;
 }
 function drawBlocks({c,k,w,h,where}){
   if(k<.31||!window.NorthLots||!grid.S||!grid.lots)return;
   const reachX=w*.5/k+75,reachZ=h*.5/k+75,tile=v=>Math.floor(v/grid.S);
   const i0=tile(where.x-reachX),i1=tile(where.x+reachX);
   const j0=tile(where.z-reachZ),j1=tile(where.z+reachZ);
   for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++){
     const batch=blockPaths(i,j);
     for(let grade=0;grade<batch.length;grade++)if(batch[grade]){
       c.fillStyle=tints[grade];c.fill(batch[grade]);
     }
   }
   for(const site of [window.HarvestPlaza,window.Vivo,window.CountryCentre,window.NorthHill,...(window.NorthSites?.corridor||[])])site?.paintMap?.(c,where.x,where.z,reachX,reachZ,k);
   for(const s of window.CentreFronts?.runs||[]){
     if(abs(s.cx-where.x)>reachX||abs(s.z-where.z)>reachZ)continue;
     c.fillStyle=tints[s.levels>=4?2:1];c.fillRect(s.cx-s.length/2,s.z-s.width/2,s.length,s.width);
   }
 }
 const campusPaths=new Map();
 function campusPlan(s){
   if(campusPaths.has(s.id))return campusPaths.get(s.id);
   const shape=new Path2D(),noop=()=>{};
   s.build({box:noop,tri:noop,tree:noop,cyl:noop,sign:noop,car:noop,
    solid(x,z,w,d,a=0,kind='building'){
     if(kind!=='building'||w*d<6)return;
     const u=Math.cos(a),v=Math.sin(a),dx=u*w/2,dz=-v*w/2,ex=v*d/2,ez=u*d/2;
     shape.moveTo(x-dx-ex,z-dz-ez);shape.lineTo(x+dx-ex,z+dz-ez);
     shape.lineTo(x+dx+ex,z+dz+ez);shape.lineTo(x-dx+ex,z-dz+ez);shape.closePath();
    }},0);
   campusPaths.set(s.id,shape);return shape;
 }
 function land(view,d){
   const {c,x,z,where,k}=view,nearby=(parks?.near(where.x,where.z,d)||[]).filter(p=>!(coreBounds&&p.water&&p.name==='Bow River'&&p.loX>=-2240&&p.hiX<=2080));
   c.save();
   c.translate(x(0),z(0));c.scale(k,k);
   c.fillStyle='#245847';
   for(const p of nearby)if(!p.water)c.fill(shape(p.ring,p.holes),'evenodd');
   c.fillStyle=c.strokeStyle='#207c9f';c.lineWidth=.8/k;
   for(const p of nearby)if(p.water){
     const path=shape(p.ring,p.holes);
     c.fill(path,'evenodd');c.stroke(path);
   }
   for(const p of lagoon){
     if(p.loX>where.x+d||p.hiX<where.x-d||p.loZ>where.z+d||p.hiZ<where.z-d)continue;
     c.fill(shape(p.ring));nearby.push(p);
   }
   if(window.HarvestLake?.ring&&HarvestLake.touches(where.x-d,where.z-d,d*2)){
     const path=shape(HarvestLake.ring);c.fillStyle='#1d6482';c.fill(path);c.strokeStyle='#58abc4';c.lineWidth=1/k;c.stroke(path);
   }
   drawBlocks(view);
   drawCore(c,where,k,d,nearby);
   if(k>.27)for(const site of window.FuelStations?.list||[]){
     if(abs(site.x-where.x)>d+65||abs(site.z-where.z)>d+65)continue;
     c.save();FuelStations.paintMap(c,site);c.restore();
   }
   c.fillStyle='#594f3d';c.strokeStyle='#ecc783';c.lineWidth=1.35/k;
   for(const s of sites){
     c.save();c.translate(s.x,s.z);c.rotate(-(s.yaw||0));
     if(k>=.18&&(s.id==='ucampus'||s.id==='sait')){
       c.fillStyle='#94775b';c.strokeStyle='#e4c597';c.lineWidth=.95/k;
       const path=campusPlan(s);c.fill(path);c.stroke(path);
     }else if(!(s.paintMap&&k>=.31)){
       c.fillRect(-s.w/2,-s.d/2,s.w,s.d);c.strokeRect(-s.w/2,-s.d/2,s.w,s.d);
     }
     c.restore();
   }
   c.restore();
   return nearby;
 }
 function streets(view,segments,base=false){
   const {c,x,z,k}=view,paths=[[],[],[],[],[]];
   for(const s of segments)if(!s.r.alley)paths[clamp(s.r.level||0,0,4)].push(s);
   c.lineJoin=c.lineCap='round';
   if(k>.24&&!base){
     c.strokeStyle='#536269';c.lineWidth=max(.58,k*3.65);c.beginPath();
     for(const s of segments)if(s.r.alley){
       c.moveTo(x(s.x),z(s.z));c.lineTo(x(s.X),z(s.Z));
     }
     c.stroke();
   }
   for(let i=0;i<paths.length;i++){
     c.strokeStyle=['#3b5665','#577382','#7595a5','#b7cbd0','#e2c597'][i];
     c.lineWidth=base?[.95,1.4,1.95,2.7,3.2][i]:max([.7,1,1.35,1.8,2][i],k*[7,9,10,10,11][i]);
     c.beginPath();
     for(const s of paths[i]){
       c.moveTo(x(s.x),z(s.z));c.lineTo(x(s.X),z(s.Z));
     }
     c.stroke();
   }
   if(base||!coreBounds||k<.16)return;
   const central=segments.filter(s=>s.r.downtown||s.r.linked||s.r.riverDeck);
   if(!central.length)return;
   // Use the measured widths at block scale. Outline all deck segments
   // together before laying down their surfaces to avoid seams on bends.
   const elevated=central.filter(s=>!s.r.lowerLink&&(s.r.riverDeck||s.r.kind==='bridge'));
   function draw(s,color,extra=0){
     c.beginPath();c.moveTo(x(s.x),z(s.z));c.lineTo(x(s.X),z(s.Z));
     c.strokeStyle=color;c.lineWidth=max(1.4,k*s.r.width)+extra;c.stroke();
   }
   if(k>=.34)for(const s of central)draw(s,s.r.level>=2?'#93afbb':'#688997');
   for(const s of elevated)draw(s,ink,3.6);
   for(const s of elevated)draw(s,deckColor);
   if(window.LowerRoads&&k>.23){
     c.save();c.setLineDash([5.6,3.5]);c.beginPath();c.lineWidth=max(1.85,k*2.4);c.strokeStyle='#95f1e1';
     for(const path of [LowerRoads.main,LowerRoads.east,LowerRoads.west,LowerRoads.ramp]){
       c.moveTo(x(path[0][0]),z(path[0][1]));
       for(const [u,v] of path.slice(1))c.lineTo(x(u),z(v));
     }
     c.stroke();c.restore();
   }
   if(k<.6)return;
   c.fillStyle='#1a414f';
   for(const s of central){
     if(!s.r.oneway||s.len*k<30)continue;
     const dx=s.dx,dz=s.dz,g=clamp(s.r.width*k*.26,1.72,3.9);
     const num=max(1,Math.floor(s.len*k/71));
     for(let i=0;i<num;i++){
       const t=(i+.5)*s.len/num,u=x(s.x+t*dx),v=z(s.z+t*dz);
       if(u<0||v<0||u>view.w||v>view.h)continue;
       c.beginPath();c.moveTo(u+dx*g*1.4,v+dz*g*1.4);
       c.lineTo(u-dx*g-dz*g,v-dz*g+dx*g);c.lineTo(u-dx*g+dz*g,v-dz*g-dx*g);c.closePath();c.fill();
     }
   }
 }
 // The outer border masks the lower road only within each skewed slab.
 // Arrows sit on opposite sides of the median and follow right-hand traffic.
 function bridgeDecks(view,small){
   const {c,x,z,k,w,h}=view;
   if(k<.16)return [];
   const visible=[];
   for(const b of spans){
     const u=x(b.cx),v=z(b.cz),reach=k*(b.span+b.width*2);
     if(u< -reach||v< -reach||u>w+reach||v>h+reach)continue;
     visible.push(b);
     c.save();c.translate(u,v);c.rotate(b.A);
     const d=b.span*k,t=max(1.55,b.half*k),m=b.single?0:max(t+.6,b.median*k);
     c.lineJoin='round';
     for(const side of b.single?[b.reverse===false?1:-1]:[-1,1]){
       const mid=m*side;
       c.beginPath();
       for(const [a,l] of [[-d,-t],[d,-t],[d,t],[-d,t]]){
         const r=mid+l,p=a+b.skew*r;
         if(a===-d&&l===-t)c.moveTo(p,r);else c.lineTo(p,r);
       }
       c.closePath();c.strokeStyle=ink;c.lineWidth=small?2.4:3.5;c.stroke();
       c.fillStyle=deckColor;c.fill();
       if(k<.26)continue;
       const r=clamp(t*.68,1.18,4.6);
       c.fillStyle='#493821';
       for(const f of [-.55,.55]){
         const p=f*d+mid*b.skew,arrow=b.paired?Math.sign(f):side;
         c.beginPath();c.moveTo(p+arrow*r*1.4,mid);
         c.lineTo(p-arrow*r,mid+r);c.lineTo(p-arrow*r,mid-r);c.closePath();c.fill();
       }
     }
     c.restore();
   }
   const fly=window.Deerfoot?.fly;
   if(fly&&x(fly.cx)>-135*k&&x(fly.cx)<w+135*k&&z(fly.cz)>-135*k&&z(fly.cz)<h+135*k){
     fly.map(view,deckColor,ink);visible.push(fly);
   }
   return visible;
 }
 function baseMap(v,small) {
   const {c,w,h,k,x,z,where}=v;
   if(!small && k<.082){
     if(!overview){
       overview=document.createElement('canvas');
       overview.width=2180;overview.height=Math.round(spanZ*2180/spanX);
       const scale=overview.width/spanX,ctx=overview.getContext('2d');
       const global={c:ctx,k:scale,where:center,x:u=>(u-center.x)*scale+overview.width/2,
         z:v=>(v-center.z)*scale+overview.height/2};
       land(global,max(spanX,spanZ)/2);
       streets(global,grid.segments,true);
     }
     c.drawImage(overview,x(center.x-spanX/2),z(center.z-spanZ/2),spanX*k,spanZ*k);
     return {areas:[],roads:[]};
   }
   const d=max(w,h)*.52/k+20;
   const areas=land(v,d);
   const roads=d>3600?grid.segments.filter(s=>s.loX<=where.x+d&&s.hiX>=where.x-d&&s.loZ<=where.z+d&&s.hiZ>=where.z-d):grid.near(where.x,where.z,d);
   streets(v,roads);
   return {areas,roads,decks:bridgeDecks(v,small)};
 }
 function dot(c,u,v,r,color){
   c.beginPath();c.arc(u,v,r,0,Math.PI*2);c.fillStyle=color;c.fill();
   c.strokeStyle=ink;c.lineWidth=2;c.stroke();
 }
 // A wide horizontal chord keeps a name on the visible part of a park,
 // including concave parcels and islands. All rings use the same parity rule.
 function areaAnchor(p,view){
   const {x,z,w,h}=view;
   const top=max(0,z(p.loZ)),bottom=min(h,z(p.hiZ));
   if(bottom-top<16||x(p.hiX)<0||x(p.loX)>w)return null;
   let best=null;
   for(const fraction of [.5,.32,.68]){
     const v=top+(bottom-top)*fraction,cuts=[];
     for(const loop of [p.ring,...(p.holes||[])]){
       for(let i=0,j=loop.length-1;i<loop.length;j=i++){
         const a=loop[j],b=loop[i],za=z(a[1]),zb=z(b[1]);
         if((za>v)!==(zb>v))cuts.push(x(a[0]+(v-za)*(b[0]-a[0])/(zb-za)));
       }
     }
     cuts.sort((a,b)=>a-b);
     for(let i=1;i<cuts.length;i+=2){
       const left=max(0,cuts[i-1]),right=min(w,cuts[i]);
       if(right-left>(best?.span||0))best={u:(left+right)/2,v,span:right-left};
     }
   }
   return best;
 }
 function pretty(name){
   if(!name||name!==name.toUpperCase())return name;
   return name.toLowerCase().replace(/\b[a-z]/g,s=>s.toUpperCase()).replace(/'S\b/g,"'s")
     .replace(/\b(Ne|Nw|Se|Sw)\b/g,s=>s.toUpperCase()).replace(/\bAv\b/g,'Ave')
     .replace(/\bBv\b/g,'Blvd').replace(/\bHi\b/g,'Hwy').replace(/\bLi\b/g,'Link')
     .replace(/\bMc([a-z])/g,(_,s)=>'Mc'+s.toUpperCase());
 }
 function names(view,small,areas,roads,decks){
   const {c,x,z,k,w,h}=view,p=actor(),used=new Set();
   const boxes=small?[[0,0,21,22],[w-38,0,w,39]]:[];
   if(!small){
     const margins=reserve(view);
     boxes.push([0,0,margins.top,margins.toolHeight],[w-64,h-135,w,h],[0,margins.bottom,margins.edge,h]);
     if(margins.hasRoom)boxes.push([w-135,0,w,37]);
     if(note>=0&&w<410)boxes.push([w-55,38,w,142]);
   }
   const avoid=(a,r)=>boxes.push([x(a.x)-r,z(a.z)-r,x(a.x)+r,z(a.z)+r]);
   avoid(p,14);if(car)avoid(car,6);
   if(!small){pins=[];if(target)avoid(target,13);if(start)avoid(start,13)}
   c.textAlign='left';c.textBaseline='middle';c.lineJoin='round';
   const font=size=>{c.font='600 '+size+'px "Segoe UI","Microsoft YaHei",sans-serif'};
   function label(name,u,v,color,offsets){
     if(!name||used.has(name))return;
     const width=c.measureText(name).width;
     for(const [dx,dy] of offsets){
       const left=u+dx-(dx===0?width/2:dx<0?width:0),y=v+dy,right=left+width;
       if(left<5||right>w-5||y<10||y>h-10)continue;
       if(boxes.some(([l,t,r,b])=>right>l-7&&left<r+7&&y>t-11&&y<b+11))continue;
       c.strokeStyle=ink;c.lineWidth=small?3:4;c.strokeText(name,left,y);
       c.fillStyle=color;c.fillText(name,left,y);
       used.add(name);boxes.push([left,y-9,right,y+9]);
       return {x:left,r:right,y,show:true};
     }
   }
   // Show one compact bridge label until the two approaches can be selected
   // separately. Keep the overview uncluttered and leave the deck unobscured.
   font(small?10:12);
   if(window.CentreGate&&k>=.13){
     const u=x(CentreGate.x),v=z(CentreGate.z),L=max(6,5*k);
     if(u>0&&u<w&&v>0&&v<h){
       c.save();c.fillStyle='#f05247';c.beginPath();c.arc(u,v,L,0,Math.PI*2);c.fill();
       c.fillStyle='#fff';c.fillRect(u-L*.73,v-L*.18,L*1.46,L*.36);c.restore();
       label('Transit only',u,v,'#ffb197',[[L+6,0],[-L-6,0],[0,L+11]]);
     }
   }
   for(const b of decks){
     const u=x(b.cx),v=z(b.cz),gap=clamp(b.width*k+16,22,70);
     const dx=k*(abs(b.c)*b.span+abs(b.c*b.skew-b.s)*b.width);
     const dz=k*(abs(b.s)*b.span+abs(b.s*b.skew+b.c)*b.width);
     boxes.push([u-dx,v-dz,u+dx,v+dz]);
     const upper=pretty(b.road),lower=pretty(b.low);
     if(small||k<.68){
       const below=small&&actorRoad(p)===b.low&&b.inBox(p.x,p.z);
       const name=below?lower+' · Underpass':upper+' · Overpass';
       const vertical=max(30,dz+16);
       const hit=label(name,u,v,below?'#bbe0f2':deckColor,
         [[0,-vertical],[0,vertical],[dx+10,-gap],[-dx-10,gap],[dx+10,gap],[-dx-10,-gap]]);
       if(hit){
         used.add(below?lower:upper);
         if(!small){
           const q=places.find(q=>q.id===b.key+'top');
           if(q)pins.push({q,u:x(q.x),v:z(q.z),...hit});
         }
       }
     }
   }
   // Put destinations before street names. Pin and label share a hit target.
   font(small?11:13);
   const priority=q=>q===target||q===start?4:q.fuel&&region==='fuel'?3:q.region==='DT'?3:siteIds.has(q.id)||parkIds.has(q.id)||q.id==='yyc'?3:q.region==='YYC'?2:1;
   const visible=places.filter(q=>x(q.x)>=0&&x(q.x)<=w&&z(q.z)>=0&&z(q.z)<=h&&
     (!q.fuel||k>=.137||region==='fuel'||q===target||q===start)&&
     (!bridgeIds.has(q.id)||(!small&&k>=.68))&&
     (q.region!=='YYC'||q.id==='yyc'||k>=.25)&&(q.region!=='DT'||k>=.1||q===target||q===start));
   visible.sort((a,b)=>priority(b)-priority(a)||dist(a,p)-dist(b,p));
   for(const q of visible){
     if(q.fuel){
       const u=x(q.x),v=z(q.z);
       c.save();c.translate(u,v);c.scale(small?.8:1,small?.8:1);
       dot(c,0,0,9,'#ffba65');c.fillStyle='#233742';c.fillRect(-5,-5,7,10);c.fillRect(-6,4,9,1.5);
       c.strokeStyle='#233742';c.lineWidth=1.45;c.beginPath();c.moveTo(1,0);c.lineTo(3,0);c.lineTo(3,2.5);c.lineTo(5.3,2.5);c.lineTo(5.3,-2);c.lineTo(3.3,-4.4);c.stroke();
       c.fillStyle='#ffe9be';c.fillRect(-3.5,-3.5,4,3);c.restore();
     }else if(!small)dot(c,x(q.x),z(q.z),priority(q)>=2?5:4,markerColor(q));
     avoid(q,5);
   }
   for(const q of visible){
     const u=x(q.x),v=z(q.z);
     const name=q.id==='yyc'&&k<.25?'YYC Airport':q.name;
     const hit=label(name,u,v,markerColor(q),[[14,-12],[-14,-12],[14,13],[-14,13],[0,-29],[0,29]]);
     if(hit&&bridgeIds.has(q.id))used.add(pretty(q.via));
     if(!small){
       if(q.id==='lowerDeck'&&!q.other){
         const above=places.find(a=>a.id==='centredeck');
         if(above){q.other=above;above.other=q}
       }
       pins.push({q,u,v,...hit});
     }
     if(small&&hit)break;
   }
   if(!small&&k>=.04&&k<.36&&window.CityAreas){
     font(11);
     for(const a of CityAreas.rows){
       if(a.type!=='Residential'||a.area*k*k<4200)continue;
       const u=x(a.x),v=z(a.z);
       if(u<26||u>w-26||v<20||v>h-26||used.has(a.name))continue;
       if(label(a.name,u,v,'#aac2c6',[[0,0],[0,14],[0,-14]]))used.add(a.name);
     }
   }
   if(k>=(small?.57:.6))for(const s of curbStops){
     const u=x(s.x),v=z(s.z);
     if(u<8||u>w-8||v<8||v>h-8)continue;
     const size=small?5:7;
     c.fillStyle=s.station?'#1d9d80':'#2676ab';c.strokeStyle='#d1f2fa';c.lineWidth=1.1;
     c.beginPath();c.rect(u-size,v-size,size*2,size*2);c.fill();c.stroke();
     c.fillStyle='#fff';c.textAlign='center';font(small?9:11);c.fillText('3',u,v+.5);c.textAlign='left';
     boxes.push([u-size,v-size,u+size,v+size]);
     if(!small){
       const hit=k>=1&&label(s.street+' · '+s.dir,u,v,'#bcf1ed',[[s.U>0?-11:11,0],[0,-18],[0,19]]);
       pins.push({q:s.approach,u,v,...hit});
     }
   }
   // The P is anchored at the driveway. Navigation and teleportation both
   // use its street approach so a route never ends inside a garage wall.
   if(k>=(small ? .55 : .42)&&inCore(view.where,max(w,h)/k+55)){
     font(small?10:11);
     const markSize=small?6:8;
     for(const q of garages){
       const u=x(q.entry.x),v=z(q.entry.z);
       if(u<9||v<9||u>w-9||v>h-9)continue;
       const selected=q===target||q===start;
       if(!selected&&boxes.some(([l,t,r,b])=>u+markSize>l&&u-markSize<r&&v+markSize>t&&v-markSize<b))continue;
       c.fillStyle=selected?orange:'#77baf1';c.strokeStyle=ink;c.lineWidth=1.5;
       c.beginPath();c.arc(u,v,markSize,0,Math.PI*2);c.fill();c.stroke();
       c.fillStyle=ink;c.textAlign='center';c.fillText('P',u,v+.35);c.textAlign='left';
       boxes.push([u-markSize,v-markSize,u+markSize,v+markSize]);
       if(!small){
         const hit=k>.9&&label(q.parking.name,u,v,'#bcdfff',[[12,0],[-12,0],[0,-22],[0,22]]);
         pins.push({q,u,v,...hit});
       }
     }
   }
   if(!small&&coreBounds&&inCore(view.where,max(w,h)/k)){
     if(k>.48)for(const b of district()?.landmarks||[]){
       const name=b.name?.split(' · ')[0];
       if(!name||visible.some(q=>dist(q,b)<58))continue;
       const hit=label(name,x(b.x),z(b.z),'#ffdda2',[[0,0],[0,14],[0,-14]]);
       if(!hit)continue;
       const q={...grid.snap(b.x,b.z,r=>!r.private),name,region:'DT'};
       pins.push({q,u:x(b.x),v:z(b.z),...hit});
     }
     if(k>=.10&&k<.46){
       font(11);
       for(const [name,u,v] of [['WEST END',-1250,79],['BELTLINE',-740,812],['EAST VILLAGE',1056,230],['CHINATOWN',270,-285],['DOWNTOWN',-320,128]]){
         label(name,x(u),z(v),'#b5d4d4',[[0,0],[0,17],[0,-17]]);
       }
     }
   }
   font(small?10:12);
   for(const a of areas){
     if(!a.name||/^\d\d[A-Z]\b/.test(a.name)||(!a.water&&(a.hiX-a.loX)*k<65))continue;
     const name=pretty(a.name.split(';')[0]);
     if(used.has(name)||name==='Nose Hill Park'&&used.has('Nose Hill Park · 64 Ave'))continue;
     const anchor=areaAnchor(a,view);
     if(!anchor||anchor.span<(a.water?15:c.measureText(name).width*.8))continue;
     label(name,anchor.u,anchor.v,a.water?'#afebff':'#a1f2c2',a.water?[[0,0],[0,10],[0,-10]]:[[0,0]]);
   }
   if(!small&&k<.1&&coreBounds){
     font(13);
     const u=x(-140),v=z(120);
     const hit=label('Downtown',u,v,'#ffdda2',[[0,12],[0,25],[25,5],[-25,5]]);
     if(hit){
       dot(c,u,v,5,'#ffdda2');
       const q=places.find(p=>p.region==='DT');if(q)pins.push({q,u,v,...hit,zoom:true});
     }
   }
   if(k<.15)return;
   font(small?10:11);
   const seen=new Set(),limit=small?1:Math.ceil(w*h/14700);
   for(let level=4;level>=0;level--){
     for(const s of roads){
       const r=s.r;
       if(r.level!==level||!r.name||r.site||r.alley||seen.has(r.name)||(!level&&k<.45)||s.len*k<13)continue;
       const u=x((s.x+s.X)/2),v=z((s.z+s.Z)/2);
       if(u<15||u>w-15||v<10||v>h-10)continue;
       if(label(pretty(r.name),u,v,r.level>=3?'#f2e4c9':'#d2e2eb',[[0,0]]))seen.add(r.name);
       if(seen.size>=limit)return;
     }
   }
 }
 function overlay(view,small,{areas,roads,decks=[]}) {
   const {c,x,z,k,w,h}=view,p=actor();
   if(!small)window.CityAreas?.draw(view);
   const shown=small?(hints?trip:null):draft;
   if(shown){
     c.beginPath();c.lineJoin=c.lineCap='round';
     for(const [a,b] of shown.points)c.lineTo(x(a),z(b));
     c.strokeStyle='#0b2532';c.lineWidth=small?6:8;c.stroke();
     c.strokeStyle=shown.approximate?orange:mint;c.lineWidth=small?3:4;c.stroke();
     if(small)dot(c,x(shown.end.x),z(shown.end.z),6,orange);
   }
   names(view,small,areas,roads,decks);
   if(!small) {
     const stop=(q,name,color)=>{
       const u=x(q.x),v=z(q.z);
       c.strokeStyle=color;c.lineWidth=2;c.beginPath();c.moveTo(u,v);c.lineTo(u,v-11);c.stroke();
       dot(c,u,v-18,10,color);
       c.textAlign='center';c.textBaseline='middle';c.font='bold 12px "Segoe UI",sans-serif';c.fillStyle=ink;c.fillText(name,u,v-18);
       if(!q.parking)pins.unshift({q,u,v:v-18});
     };
     if(start)stop(start,'A',mint);
     if(target)stop(target,'B',orange);
     const event=draft?.stages?.[note];
     if(event){
       c.save();c.translate(x(event.x),z(event.z));c.rotate(atan2(event.dz,event.dx));
       c.beginPath();c.arc(0,0,14,0,Math.PI*2);c.fillStyle='#fff1ac';c.fill();
       c.strokeStyle=ink;c.lineWidth=2;c.stroke();
       c.beginPath();c.moveTo(9,0);c.lineTo(-6,-7);c.lineTo(-3,0);c.lineTo(-6,7);c.closePath();
       c.fillStyle=ink;c.fill();c.restore();
     }
     if(reserve(view).hasRoom){
       const metres=[10,20,50,100,200,500,1000,2000,5000,10000].filter(m=>m*k<=105).pop()||10;
       c.strokeStyle='#d1e9ef';c.lineWidth=1.6;c.beginPath();
       c.moveTo(w-15-metres*k,22);c.lineTo(w-15-metres*k,27);c.lineTo(w-15,27);c.lineTo(w-15,22);c.stroke();
       c.textAlign='right';c.fillStyle='#effbff';c.fillText(units(metres),w-15,15);
     }
   }
   if(car&&dist(p,car)>2){
     c.fillStyle='#fff';c.fillRect(x(car.x)-4,z(car.z)-4,8,8);
   }
   c.save();c.translate(x(p.x),z(p.z));c.rotate(-p.yaw);
   c.beginPath();c.moveTo(0,-11);c.lineTo(8,9);c.lineTo(0,5);c.lineTo(-8,9);c.closePath();
   c.fillStyle=mint;c.fill();c.strokeStyle=ink;c.lineWidth=2;c.stroke();c.restore();
   if(small){
     c.font='bold 11px "Segoe UI"';c.fillStyle='#fff';c.textAlign='left';c.fillText('N',10,17);
   }
 }
 function paint(){
   const p=actor();
   // Ease into block scale across the Bow instead of jumping at a district line.
   const blend=inCore(p,320)?clamp((p.z-northBank(p.x)+185)/280,0,1)
      *clamp((min(p.x-coreBounds.minX,coreBounds.maxX-p.x)+320)/320,0,1):0;
   const width=720-(car&&p!==car?468:215)*blend;
   const small=viewport(mini,p,max(.18,mini.clientWidth/width));
   if(small)overlay(small,true,baseMap(small,true));
   if(!panel.open)return;
   if(!scale)scale=fitScale();
   const v=viewport(big,cam,scale);
   if(v)overlay(v,false,baseMap(v,false));
 }
 function schedule(){
   if(!pending)pending=requestAnimationFrame(()=>{pending=0;paint();});
 }
 function clear(){
   leaveNotes();trip=null;draft=null;start=target=null;editing=chosen='B';
   guide.hidden=true;guide.classList.remove('warn');$('endTrip').hidden=true;
   if(panel.open)details();
   schedule();
 }
 function jump(q){
   if(typeof q==='string')q=places.find(p=>p.id===q)||garages.find(p=>p.id===q);
   if(!q)return false;
   if(panel.open)panel.close();clear();
   teleport(q);schedule();return true;
 }
 function plan(q,p=actor()){
   if(!q)return null;
   const r=p.resume||window.northPath(p.x,p.z,q.x,q.z,p.via||actorRoad(p),q.via,!!p.id&&p!==actor());
   if(!r?.points?.length||r.points.length<2)return null;
   const [x,z]=r.points.at(-1),legs=[];
   let walked=0;
   for(let i=1;i<r.points.length;i++){
     const [a,b]=r.points[i-1],[u,v]=r.points[i],len=hypot(u-a,v-b);
     if(len<.001)continue;
     legs.push({a,b,dx:(u-a)/len,dz:(v-b)/len,len,at:walked,road:r.roads?.[i-1]});walked+=len;
   }
   return legs.length?{...r,legs,...window.RouteNotes?.describe(legs,curbStops),end:{x,z},q,lastPlan:performance.now()}:null;
 }
 function here(){
   const p=actor();
   return {x:p.x,z:p.z,yaw:p.yaw,via:actorRoad(p),name:'Starting point',region:zone(p)};
 }
 function go(q,origin=panel.open?start:null){
   if(!q)return false;
   const result=plan(q,origin||actor());
   if(!result){
     const message=dist(origin||actor(),q)<20?'Start and destination are too close.':'No connected route found. Choose another point.';
     if(panel.open)text('routeNote',message);else notify(message);
     return false;
   }
   leaveNotes();if(panel.open)panel.close();
   const originPoint=origin||here();
   trip=null;guide.hidden=true;
   if(origin){
     const leg=result.legs.find(l=>l.len>1.5)||result.legs[0];
     const preset=practice.some(t=>(t.a===origin&&t.b===q)||(t.b===origin&&t.a===q));
     const access=result.departure;
     if(access)teleport({...access,x:leg.a,z:leg.b,yaw:atan2(-leg.dx,-leg.dz)});
     else teleport(preset?{...origin,yaw:atan2(-leg.dx,-leg.dz)}:origin);
   }
   target=q;start=null;editing=chosen='B';
   trip=draft={...result,origin:originPoint};
   $('endTrip').hidden=false;lastTrack=-Infinity;
   notify((trip.approximate?'Estimate · ':'Route to ')+(trip.arrival||q).name+' · '+units(trip.length));
   update();schedule();return true;
 }
 function restart(){
   if(!trip)return false;
   return go(trip.q,trip.origin);
 }
 function track(p,now){
   const road=actorRoad(p);
   if(dist(p,trip.end)<17&&(!road||road===trip.legs.at(-1).road)){
     const name=trip.q.name;clear();notify('Arrived at '+name);return;
   }
   let best=Infinity,along=0;
   for(let i=0;i<trip.legs.length;i++){
     const l=trip.legs[i],u=p.x-l.a,v=p.z-l.b,t=clamp(u*l.dx+v*l.dz,0,l.len);
     if(road&&l.road!==road)continue;
     const d=(u-l.dx*t)**2+(v-l.dz*t)**2;
     if(d<best){best=d;along=l.at+t;}
   }
   if(best>55**2 && now-trip.lastPlan>3500){
     trip.lastPlan=now;
     const revised=plan(trip.q);
     if(revised){trip={...revised,origin:trip.origin};return track(p,now);}
   }
   guide.hidden=!hints;
   guide.classList.toggle('warn',trip.approximate||best>55**2);
   let arrow='↑',hint='Continue ahead',remaining=trip.length-along,nextStreet='';
   if(road)hint=p.deck?.lower?'Stay on the lower deck':p.deck?'Stay on the bridge':'Use the underpass';
   const action=window.RouteNotes?.upcoming(trip,along);
   if(action){
     const near=action.at-along;
     nextStreet=pretty(action.road);
     arrow=action.kind==='stop'?'↑':action.icon;
     hint=(action.kind==='stop'?'Bus stop':action.kind==='bridge'?'Bridge':action.title)+' in '+units(near);
     if(action.kind==='stop')nextStreet+=' · Route 3';
   }
   if(best>55**2){hint='Rejoin the route';arrow='◎';nextStreet='';}
   else if(remaining<90&&!action){hint='Almost there';arrow='◎';}
   text('turn',arrow);text('turnDistance',hint);
   text('turnStreet',(trip.approximate?'Estimate · ':'')+(nextStreet||trip.q.name)+' · '+units(remaining)+' left');
 }
 function update(){
   const now=performance.now();
   if(trip&&now-lastTrack>=120){lastTrack=now;track(actor(),now);}
   if(!panel.open&&now-lastDraw>=75){lastDraw=now;paint();}
 }
 function details(){
   const q=chosen==='A'?start:target;
   $('floorSwitch').hidden=!q?.other;
   if(q?.other)text('swapLevel','Switch to '+q.other.name);
   $('selectA').setAttribute('aria-pressed',String(editing==='A'));
   $('selectB').setAttribute('aria-pressed',String(editing==='B'));
   $('hereStart').hidden=!start;
   $('fitTrip').hidden=!draft;$('inspectTrip').hidden=!draft?.stages?.length;
   text('from',draft?.departure?.name||start?.name||'My location');text('to',draft?.arrival?.name||target?.name||'Choose a destination');
   $('selectA').title='Set start · '+$('from').textContent;
   $('selectB').title='Set destination · '+$('to').textContent;
   text('routeStats',draft?(draft.approximate?'Estimate · ':'')+units(draft.length):target?'No route':'Plan a route');
   const message=editing==='A'?'Choose a start on the map or in the list.':!target?'Select a street, landmark or parking entrance.':
     !draft?'These points are too close or disconnected.':target.parking?'Parking entrance · '+target.parking.address:
     start?'Start at point A.':trip&&trip.q===target?'Route active':'Start here';
   const itinerary=draft&&region==='trips'&&start?FieldTrips.roads(draft.legs).map(pretty).join(' → '):'';
   text('routeNote',q?.fuel?q.address+' · Drive in, stop beside a pump and hold G.':q?.stop?'Route 3 stop · Directions lead to the adjacent lane.':q?.id?.startsWith('lower')||q?.via===window.LowerRoads?.name?'Lower deck · Two-way off-peak traffic.':q?.region==='S'?'South Calgary · Work in progress':itinerary||message);
   if(draft?.departure||draft?.arrival)text('routeNote','One-way city boundary · Using the nearest connected approach.');
   $('go').disabled=!draft;$('swap').disabled=!target;
   $('free').disabled=!q;text('free',chosen==='A'?'Jump to A':'Jump to B');
   text('go',start?'Start at A':'Start');
   text('noHints',hints?'Hide hints':'Show hints');
   $('noHints').setAttribute('aria-pressed',String(!hints));
   for(const [button,t] of tripButtons)button.setAttribute('aria-pressed',String((t.a===start&&t.b===target)||(t.b===start&&t.a===target)));
   for(const [row,p] of rows){
     row.classList.toggle('chosen',p===target);
     row.classList.toggle('origin',p===start);
   }
 }
 function recalculate(){
   leaveNotes();
   draft=plan(target,start||actor());
   details();schedule();
 }
 function select(q,focus=false,side=editing){
   if(!q)return;
   chosen=side;
   if(side==='A'){start=q;editing='B'}
   else target=q;
   if(focus){
     cam={x:q.x,z:q.z};
     scale=q.stop?1.82:bridgeIds.has(q.id)?1.1:q.parking?1.3:q.region==='DT' ? .87 : q.region==='YYC' ? .6 : .27;
   }
   if(q.region&&q.region!==region){region=q.region;renderList()}
   recalculate();
 }
 let tripButtons=[];
 function preview(index=0){
   const t=practice[index];if(!t)return false;
   keys?.clear?.();if(!panel.open)panel.showModal();
   start=t.a;target=t.b;editing=chosen='B';
   if(region!=='trips'||$('findArea').value||!tripButtons.length){
     region='trips';$('findArea').value='';renderList();
   }
   recalculate();fitRoute();return !!draft;
 }
 function renderList(){
   for(const b of $('naTabs').children)b.setAttribute('aria-pressed',String(b.dataset.region===region));
   list.replaceChildren();rows=[];tripButtons=[];
   const p=actor();
   const term=($('findArea').value||'').trim().toLowerCase();
   if(region==='trips'&&!term){
     const intro=document.createElement('h3');intro.textContent='Pick a route to preview or reverse.';list.append(intro);
     practice.forEach((t,i)=>{
       const el=button(t.label,t.label+' · Preview',()=>preview(i));
       const sub=document.createElement('small');sub.textContent=t.tag;
       el.className='naTrip';el.append(sub);list.append(el);tripButtons.push([el,t]);
     });
     list.scrollTop=0;details();return;
   }
   const nearby=places.filter(q=>term?(q.name+' '+(q.via||'')+' '+(q.fuel?'fuel gas station petrol 加油站 '+q.address:'')+' '+(window.FieldTrips?.aliases[q.id]||'')).toLowerCase().includes(term):region==='fuel'?!!q.fuel:q.region===region).sort((a,b)=>dist(a,p)-dist(b,p));
   function addRow(q){
     const row=document.createElement('div');row.className='naRow';
     const locate=button(q.name,'Show on map · '+q.name,()=>select(q,true));
     const sub=document.createElement('small');sub.textContent=q.parking?q.parking.address:q.fuel?q.address+' · '+units(dist(q,p)):units(dist(q,p));locate.append(sub);
     row.append(locate,button('Route','Route to '+q.name,()=>go(q)),button('Jump','Jump to '+q.name,()=>jump(q)));
     list.append(row);rows.push([row,q]);
   }
   if(region==='S'&&!term){
     const notice=document.createElement('h3');notice.textContent='Work in progress · Main roads available';list.append(notice);
   }
   for(const q of nearby)addRow(q);
   if(term){
     updateDistrict();
     for(const g of garages){
       const tag=g.parking.kind==='surface'?'parking lot':'parking garage parkade';
       if((g.name+' '+g.parking.address+' '+tag).toLowerCase().includes(term))addRow(g);
     }
     for(const s of curbStops){
       if(!('3 路 公交站 bus stop route 3 '+s.name+' '+s.approach.via).toLowerCase().includes(term))continue;
       addRow(s.approach);
     }
     for(const area of window.CityAreas?.rows||[]){
       if(rows.length>=30)break;
       if(!area.name.toLowerCase().includes(term)&&area.code.toLowerCase()!==term)continue;
       const stop=CityAreas.locate(area,grid);
       if(stop&&!nearby.some(q=>dist(q,stop)<35))addRow({...stop,region:zone(stop)});
     }
     if(!rows.length){
       const empty=document.createElement('h3');empty.textContent='No results. Try a community name or stop number.';list.append(empty);
     }
   }
   if(region==='DT'&&!term){
     updateDistrict();
     if(garages.length){
       const header=document.createElement('h3');header.textContent='Parking entrances · '+garages.length;
       list.append(header);
       for(const q of garages.slice().sort((a,b)=>dist(a,p)-dist(b,p)))addRow(q);
     }
   }
   list.scrollTop=0;details();
 }
 $('findArea').oninput=()=>renderList();
 for(const [id,label] of cityZones){
   const b=button(label,({DT:'Downtown',NE:'Northeast',NW:'Northwest',S:'South',YYC:'Calgary International Airport',trips:'Practice routes',fuel:'Fuel stations'})[id]||label,()=>{
     leaveNotes();$('findArea').value='';region=id;renderList();
     const group=places.filter(q=>id==='fuel'?q.fuel:q.region===id);
     if(!group.length)return;
     if(id==='DT'&&coreBounds){
       cam={x:(coreBounds.minX+coreBounds.maxX)/2,z:(coreBounds.minZ+coreBounds.maxZ)/2};
       scale=min(big.clientWidth/(coreBounds.maxX-coreBounds.minX+180),big.clientHeight/(coreBounds.maxZ-coreBounds.minZ+250));
     }else{
       const xs=group.map(p=>p.x),zs=group.map(p=>p.z),extra=id==='YYC'?590:1900;
       cam={x:(max(...xs)+min(...xs))/2,z:(max(...zs)+min(...zs))/2};
       scale=clamp(min(big.clientWidth/(max(...xs)-min(...xs)+extra),big.clientHeight/(max(...zs)-min(...zs)+extra)),fitScale(),.8);
     }
     schedule();
   });
   b.dataset.region=id;$('naTabs').append(b);
 }
 $('endTrip').onclick=clear;
 $('noHints').onclick=()=>{hints=!hints;guide.hidden=!trip||!hints;details();schedule()};
 $('selectA').onclick=()=>{editing=chosen='A';details()};
 $('selectB').onclick=()=>{editing=chosen='B';details()};
 $('hereStart').onclick=()=>{start=null;editing=chosen='B';recalculate()};
 $('swap').onclick=()=>{
   if(!target)return;
   const old=start||here(),other=q=>places.find(p=>p.id===q.opposite);
   if(old.highway&&target.highway&&old.id.slice(0,3)===target.id.slice(0,3)){
      start=other(target);target=other(old);
   }else{start=target;target=old}
   editing=chosen='B';
   if(region!=='trips'&&target.region&&region!==target.region){region=target.region;renderList()}
   recalculate();if(region==='trips')fitRoute();
 };
 $('swapLevel').onclick=()=>{
   const q=chosen==='A'?start:target;
   if(!q?.other)return;
   const {other,...current}=q;
   select({...other,other:current},false,chosen);
 };
 $('go').onclick=()=>go(target);$('free').onclick=()=>jump(chosen==='A'?start:target);
 $('fit').onclick=()=>{leaveNotes();cam={...center};scale=fitScale();schedule()};
 $('current').onclick=home;
 $('fitTrip').onclick=fitRoute;
 function zoom(f,u=0,v=0){
   const next=clamp(scale*f,fitScale(),4);
   cam.x+=u*(1/scale-1/next);cam.z+=v*(1/scale-1/next);
   scale=next;schedule();
 }
 $('zoomIn').onclick=()=>zoom(1.55);$('zoomOut').onclick=()=>zoom(1/1.55);
 big.addEventListener('wheel',e=>{
   e.preventDefault();const b=big.getBoundingClientRect();
   zoom(Math.exp(clamp(-e.deltaY*.0025,-1,1)),e.clientX-b.left-b.width/2,e.clientY-b.top-b.height/2);
 },{passive:false});
 big.onpointerdown=e=>{
   if(e.button!==0)return;
   big.setPointerCapture(e.pointerId);dragging={u:e.clientX,v:e.clientY,...cam,id:e.pointerId,moved:false};
 };
 big.onpointermove=e=>{
   if(!dragging||dragging.id!==e.pointerId)return;
   const a=e.clientX-dragging.u,b=e.clientY-dragging.v;
   if(!dragging.moved&&hypot(a,b)<4)return;
   dragging.moved=true;big.style.cursor='grabbing';
   cam.x=clamp(dragging.x-a/scale,minX,maxX);cam.z=clamp(dragging.z-b/scale,minZ,maxZ);
   schedule();
 };
 big.onpointercancel=()=>{dragging=null;big.style.cursor='';};
 big.onpointerup=e=>{
   if(!dragging||dragging.id!==e.pointerId)return;
   const moved=dragging.moved;dragging=null;big.style.cursor='';
   if(moved)return;
   const b=big.getBoundingClientRect(),u=e.clientX-b.left,v=e.clientY-b.top;
   const pin=pins.find(p=>hypot(p.u-u,p.v-v)<9||(p.show&&u>=p.x&&u<=p.r&&abs(p.y-v)<10));
   if(pin){select(pin.q,pin.zoom);return;}
   const x=cam.x+(u-b.width/2)/scale,z=cam.z+(v-b.height/2)/scale;
   if(scale>.25&&window.FuelService){
     const station=FuelService.find(x,z);
     if(station){select(places.find(q=>q.id===station.id));return;}
   }
   if(inCore({x,z})&&scale>.28){
     const q=garages.find(q=>q.parking.kind==='surface'&&q.parking.ring&&CG.inside(x,z,q.parking.ring));
     if(q){select(q);return}
   }
   if(window.CentreGate?.here(x,z)){text('routeNote','Transit only. Select a nearby public road.');return}
   const deck=window.CityRiver?.onDeck?.(x,z);
   if(deck){
     const lane=(via,role)=>({...grid.snap(x,z,r=>r.name===via),via,name:pretty(via)+' · '+role,region:'DT'});
     const upper=lane(deckRoad(deck,x,z),'Overpass'),lower=below(deck,x,z);
     if(lower)upper.other=lane(lower,lower===window.LowerRoads?.name?'Lower deck':'Underpass');
     select(upper);return;
   }
   const b0=bridges?.inside(x,z,1);
   if(b0&&b0.onDeck(b0.station(x,z),b0.transverse(x,z),1)){
     const onLevel=(via,role)=>({...grid.snap(x,z,r=>r.name===via),via,name:pretty(via)+' · '+role});
     const upper=onLevel(b0.road,'Overpass'),lower=onLevel(b0.low,'Underpass');
     upper.other=lower;
     select(upper);return;
   }
   const q=grid.snap(x,z);if(!q.name)q.name='Unnamed road';
   if(dist({x,z},q)>max(130,24/scale)){
     text('routeNote','No nearby road. Choose a point closer to a street.');return;
   }
   q.region=zone(q);
   const bridge=bridges?.inside(q.x,q.z,4);
   if(bridge&&(q.name===bridge.road||q.name===bridge.low))q.via=q.name;
   select(q);
 };
 window.addEventListener('resize',()=>{if(panel.open)scale=max(scale,fitScale());schedule();});
 function open(){
   keys?.clear?.();
   if(!panel.open)panel.showModal();$('findArea').value='';
   if(trip){target=trip.q;start=null;editing=chosen='B'}
   draft=plan(target,start||actor());home();
 }
 return {open,update,paint,go,jump,clear,restart,preview,setStart(q){if(q)select(q,true,'A');else{start=null;recalculate()}},get trip(){return trip}};
};

