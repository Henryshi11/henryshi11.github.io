
/* CalgaryCity | Procedural exterior kit. Local X east, Z south. Dimensions in metres.
 * Atlas alpha stores the inverse reflectivity of each window. All surfaces are opaque.
 * Each material owns a merged mesh. A building owns one index range per mesh so a
 * proposal can hide or restore it without regenerating the surrounding block.
 */
(function () {
  'use strict';
  const T = THREE;
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  const length = (a,b) => Math.hypot(b[0]-a[0], b[1]-a[1]);
  const tint = (hex, scalar) => new T.Color(hex).multiplyScalar(scalar);
  function seed(key) {
    let s = 2166136261;
    for (const c of String(key)) s = Math.imul(s ^ c.charCodeAt(0), 16777619);
    return () => {
      s = Math.imul(1664525,s) + 1013904223 | 0;
      return (s >>> 0) / 4294967296;
    };
  }
  function canvas(w,h,draw) {
    const el = document.createElement('canvas');
    el.width = w; el.height = h;
    const ctx = el.getContext('2d');
    const rect = (color,x,y,w,h) => {
      ctx.fillStyle = color; ctx.fillRect(x,y,w,h);
    };
    const wash = (a,b,x,y,w,h) => {
      const grad = ctx.createLinearGradient(x,y,x,y+h);
      grad.addColorStop(0,a); grad.addColorStop(1,b);
      rect(grad,x,y,w,h);
    };
    draw(ctx,rect,wash);
    const tex = new T.CanvasTexture(el);
    tex.colorSpace = T.SRGBColorSpace;
    tex.wrapS = tex.wrapT = T.RepeatWrapping;
    tex.anisotropy = 4;
    return tex;
  }

  // Equirectangular reflection card. Its skyline is decorative and never shown
  // directly as a backdrop. The lower skyline and sky respond to the eye angle.
  function reflections() {
    const rand = seed('downtownLight');
    const tex = canvas(2048,1024,(c,r,g) => {
      c.scale(2,2);
      g('#2e6694','#dce9ef',0,0,1024,268);
      g('#abb1ae','#3e494b',0,268,1024,244);
      // Soft cloud banks, then successively nearer reflected building faces.
      for (let i=0; i<43; ++i) {
        const x = rand()*1040, y = 48+136*rand();
        for(let j=0;j<13;j++) {
          c.fillStyle='#fffdf613';c.beginPath();
          c.ellipse(x+rand()*100,y+rand()*12,8+rand()*21,2+rand()*8,0,0,Math.PI*2);
          c.fill();
        }
      }
      for (let layer=0; layer<3; layer++) {
        for (let x=0; x<1024;) {
          const w=Math.floor(6+rand()*(10+layer*17));
          const y=Math.floor(267-rand()*(86-layer*13));
          const shade=155-32*layer+Math.floor(rand()*25);
          r('rgb('+(shade-23)+','+(shade-7)+','+shade+')',x,y,w,325-y);
          r('#182b3c4a',x,y,w*.3,325-y);
          if (rand()<.55) r('#30445555',x+w*.22,y-4,w*.55,4);
          for (let j=y+1;j<308;j+=2.4) r('#e4f6ff38',x,j,w,.65);
          for (let j=x+.8;j<x+w;j+=1.7) r('#1c2c3b30',j,y,.47,308-y);
          if(rand()>.44) r('#f1e2c29e',x+w*.3,y,.75,300-y);
          x+=w+Math.floor(rand()*5);
        }
      }
      g('#36485600','#46555a',0,264,1024,70);
      for(let i=0;i<48;i++) {
        const x=rand()*1024, y=269+rand()*13;
        r('#d8cabc40',x,y,1+rand()*10,.8);
        r('#38414333',x,y+2,7+rand()*11,1.2);
      }
    });
    tex.wrapT = T.ClampToEdgeWrapping;
    return tex;
  }

  // Width, storey height, bays per tile, floors per tile, facing, glazing, spandrel.
  const finishes = [
    [1.65, 3.85,16,8,'#b3c0c6','#59869a','#436279'],
    [1.85, 3.85,16,8,'#819395','#497a7c','#376367'],
    [1.55, 3.75,16,8,'#444e50','#635d58','#323739'],
    [1.70, 3.95,16,8,'#d1cdc1','#7293a1','#b4b6b3'],
    [3.15, 3.55, 8,8,'#d6cdbd','#52636b','#aca79e'],
    [3.65, 3.30, 8,8,'#bbbdba','#476673','#797f81'],
    [3.15, 3.60, 8,8,'#ac9685','#444d53','#88796c'],
    [3.00, 3.40, 8,8,'#985343','#43505b','#e3c8a4'],
    [2.85, 3.65, 8,8,'#d2b897','#374955','#ebd6b5'],
    [3.20, 3.45, 8,8,'#845245','#444949','#b5a899']
  ];
  // Identification: compare the municipal roof height, footprint and adjacent
  // streets with https://officebuildings.ca/calgary-office-buildings/skyline/
  // and https://officebuildings.ca/calgary-office-buildings/names/ . A structure
  // can include an entire shopping podium. The survey polygon stays at grade.
  // Above podiums, crop to the following approximate fractions of the measured
  // local bounds: west, north, east, south, optionally relative roof height.
  // Exterior proportions are interpretations, not surveyed upper-floor plans.
  // Material numbers 0–9 reference finishes above. Keys 13–15 are parkades.
  const addresses = {
    // On Centre St the roof surveys combine each hotel and its podium.
    // The setbacks, sandstone divisions and room spacing are estimates.
    // https://www.hyatt.com/hyatt-regency/en-US/calrc-hyatt-regency-calgary/gallery
    // https://hyattcalgaryartcollection.squarespace.com/origins
    // https://www.iwanskiarchitecture.com/mariott-calgary
    1372219:['Hyatt Regency Calgary · 700 Centre St SE',4,0xffebd2,0xd6b992,3.42,14.5,[[.25,.063,.933,.674]],'regency'],
    1427048:['Calgary Marriott Downtown · 110 9 Ave SE',5,0xe4e1d9,0xc8c6c1,3.22,10.9,[[.125,.207,.77,.86]],'marriott'],
    // The tall glazed tower on the north edge of Central Memorial Park.
    // https://www.qualex.ca/wp-content/uploads/2019/06/2018_07_30_PARK-POINT_Media-Fact-Sheet_0614.pdf
    // https://building.ca/calgarys-beltline-park-point-tower-celebrates-completion/
    2344424:['Park Point · 310 12 Ave SW',2,0xbecad7,0x353c43,3.12,0,null,'parkPoint'],
    // The old post office addition is a blue curtain wall and limestone complex.
    // The long strip along the railway belongs to the podium. Only the western
    // part of that survey polygon reaches the West Tower roof.
    // https://www.urbandb.com/document/old-post-office-addition-cpc-2006-03-23.pdf
    // https://www.morguardretailleasing.com/building/5920258592055583712/
    1427227:['Penn West Plaza / West · 215 9 Ave SW',0,0xaad6ed,0xd1d4ce,4.3,0,null,'penn'],
    1427221:['Penn West Plaza / East · 207 9 Ave SW',0,0xafcfec,0xe5e3db,4.7,0,null,'penn'],
    1427231:['Penn West Plaza / railway podium',0,0xaad6ed,0xb8c2c8,4.28,11.3,[[.012,.01,.39,.98]],'bands'],
    // https://www.skyscrapercenter.com/calgary/canterra-tower/2464
    // https://gga-arch.com/projects-item/jamieson-place/
    // https://smithandandersen.com/work/centennial-place-phases-1-2
    1376220:['Canterra Tower',2,0x9eb0bc,0x354354,3.9,0,null,'cap'],
    1376272:['Jamieson Place',1,0xa9ceca,0x9a8066,4.2,13,[[.05,0,.97,.72]],'blade'],
    1376216:['Centennial Place / east',0,0xb4d3e9,0xe1e0d7,4.05,0,null,'blade'],
    1376217:['Centennial Place / west',0,0xb4d3e9,0xe1e0d7,4.02,0,null,'blade'],
    // https://www.collierscanada.com/en-ca/news/rems-colliers-awarded-property-management-and-leasing-of-first-canadian-centre-ss
    // https://www.loopnet.com/Listing/700-9th-Ave-SW-Calgary-AB/36290701/
    // https://www.loopnet.com/Listing/700-2-St-SW-Calgary-AB/34729926/
    // https://developdistrict.com/projects/nexen-building
    1427820:['First Canadian Centre',4,0xf7f7f2,0xf5f2e7,3.86,10,[[.01,.35,.57,.99]],'piers'],
    1372210:['Western Canadian Place / north',2,0xc2c5cb,0x3e4148,3.9,0,null,'bands'],
    1426987:['Stephen Avenue Place',4,0xf3f2e9,0xd7d2ca,3.82,15,[[.05,.04,.51,.92]],'piers'],
    1417051:['801 7 Ave SW',2,0xb4b6bd,0xa7826d,3.95,11.5,[[.02,.01,.95,.53]],'bands'],
    // https://www.cadillacfairview.com/office/properties/calgary-city-centre/
    // https://www.collierscanada.com/en-ca/properties/td-square-dome-tower-for-sublease/can-333-7-avenue-sw-calgary-alberta-t2p-2z1/can2015412
    // https://www.cushmanwakefield.com/en/canada/properties/for-lease/retail/ab/calgary/205-5th-avenue-sw/s120766522-230274-l
    1006323:['Calgary City Centre',0,0xc2d5e2,0xe5e6e5,4.15,11,[[.41,.23,.98,.96]],'blade'],
    1427205:['751 3 St SW',1,0xacc7d1,0xbeced3,4.18,19,[[.13,.03,.92,.62]],'bands'],
    1427825:['CORE / Dome and Home Oil',2,0xc4bbb1,0x514b47,3.95,21,[[.61,.01,.98,.49],[.015,.47,.36,.97,.94]],'bands'],
    1373347:['Bow Valley Square / northeast',5,0xe4d7c4,0xcdbb9f,3.82,10,[[.28,.03,.97,.99]],'bands'],
    1415476:['Bow Valley Square / southwest',5,0xe5d9c5,0xd1bca1,3.85,10,[[.09,.17,.65,.91]],'bands'],
    1415477:['Bow Valley Square / northwest',5,0xddccb3,0xcdbea6,3.78,10,[[.03,.02,.53,.99]],'bands'],
    1372910:['Bow Valley Square / southeast',5,0xe1d7c2,0xc5b69c,3.75,0,null,'bands'],
    // https://commons.wikimedia.org/wiki/File:Shell_Centre,_Calgary,_June_2013.jpg
    // https://www.skyscrapercenter.com/building/fifth-avenue-place-east-tower/4503
    // https://www.skyscrapercenter.com/building/wd/12686
    // https://www.cresa.com/Locations/North-America/Alberta-Canada/Calgary-AB/Subleases-and-Sales/Fifth-and-Fifth
    // https://property.jll.com/en-ca/listings/240-fourth-240-4-ave-sw-calgary-ab
    1376277:['Shell Centre',4,0xfffffd,0xf2eee7,4.21,12,[[.23,.21,.86,.89]],'grid'],
    1372703:['Fifth Avenue Place',2,0xb0c8d4,0x3f4c58,3.81,0,null,'bands'],
    1417088:['715 5 Ave SW',2,0x9ca5ae,0x323b45,3.99,8,[[.06,.04,.52,.98]],'bands'],
    1427910:['Fifth and Fifth',0,0xcadce3,0xc1c4c7,4.08,8,[[.36,.04,.97,.97]],'grid'],
    1352979:['240 Fourth',3,0xd9d1c7,0xb79c86,4.06,13,[[.05,.07,.92,.7]],'piers'],
    // https://www.collierscanada.com/en-ca/properties/707-fifth/can-707-5th-street-sw-calgary-alberta-canada/can2001139
    // https://www.loopnet.com/Listing/500-4th-Ave-SW-Calgary-AB/19363177/
    // https://www.loopnet.ca/Listing/140-4-Av-SW-Calgary-AB/30840364/
    // https://www.oxfordproperties.com/lease/office/eau-claire-tower
    // https://quadreal.findspace.com/building/livingston-place-south-tower/
    2318231:['707 Fifth',0,0xbad7e5,0xc2d1d5,4.26,11,[[.16,0,.96,.96]],'blade'],
    1006390:['Altius Centre',5,0xdbd6c8,0xbcb9ad,3.87,8,[[.29,.16,.94,.98]],'bands'],
    1375003:['The Ampersand / east',6,0xf6e6cc,0xc1a589,4.09,10,[[.1,.56,.76,.99]],'piers'],
    1414987:['The Ampersand / west',6,0xf6e6cc,0xc1a589,4.09,10,[[0,.56,.52,.99]],'piers'],
    1375004:['The Ampersand / north',6,0xf6e6cc,0xc1a589,4.09,0,null,'piers'],
    2253737:['Eau Claire Tower',0,0xbcd5e8,0xd9e4e6,4.18,10,[[.27,.03,.94,.97]],'blade'],
    1427465:['Livingston Place / south',1,0xc5dadd,0xa7bec2,4.14,10,[[.25,.03,.97,.98]],'blade'],
    1427466:['Livingston Place / west',1,0xc5dadd,0xa7bec2,4.14,10,[[0,.02,.95,.87]],'blade'],
    // Heritage frontage references, none of these apply tenant logos.
    // https://www.loopnet.ca/Listing/304-8th-Ave-SW-Calgary-AB/39493903/
    // https://www.cityfeet.com/cont/listing/505-8th-ave-sw-calgary-ab/cs4393152
    // https://www.cbre.ca/insights/articles/lougheed-block-is-allieds-love-letter-to-calgary
    // https://www.travelalberta.com/listings/mcdougall-centre-3847
    1427827:['Lancaster Building',9,0xf7debf,0xe0ccaa,3.96,0,null,'stone'],
    1427828:['505 8 Ave SW',7,0xf9e4d0,0xc1ad91,3.91,0,null,'stone'],
    1427080:['Lougheed Block',7,0xf9d9b7,0xcaa274,3.95,0,null,'stone'],
    1374429:['McDougall Centre',8,0xe9d4bd,0xc7a47d,4.8,0,null,'stone'],
    // https://everydaytourist.ca/calgary-visitor-information/calgary-parkades-as-cathedralsnbsp
    // https://www.calgarymlc.ca/projects/platform-innovation-centre-and-parkade
    // https://www.calgaryparking.com/find-parking/lots.html
    1004084:['Centennial Parkade',13,0xfff9f0,0xafa69a,3.3,0,null,'parking'],
    2531456:['Platform Parkade',14,0xe8eced,0xbac0bd,3.8,0,null,'parking'],
    1352575:['City Centre Parkade',15,0xeeeae4,0xb6b0a6,3.2,0,null,'parking']
  };
  // Centre Street bridge, looking south. Shape and colour studies from the
  // City's Chinatown Context Paper, pp. 42, 53–57, and the riverfront view.
  // https://www.calgary.ca/content/dam/www/pda/pd/documents/current-studies-and-ongoing-activities/tomorrows-chinatown/chinatown-context-paper.pdf
  // https://www.calgary.ca/realestate/blog/calgarys-cost-advantage.html
  // https://www.calgarychinatown.com/service/clover-living
  // Key by measured parcel, not a broad neighbourhood rule. Storey counts,
  // balconies and upper setbacks are approximations. Uncertain identities
  // are described by block rather than making up a name or an occupant.
  // Label, finish, cladding, rail, visible upper levels, balcony rhythm,
  // tower limits in its local footprint, roof treatment, balcony depth.
  const riverRows={
    // https://www.rpmi.ca/projects/element-on-first
    3669:['Element on First · 201 1 St SE',4,0xd8cfb9,0x375753,7,2,[.024,.026,.976,.96],'element',1.07],
    1379813:['Chinese Elderly Citizens’ Association · 111 Riverfront Ave SW',4,0xe5ded2,0xb32c32,3,0,null,'centre',0],
    1427288:['2 Ave SE · west river return',5,0xe7d9c2,0x857c72,5,3,[.037,.041,.97,.97],'parapet',.86],
    1427289:['2 Ave SE · diagonal river frontage',4,0xe4d4bd,0x607485,9,3,[.095,.036,.89,.965],'stepped',1.05],
    1427311:['Sunrise block · 116 3 Ave SE',4,0xf1e8db,0x86533a,9,3,[.07,.09,.97,.95],'green',1.24],
    1427323:['Wah Ying block · 122 3 Ave SE',5,0xdec2ab,0x83534c,14,2,[.02,.1,.975,.92],'green',1.34],
    1001405:['2 Ave SW · east wing',4,0xc5a089,0xc1b7a6,6,2,[.08,.093,.96,.945],'parapet',.89],
    1086427:['2 Ave SW · middle wing',4,0xe7d6b9,0x5d655f,9,3,[.02,.03,.97,.98],'parapet',1.32],
    1378007:['2 Ave SW · west wing',5,0xded3c3,0xc6c5be,12,2,[.046,.036,.98,.96],'stepped',1.26],
    1376729:['Wai Kwan block · 1 St SW',4,0xcdab89,0x5b7983,13,3,[.085,.055,.97,.91],'green',1.1],
    1414126:['2 Ave SW · south frontage',5,0xe5d8bf,0x736655,11,2,[.055,.097,.915,.85],'green',1.29],
    1000568:['3 Ave SW · Centre Street block',4,0xd9bfa1,0x776359,10,3,[.075,.105,.92,.96],'parapet',1.05]
  };
  for(const [id,[name,k,colour,frame]] of Object.entries(riverRows)){
    addresses[id]=[name,k,colour,frame,3.25,0,null,'river'];
  }
  // Parking is kept optically open, with internal slab shadows and guarded
  // sightlines. Roadside entry signs belong to the parking layer.
  finishes[13]=[5.5,3.3,4,4,'#aa5c4b','#363632','#9e9187'];
  finishes[14]=[3.4,3.8,8,4,'#b6bebc','#2b3841','#cacac6'];
  finishes[15]=[5.3,3.3,4,4,'#b2aca2','#303c42','#8d8b8a'];
  function parkade(k) {
    const rand=seed('open decks '+k);
    return canvas(1024,512,(c,r,g)=>{
      const [,,cols,rows,wall,glass,band]=finishes[k],w=1024/cols,h=512/rows;
      r(wall,0,0,1024,512);
      if(k===13)for(let y=0;y<512;y+=5)for(let x=-6;x<1024;x+=12)r(rand()>.5?'#411e192e':'#ffd8b72b',x+(y%2)*6,y,11,4);
      for(let x=0;x<1024;x+=w)for(let y=0;y<512;y+=h) {
        const p=k===13?22:k===14?0:11;
        g('#161a1d',glass,x+p,y+13,w-2*p,83);
        for(let j=0;j<3;j++)r('#f6d49980',x+p+12+j*(w-2*p)/3,y+34,12,1.5);
        for(let j=0;j<9;j++)r('#131e26aa',x+p+1+j*(w-2*p)/9,y+69,1.8,29);
        r('#131e26',x+p,y+71,w-2*p,3);
        r(band,x+p,y+96,w-2*p,23);r('#170f0b46',x+p,y+118,w-2*p,4);
        if(k===13) {
          c.beginPath();c.moveTo(x+p,y+42);c.quadraticCurveTo(x+w/2,y-11,x+w-p,y+42);
          c.lineTo(x+w-p,y+10);c.lineTo(x+p,y+10);c.fillStyle=wall;c.fill();
          c.beginPath();c.moveTo(x+p,y+42);c.quadraticCurveTo(x+w/2,y-11,x+w-p,y+42);
          c.lineWidth=5;c.strokeStyle='#c48b77';c.stroke();
        }
      }
      if(k===14) {
        for(let x=-256;x<1024;x+=13) {
          c.beginPath();c.moveTo(x,0);c.lineTo(x+182,512);
          c.lineWidth=6.5;c.strokeStyle='#cbd2d1';c.stroke();
        }
      }
    });
  }
  function windows(k) {
    const rand=seed('windows'+k);
    const eddy=seed('west light '+k);
    const [,,cols,rows,wall,glass,band]=finishes[k];
    const w=1024/cols, h=1024/rows;
    return canvas(1024,1024,(c,r,g) => {
      r(wall,0,0,1024,1024);
      if (k>=7) {
        const ww=k===8?42:21, hh=k===8?19:8;
        for (let y=0; y<1024; y+=hh) {
          for (let x=-(y/hh%2)*ww/2; x<1024; x+=ww) {
            r(rand()>.52?'#1709041a':'#ffefd51a',x,y,ww-1,hh-1);
            r('#efdcc228',x,y,ww,1);
          }
        }
      }
      function pane(x,y,ww,hh) {
        c.clearRect(x,y,ww,hh);
        c.globalAlpha = (k<4 ? .23 : .59)+rand()*.13;
        const clear=eddy();
        g(k===2?'#211f1c':'#131f2b',clear<.17?'#31414c':clear>.9?'#66818c':glass,x,y,ww,hh);
        c.globalAlpha = 1;
        // An uneven distribution of blinds and reflected office lighting.
        const chance = rand();
        if (chance<.2) {
          const d = Math.round(hh*(.25+.74*rand()));
          r(chance<.08?'#edd8a948':'#c8d0c858',x,y,ww,d);
          r('#26323885',x,y+d-2,ww,2);
          for(let a=0;a<d-3;a+=4) r('#f4f7ed19',x,y+a,ww,1);
        } else if (chance>.979) {
          g('#f7e1b262','#ffbe782c',x,y,ww,hh);
          r('#fff1cdb0', x+ww*.2,y+hh*.2,ww*.6,1.5);
        } else {
          r(rand()>.45?'#1b2b361c':'#b8d1d419',x,y,ww,hh);
          if(rand()>.4) r('#e2ecdd32',x+4,y+9,ww-11,1.6);
        }
        // Recessed pressure caps, interior ceiling, troffer strips and the
        // fine dark seal inside the opening. Taper the shadow at the head.
        if(chance>.29 && clear<.7){
          const aperture=ww*(.15+.7*eddy());
          r('#10171949',x+aperture,y,1.6,hh);
          const desk=y+hh*(.76+.11*eddy());
          r('#12202c55',x+1,desk,ww-1,y+hh-desk);
          if(eddy()>.54)r('#12202c6e',x+ww*.16,desk-6,ww*.3,6);
        }
        g('#040d1c93','#13253200',x,y,ww,hh*.27);
        r('#10192348',x,y,ww*.057,hh);
        r('#111c227c',x+ww-1.82,y,1.82,hh);
        r('#c0d3db41',x+ww-2.33,y,1,hh);
        r('#14233068',x,y+hh-1.5,ww,1.5);
      }
      for (let y=0; y<1024; y+=h) for (let x=0; x<1024; x+=w) {
        if (k<4) {
          const q=[21,10,34,38][k], post=[3,2,4,5][k];
          r(band,x,y,w,q);
          r(eddy()>.5?'#e4e3d512':'#131c2c11',x+2,y+2,w-3,q-3);
          g('#000f213d','#fff6db0e',x,y+1,w,q-1);
          r('#15222c',x+post,y+q,w-post,h-q);
          pane(x+post+1,y+q+3,w-post-3,h-q-6);
          if(k===1 && x%(w*4)===0) {
            r('#d4e1e6',x+1,y,3,h);r('#23343dbf',x+4,y,3,h);
          }
          r('#0b223162',x+w-2,y,2,h);
          r('#ffffff68',x,y,1.5,h);
          r('#cadddf80',x,y,w,2);
          if (k===1 || k===3) r('#132c3dc0',x,y+h-25,w,2);
        } else if (k<7) {
          const post=[16,6,24][k-4], lintel=[33,47,31][k-4];
          g('#302a2452','#5b524600',x,y+1,w,lintel*.6);
          r(eddy()>.5?'#e7e6d719':'#47382312',x+.5,y+1,w-1,lintel-1);
          r('#2b2a2437',x+post-2,y,2,h);
          r('#fff7dc4a',x,y,1.2,h);
          for(let j=0;j<3;j++){
            const xx=x+post+(w-post)*eddy();
            g('#35271916','#35271900',xx,y,1.7,lintel*.8);
          }
          r('#060d172a',x,y,w,1.5);
          if (k!==4) r('#01081231',x+post*.5,y,2,h);
          r(band,x+post,y+lintel,w-post,h-lintel);
          r('#26333a',x+post+2,y+lintel+4,w-post-4,h-lintel-7);
          const ww=(w-post-10)/2;
          for (let p=0;p<2;p++) pane(x+post+4+p*(ww+2),y+lintel+6,ww,h-lintel-12);
          r('#ffffff48',x,y+h-3,w,3);
          g('#1b222f5f','#22263200',x+post,y+lintel,w-post,11);
          if (k===5) r('#172937',x,y+h-17,w,3);
        } else {
          const edge=k===8?22:27;
          r('#251d1c55',x+edge-5,y+14,w-edge*2+10,h-21);
          r(band,x+edge-5,y+10,w-edge*2+10,11);
          r('#263239',x+edge,y+21,w-edge*2,h-36);
          pane(x+edge+4,y+25,w-2*edge-8,h-44);
          r('#c2bcb0',x+w/2-2,y+22,4,h-40);
          r('#c2bcb0',x+edge+3,y+47,w-2*edge-6,3);
          r(band,x+edge-4,y+h-17,w-edge*2+8,6);
          g('#2a110c70','#2a110c00',x+edge-4,y+h-11,w-edge*2+8,9);
        }
      }
    });
  }

  function shops(k) {
    // Ground-level materials are intentionally anonymous. No tenant or
    // address is inferred from the municipal building outline.
    const rand=seed('retail'+k), lobby=k===2;
    const wall=['#b6a891','#776960','#6d787c'][k];
    const frame=['#392f28','#24282b','#293a44'][k];
    return canvas(4096,512,(c,r,g) => {
      c.scale(2,2);
      for (let b=0;b<8;b++) {
        const x=b*256, hasDoors=b%3===1;
        const jamb=lobby?3:8, header=lobby?9:47;
        r(wall,x,0,256,256);
        for(let y=0;y<255;y+=36)r('#171f214a',x,y,256,1);
        r(frame,x+jamb,header,256-jamb*2,249-header);
        const bw=(256-2*jamb-2)/6;
        for (let p=0;p<6;p++) {
          const left=x+jamb+2+p*bw, door=hasDoors && (p===2 || p===3);
          const top=header+4, w=bw-2.2, hh=(door?242:lobby?235:220)-top;
          c.clearRect(left,top,w,hh);
          c.globalAlpha=(lobby ? .36 : .54)+rand()*.08;
          g(['#242728','#2c2725','#1f3041'][k],['#635344','#524f4a','#48636e'][k],left,top,w,hh);
          c.globalAlpha=1;
          // Interior ceiling strips, entrance mats and recessed lights behind glass.
          if(p%3!==0) {
            r('#ffe6bc9a',left+6,top+14,w-13,1.8);
            g('#fdd49040','#ffb03a00',left+5,top+16,w-10,49);
          }
          r('#b9d8db57',left-1,top,.89,hh);
          r('#0d2027b8',left+w-1,top,1,hh);
          r('#283338',left,92,w,3);
          r('#dcedef9c',left,95,w,.83);
          // A shadowed inner frame, doorway recesses and brass kick plates.
          g('#10202a81','#172a3100',left,top,w,12);
          r('#0e182455',left,top,w*.13,hh);
          r('#eef3f578',left+.5,top,.65,hh);
          if(!door && p%2===0) {
            r('#403d3552',left+w*.63,98,w*.18,hh+top-99);
            r('#ebb67246',left+w*.65,99,.77,hh+top-100);
          }
          if(lobby) {
            r('#d0e4e848',left,172,w,5);
            r('#becdce4a',left,179,w,1);
            if(!door)g('#1d233200','#99b2bd4a',left,202,w,30);
          }
          if (door) {
            const u=left+(p===2?w-6:4);
            r('#13232a',left,96,w,7);r('#5c6767',left,100,w,2);
            r('#070e15ba',u+1,150,3,49);
            r('#b7b3a5',u,149,2.2,49);
            r('#ffffffcc',u,149,.9,49);
            r('#a1a49f',left,237,w,6);
            for(const yy of [155,188])r('#c9c6b9',u-1,yy,3.4,1.7);
            r('#8b7d64',left,234,w,2.8);
          } else if(!lobby && rand()>.41) {
            const y=152+rand()*36;
            g('#cec3a43a','#4e381a80',left+2,y,w-4,220-y);
            for(let a=0;a<3;a++) {
              r('#a7987b84',left+1,y+11*a,w-2,1.2);
              for(let j=0;j<5;j++)r(rand()>.4?'#d3a76977':'#fff4df38',left+4+j*6,y+11*a-5,3,5);
            }
          } else if(rand()>.72) {
            r('#171c238c',left+5,203,w-10,19);
            for(let j=0;j<29;j++)r(rand()>.6?'#8b8e467c':'#596942ae',left+3+rand()*(w-11),171+rand()*27,5,10);
          }
        }
        r('#333c40',x,246,256,10);
        if(!lobby) {
          g(k?'#1c2429':'#443d38',k?'#555c60':'#69584a',x+5,5,246,39);
          for(let a=7;a<42;a+=4)r('#0812165c',x+6,a,244,1);
          r('#dec6a697',x+8,44,240,1.7);
        }
        g('#0b171eb8','#1e282d00',x,0,256,30);
        r('#dfe2de66',x,1,256,2);
      }
    });
  }

  // 9 Ave SW. Four storefront vignettes, plus address-specific fascia panels.
  // Letterforms are traced here as strokes, without copying any brand artwork.
  // https://www.downtowndentist.ca/contact-us/
  // https://www.blood.ca/en/calgary
  // https://www.sukiyakihouse.com/contact
  // The tenants are documented, exact bay divisions and interiors are estimates.
  function pennAtlas(){
    const random=seed('207/215 Ninth');
    return canvas(2048,1024,(c,r,g)=>{
      for(let n=0;n<4;n++){
        const x=n*512;
        c.save();c.translate(x,0);c.beginPath();c.rect(0,0,512,512);c.clip();
        // Alpha below one leaves the existing exterior shader in charge of
        // the reflections. The dark ceiling and floor end at a common horizon.
        c.globalAlpha=.37;
        g('#152432','#536a76',0,0,512,384);
        g('#313e45','#98a7ab',0,384,512,128);
        c.globalAlpha=1;
        g('#10171996','#21232800',0,0,512,180);
        const warm=n===1||n===3;
        for(let j=0;j<5;j++){
          const z=1/(1+j*.26),y=382-z*286;
          r('#40516254',0,y,512,2*z);
          for(let i=-1;i<=5;i++){
            const xx=244+z*(i*156-267);
            r(warm?'#ffe6a0ca':'#ecf7ffae',xx,y+4,67*z,3*z);
            g(warm?'#f4ac5540':'#cfecff36','#80939900',xx-2,y+7,70*z,34*z);
          }
        }
        for(let k=0;k<5;k++){
          const u=14+k*106;
          r('#13222b75',u,223,93,175);
          g(warm?'#aa7a4759':'#98bac453','#3747512e',u+4,229,87,150);
          r('#efe7cc36',u+1,222,2,172);
          if(n===1)for(let q=0;q<3;q++){
            const yy=283+31*q;
            r('#190f0bbd',u,yy,95,6);
            for(let a=0;a<9;a++){
              const xx=u+4+10*a,h=10+random()*12;
              r(random()>.5?'#603e28a2':'#302f27ac',xx,yy-h,7,h);
              r('#fff4ce9a',xx,yy-h*.6,7,h*.42);
              r('#1d232183',xx+2,yy-h-5,3,5);
            }
          }
        }
        const column=n%2===0?74:412;
        g('#faf3ce89','#a38c7377',column,171,41,259);
        r('#13222a48',column+40,171,11,260);
        if(n===2){
          for(let k=0;k<6;k++){
            const y=198+k*22;
            r('#9db6ba6e',0,y,512,18);r('#e5edeb6b',0,y,512,1.5);
          }
          r('#cee1e4a3',0,345,512,83);
          for(let k=0;k<3;k++)r('#eff9f6b7',0,432+k*5,512,2);
        }else{
          for(let k=0;k<3;k++){
            const u=k*195+22;
            r('#171b1fa3',u,395,99,7);
            r('#181d20ac',u+46,402,6,51);
            r('#191e209e',u+26,452,45,4);
            for(const dx of [-15,90]){
              g('#342925ae','#1a1b1cbf',u+dx,380,27,43);
              for(const i of [3,23])r('#1a1c1dbb',u+dx+i,423,2.5,31);
            }
            if(warm){
              r('#1b21288e',u+49,150,2,139);
              g('#70462fb3','#ffdc80bf',u+33,289,34,20);
              r('#fff1bcd9',u+34,309,32,3);
            }
          }
        }
        if(n===0||n===3){
          r('#132027b1',300,422,61,50);
          for(let j=0;j<64;j++){
            const a=random()*2-1,py=416-(1-a*a)*83*random();
            c.beginPath(); c.moveTo(330,423); c.lineTo(331+a*56,py);
            c.strokeStyle='#384f2eac';c.lineWidth=1.7;c.stroke();
            c.beginPath();c.ellipse(330+a*56,py,4,16,a*.78,0,Math.PI*2);
            c.fillStyle=random()>.57?'#799146ac':'#475b39af';c.fill();
          }
        }
        g('#24323d00','#141a22ad',0,464,512,48);
        for(let i=0;i<4;i++){
          const x=128*i;
          r('#0b151b80',x,0,7,512);r('#d2e1e57e',x+7,0,2,512);
          r('#15202760',x+125,0,3,512);
        }
        c.restore();
      }
      const strokes={
        A:'08 30 68 /16 56',B:'08 00 40 61 63 44 04 /44 65 67 48 08',
        C:'61 50 10 01 07 18 58 67',D:'00 08 38 67 61 40 00',E:'60 00 08 68 /04 54',
        H:'00 08 /60 68 /04 64',I:'10 50 /30 38 /18 58',K:'00 08 /05 60 /24 68',
        L:'00 08 68',N:'08 00 68 60',O:'10 50 61 67 58 18 07 01 10',
        P:'08 00 50 61 63 54 04',R:'08 00 50 61 63 54 04 /34 68',
        S:'61 50 10 01 03 14 54 65 67 58 18 07',T:'00 60 /30 38',
        U:'00 07 18 58 67 60',V:'00 38 60',W:'00 18 34 58 60',Y:'00 34 60 /34 38',
        Z:'00 60 08 68',0:'10 50 61 67 58 18 07 01 10',1:'11 30 38 /18 58',
        2:'01 10 50 61 63 08 68',5:'60 00 04 54 65 67 58 08',7:'00 60 18'
      };
      function plate(i,name,bg,fg,width,weight){
        const x=i%2*1024,y=512+128*Math.floor(i/2);
        r(bg,x,y,1024,128);
        g('#ffffff19','#0000000a',x,y,1024,127);
        c.strokeStyle=fg;c.lineWidth=weight;c.lineCap='round';c.lineJoin='round';
        c.beginPath();
        const dx=width/(name.length*9-3);
        for(let j=0;j<name.length;j++){
          if(name[j]===' ')continue;
          for(const part of strokes[name[j]].split(' /')){
            part.split(' ').forEach((pt,k)=>{
              const xx=x+512-width/2+(9*j+Number(pt[0]))*dx;
              const yy=y+28+Number(pt[1])*9;
              if(k===0)c.moveTo(xx,yy);else c.lineTo(xx,yy);
            });
          }
        }
        c.stroke();
      }
      plate(0,'215','#334858','#f6fbff',430,12);
      plate(1,'207','#334858','#f6fbff',430,12);
      plate(2,'DOWNTOWN DENTAL','#374957','#edf7f7',902,9);
      plate(3,'SUKIYAKI HOUSE','#181d23','#f1f3dd',932,6);
      plate(4,'CANADIAN BLOOD SERVICES','#f4f3ee','#b2192b',966,8);
      plate(5,'PENN WEST PLAZA','#455f71','#f5faf9',910,7);
      plate(6,'DOWNTOWN DENTAL','#dce3e4','#28434e',882,7);
      plate(7,'207','#dce3e4','#28434e',460,14);
    });
  }

  // 8 bays x 4 material rows. Single-family siding, smooth stucco, low-rise
  // masonry and anodised apartment panels share one opaque, mipmapped atlas.
  // Row and bay selections are inferences from size, height and district.
  // Sources for the local housing vocabulary, not parcel-level certifications:
  // https://www.heritageinspiresyyc.org/heritage-places/communities-hillhurst-sunnyside/
  // https://hermis.alberta.ca/ARHP/Details.aspx?DeptID=1&ObjectID=4664-0410
  // https://www.yyccondos.com/calgary-condo-building-characteristics/materials/brick-exteriors/neighbourhoods/beltline
  function residences(){
    const rand=seed('clapboard');
    return canvas(1024,512,(c,r,g)=>{
      for(let row=0;row<4;row++){
        const y=row*128,frame=row===3?'#363f45':'#f6f5ed';
        r(row===2?'#ad6b52':'#f1eee7',0,y,1024,128);
        if(!row)for(let i=0;i<128;i+=8){
          g('#3e423e58','#8d897600',0,y+i,1024,3);
          r('#ffffffad',0,y+i+7,1024,1);
        }
        if(row===2)for(let i=0;i<128;i+=4)for(let a=-(i%8);a<1024;a+=10){
          r(rand()<.5?'#68281464':'#eda87d47',a,y+i,9.4,3.5);
          r('#edd0ab55',a,y+i,10,.6);
        }
        if(row===1)for(let i=0;i<1900;i++)r('#685e4614',rand()*1024,y+rand()*128,1,1);
        if(row===3)for(let i=0;i<1024;i+=32)r('#25343856',i,y,1.2,128);
        for(let bay=1;bay<8;bay++){
          const x=128*bay;
          if(bay===7){
            r('#353c40',x+7,y+20,114,108);
            for(let i=0;i<5;i++){
              const p=y+24+20*i;
              g('#f2eee4','#d3cfc5',x+11,p,106,19);
              for(let k=0;k<4;k++){
                const u=x+14+k*26;
                r('#9c9c97',u,p+3,22,12);
                r(i?'#dfdcd2':'#354554',u+1,p+4,21,11);
              }
            }
          }else if(bay===6){
            g('#2e3545aa','#25282b00',x+27,y+22,74,106);
            r(frame,x+35,y+26,58,102);
            r(row===2?'#302e2e':'#564332',x+40,y+31,48,97);
            g('#283841','#61747b',x+46,y+38,36,37);
            r('#aaa594',x+63,y+38,1.8,37);
            r('#b9b9b1',x+46,y+55,36,2);
            for(let i=0;i<2;i++)g('#332c26','#65574b',x+45+i*20,y+83,17,37);
            r('#e8d8ac',x+42,y+80,3,9);
            r('#414246',x+23,y+44,8,15);r('#fbe2a5',x+24,y+46,6,10);
          }else {
            const ww=row===3?114:[0,48,75,98,84,61][bay],x0=x+(128-ww)/2;
            const top=y+(row===3?9:22),hh=row===3?105:bay===4?86:68;
            g('#191c1c74','#25282b00',x0-4,top-2,ww+8,hh+13);
            r(frame,x0,top,ww,hh);
            r('#181e21',x0+3,top+3,ww-6,hh-6);
            c.clearRect(x0+5,top+5,ww-10,hh-10);
            c.globalAlpha=.47;
            g('#20364b','#607681',x0+5,top+5,ww-10,hh-10);
            c.globalAlpha=1;
            if(bay%2){
              const blind=bay===5?hh*.62:hh*.27;
              r('#f4ebd487',x0+5,top+5,ww-10,blind);
              for(let j=5;j<blind;j+=3)r('#59646055',x0+5,top+5+j,ww-10,.7);
            }else r('#faecdc52',x0+6,top+6,ww*.16,hh-12);
            if(bay!==1)r(frame,x+63,top+3,2,hh-6);
            if(row!==3 && bay!==4)r(frame,x0+3,top+hh*.42,ww-6,2.5);
            r(row===2?'#e1d0b0':frame,x0-3,top+hh,ww+6,3);
            g('#161c215d','#22222200',x0-3,top+hh+3,ww+6,7);
          }
        }
        g('#070e1839','#161c2400',0,y,1024,19);
      }
    });
  }

  // Each column of windows stays aligned through the height of a residential
  // stack. Alternate occupants can close blinds independently of the frame.
  // The final two rows contain balcony guards and isolated metal/louvre trims.
  function suiteAtlas(){
    const rng=seed('north-facing suites');
    return canvas(2048,1024,(c,r,g)=>{
      const palette=['#ebebe5','#966855','#38434e'];
      for(let row=0;row<6;row++)for(let b=0;b<16;b++){
        const kind=row>>1,form=b>>2,modern=kind===2;
        const trim=modern?'#2b3439':kind?'#a6a098':'#cecec7';
        const ww=modern?121:[62,88,102,112][form],hh=modern?111:[69,78,83,106][form];
        const x=(128-ww)/2,y=modern?8:form===3?14:20;
        c.save();c.translate(b*128,row*128);
        r(palette[kind],0,0,128,128);
        if(kind===1){
          for(let j=0;j<26;j++)for(let i=-1;i<11;i++){
            const xx=i*13+(j%2)*6.5;
            r(rng()>.41?'#402a272f':'#f3d1ae35',xx,j*5,12,4.45);
            r('#f3dfcd4a',xx,j*5,13,.57);
          }
        }else{
          r('#081a232b',0,0,1.2,128);
          r('#fff4da59',1.5,0,.8,128);
          r('#081a232e',0,127,128,1);
        }
        // Sill stains, drip cap and reflected light on recessed reveals.
        for(let j=0;j<9;j++){
          const xx=x+rng()*ww;
          g('#241d141c','#3c353200',xx,y+hh,1+rng()*4,Math.min(126-y-hh,7+rng()*29));
        }
        g('#11232a5c','#11232a05',x-3,y-2,ww+6,hh+8);
        r('#242b2e',x,y,ww,hh);
        r(trim,x+1.4,y+2,ww-2.8,hh-3.8);
        const n=modern||form>1?3:2,step=(ww-5.2)/n,top=y+5,h=hh-9;
        const tint=rng(),drop=rng(),fabric=rng()<.5?'#d9d7c8':'#a29483';
        for(let i=0;i<n;i++){
          const a=x+3.6+i*step,w=step-2;
          c.clearRect(a,top,w,h);c.globalAlpha=modern?.36:.52;
          g('#15232d',tint<.22?'#293b4e':tint<.64?'#435967':'#677a7b',a,top,w,h);
          c.globalAlpha=1;
          if(drop<.56){
            // A sheer curtain drops to floor level. It gathers on one side
            // of the opening, leaving a gap behind the sliding-panel track.
            const coverage=drop<.16?.82:i===0||i===n-1?.46:.03;
            for(let k=0;k<w*coverage;k+=2.6){
              const sx=i===0?a+k:a+w-k-2.6;
              r(fabric+(rng()>.55?'6b':'8e'),sx,top,2.6,h-.2);
              r('#23252f42',sx,top,.79,h);
            }
            r('#182b3bae',a,top+h*.86,w,h*.14);
          }else if(drop<.91){
            const height=(.16+.72*rng())*h;
            r(fabric+'97',a,top,w,height);
            for(let j=1;j<height;j+=2.7)r('#46474555',a,top+j,w,.87);
            r('#272a30a3',a,top+height,w,1.24);
          }else{
            r('#f9eaba64',a+3,top+9,w-5,2.2);
            g('#d5b36b6e','#94693d11',a,top+11,w,h*.63);
          }
          g('#0c19259b','#0c192500',a,top,w,Math.min(17,h*.34));
          r('#0f191f7b',a,top,2.5,h);r('#ecf3fc49',a+w-.82,top,1.3,h);
          r('#1d232633',a,top+h-3,w,2.2);
          if(form!==3&&i===0){
            r(trim,a,top+h*.62,w,2.1);r('#0d172559',a,top+h*.62+2,w,.92);
          }
        }
        r('#2d323296',x-2,y+hh,ww+4,2);
        r(modern?'#838d94':'#dfdaca',x-2,y+hh+2,ww+4,1.9);
        g('#20232d72','#20232d00',x-2,y+hh+4,ww+4,Math.min(9,124-y-hh));
        g('#17202743','#17202700',0,0,128,16);
        if(modern)r('#131a20',0,0,128,3.4);
        c.restore();
      }
      for(let i=0;i<16;i++){
        const x=i*128;
        for(let j=0;j<2;j++){
          const y=768+128*j;
          if(j===0){
            c.globalAlpha=.55;
            g(i%2?'#788b96':'#9babb3','#2e4655',x,y,128,128);
            c.globalAlpha=1;
            r('#56657395',x,y+53,128,75);
            if(i%3===0){
              r('#19262bb8',x+15,y+57,51,57);
              for(let k=0;k<18;k++)r(rng()>.58?'#637951b6':'#3e562ba1',x+4+rng()*62,y+25+rng()*31,4+rng()*7,13);
            }else if(i%3===1){
              r('#34373a70',x+33,y+48,50,54);r('#35322d70',x+23,y+81,67,18);
            }
          }else{
            g('#a49e92','#4c5557',x,y,128,128);
            for(let k=0;k<21;k++)r('#262a2e92',x+k*6.2,y,2.4,128);
          }
          for(let x1 of [x+1,x+63,x+123]){
            r('#323a41',x1,y,3.8,128);r('#d3dadc',x1,y,1.32,128);
          }
          g('#d7d9d9','#38434b',x,y,128,7);
          g('#3d414a','#9e9c93',x,y+123,128,5);
        }
      }
    });
  }
  function membrane() {
    const rand=seed('membrane');
    return canvas(512,512,(c,r,g) => {
      r('#d3d5d4',0,0,512,512);
      for(let i=0;i<512;i+=32) {
        r('#454f5014',i,0,1,512);
        r('#fafffc28',i+1,0,1,512);
        for(let j=0;j<512;j+=128) r('#343a400a',i,j+((i/32)%2)*64,32,1);
      }
      for(let i=0;i<1800;i++) r('#2430300e',rand()*512,rand()*512,1+rand()*5,1+rand()*3);
      for(let i=0;i<45;i++) g('#2430300b','#24303000',rand()*512,rand()*512,5+rand()*30,10+rand()*35);
    });
  }
  function fan() {
    return canvas(128,128,(c,r,g) => {
      r('#8c9293',0,0,128,128);
      g('#edf0eb','#a4aba9',3,3,122,122);
      c.fillStyle='#343f43'; c.beginPath(); c.arc(64,64,54,0,Math.PI*2); c.fill();
      c.translate(64,64);
      for(let i=0;i<8;i++) {
        c.rotate(Math.PI/4); c.fillStyle='#687376'; c.beginPath();
        c.moveTo(0,0); c.lineTo(-13,43); c.lineTo(6,48); c.lineTo(8,32); c.fill();
        r('#a2a79e',-1,-52,2,104);
      }
      for(let i=6;i<54;i+=6) {
        c.strokeStyle='#969e9c'; c.beginPath(); c.arc(0,0,i,0,Math.PI*2); c.stroke();
      }
    });
  }

  function surface(map, panorama, selected, name) {
    // UV frequency and room size in metres, shared by every wall of the
    // same material. Use actual atlas rows, so the interior stays in its
    // opening even on clipped or diagonal survey edges.
    const finish=name.startsWith('finish ')?Number(name.slice(7)):-1;
    const rooms=new T.Vector4(0,0,0,0);
    if(finish>=0 && finish<=9){
      const [w,h,cols,rows]=finishes[finish], group=finish<4?3:2;
      rooms.set(cols/group,rows,w*group,h);
    }else if(finish>=10 && finish<=12){
      rooms.set(8,1,finish===12?8.8:7.2,finish===12?5.25:4.25);
    }
    const mat = new T.MeshPhongMaterial({
      map:map || null, vertexColors:true, shininess:22, specular:0x141414
    });
    // Vertex colours are packed as UNORM bytes in the [0,2] linear range.
    mat.color.setRGB(2,2,2);
    mat.onBeforeCompile = shader => {
      shader.uniforms.pickSerial = selected;
      shader.uniforms.skylineMap = {value:panorama};
      shader.uniforms.cgyRoomSize = {value:rooms};
      shader.vertexShader = [
        'attribute float serial;',
        'uniform float pickSerial;',
        'varying float isPicked;',
        'varying vec2 facadeCoord;',
        shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\nisPicked = 1.0 - step(0.4,abs(serial-pickSerial));\nfacadeCoord = vec2(dot(position.xz,vec2(0.00039,0.00032)),position.y);')
      ].join('\n');
      shader.fragmentShader = [
        'varying float isPicked;',
        'varying vec2 facadeCoord;',
        'uniform sampler2D skylineMap;',
        'uniform vec4 cgyRoomSize;',
        shader.fragmentShader.replace('#include <opaque_fragment>', `
          #ifdef USE_MAP
            float glazing = 1.0 - diffuseColor.a;
            if (glazing > 0.015) {
              vec3 sight = normalize(vViewPosition);
              vec3 mirrorDir = inverseTransformDirection(reflect(-sight,normal),viewMatrix);
              vec2 panoCoord = vec2(0.5 + atan(mirrorDir.z,mirrorDir.x)*0.15915494,
                                    0.5 + asin(clamp(mirrorDir.y,-1.0,1.0))*0.31830989);
              // Apparent horizon drops on the upper floors. A small amount of
              // parallax keeps adjacent buildings from mirroring the same tower.
              panoCoord += vec2(facadeCoord.x,clamp(facadeCoord.y*0.0016,-0.02,0.195));
              float grazing = pow(clamp(1.0-dot(normal,sight),0.0,1.0),3.0);
              vec3 mirror = texture2D(skylineMap,panoCoord).rgb;
              float clearSky=smoothstep(0.42,0.71,panoCoord.y);
              vec3 reflectionTint=mix(vec3(0.71,0.79,0.81),vec3(0.64,0.84,0.96),clearSky);
              // Keep the tint of smoked, copper and green curtain walls. Warm
              // blinds stay visible even when neighbouring windows catch sky.
              vec3 tintCurve=clamp(sqrt(max(vColor.rgb,vec3(0.0))*2.0),vec3(.48),vec3(1.18));
              reflectionTint*=mix(vec3(1.),tintCurve,.78);
              float daylight=.39+.12*clearSky+.40*grazing;
              // Ray from the pane to the first interior surface. Side
              // returns, suspended lights and the back wall move behind
              // the pressure caps as the driver passes a lobby. No depth
              // texture, blended geometry or additional render pass.
              float roomDist=length(vViewPosition);
              if(cgyRoomSize.x>0. && roomDist<86.){
                vec3 upAxis=mat3(viewMatrix)*vec3(0.,1.,0.);
                vec2 roomUV=vMapUv*cgyRoomSize.xy;
                vec2 bay=fract(roomUV);
                float id=fract(dot(floor(roomUV),vec2(.4381,.7337))+facadeCoord.x*.37);
                vec2 inward=-vec2(dot(sight,cross(upAxis,normal)),dot(sight,upAxis));
                vec2 rate=inward/cgyRoomSize.zw;
                vec2 side=mix(bay,1.-bay,step(vec2(0.),rate))/max(abs(rate),vec2(.0001));
                float back=(3.2+id*2.1)/max(dot(sight,normal),.001);
                float travel=min(back,min(side.x,side.y));
                vec2 hit=bay+travel*rate;
                float depth=travel/back;
                float ceiling=smoothstep(.975,1.,hit.y);
                float returnWall=1.-smoothstep(.0,.044,min(hit.x,1.-hit.x));
                float lightWell=1.-smoothstep(.029,.055,abs(fract(depth*2.)-.5));
                float panelLight=ceiling*lightWell*smoothstep(.12,.18,min(hit.x,1.-hit.x));
                float rear=smoothstep(.94,1.,depth);
                float bayPartition=1.-smoothstep(.012,.025,abs(fract(hit.x*4.)-.5));
                float occlusion=.69+.22*depth-.26*returnWall-.13*bayPartition*rear;
                vec3 warmth=mix(vec3(.72,.85,1.),vec3(1.,.78,.52),smoothstep(.52,.72,id));
                vec3 interior=outgoingLight*(occlusion+.35*ceiling);
                interior+=warmth*(.015+.06*id)*(.11+.67*ceiling+.52*rear+3.5*panelLight);
                float clearPane=smoothstep(.105,.47,glazing)*(1.-smoothstep(42.,86.,roomDist));
                outgoingLight=mix(outgoingLight,interior,clearPane*(1.-grazing)*.79);
              }
              outgoingLight=mix(outgoingLight,mirror*reflectionTint,glazing*daylight);
            }
          #endif
          outgoingLight = mix(outgoingLight,vec3(0.012,1.0,0.81), 0.57*isPicked);
          #include <opaque_fragment>`)
      ].join('\n');
    };
    return mat;
  }

  // Fixed-size pages keep construction from retaining several simultaneous
  // double-precision JS copies of large downtown meshes. No spread on large arrays.
  class Pages {
    constructor(Type,stride) {
      this.Type=Type;this.stride=stride;this.length=0;this.pages=[];
      this.size=stride*8192;this.cursor=this.size;
    }
    push(a,b,c) {
      if(this.cursor===this.size) {
        this.tail=new this.Type(this.size);this.pages.push(this.tail);this.cursor=0;
      }
      this.tail[this.cursor++]=a;
      if(this.stride>1)this.tail[this.cursor++]=b;
      if(this.stride>2)this.tail[this.cursor++]=c;
      this.length+=this.stride;
    }
    pack(Type=this.Type) {
      const data=new Type(this.length);
      for(let i=0;i<this.pages.length;i++) {
        data.set(this.pages[i].subarray(0,Math.min(this.length-i*this.size,this.size)),i*this.size);
      }
      this.tail=null;this.pages.length=0;
      return data;
    }
  }
  // One batch per finish. Store only building keys with geometry in the batch.
  class Batch {
    constructor(map,name,detail) {
      this.map=map; this.detail=detail;
      this.far=name==='distant';this.roof=name==='roofs';
      this.name=name;
      this.p=new Pages(Float32Array,3); this.uv=new Pages(Float32Array,2);
      this.color=new Pages(Uint8ClampedArray,3); this.serial=new Pages(Uint16Array,1);
      this.i=new Pages(Uint32Array,3);
      this.ranges=[];
    }
    begin(entry) {
      if(this.current===entry) return;
      this.current=entry;
      const range={batch:this,entry,start:this.i.length,first:this.p.length/3};
      entry.ranges.push(range);
      this.ranges.push(range);
    }
    vertex(x,y,z,u,v,col,k=1) {
      this.p.push(x,y,z); this.uv.push(u,v); this.serial.push(this.current.serial);
      this.color.push(col.r*k*127.5,col.g*k*127.5,col.b*k*127.5);
    }
    wall(a,b,lo,hi,c,u=0,v=0,du=1,dv=1,shade=1) {
      const f=this.p.length/3;
      this.vertex(a[0],lo,a[1],u,v,c,shade); this.vertex(b[0],lo,b[1],u+du,v,c,shade);
      this.vertex(b[0],hi,b[1],u+du,v+dv,c); this.vertex(a[0],hi,a[1],u,v+dv,c);
      this.i.push(f,f+1,f+2);this.i.push(f,f+2,f+3);
    }
    deck(points,y,col,tiled=false,bottom=false) {
      const f=this.p.length/3;
      if(tiled) {
        for(const [x,z] of points) this.vertex(x,y,z,x/15,z/15,col);
      } else {
        for(let j=0;j<4;j++) this.vertex(points[j][0],y,points[j][1],j===1||j===2?1:0,j>=2?1:0,col);
      }
      if(points.length===4 && !tiled) {
        if(bottom) {this.i.push(f,f+2,f+1);this.i.push(f,f+3,f+2);}
        else {this.i.push(f,f+1,f+2);this.i.push(f,f+2,f+3);}
      } else {
        for(const [a,b,c] of T.ShapeUtils.triangulateShape(points.map(p=>new T.Vector2(...p)),[])) {
          this.i.push(f+a,f+c,f+b);
        }
      }
    }
    finish(scene,panorama,selected) {
      const geo=new T.BufferGeometry();
      for(const [key,array,size] of [['position',this.p,3],['color',this.color,3],['uv',this.uv,2],['serial',this.serial,1]]) {
        const arr=array.pack();
        geo.setAttribute(key,new T.BufferAttribute(key==='color'?new Uint8Array(arr.buffer):arr,size,key==='color'));
      }
      geo.setIndex(new T.BufferAttribute(this.i.pack(geo.attributes.position.count<65535?Uint16Array:Uint32Array),1));
      geo.computeVertexNormals(); geo.computeBoundingSphere();
      const normals=geo.attributes.normal.array, packed=new Int8Array(normals.length);
      for(let j=0;j<normals.length;j++)packed[j]=Math.round(normals[j]*127);
      geo.setAttribute('normal',new T.BufferAttribute(packed,3,true));
      this.backup=geo.index.array.slice();geo.index.setUsage(T.DynamicDrawUsage);
      geo.setDrawRange(0,this.backup.length);
      const mesh = new T.Mesh(geo,surface(this.map,panorama,selected,this.name));
      mesh.castShadow=true; mesh.receiveShadow=true; mesh.name='Exterior / '+this.name;
      this.mesh=mesh;
      // Coarse AABB tests keep picking cheap even when thousands of parcels share a texture.
      const pos=geo.attributes.position, tmp=new T.Vector3();
      this.ranges.forEach((range,j) => {
        const next=this.ranges[j+1];
        range.end=next?next.start:geo.index.count;
        const stop=next?next.first:pos.count, bounds=new T.Box3();
        for(let i=range.first;i<stop;i++) bounds.expandByPoint(tmp.fromBufferAttribute(pos,i));
        range.bounds=bounds;
      });
      const ranges=this.ranges, localRay=new T.Ray(), inv=new T.Matrix4(),original=new T.BufferAttribute(this.backup,1);
      mesh.raycast = function(raycaster,out) {
        localRay.copy(raycaster.ray).applyMatrix4(inv.copy(this.matrixWorld).invert());
        const {start,count}=geo.drawRange, active=geo.index;
        try {
          // Picking still sees measured geometry outside the current camera
          // cull, e.g. after a direct map jump or a planning-mode raycast.
          geo.index=original;
          for (const range of ranges) {
            if (!range.entry.visible || !localRay.intersectsBox(range.bounds)) continue;
            geo.setDrawRange(range.start,range.end-range.start);
            T.Mesh.prototype.raycast.call(this,raycaster,out);
          }
        } finally {
          geo.index=active;geo.setDrawRange(start,count);
        }
      };
      this.p=this.uv=this.color=this.serial=this.i=null;
      if(this.far) {
        // The measured, full-resolution mesh remains the picking surface.
        geo.setDrawRange(0,0);mesh.visible=false;mesh.raycast=()=>{};
      }
      scene.add(mesh);
      return mesh;
    }
    compact() {
      if(!this.mesh)return 0;
      const geo=this.mesh.geometry, index=geo.index;let write=0;
      for(const r of this.ranges) {
        const e=r.entry;
        if(!e.visible || !e.body || (this.detail&&!e.detail) || (!this.roof&&this.far!==e.far))continue;
        index.array.set(this.backup.subarray(r.start,r.end),write);
        write+=r.end-r.start;
      }
      geo.setDrawRange(0,write);this.mesh.visible=write>0;
      if(write) {
        if(index.clearUpdateRanges) {
          index.clearUpdateRanges();index.addUpdateRange(0,write);
        }
        index.needsUpdate=true;
      }
      return write/3;
    }
  }

  function ringOf(points) {
    const ring=[];
    for(const p of points) {
      if(!Number.isFinite(p[0]+p[1])) return null;
      if(!ring.length || length(ring[ring.length-1],p)>.03) ring.push(p);
    }
    if(ring.length>2 && length(ring[0],ring[ring.length-1])<.03) ring.pop();
    if(ring.length<3) return null;
    const area=T.ShapeUtils.area(ring.map(([x,z])=>new T.Vector2(x,z)));
    if(Math.abs(area)<.01) return null;
    // Negative XZ area corresponds to an upward-facing winding in Three.
    return area>0?ring.reverse():ring;
  }
  function sides(points,callback) {
    for(let j=0;j<points.length;j++) {
      const a=points[j], b=points[(j+1)%points.length], len=length(a,b);
      callback(a,b,len,(b[0]-a[0])/len,(b[1]-a[1])/len,j);
    }
  }
  // Collinear survey points stay in place. Join their texture coordinates and
  // align the pilasters to the entire elevation rather than to each fragment.
  function elevations(points) {
    const edges=[], runs=[];
    sides(points,(a,b,len,ux,uz)=>edges.push({a,b,len,ux,uz}));
    const n=edges.length;
    let first=0, sharpest=1;
    for(let i=0;i<n;i++) {
      const a=edges[(i+n-1)%n], b=edges[i], dot=a.ux*b.ux+a.uz*b.uz;
      if(dot<sharpest) {first=i;sharpest=dot;}
    }
    let group=null;
    for(let i=0;i<n;i++) {
      const edge=edges[(first+i)%n];
      if(!group || edge.ux*group.ux+edge.uz*group.uz<.9993) {
        group={ux:edge.ux,uz:edge.uz,span:0,edges:[]};runs.push(group);
      }
      edge.t=group.span;group.span+=edge.len;group.edges.push(edge);
    }
    return runs;
  }
  function at(run,d) {
    const {a,ux,uz,t}=run.edges.find(e=>e.t+e.len>=d)||run.edges[run.edges.length-1];
    return [a[0]+ux*(d-t),a[1]+uz*(d-t),ux,uz];
  }
  // Keep service equipment within concave surveyed outlines. Reject centres
  // outside the footprint as well as centres too close to a perimeter wall.
  function clearance(pts,x,z) {
    let inside=false, nearest=Infinity;
    sides(pts,([ax,az],[bx,bz],len,ux,uz)=>{
      if((az>z)!==(bz>z) && x<ax+(z-az)*(bx-ax)/(bz-az))inside=!inside;
      const v=clamp((x-ax)*ux+(z-az)*uz,0,len);
      nearest=Math.min(nearest,(x-ax-ux*v)**2+(z-az-uz*v)**2);
    });
    return inside?Math.sqrt(nearest):0;
  }
  function rectangle(points) {
    if(points.length!==4) return false;
    for(let i=0;i<4;i++) {
      const p=points[i],a=points[(i+1)%4],b=points[(i+3)%4];
      if(Math.abs((a[0]-p[0])*(b[0]-p[0])+(a[1]-p[1])*(b[1]-p[1]))>.012*length(a,p)*length(b,p)) return false;
    }
    return true;
  }
  function upperPlate(base,bounds) {
    // Clip to the original measured contour along all four local axes. No
    // upper-storey envelope extends into the right-of-way or over a neighbour.
    const slope=.0445,den=1+slope*slope;
    let poly=base.map(([x,z])=>[x+slope*z,z-slope*x]);
    for(let axis=0;axis<2;axis++) {
      const values=base.map(([x,z])=>axis?z-slope*x:x+slope*z);
      const min=Math.min(...values),size=Math.max(...values)-min;
      for(const edge of [0,2]) {
        const limit=min+size*bounds[axis+edge],dir=edge===0?1:-1;
        const out=[];
        for(let i=0,j=poly.length-1;i<poly.length;j=i++) {
          const a=poly[j],b=poly[i],p=dir*(a[axis]-limit),q=dir*(b[axis]-limit);
          if((p>=0)!==(q>=0)){
            const t=p/(p-q);
            out.push([a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])]);
          }
          if(q>=0)out.push(b);
        }
        poly=out;
      }
    }
    return ringOf(poly.map(([x,z])=>[(x-slope*z)/den,(z+slope*x)/den]));
  }

  // Cut both slopes at the same ridge line. In particular, do not drop a
  // rectangular roof over the measured bay windows or a neighbour's lot.
  // The measured maximum height is the ridge, not the eaves.
  function gable(base,longest,top,h,roof,color,trim,ratio){
    const {ux,uz}=longest;
    const distance=([x,z])=>z*ux-x*uz;
    const values=base.map(distance),lo=Math.min(...values),hi=Math.max(...values);
    const half=(hi-lo)/2,mid=lo+half;
    const rise=Math.min(h-2.48,half*ratio,h*.38);
    if(half<1.15 || rise<.48)return top;
    const slopes=[[],[]],eave=top-rise;
    let cuts=0;
    for(let i=0;i<base.length;i++){
      const a=base[i],j=(i+1)%base.length,b=base[j],p=values[i]-mid,q=values[j]-mid;
      if(p<=0)slopes[0].push(a);
      if(p>=0)slopes[1].push(a);
      if(p*q<0){
        const t=p/(p-q),cut=[a[0]+t*(b[0]-a[0]),a[1]+t*(b[1]-a[1])];
        slopes[0].push(cut);slopes[1].push(cut);cuts++;
      }
    }
    // Complex wings may cross the line more than twice. Keep such a parcel
    // flat rather than create a bridging triangle across an opening.
    if(cuts>2 || slopes.some(s=>s.length<3))return top;
    const level=p=>Math.max(eave,top-rise*Math.abs(distance(p)-mid)/half);
    for(const slope of slopes){
      const f=roof.p.length/3;
      for(const p of slope)roof.vertex(p[0],level(p),p[1],p[0]/4,p[1]/4,color);
      for(const [a,b,c] of T.ShapeUtils.triangulateShape(slope.map(p=>new T.Vector2(...p)),[])) {
        roof.i.push(f+a,f+c,f+b);
      }
      sides(slope,(a,b)=>{
        const ya=level(a),yb=level(b);
        if(ya>top-.0001&&yb>top-.0001 || Math.max(ya,yb)<eave+.001)return;
        const i=roof.p.length/3;
        roof.vertex(a[0],eave,a[1],0,0,trim);
        roof.vertex(b[0],eave,b[1],0,0,trim);
        roof.vertex(b[0],yb,b[1],0,0,trim,.71);
        roof.vertex(a[0],ya,a[1],0,0,trim,.71);
        if(yb>eave)roof.i.push(i,i+1,i+2);
        if(ya>eave)roof.i.push(i,i+2,i+3);
      });
    }
    return eave;
  }

  window.makeFacades=function(scene,buildings,ground,roads) {
    const selected={value:-1}, records=new Map(), ids=[null];
    const panorama=reflections(), batches=new Map(), meshes=[];
    const shade=new T.Color(0x575e60), metal=new T.Color(0xb0b4b1);
    const dark=new T.Color(0x36414b), vent=new T.Color(0x6a747b);
    const white=new T.Color(0xffffff);
    const streets=roads?.length && window.CG?.segments ?
      CG.segments(roads.filter(r=>r.points && !['rail','pedestrian','trail'].includes(r.kind))) : null;
    function get(key,entry) {
      if(!batches.has(key)) {
        let map=null;
        if(typeof key==='number') map=key<10?windows(key):key>=13?parkade(key):shops(key-10);
        if(key==='roofs') map=membrane();
        if(key==='fans') map=fan();
        if(key==='Penn West') map=pennAtlas();
        if(key==='residential') map=residences();
        if(key==='suites')map=suiteAtlas();
        if(key==='distant') map=windows(5);
        batches.set(key,new Batch(map,typeof key==='number'?'finish '+key:key,key==='detail'||key==='fans'));
      }
      const batch=batches.get(key);
      batch.begin(entry); return batch;
    }
    for(const building of buildings) {
      const {id,style}=building;
      const base=ringOf(building.ring);
      if(!base || records.has(id)) continue;
      const profile=addresses[building.struct], expression=profile?.[7];
      const entry={serial:ids.length,visible:true,body:true,detail:true,far:false,ranges:[],profile:profile?.[0]};
      ids.push(id); records.set(id,entry);
      const rand=seed(building.struct??id), pick=(n)=>Math.floor(rand()*n);
      const x=base.reduce((a,p)=>a+p[0],0)/base.length;
      const z=base.reduce((a,p)=>a+p[1],0)/base.length;
      const grade=ground(x,z), h=Math.max(2.5,Number(building.height)||5);
      const regency=expression==='regency',marriott=expression==='marriott';
      const centre=Math.abs(x+.0445*z-185)<185 && z>-209 && z<442;
      const y=grade+h, plinth=grade+.12, storey=plinth+Math.min(5.25,h*.76,h>38?5.25:4.25);
      let bottom=grade-1;
      for (const p of base) bottom=Math.min(bottom,ground(...p)-.45);
      const region=new T.Box3();
      for(const [px,pz] of base)region.expandByPoint(new T.Vector3(px,grade,pz));
      region.min.y=bottom;region.max.y=y+5;
      entry.bounds=region.expandByScalar(2);
      entry.center=region.getCenter(new T.Vector3()); entry.radius=entry.center.distanceTo(region.max);
      entry.height=h;
      const boxy=rectangle(base), width=length(base[0],base[1]), depth=length(base[1],base[2]);
      const dx=(base[1][0]-base[0][0])/width, dz=(base[1][1]-base[0][1])/width;
      const prof=elevations(base), longest=prof.reduce((a,b)=>a.span>b.span?a:b);
      const category=style || (h>80?'glass':h<17&&rand()>.4?'brick':h>37&&rand()>.5?'glass':'concrete');
      const k=profile?.[1]??(category==='glass'?pick(4):category==='brick'?(rand()<.6?7:9):category==='sandstone'?8:4+pick(3));
      const light=.77+.36*rand();
      const panel=profile?tint(profile[2],1.13):new T.Color(light*(.91+.15*rand()),light*(.95+.1*rand()),light*(.9+.16*rand()));
      const trim=profile?new T.Color(profile[3]):tint(k>=7?finishes[k][6]:finishes[k][4],.72+.42*rand());
      const crown=profile?trim.clone().multiplyScalar(.78):tint(k>=7?finishes[k][4]:'#888e90',.66+.44*rand());
      const floor=tint(['#939795','#b3b2ad','#888b8a','#e5e1d8','#bbbbb3'][pick(5)],.82+.3*rand());
      const solids=get('detail',entry),body=get('base',entry);
      const roofs=get('roofs',entry);
      const area=building.area??Math.abs(T.ShapeUtils.area(base.map(p=>new T.Vector2(...p))));
      const available=building.source==='city'&&!profile&&!style;
      const north=z<(window.CG?.river?.(x)??-600)-72 || z< -565&&Math.abs(x)>1120;
      const east=x>1250&&z>450, south=z>920&&x<350;
      const homes=north||east||south;
      const small=available && homes && area<265 && h<11.5 && longest.span<31;
      const garage=small && (area<56 && h<5.9 || h<4 && area<105);
      const apartment=available&&!small && area>155&&area<2250 && h>8 &&
        (homes || (x< -1330&&z<390 || z>705&&x<100 || x>730&&z<370 || z< -260) && h>19);
      const house=small||apartment;
      const retail=house?null:get(k>=13?k:h<6||k<4||h>38?12:10+pick(2),entry);
      // In the distance each surveyed edge gets one wall instead of separate
      // plinth, lobby, office rows and coping. Its endpoints and true roof stay
      // identical. Never simplify profiles with separate podiums or towers.
      if(!profile && !house && building.source==='city' && h<120) {
        entry.proxy=true;
        const far=get('distant',entry);
        const color=new T.Color([0xabc6d4,0x96bebf,0x877e7a,0xc3c9c7,0xf9e9d4,
          0xf3f6f6,0xd0b3a4,0xb0725b,0xebd0ac,0xa57666][k]).multiply(panel);
        const floors=Math.max(1,Math.round(h/finishes[k][1]));
        for(const run of prof)for(const e of run.edges) {
          far.wall(e.a,e.b,bottom,y,color,e.t/27,0,e.len/27,floors/8,.69);
        }
      }
      const awning=tint(['#575351','#3a4647','#3a505f','#333c41','#63554a'][pick(5)],.8+.25*rand());
      function box(cx,cz,ux,uz,w,d,lo,hi,col,lid,underside=false) {
        const a=ux*w/2,b=uz*w/2,e=-uz*d/2,f=ux*d/2;
        const pts=[[cx-a+e,cz-b+f],[cx+a+e,cz+b+f],[cx+a-e,cz+b-f],[cx-a-e,cz-b-f]];
        for(let i=0;i<4;i++) solids.wall(pts[i],pts[(i+1)%4],lo,hi,col,0,0,1,1,.8);
        if(lid==='fan') get('fans',entry).deck(pts,hi,white);
        else if(lid) solids.deck(pts,hi,lid);
        if(underside) solids.deck(pts,lo,dark,false,true);
      }
      function cornice(pts,lo,hi,col,overhang) {
        sides(pts,(a,b,len,ux,uz) => {
          if(building.source==='city') {
            // Three outward faces suffice for attached trims. No buried faces.
            if(len<4.8) return;
            const ox=-uz*overhang*.55,oz=ux*overhang*.55;
            const A=[a[0]+ox,a[1]+oz], B=[b[0]+ox,b[1]+oz];
            solids.wall(A,B,lo,hi,col,0,0,1,1,.68);
            if(len>=11) {
              solids.deck([A,B,b,a],hi,col);
              if(h>28 && len>14)solids.deck([A,B,b,a],lo,dark,false,true);
            }
            return;
          }
          if (len<1.5 || pts.length>18) {
            const ox=-uz*.045,oz=ux*.045;
            solids.wall([a[0]+ox,a[1]+oz],[b[0]+ox,b[1]+oz],lo,hi,col);
            return;
          }
          box((a[0]+b[0])/2-uz*overhang*.15,(a[1]+b[1])/2+ux*overhang*.15,ux,uz,
              len,overhang,lo,hi,col,col,true);
        });
      }
      function rib(run,d,w,depth,lo,hi,c) {
        const [px,pz,ux,uz]=at(run,d);
        const a=[px-ux*w*.5,pz-uz*w*.5],b=[px+ux*w*.5,pz+uz*w*.5];
        const A=[a[0]-uz*depth,a[1]+ux*depth], B=[b[0]-uz*depth,b[1]+ux*depth];
        solids.wall(A,B,lo,hi,c,0,0,1,1,.74);
        solids.wall(a,A,lo,hi,c,0,0,1,1,.72);
        solids.wall(B,b,lo,hi,c,0,0,1,1,.72);
      }
      // A framed entrance stays in the same detail range as its building.
      // The opening and kick plates line up with the two door leaves in shops().
      function entrance(run,t,w,header,finish){
        const [px,pz,ux,uz]=at(run,t);
        const post=w*.16, H=storey-plinth,transom=plinth+H*.63;
        const piece=(s,d,width,depth,low,high,colour,lid)=>
          box(px+ux*s-uz*d,pz+uz*s+ux*d,ux,uz,width,depth,low,high,colour,lid);
        const edge=(a,b,d,low,high,colour)=>solids.wall(
          [px+ux*a-uz*d,pz+uz*a+ux*d],[px+ux*b-uz*d,pz+uz*b+ux*d],low,high,colour);
        const brass=finish<4?metal:new T.Color(0xbfa477);
        const warm=tint(0xffeac3,1.43);
        // Shadow strip below the transom, stainless door pulls and a
        // non-slip threshold lifted just above the surrounding pavement.
        edge(-post,post,.037,transom-.11,transom,dark);
        edge(-post,post,.041,transom,transom+.033,metal);
        edge(-post,post,.046,plinth+.065,plinth+.171,shade);
        piece(0,.142,post*2+.15,.34,plinth-.12,plinth+.046,shade,metal);
        for(const sign of [-1,1]){
          piece(sign*w*.024,.096,.045,.052,plinth+H*.233,plinth+H*.416,brass,metal);
          piece(sign*post,.102,.056,.19,plinth,transom,dark,metal);
          const side=sign*w*.384;
          piece(side,.086,.145,.156,plinth+.07,header,finish<4?shade:trim,metal);
          piece(side,.187,.082,.082,plinth+1.59,plinth+2.14,warm,brass);
          piece(side,.178,.14,.125,plinth+2.14,plinth+2.21,brass,metal);
        }
      }
      // Mechanical service deck inside the setback. Reject a bank that
      // might straddle a notch or overhang a narrow end of the footprint.
      function plant(ring,level){
        const axis=elevations(ring).reduce((a,b)=>a.span>b.span?a:b);
        const {ux,uz}=axis;
        const [a,b]=at(axis,axis.span*.5);
        const cx=ring.reduce((s,p)=>s+p[0],0)/ring.length,cz=ring.reduce((s,p)=>s+p[1],0)/ring.length;
        for(const [u,v] of [[cx,cz],[a+uz*8,b-ux*8]]){
          const r=clearance(ring,u,v);
          if(r<4.5)continue;
          const w=Math.min(3,r*.38),n=r>7?4:3;
          const item=(t,d,width,depth,l,h,c,lid)=>box(u+ux*t-uz*d,v+uz*t+ux*d,ux,uz,width,depth,level+l,level+h,c,lid);
          item(0,0,n*w,w*2.45,0,.18,shade,dark);
          for(let j=0;j<n;j++){
            const t=w*(j-(n-1)*.5);
            item(t,w*.59,w*.88,w*.88,.18,1.34,vent,'fan');
          }
          item(0,-w*.59,w*(n-.22),w*.87,.18,1.82,crown,shade);
          item(0,-w*.59,w*(n-.13),w*.95,1.82,1.94,shade,metal);
          for(let j=0;j<2;j++)item((j-.5)*w*(n-1),0,.31,w*1.4,.18,.64,metal,vent);
          break;
        }
      }
      function screenedCrown(ring,lo,hi){
        if(hi-lo<1.37||h<30||k>6)return;
        const colour=crown.clone().lerp(vent,.29),shadow=colour.clone().multiplyScalar(.47);
        for(const run of elevations(ring)){
          const w=run.span;
          if(w<11.2)continue;
          const point=(t,d)=>{
            const [x,z,ux,uz]=at(run,t);
            return [x-uz*d,z+ux*d];
          };
          // A recessed mechanical screen below the coping. The dark joint
          // returns at each corner without moving the survey roof height.
          const n=Math.min(4,Math.ceil(w/17)),width=w/n;
          for(let j=0;j<n;j++){
            if((unitSeed(1,j,2)&3)===0)continue;
            const a=width*(j+.124),b=width*(j+.876),depth=hi-lo;
            const u=lo+.16*depth,v=lo+.81*depth;
            solids.wall(point(a,.063),point(b,.063),u,v,shadow,0,0,1,1,.43);
            for(let i=0;i<4;i++){
              const t=u+(v-u)*i/4;
              solids.wall(point(a,.126),point(b,.126),t,t+.084,colour);
            }
            solids.wall(point(a,.137),point(b,.137),v,v+.06,metal);
          }
          if(k<4){
            const a=point(0,.22),b=point(w,.22);
            solids.wall(a,b,lo+.036,lo+.184,shade);
            solids.deck([a,b,point(w,0),point(0,0)],lo+.182,colour);
          }
        }
      }
      function face(pts,lo,hi,finish,fins) {
        if(hi<=lo) return;
        const [bw,fh,cols,rows]=finishes[finish];
        const walls=get(finish,entry), floors=Math.max(1,Math.round((hi-lo)/(profile?.[4]??fh)));
        const v=pick(rows)/rows, accents=fins && (expression==='piers'||rand()<.68),dh=(hi-lo)/floors;
        const rhythm=3+pick(3), ceiling=4+pick(4);
        const runs=pts===base?prof:elevations(pts);
        for(const run of runs) {
          const len=run.span, bays=Math.max(1,Math.round(len/bw));
          if(len<1.08 || hi-lo<1.5) {
            for(const {a,b} of run.edges)body.wall(a,b,lo,hi,trim);
            continue;
          }
          // Use several aligned storey groups instead of visibly tiling a
          // single office pattern up the entire height of an office tower.
          for(let j=0;j<floors;j+=rows) {
            const first=lo+j*dh,n=Math.min(rows,floors-j),u=pick(cols)/cols;
            const colour=panel.clone().multiplyScalar(.94+rand()*.12);
            for(const e of run.edges) {
              const du=bays/(len*cols);
              walls.wall(e.a,e.b,first,first+n*dh,colour,u+du*e.t,v,du*e.len,n/rows,j===0 ? .73 : 1);
            }
          }
          if(len<6 || hi-lo<4.5) continue;
          const w=finish<4 ? .18 : finish<7 ? .35 : .46;
          if((fins && len>9) || len>20) {
            rib(run,w*.5,w,.18,lo,hi,trim);
            rib(run,len-w*.5,w,.18,lo,hi,trim);
          }
          if((fins||expression==='stone') && len>9) {
            const frequent=['piers','stone','grid'].includes(expression);
            const every=frequent?1:expression==='blade'?5:accents?rhythm:rhythm*2;
            const ribWidth=expression==='piers' ? .54 : frequent ? .36 : expression==='blade' ? .39 : .2;
            const relief=frequent ? .39 : expression==='blade' ? .71 : .25;
            for(let i=every;i<bays;i+=every)rib(run,i*len/bays,ribWidth,relief,lo,hi,trim);
          }
          // Project the first part of the glazed grid where small changes
          // in viewpoint read most strongly, within the nearby detail layer.
          if(centre && finish<=3 && len>7 && floors>=3){
            const stop=lo+dh*Math.min(4,floors);
            for(let j=1;j<bays;j++){
              if(fins && j%(accents?rhythm:rhythm*2)===0)continue;
              rib(run,j*len/bays,.074,.093,lo,stop,metal);
            }
            for(let j=1;j<=Math.min(floors-1,4);j++){
              const line=lo+dh*j;
              for(const {a,b,ux,uz} of run.edges){
                const A=[a[0]-uz*.078,a[1]+ux*.078],B=[b[0]-uz*.078,b[1]+ux*.078];
                solids.wall(A,B,line-.095,line,dark);
                solids.wall(A,B,line,line+.037,metal);
              }
            }
          }
          if(['bands','grid','stone','blade'].includes(expression) && len>3) {
            const step=expression==='blade'?5:expression==='stone'?Math.max(floors-1,1):1;
            const thick=expression==='grid' ? .65 : expression==='stone' ? .4 : .24;
            for(let j=step;j<floors;j+=step) {
              const yy=lo+dh*j;
              for(const {a,b,ux,uz} of run.edges) {
                const A=[a[0]-uz*.20,a[1]+ux*.20],B=[b[0]-uz*.20,b[1]+ux*.20];
                solids.wall(A,B,yy-thick*.5,yy+thick*.5,trim);
                if(expression==='stone'||expression==='blade')solids.deck([A,B,b,a],yy+thick*.5,trim);
              }
            }
          } else if(floors>10 && len>9) {
            for(let i=ceiling;i<floors-1;i+=10) {
              const yy=lo+dh*i;
              for(const {a,b,ux,uz} of run.edges) {
                const A=[a[0]-uz*.085,a[1]+ux*.085],B=[b[0]-uz*.085,b[1]+ux*.085];
                solids.wall(A,B,yy-.12,yy+.39,finish<4?dark:trim);
                solids.wall(A,B,yy+.39,yy+.48,metal);
              }
            }
          }
        }
      }
      // Larger flats share a single atlas for the glazed unit and balcony.
      // Solid lower corners of the slab occlude the threshold independently
      // from the glass coating, without extra draw calls per apartment.
      const unitSeed=(floor,bay,axis)=>{
        let v=((Number(building.struct)||entry.serial)^Math.imul(floor+1,16777619)^Math.imul(bay+3,85333)^Math.imul(axis,43801));
        v=Math.imul(v^(v>>>16),0x45d9f3b);return (v^(v>>>16))>>>0;
      };
      function balcony(run,t,w,depth,yy,palette,key,fascia,suites){
        const [cx,cz,ux,uz]=at(run,t);
        const offset=(x,d)=>[cx+ux*x-uz*d,cz+uz*x+ux*d];
        const a=offset(-w/2,0),b=offset(w/2,0),A=offset(-w/2,depth),B=offset(w/2,depth);
        solids.deck([A,B,b,a],yy,shade,false,true);
        solids.deck([A,B,b,a],yy+.14,fascia);
        for(const [l,r] of [[A,B],[a,A],[B,b]]){
          solids.wall(l,r,yy,yy+.16,fascia,0,0,1,1,.55);
          suites.wall(l,r,yy+.16,yy+1.09,palette,((key&15)+.007)/16,(key&64)?.126:.001,.0616,.123,.69);
          solids.wall(l,r,yy+1.09,yy+1.145,metal);
        }
      }
      // https://www.calgary.ca/content/dam/www/pda/pd/documents/heritage-planning/heritage-walking-tours/heritage-stephen-ave-historical-walk-tour.pdf
      // Five sandstone fronts are preserved along Stephen Avenue. The
      // survey splits their long elevation at a number of door returns.
      // Compute bay positions in the local street axis across those cuts.
      function hotelPodium(podium){
        const stone=get(8,entry),pane=get(marriott?2:4,entry);
        const cuts=[191.4,202.2,214.0,228.5,239.4,254.2];
        const colour=[0xfff0dc,0xe3c9a3,0xffecce,0xe6d6bd,0xf5dfc3].map(c=>new T.Color(c));
        const moulding=new T.Color(0xe7d2af),bronze=new T.Color(0x594432),fabric=new T.Color(0x185048);
        for(const run of prof){
          const len=run.span,[x,z,ux,uz]=at(run,len/2);
          const historic=regency&&ux>.93&&z>207;
          // Return the westernmost masonry around the corner onto Centre
          // Street. Recess the glass between broad rusticated piers. Use the
          // same reveal depth on both exposures of the corner storefront.
          const bank=regency&&uz>.93&&z>174&&at(run,len)[1]>205;
          const bankStart=Math.max(0,len-15.35);
          const frame=(s,w,depth,lo,hi,c)=>{
            const [a,b,u,v]=at(run,s);
            box(a-v*depth*.46,b+u*depth*.46,u,v,w,depth,lo,hi,c,c,true);
          };
          function arcade(left,right,bays,finish){
            const span=right-left,d=span/bays,s=(left+right)*.5;
            frame(s,span,.42,storey-.45,storey+.08,finish);
            frame(s,span,.56,storey+.08,storey+.24,moulding);
            frame(s,span,.34,podium-1.03,podium-.68,bronze);
            frame(s,span,.53,podium-.74,podium-.48,moulding);
            for(let j=0;j<=bays;j++){
              const t=clamp(left+j*d,left+.22,right-.22);
              rib(run,t,.41,.301,plinth,podium-.8,finish);
              rib(run,t,.59,.396,plinth,plinth+.61,moulding);
              rib(run,t,.63,.43,storey-.84,storey-.45,moulding);
              rib(run,t,.57,.36,podium-1.34,podium-.8,moulding);
              if(j===bays)continue;
              const mid=left+(j+.5)*d;
              frame(mid,d-.41,.75,storey-1.16,storey-.95,bronze);
              frame(mid,d-.46,.79,storey-1.18,storey-1.135,moulding);
              for(let k=0;k<4;k++){
                frame(left+(j+.125+k*.25)*d,.18,.415,podium-1.01,podium-.74,finish);
              }
            }
          }
          if(bank)arcade(bankStart,len,5,colour[0]);
          if(historic && x<194 && len>7)arcade(0,len,3,colour[0]);
          const bays=Math.max(1,Math.round(len/(marriott?1.78:3.68)));
          for(const {a,b,t,len:width} of run.edges){
            if(!historic){
              if(bank && t+width>bankStart){
                const l=Math.max(t,bankStart),p=at(run,l),end=podium-.64;
                if(l>t)pane.wall(a,p,storey,podium,panel,bays*t/len/8,0,bays*(l-t)/len/8,.25,.67);
                stone.wall(p,b,storey,end,colour[0],(l-bankStart)*5/(len-bankStart)/8,0,
                  (t+width-l)*5/(len-bankStart)/8,.25,.75);
                body.wall(p,b,end,podium,colour[0]);continue;
              }
              if(width<.8&&len<1.75)body.wall(a,b,storey,podium,trim);
              else pane.wall(a,b,storey,podium,panel,bays*t/len/(marriott?16:8),0,
                bays*width/len/(marriott?16:8),marriott?.125:.25,.67);
              continue;
            }
            const A=a[0]+.0445*a[1], B=b[0]+.0445*b[1];
            for(let i=0;i<5;i++){
              const l=Math.max(cuts[i],A),r=Math.min(cuts[i+1],B);
              if(r<=l)continue;
              const low=storey,high=podium-[.64,1.23,.41,1.1,.82][i];
              const width=cuts[i+1]-cuts[i],d=width/(i===2||i===4?5:4);
              const l0=t+(l-A)/(B-A)*length(a,b),r0=t+(r-A)/(B-A)*length(a,b);
              const p=at(run,l0),q=at(run,r0);
              stone.wall(p,q,low,high,colour[i],(l-cuts[i])/d/8,0,(r-l)/d/8,.25,.74);
              body.wall(p,q,high,podium,colour[i]);
              const course=(base,height,depth,c)=>{
                const mid=at(run,(l0+r0)*.5);
                box(mid[0]-mid[3]*depth*.45,mid[1]+mid[2]*depth*.45,mid[2],mid[3],
                    r0-l0,depth,base,base+height,c,c,true);
              };
              course(low,.24,.36,moulding);
              course((low+high)*.5-.09,.18,.23,moulding);
              course(high-.22,.19,.31,bronze);
              course(high,.24,.48,moulding);
              if(i===2)course(low-.89,.22,.94,fabric);
              // Square stone piers with feet and capitals, continuous
              // around the joints between adjacent survey segments.
              for(let s=cuts[i]+.18;s<cuts[i+1];s+=d){
                if(s<l || s>=r)continue;
                const u=t+(s-A)/(B-A)*length(a,b);
                rib(run,u,.27,.15,low,high,colour[i]);
                rib(run,u,.46,.32,high-.52,high-.22,moulding);
                if(s===cuts[i]+.18)rib(run,u,.34,.14,plinth,low,colour[i]);
              }
            }
          }
          if(!historic && len>6){
            for(let j=1;j<bays;j+=marriott?3:2){
              if(bank&&j*len/bays>=bankStart)break;
              rib(run,j*len/bays,marriott?.32:.55,.35,storey,podium,trim);
            }
          }
          // Porte-cochères on Centre St and 9 Ave. Leave the road and
          // sidewalk free of columns and keep the projection above 4 m.
          const main=regency?uz>.93&&z<166&&len>23:ux>.93&&z>304&&len>13;
          if(!main)continue;
          const span=Math.min(15.6,len-.5),reach=regency?3.45:3.65;
          const cap=(s,offset,w,d,l,h,c,lid)=>box(x+ux*s-uz*offset,z+uz*s+ux*offset,
            ux,uz,w,d,plinth+l,plinth+h,c,lid,true);
          const fascia=regency?bronze:dark;
          cap(0,reach*.5,span,reach,4.36,4.72,fascia,metal);
          cap(0,reach-.026,span+.025,.145,4.66,4.83,trim,metal);
          cap(0,reach+.04,span-.24,.06,4.45,4.54,tint(0xffe0ad,1.38),null);
          for(let i=-3;i<=3;i++){
            cap(span*i/6.38,reach*.5,.106,reach-.08,4.13,4.37,fascia,null);
            cap(span*i/6.38,reach*.81,.16,.16,4.07,4.15,tint(0xffe0ad,1.6),null);
          }
        }
      }
      if(expression==='parkPoint'){
        const suites=get('suites',entry);
        const black=new T.Color(0x283039),light=new T.Color(0xd6dcdf),blue=new T.Color(0x91a8b5);
        const chalk=new T.Color(0xf2f3f1),stone=new T.Color(0xaaa59e);
        const deck=grade+9.4,dh=(h-9.4-4.13)/31;
        // The low retail plinth has the entire survey outline. Upper plates
        // step back from it in staggered black and white glazed volumes.
        for(const run of prof)for(const e of run.edges){
          body.wall(e.a,e.b,bottom,plinth,black);
          retail.wall(e.a,e.b,plinth,grade+4.47,white,e.t/66,0,e.len/66,1,.78);
          body.wall(e.a,e.b,grade+4.47,grade+4.98,black);
          get(2,entry).wall(e.a,e.b,grade+4.98,deck,white,e.t/23,0,e.len/23,.125);
        }
        cornice(base,deck-.31,deck,light,.8);
        roofs.deck(base,deck,floor,true);
        const tiers=[[0,13,[.073,.108,.807,.955]],[13,24,[.073,.108,.743,.94]],[24,31,[.109,.182,.743,.94]]];
        for(const [start,end,limits] of tiers){
          const ring=upperPlate(base,limits)||base,low=deck+dh*start,top=deck+dh*end;
          const list=elevations(ring);
          for(const run of list){
            const len=run.span,bays=Math.max(1,Math.round(len/3.59)),width=len/bays;
            const bright=run.ux>.5||run.uz>.5;
            if(len<1.92){
              for(const e of run.edges)body.wall(e.a,e.b,low,top,bright?light:black);
              continue;
            }
            for(let j=start;j<end;j++){
              const level=deck+dh*j;
              for(let i=0;i<bays;i++){
                const key=unitSeed(j,i,1),lightBay=(i+(bright?0:2))%5<2;
                const door=(i===0||i===bays-1||i%5===3)&&width>2.42;
                const col=(door?12:8)+(key&3);
                const a=at(run,width*i),b=at(run,width*(i+1));
                suites.wall(a,b,level,level+dh,lightBay?chalk:blue,(col+.003)/16,.251+((key>>2)&1)*.125,.062,.123,door?.44:.8);
                if(door&&len>4.1)balcony(run,(i+.5)*width,width*.965,1.34,level,lightBay?light:blue,key|64,lightBay?chalk:black,suites);
              }
              if(len>5){
                const [x,z,ux,uz]=at(run,len/2);
                const a=[x-ux*len/2-uz*.13,z-uz*len/2+ux*.13];
                const b=[x+ux*len/2-uz*.13,z+uz*len/2+ux*.13];
                solids.wall(a,b,level,level+.15,bright?light:black);
              }
            }
            for(let i=0;i<=bays;i++)rib(run,i*width,i%3===0?.19:.082,.2,low,top,(i+(bright?0:2))%5<2?light:black);
          }
          roofs.deck(ring,top,floor,true);
          cornice(ring,top-.24,top,stone,.67);
        }
        const top=upperPlate(base,[.22,.26,.713,.867])||base;
        sides(top,(a,b)=>body.wall(a,b,y-4.13,y,black));
        for(const run of elevations(top))if(run.span>4){
          for(let j=0;j<9;j++){
            const [x,z,ux,uz]=at(run,run.span/2);
            box(x,z,ux,uz,run.span,.31,y-3.87+j*.384,y-3.79+j*.384,vent,vent);
          }
        }
        cornice(top,y-.24,y,light,.54);
        roofs.deck(top,y,floor,true);
        continue;
      }
      if(expression==='river'){
        const [,,wall,railColour,levels,rhythm,limits,roofType,reach]=riverRows[building.struct];
        const edge=new T.Color(wall),rail=new T.Color(railColour),lime=new T.Color(0xe4dfd1);
        const recess=new T.Color(0x38434a),tile=new T.Color(0x3d7067),metalRed=new T.Color(0x942e2c);
        const glass=get(0,entry),homes=get('suites',entry);
        const plate=(ring,atY)=>{
          roofs.deck(ring,atY,floor,true);
          cornice(ring,atY-.28,atY,edge,.47);
        };
        // Projecting slabs come with soffits, side returns and a separate
        // shadow line, so the silhouette works from both banks of the Bow.
        function shelf(run,t,w,depth,lo,hi,colour){
          const [x,z,ux,uz]=at(run,t);
          box(x-uz*depth*.47,z+ux*depth*.47,ux,uz,w,depth,lo,hi,colour,colour,true);
        }
        if(roofType==='centre'){
          const layer1=upperPlate(base,[.055,.071,.945,.929])||base;
          const layer2=upperPlate(base,[.139,.153,.861,.847])||layer1;
          const crown=upperPlate(base,[.25,.35,.76,.69])||layer2;
          const brick=new T.Color(0x974b3c),ivory=new T.Color(0xe4dcce),red=new T.Color(0x993638);
          const rings=[base,layer1,layer2],tops=[grade+4.63,grade+8.93,grade+13.39];
          for(let j=0;j<3;j++){
            const ring=rings[j],lo=j?tops[j-1]:bottom,hi=tops[j];
            const sill=j?lo+.91:grade+.88;
            for(const run of elevations(ring)){
              const w=run.span,bays=Math.max(1,Math.round(w/1.13));
              for(const e of run.edges){
                body.wall(e.a,e.b,lo,sill,j?ivory:brick);
                if(w<1.16)body.wall(e.a,e.b,sill,hi-.64,ivory);
                else glass.wall(e.a,e.b,sill,hi-.64,tint(0x89a6bb,.87),e.t*bays/(16*w),.016,e.len*bays/(16*w),.086);
                body.wall(e.a,e.b,hi-.64,hi,ivory);
              }
              if(w<1.16)continue;
              for(let i=0;i<=bays;i++){
                const wide=i===0||i===bays||i%5===0;
                const t=.12+(w-.24)*i/bays;
                if(wide)shelf(run,t,.28,.26,Math.max(lo,grade-.24),hi-.15,j===0?brick:ivory);
                else shelf(run,t,.072,.106,sill,hi-.63,red);
              }
              for(const yy of [sill,sill+.55,hi-1.26,hi-.69])shelf(run,w*.5,w,.16,yy,yy+.083,rail);
              shelf(run,w*.5,w+.25,.57,hi-.56,hi-.22,ivory);
              shelf(run,w*.5,w+.27,.61,hi-.22,hi-.087,red);
              if(w>4.3&&j>0){
                for(const t of [.35,w-.35])shelf(run,t,.68,.305,sill-.77,hi-.56,brick);
              }
              // Openworked red parapets on the setback terraces.
              if(w>3.6&&j<2){
                for(const edgeY of [.16,.72])shelf(run,w*.5,w,.095,hi+edgeY,hi+edgeY+.063,red);
                for(let t=.14;t<w;t+=.66)rib(run,t,.057,.094,hi,hi+.78,red);
              }
              if(!j&&run.uz>.91&&w>7.6){
                const t=w/2;
                shelf(run,t,3.51,.49,grade-.2,grade+3.92,ivory);
                const point=(r,a,d)=>{
                  const [x,z,ux,uz]=at(run,t+Math.cos(a)*r);
                  return [x-uz*d,grade+2.052+Math.sin(a)*r,z+ux*d];
                };
                for(let j=0;j<36;j++){
                  const a=j*Math.PI/18,b=(j+1)*Math.PI/18;
                  const start=solids.p.length/3;
                  for(const pt of [point(0,a,.5),point(1.63,a,.5),point(1.63,b,.5)])solids.vertex(...pt,0,0,recess);
                  solids.i.push(start,start+1,start+2);
                  for(const pt of [point(1.56,a,.55),point(1.81,a,.55),point(1.81,b,.55),point(1.56,b,.55)])solids.vertex(...pt,0,0,rail);
                  solids.i.push(start+3,start+4,start+5);solids.i.push(start+3,start+5,start+6);
                }
                shelf(run,t,.078,1.22,grade+.09,grade+3.42,red);
                shelf(run,t,3.77,1.16,grade+3.97,grade+4.12,red);
              }
            }
            plate(ring,hi);
          }
          sides(crown,(a,b)=>body.wall(a,b,tops[2],y,ivory));
          plate(crown,y);
          continue;
        }
        // Mixed-use buildings. Street-level glazing follows the cadastral
        // outline and the smaller residential plates stop at the surveyed peak.
        const podium=grade+(h>37?5.15:4.49),mech=roofType==='stepped'?3.54:roofType==='green'?2.98:1.96;
        const stop=y-mech,ring=upperPlate(base,limits)||base;
        const dh=(stop-podium)/levels;
        for(const run of prof){
          const w=run.span;
          for(const e of run.edges){
            body.wall(e.a,e.b,bottom,plinth,edge);
            if(w<2.1)body.wall(e.a,e.b,plinth,podium,edge);
            else retail.wall(e.a,e.b,plinth,podium,white,e.t/52,0,e.len/52,1,.83);
          }
          if(w>4){
            shelf(run,w/2,w,.58,podium-.66,podium-.29,roofType==='green'?tile:rail);
            const count=Math.max(1,Math.round(w/5.6));
            for(let i=0;i<=count;i++)rib(run,.17+(w-.34)*i/count,.35,.28,plinth,podium-.41,edge);
          }
        }
        plate(base,podium);
        const windowTint=tint(wall,1.05);
        for(const run of elevations(ring)){
          const w=run.span,river=run.ux<-.61,side=run.uz*(x>205?1:-1)>.72;
          const bays=Math.max(1,Math.round(w/3.57)),bw=w/bays;
          const wing=building.struct===1378007||building.struct===1001405||building.struct===1086427;
          const facing=river||(side&&(!wing||building.struct===1001405));
          const plain=w<1.95||wing&&Math.abs(run.uz)>.92&&!facing;
          if(plain){
            for(const e of run.edges)body.wall(e.a,e.b,podium,stop,edge);
            if(w>4){
              for(let j=0;j<levels;j++)shelf(run,w/2,w,.094,podium+dh*j,podium+dh*j+.061,rail);
              if(side&&w>12){
                // On stepped party walls only the upper floors look out over
                // the neighbouring wing. Keep all lower fire walls solid.
                const start=building.struct===1378007?8:6;
                const curtain=t=>{
                  const [u,v,ux,uz]=at(run,t);
                  return [u-uz*.14,v+ux*.14];
                };
                for(let j=start;j<levels;j++){
                  const lo=podium+dh*j;
                  for(const loc of [.23,.53,.83]){
                    const t=loc*w,half=Math.min(2.7,w*.118);
                    glass.wall(curtain(t-half),curtain(t+half),lo+.51,lo+dh-.33,
                      tint(0x8393a2,.81),.125,.02,.25,.093,.78);
                    shelf(run,t,2*half+.21,.33,lo+.39,lo+.53,lime);
                  }
                }
                for(const loc of [.055,.392,.684,.96])shelf(run,w*loc,1.19,.205,podium,stop,rail);
              }
            }
            continue;
          }
          for(const e of run.edges){
            for(let j=0;j<levels;j++){
              const lo=podium+dh*j;
              for(let k=0;k<bays;k++){
                const a=Math.max(k*bw,e.t),b=Math.min((k+1)*bw,e.t+e.len);
                if(b-a<.003)continue;
                // Bay widths stay aligned from storey to storey. Blind height
                // and indoor light levels vary independently within that grid.
                const key=unitSeed(j,k,Math.round(10*run.ux));
                const porch=k%rhythm===0&&facing;
                const bay=(porch?12:4+((k+building.struct)%2)*4)+(key&3);
                const col=windowTint.clone().multiplyScalar(.9+.155*rand());
                const brick=roofType==='element'||building.struct===1001405;
                const v=(brick?.5:.75)+(key>>2&1)*.125;
                homes.wall(at(run,a),at(run,b),lo,lo+dh,col,(bay+a/bw-k)/16,v+.001,(b-a)/bw/16,.123,porch?.52:.84);
              }
            }
          }
          if(w<4.5)continue;
          for(let i=0;i<=bays;i+=rhythm)rib(run,.14+(w-.28)*i/bays,.24,.22,podium,stop,lime);
          if(!facing)continue;
          if(building.struct===1427289&&river&&w>15){
            // Vertical masonry returns on the long oblique elevation keep the
            // two balcony stacks from reading as a continuous tiled surface.
            for(let i=1;i<bays;i+=rhythm){
              const t=bw*(i+.045);
              shelf(run,t,.65,.64,podium,stop,lime);
              shelf(run,t,.19,.7,podium,stop,rail);
            }
          }
          const fluted=building.struct===1376729||building.struct===1414126;
          if(fluted&&river&&w>11.5){
            const t=w*.49;
            shelf(run,t,2.26,.3,podium,stop,rail);
            for(const d of [-1.21,1.21])shelf(run,t+d,.23,.51,podium,stop,lime);
            for(let i=0;i<levels;i++)shelf(run,t,2.36,.36,podium+i*dh,podium+i*dh+.19,edge);
          }
          for(let j=0;j<levels;j++){
            const lo=podium+dh*j;
            if(j%3===0||wing)shelf(run,w/2,w,.17,lo,lo+.107,lime);
            for(let i=0;i<bays;i+=rhythm){
              const t=bw*(i+.5);
              if(fluted&&river&&w>11.5&&Math.abs(t-w*.49)<3.15)continue;
              const wid=Math.min(bw*(i%2===0?.94:.8),3.72);
              const key=unitSeed(j,i,5);
              const glazing=rail.clone().lerp(lime,(key>>8&7)*.047+.24);
              balcony(run,t,wid,reach,lo-.03,glazing,roofType==='element'?key|64:key,lime,homes);
            }
          }
        }
        plate(ring,stop);
        const top=upperPlate(ring,roofType==='stepped'?[.19,.11,.77,.76]:[.23,.27,.76,.67])||ring;
        sides(top,(a,b)=>body.wall(a,b,stop,y,edge));
        for(const run of elevations(top)){
          const w=run.span;
          if(w<5.5)continue;
          shelf(run,w*.5,w,.16,y-.37,y-.27,rail);
          if(w>=10){
            const t=w*.37,span=Math.min(w*.47,7.1);
            shelf(run,t,span,.15,stop+.31,stop+mech*.73,recess);
            for(let j=0;j<6;j++){
              const yy=stop+.34+j*(mech*.73-.34)/6;
              shelf(run,t,span,.22,yy,yy+.075,metal);
            }
          }
        }
        if(roofType==='green'){
          for(const run of elevations(ring))if(run.span>3.8){
            const w=run.span;
            for(let i=0;i<4;i++)shelf(run,w/2,w+.18,.92-.146*i,stop-.51+.15*i,stop-.36+.15*i,tile);
            for(let t=.31;t<w;t+=2.76)shelf(run,t,.113,.76,stop-.69,stop-.51,metalRed);
          }
        }
        plate(top,y);
        continue;
      }
      if(expression==='penn'){
        const west=building.struct===1427227;
        const atlas=get('Penn West',entry);
        const pale=new T.Color(0xd5d7d2),brushed=new T.Color(0x94a6ae);
        const mullion=new T.Color(0x31404b),seam=new T.Color(0x55646a);
        const warm=new T.Color(0xffdfac);
        const baseY=grade+5.51,capY=y-(west?6.1:8.65),n=west?19:9;
        const pitch=(capY-baseY)/n;
        // Preserve the exact measured perimeter. The limestone plinth frames
        // the first storeys of the old Post Office, with lighter glass above.
        face(base,baseY,capY,0,false);
        for(const run of prof){
          const len=run.span;
          const north=run.ux<-.98 && len>12;
          const [x0]=at(run,0);
          const anchor=(t,d)=>{
            const [x,z,ux,uz]=at(run,t);
            return [x-uz*d,z+ux*d];
          };
          const prism=(t,d,w,depth,low,high,col,underside=false)=>{
            const [cx,cz]=anchor(t,d);
            box(cx,cz,run.ux,run.uz,w,depth,low,high,col,col,underside);
          };
          const panelAt=(t,d,w,lo,hi,i)=>{
            const a=anchor(t-w/2,d),b=anchor(t+w/2,d);
            atlas.wall(a,b,lo,hi,white,(i%2)*.5+.002,.375-Math.floor(i/2)/8+.003,.496,.119);
          };
          const bays=Math.max(1,Math.round(len/1.57)),module=len/bays;
          const floorAt=t=>ground(...anchor(t,0))+.165;
          for(const e of run.edges){
            body.wall(e.a,e.b,bottom,plinth-.43,seam);
            body.wall(e.a,e.b,capY,y,brushed);
            if(!north){
              if(len<2.45)body.wall(e.a,e.b,plinth-.43,baseY,trim);
              else retail.wall(e.a,e.b,plinth-.43,baseY,white,e.t/69,0,e.len/69,1,.79);
            }
          }
          if(len>5.3){
            // A projecting aluminium cornice hides the mechanical storeys.
            for(let j=0;j<10;j++){
              const yy=capY+.25+(y-capY-.5)*j/10;
              prism(len/2,.076,len,.19,yy,yy+.145,seam);
            }
            prism(len/2,.16,len+.14,.48,y-.31,y,pale,true);
          }
          if(!north)continue;
          const eastEdge=!west&&x0< -69;
          const activeWest=west&&x0> -115;
          const zone=west?(activeWest?2:0):(eastEdge?1:2);
          const door1=west?(activeWest?3:Math.round(.59*bays)):(eastEdge?4:Math.round(bays*.71));
          const door2=!west&&!eastEdge?Math.round(bays*.24):-1;
          for(let j=0;j<bays;j++){
            const a=j*module,b=a+module,fx=(a+b)/2;
            const tile=zone===2&&j<bays*.39?0:zone;
            const lo=floorAt(fx);
            const curtain=t=>anchor(t,0);
            body.wall(curtain(a),curtain(b),plinth-.44,lo+.14,seam);
            atlas.wall(curtain(a),curtain(b),lo+.14,baseY,white,tile*.25+j%4*.0625+.0005,.503,.0615,.494,.88);
            // The extrusion reveals a narrow blue-grey edge when viewed from
            // the west, separate from the colour and highlight of each face.
            prism(a+.041,.071,.075,.18,lo,baseY,mullion);
            prism(a+.042,.165,.048,.019,lo+.07,baseY-.055,brushed);
            prism(fx,.125,module,.25,lo-.035,lo+.177,seam);
            prism(fx,.155,module,.31,lo+.163,lo+.196,brushed);
            if(j%5===2&&j>1&&Math.abs(door1-j)>2&&Math.abs(door2-j)>2){
              prism(fx,.089,module-.17,.07,lo+.85,lo+.94,brushed);
            }
          }
          for(const v of [2.89,4.38,5.32]){
            prism(len*.5,.089,len,.207,grade+v,grade+v+.087,mullion);
            prism(len*.5,.2,len,.028,grade+v+.06,grade+v+.083,brushed);
          }
          prism(len*.5,.2,len+.11,.44,baseY-.08,baseY+.25,pale,true);
          const columns=Math.max(2,Math.round(len/7.72));
          for(let j=0;j<=columns;j++){
            const t=.21+(len-.42)*j/columns;
            if(Math.min(Math.abs(t-door1*module),Math.abs(t-door2*module))<1.61)continue;
            const lo=floorAt(t);
            const w=(j===0||j===columns) ? .51 : .47;
            prism(t,.21,w,.52,lo-.11,baseY-.08,brushed);
            prism(t,.24,w+.05,.58,lo-.09,lo+.24,seam);
            for(let k=0;k<5;k++){
              const start=lo+.25+(baseY-.33-lo)*k/5;
              prism(t,.482,w,.041,start,start+(baseY-.33-lo)/5-.025,pale);
            }
          }
          const door=(idx,address)=>{
            const t=idx*module,lo=floorAt(t),w=2.38;
            prism(t,.14,w+.32,.31,lo-.025,lo+.05,brushed);
            for(const a of [-.5,0,.5]){
              prism(t+a*w,.19,.079,.23,lo+.05,lo+2.69,mullion);
              prism(t+a*w,.314,.043,.019,lo+.05,lo+2.68,pale);
            }
            for(const a of [-1,1]){
              prism(t+a*.13,.418,.033,.05,lo+.72,lo+1.61,pale);
              for(const s of [.78,1.56])prism(t+a*.13,.314,.042,.22,lo+s,lo+s+.032,brushed);
            }
            prism(t,.217,w+.25,.36,lo+2.66,lo+2.89,mullion,true);
            // Suspended canopy and slim backlit edge, above pedestrian clearance.
            const cw=address?6.63:4.1;
            prism(t,1.15,cw,2.31,lo+3.38,lo+3.55,seam,true);
            prism(t,2.335,cw+.06,.109,lo+3.39,lo+3.57,pale);
            for(let j=0;j<=6;j++){
              const xx=t+(j/6-.5)*(cw-.23);
              prism(xx,1.24,.071,2.19,lo+3.28,lo+3.4,brushed,true);
              if(j===1||j===5)prism(xx,2.07,.047,.047,lo+3.55,baseY,pale);
              if(j%2===1)prism(xx,2.01,.12,.17,lo+3.26,lo+3.29,warm);
            }
            if(address){
              prism(t,2.34,1.99,.16,lo+3.15,lo+3.87,mullion,true);
              panelAt(t,2.428,1.97,lo+3.161,lo+3.859,west?0:1);
            }
          };
          door(door1,activeWest||(!west&&!eastEdge));
          if(door2>0)door(door2,false);
          const nameplate=(t,w,i)=>{
            const y=grade+3.69;
            prism(t,.34,w+.12,.32,y,y+.81,mullion,true);
            panelAt(t,.51,w,y+.04,y+.77,i);
          };
          if(activeWest)nameplate(len*.63,8.45,2);
          else if(!west&&eastEdge)nameplate(len*.53,7.4,3);
          else if(!west)nameplate(len*.32,11.58,4);
          // Aluminium ribbons on the north elevation match the original
          // post office's low podium before switching to a lighter grid.
          const count=Math.round(len/1.65);
          for(let j=0;j<=count;j++){
            const t=len*j/count;
            prism(t,.07,.068,.152,baseY,capY,mullion);
            if(j%5===0)prism(t,.15,.133,.22,baseY,capY,pale);
          }
          const solidBay=west?activeWest:eastEdge;
          for(let j=0;j<n;j++){
            const yy=baseY+pitch*j;
            const deep=(!west&&j<3)||solidBay&&j%5!==4;
            const h=deep ? .69 : .14;
            prism(len*.5,.15,len,.34,yy,yy+h,deep?pale:brushed,true);
            prism(len*.5,.235,len,.49,yy+h,yy+h+.066,deep?seam:pale,true);
            if(!west&&j<3){
              for(let i=0;i<=columns;i++){
                const t=.27+(len-.54)*i/columns;
                prism(t,.26,.47,.63,yy,yy+pitch,pale);
                prism(t-.18,.589,.014,.025,yy,yy+pitch,seam);
              }
            }
          }
        }
        roofs.deck(base,y,floor,true);
        if(west){
          // Suspended glazed rotunda over the service passage. All its geometry
          // is above the carriageway. The original passage remains traversable.
          const cx=-96.1,cz=330.2,r=7.73,low=grade+5.72,high=grade+10.7;
          const circle=(radius,a)=>[cx+Math.cos(a)*radius,cz-Math.sin(a)*radius];
          const ring=[],soffit=new T.Color(0xaea9a2),downlight=tint(0xffedd0,1.59);
          const closeEdge=(a,b,from,to,y,col,lower)=>{
            const points=[circle(to,a),circle(to,b),circle(from,b),circle(from,a)];
            body.deck(points,y,col,false,lower);
          };
          for(let i=0;i<40;i++){
            const a=Math.PI*i/20,b=a+Math.PI/20;
            const p=circle(r,a),q=circle(r,b);
            ring.push(p);
            atlas.wall(p,q,low+.49,high-.28,tint(0x72c5ed,1.15),(i%4)*.0625+.001,.523,.06,.45);
            for(const [dy,h,d,col] of [[0,.41,.16,brushed],[.4,.14,.28,pale],[1.47,.06,.09,brushed],[4.59,.31,.2,brushed],[4.9,.16,.43,pale]]){
              body.wall(circle(r+d,a),circle(r+d,b),low+dy,low+dy+h,col);
              closeEdge(a,b,r-.06,r+d,low+dy,col,true);
              closeEdge(a,b,r-.06,r+d,low+dy+h,col,false);
            }
            closeEdge(a,b,r-1.2,r,low-.036,soffit,true);
            closeEdge(a,b,2.7,r-1.28,low-.04,i%2===0?soffit:brushed,true);
            closeEdge(a,b,.8,2.62,low-.036,soffit,true);
            if(i%2===0)closeEdge(a+.051,b-.051,r-.79,r-.54,low-.069,downlight,true);
            box(...circle(r+.05,a),Math.sin(a),Math.cos(a),.087,.16,low+.51,high-.18,pale,pale);
          }
          body.deck(ring,low,dark,true);
          const invert=ring.slice().reverse();
          for(let j=1;j<invert.length-1;j++){
            // Explicit underside triangles face the pedestrians beneath it.
            const v=body.p.length/3;
            for(const p of [invert[0],invert[j],invert[j+1]])body.vertex(p[0],low-.008,p[1],0,0,dark);
            body.i.push(v,v+1,v+2);
          }
          body.deck(ring,high,brushed,true);
          const tie=(a,b)=>{
            const dir=b.clone().sub(a).normalize();
            const u=new T.Vector3(0,0,1).cross(dir).normalize().multiplyScalar(.105);
            const v=dir.clone().cross(u);
            const vec=[u,v,u.clone().negate(),v.clone().negate()];
            for(let i=0;i<4;i++){
              const start=solids.p.length/3;
              const p=vec[i],q=vec[(i+1)%4];
              for(const [x,d] of [[a,p],[a,q],[b,q],[b,p]])solids.vertex(x.x+d.x,x.y+d.y,x.z+d.z,0,0,pale);
              solids.i.push(start,start+1,start+2);solids.i.push(start,start+2,start+3);
            }
          };
          for(const s of [-1,1]){
            // The east and west returns have different offsets. Attach each
            // tension rod to the front of its wall bracket, clear of the glass.
            const span=s<0?6.56:7.64;
            const to=new T.Vector3(cx+s*(span-.56),grade+19.1,cz-4.75);
            box(cx+s*span,cz-4.75,1,0,1.32,.72,to.y-.3,to.y+.37,seam,brushed,true);
            for(const dx of [2.2,5.3]){
              const end=new T.Vector3(cx+s*dx,high,cz-Math.sqrt(r*r-dx*dx));
              box(end.x,end.z,1,0,.37,.37,high-.15,high+.34,seam,brushed,true);
              tie(end,to);
            }
          }
        }
        continue;
      }
      if(building.struct===1427231){
        // Loading court at the end of the passage. The steel shutters sit on
        // the measured rear wall. Do not add an invented drive-through route.
        const origin=[-97.3,363.1],ux=.99906,uz=.04323;
        const part=(x,z,w,d,low,high,col)=>{
          box(origin[0]+x*ux-z*uz,origin[1]+x*uz+z*ux,ux,uz,w,d,grade+low,grade+high,col,col,true);
        };
        part(0,-.16,13.76,.35,-.39,5.77,dark);
        for(const dir of [-1,1]){
          part(dir*3.23,-.366,5.6,.16,.064,4.52,vent);
          for(let j=1;j<22;j++)part(dir*3.23,-.47,5.6,.068,j*.2,j*.2+.034,shade);
          part(dir*3.23,-.48,5.1,.088,2.49,2.87,dark);
          for(let j=-2;j<=2;j++)part(dir*3.23+j*1.01,-.534,.053,.051,2.49,2.88,metal);
        }
        part(0,-.57,13.83,1.21,4.7,5.08,metal);
        for(const x of [-6.31,0,6.31])part(x,-.56,.35,.41,.05,4.81,metal);
      }
      if(house){
        const walls=get('residential',entry);
        const units=apartment?get('suites',entry):null;
        const row=small?(rand()<.69?0:1):h<23?(rand()<.63?2:1):h>63?3:pick(3)+1;
        const paint=row===2?new T.Color([0xffefe3,0xbfaf9b,0xf5f1de,0xcfdddf][pick(4)]):
          row===3?new T.Color([0xacc1c9,0xdce6e6,0xc4cdce,0xd5d9d7][pick(4)]):
          new T.Color([0xf3e8d7,0xbabcb6,0xacb5b4,0xfefae8,0x9eaaaf,0xebd5b5,0xd5cdbe,0xc1c8bc][pick(8)]);
        const sill=paint.clone().multiplyScalar(.8),roofTint=new T.Color([0x685e59,0x434a4e,0x4f5559,0x70675f][pick(4)]);
        const penthouse=apartment&&h>18&&area>215?clearance(base,x,z):0;
        const headroom=penthouse>3.8?Math.min(3.2,h*.085,1.93+.21*(building.struct%7)):0;
        const eave=small && rand()<(garage ? .56 : .83)?
          gable(base,longest,y,h,roofs,roofTint,sill,.42+.36*rand()):y-headroom;
        entry.home=garage?'garage':small?'house':'apartment';
        entry.sloped=small&&eave<y;
        if(!entry.sloped)roofs.deck(base,eave,small?roofTint:floor,true);
        const top=eave-(garage ? .12 : small ? .2 : .42),low=plinth+(small&&!garage ? .19 : .02);
        const n=garage?1:Math.max(1,Math.round((top-low)/(small?3.12:3.03))),dh=(top-low)/n;
        // Slope and triangular gable ends remain in the roof batch at all
        // distances. Beyond legible range one uninterrupted wall per edge
        // replaces the changing window modules, doors and slab edges.
        entry.proxy=true;
        entry.range=small?410:Math.min(1000,530+h*3.6);
        const proxy=get('distant',entry);
        if(headroom){
          // Keep the full mechanical penthouse inside the roof polygon.
          // Its lid remains the survey peak and also the original pick ID.
          const a=Math.min(9,penthouse*.74),b=Math.min(5.3,penthouse*.54);
          const {ux,uz}=longest;
          const cap=[[a,b],[a,-b],[-a,-b],[-a,b]].map(([i,j])=>[x+ux*i-uz*j,z+uz*i+ux*j]);
          const fascia=new T.Color(row===3?0x41494f:0x86837c);
          sides(cap,(p,q,len,vx,vz)=>{
            body.wall(p,q,eave,y,fascia,0,0,1,1,.59);
            proxy.wall(p,q,eave,y,fascia,0,0,.002,.002);
            const point=d=>[p[0]+vx*d-vz*.032,p[1]+vz*d+vx*.032];
            for(let j=0;j<4;j++){
              const lo=eave+headroom*(.25+.12*j);
              solids.wall(point(.45),point(len*.73),lo,lo+.058,dark);
            }
          });
          roofs.deck(cap,y,floor,true);
          cornice(cap,y-.19,y,metal,.49);
          cornice(base,eave-.32,eave-.11,fascia,.5);
        }
        const proxyColor=row===2?new T.Color(0xc58b74).multiply(paint):paint;
        for(const run of prof)for(const e of run.edges){
          proxy.wall(e.a,e.b,bottom,eave,proxyColor,e.t/27,0,e.len/27,n/8,.72);
        }
        const street=streets?CG.closest(x,z,streets):null;
        const target=street&&street.dist<78 ? [street.x-x,street.z-z] : [-longest.uz,longest.ux];
        const sign=garage?-1:1;
        let front=longest, best=-Infinity;
        for(const run of prof){
          if(run.span<(garage?2.4:2.05))continue;
          const score=(run.ux*target[1]-run.uz*target[0])*sign+Math.min(run.span,12)*.16;
          if(score>best){front=run;best=score;}
        }
        for(const run of prof) {
          const len=run.span,entryBay=run===front&&len>1.8;
          const bays=Math.max(1,Math.round(len/(garage?5.7:small?3.45:3.87)));
          const module=len/bays,door=small?0:Math.floor(bays*.5),u=1+pick(2),v=.75-.25*row;
          for(const e of run.edges){
            body.wall(e.a,e.b,bottom,low,vent);
            body.wall(e.a,e.b,top,eave,small?dark:sill);
            if(len<1.74||garage&&!entryBay){
              body.wall(e.a,e.b,low,top,sill);continue;
            }
            // Split only along columns and storeys that cannot share the
            // same texture strip. Keep short survey edges and continuous UVs.
            const segment=(start,end,col,lo,hi,span=end-start,suiteRow=-1)=>{
              const l=Math.max(e.t,start*module),r=Math.min(e.t+e.len,end*module);
              if(r-l<.001)return;
              const a=l===e.t?e.a:at(run,l),b=r===e.t+e.len?e.b:at(run,r);
              const offset=col+(l/module-start)*span/(end-start),count=(r-l)/module*span/(end-start);
              if(suiteRow<0)walls.wall(a,b,lo,hi,paint,offset/8,v,count/8,.25,.81);
              else units.wall(a,b,lo,hi,paint,offset/16,suiteRow+.001,count/16,.123,.76);
            };
            if(garage){
              for(let j=0;j<bays;j++)segment(j,j+1,7,low,top);
              continue;
            }
            for(let j=0;j<n;j++){
              const start=low+j*dh,finish=start+dh;
              if(entryBay&&!j)segment(door,door+1,6,start,finish);
              for(let a=0;a<bays;){
                if(entryBay&&!j&&door===a){a++;continue;}
                const col=1+((u+j+a)%3);
                const b=Math.min(a+(apartment?3:6-col),bays,entryBay&&!j&&a<door?door:bays);
                if(apartment){
                  const key=unitSeed(j,a,u);
                  const finishRow=row===3?.25:row===2?.5:.75;
                  const type=row===3?2+(a%2):1+((a+u)%2);
                  segment(a,b,4*type+(key&1),start,finish,b-a,finishRow+((key>>2)&1)*.125);
                }else segment(a,b,col,start,finish);
                a=b;
              }
            }
          }
          if(garage||!entryBay)continue;
          const [px,pz,ux,uz]=at(run,module*(door+.5));
          const porch=Math.min(module*.85,small?2.32:3.8),soffit=low+dh*.84;
          box(px-uz*.36,pz+ux*.36,ux,uz,porch,.8,soffit,soffit+.16,dark,metal,true);
          if(small){
            box(px-uz*.34,pz+ux*.34,ux,uz,porch,.72,grade-.27,low,vent,metal);
            if(n>1||dh>2.9)for(const side of [-1,1])rib(run,(door+.5)*module+side*porch*.44,.11,.52,low,soffit,paint);
          }else if(len>=9){
            // Stacked front balconies have a slab, soffit and tinted guard.
            // Keep them in the near layer so distance changes have no effect
            // on the measured silhouette of the main tower.
            const rail=new T.Color(row===3?0x87a5ba:0xbfb9b4);
            for(let j=1;j<n;j++)for(let b=0;b<bays;b+=Math.max(2,Math.ceil(bays/3))){
              const key=unitSeed(j,b,4),width=module*(row===3?.962:.88);
              balcony(run,module*(b+.5),width,row===3?1.36:1.05,low+j*dh,rail,row===3?key|64:key,paint,units);
            }
          }
        }
        continue;
      }
      for(const run of prof) {
        const len=run.span, bays=Math.max(1,Math.round(len/(k<4?8.8:7.2)));
        const mid=Math.floor(bays/2), module=len/bays, t=(mid+.5)*module;
        const entryBay=run===longest || len>24 || (marriott&&run.ux>.93&&len>13&&at(run,len/2)[1]>304);
        const offset=entryBay?1-mid:pick(8);
        // Let the fitted shop fronts own only the corresponding street
        // elevation. Back lanes and side streets still need their shells.
        let fitted=false;
        for(const e of run.edges) {
          body.wall(e.a,e.b,bottom,plinth,shade);
          if(window.stephenHeritage?.front(building.struct,e.a,e.b)||window.chinaTownDetails?.front(building.struct,e.a,e.b)){
            body.wall(e.a,e.b,plinth,storey,dark);
            fitted=true;
          }else if(k>=13)body.wall(e.a,e.b,plinth,storey,k===14?dark:shade);
          else if(len<2.6 || h<3.7) body.wall(e.a,e.b,plinth,storey,trim);
          else retail.wall(e.a,e.b,plinth,storey,panel,(offset+e.t/module)/8,0,e.len/module/8,1,.79);
        }
        if(fitted)continue;
        if(k>=13) {
          for(let j=0;j<len;j+=k===14?5.5:7.5)rib(run,j,.5,.29,plinth,storey,trim);
          continue;
        }
        if (len<5 || h<4.7)continue;
        for(let i=1;i<bays;i++)rib(run,i*module,.24,.26,plinth,storey,k<4?metal:trim);
        if (!entryBay)continue;
        const span=Math.min(11.5,module*.89),lo=plinth+(storey-plinth)*.722;
        const [px,pz,ux,uz]=at(run,t);
        const porte=regency&&uz>.93&&pz<166&&len>23||marriott&&ux>.93&&pz>304&&len>13;
        if(!porte)box(px-uz*.44,pz+ux*.44,ux,uz,span,1,lo,lo+.21,k<4?metal:awning,k<4?shade:awning,true);
        if((centre||profile)&&h>8&&module>=5.35)entrance(run,t,module,lo,k);
        if(h>8 && (run===longest || h>42)) {
          const reveal=module*.163;
          rib(run,t-reveal,.11,.17,plinth,lo,metal);
          rib(run,t+reveal,.11,.17,plinth,lo,metal);
          box(px-uz*.13,pz+ux*.13,ux,uz,reveal*2+.13,.31,lo-.21,lo,dark,metal,true);
          if(h>22)box(px-uz*.88,pz+ux*.88,ux,uz,span*.83,.11,lo-.065,lo,tint('#ffedc9',1.2),null,true);
        }
      }
      if(profile) {
        const step=profile[5], limits=profile[6];
        const podium=limits?grade+step:storey;
        if(limits) {
          if(regency||marriott)hotelPodium(podium);
          else {
            face(base,storey,podium-.48,k<4?2:k,false);
            sides(base,(a,b)=>body.wall(a,b,podium-.48,podium,trim));
          }
          cornice(base,podium-.25,podium+.1,trim,.8);
          roofs.deck(base,podium,floor,true);
        }
        for(const bounds of limits||[null]) {
          const ring=bounds?upperPlate(base,bounds):base;
          if(!ring)continue;
          const roof=grade+h*(bounds?.[4]??1);
          const cap=regency?3.43:marriott?2.71:expression==='stone' ? .83 : expression==='parking' ? .58 : clamp(h*.03,1.75,4.72);
          const tier=expression==='blade'||expression==='cap';
          const top=tier?upperPlate(ring,[.06,.06,.94,.94])||ring:ring;
          face(ring,podium,roof-cap,k,k<7&&!regency&&!marriott);
          if(regency||marriott){
            for(const run of elevations(ring)){
              if(run.span<4)continue;
              const bays=Math.max(1,Math.round(run.span/finishes[k][0]));
              for(let j=0;j<=bays;j++){
                const end=j===0||j===bays;
                if(!end&&regency&&j%3)continue;
                const w=end?.76:regency?.49:.25;
                const s=clamp(j*run.span/bays,w*.5,run.span-w*.5);
                rib(run,s,w,end?.52:.29,podium,roof-cap,trim);
              }
            }
            cornice(ring,roof-cap-.47,roof-cap-.34,metal,.68);
            cornice(ring,podium+.28,podium+.64,trim,.92);
          }
          if(tier)roofs.deck(ring,roof-cap,floor,true);
          sides(top,(a,b)=>body.wall(a,b,roof-cap,roof,crown));
          screenedCrown(top,roof-cap,roof);
          cornice(ring,roof-cap-.22,roof-cap+.08,trim,.72);
          cornice(top,roof-.16,roof+.15,trim,.67);
          if(expression==='stone')cornice(top,roof-.68,roof-.5,trim,.86);
          if(expression==='blade') {
            for(const run of elevations(top))if(run.span>10) {
              for(let j=1;j<run.span;j+=1.76)rib(run,j,.18,.33,roof-cap,roof+.28,metal);
            }
          }
          roofs.deck(top,roof,floor,true);
          if(h>39&&k<7)plant(top,roof);
        }
        continue;
      }
      // Registered data keeps its outline. Only schematic towers get setbacks.
      const step=boxy&&building.source!=='city'&&Math.min(width,depth)>20&&h>40&&rand()<.78;
      const podium=step?Math.min(grade+(.3*h),storey+3.65*(1+pick(4))):storey;
      const cap=Math.min(h*.12,h>45?1.6+2*rand():.5+rand()*.4);
      let shaft=base, factor=1;
      if(step) {
        factor=.68+rand()*.2;
        shaft=base.map(([a,b])=>[x+(a-x)*factor,z+(b-z)*factor]);
        face(base,storey,podium-.55,k<4?4+pick(2):k,false);
        cornice(base,podium-.55,podium+.05,trim,.52);
        roofs.deck(base,podium,floor,true);
      }
      face(shaft,podium,y-cap,k,k<7&&h>27);
      if(h>6) cornice(base,storey-.14,storey+.13,k>=7?trim:metal,.45);
      sides(shaft,(a,b)=>body.wall(a,b,y-cap,y,crown));
      screenedCrown(shaft,y-cap,y);
      cornice(shaft,y-Math.min(.28,cap*.5),y+.10,trim,.5);
      roofs.deck(shaft,y,floor,true);
      if(boxy && Math.min(width,depth)*factor>10 && h>5) {
        const W=width*factor,D=depth*factor, large=h>38;
        const equipment=(u,v,w,d,lift,color,lid)=>box(x+u*dx-v*dz,z+u*dz+v*dx,dx,dz,w,d,y,y+lift,color,lid);
        if(large || rand()<.67) {
          const sw=W*(.2+rand()*.24),sd=D*(.22+rand()*.19),lift=large?2.8+rand()*2.9:2.4;
          equipment(-.08*W,.07*D,sw,sd,lift,crown,metal);
          box(x-.08*W*dx-.07*D*dz,z-.08*W*dz+.07*D*dx,dx,dz,
              sw+.17,sd+.17,y+lift,y+lift+.24,shade,floor);
        }
        const n=clamp(Math.floor(W/9),1,large?5:3),size=Math.min(W*.15,D*.16,large?3:2.1);
        for(let i=0;i<n;i++) equipment((i-(n-1)*.5)*size*1.25,-D*.30,size,size,large?1.65:1.05,vent,'fan');
        if(large) equipment(W*.32,D*.07,Math.min(2.8,W*.12),D*.51,1.1,shade,metal);
      } else if(building.source==='city' && h>14 && longest.span>13) {
        const {ux,uz}=longest;
        const [a,b]=at(longest,longest.span*.5);
        const candidates=[
          [Number.isFinite(building.x)?building.x:x,Number.isFinite(building.z)?building.z:z],
          [a+uz*9,b-ux*9]
        ];
        for(const [cx,cz] of candidates) {
          const free=clearance(base,cx,cz);
          if(free<4)continue;
          const size=Math.min(free*.39,2.85),cnt=free>6?3:2;
          const rise=rand()*.63+.73;
          box(cx,cz,ux,uz,size*cnt*1.2,size*1.19,y,y+.21,shade,dark);
          for(let j=0;j<cnt;j++) {
            const d=(j-(cnt-1)/2)*size*1.2;
            box(cx+ux*d,cz+uz*d,ux,uz,size,size,y+.21,y+rise,vent,'fan');
          }
          if(free>9) {
            box(cx+uz*4.3,cz-ux*4.3,ux,uz,9.7,3.8,y,y+1.67,crown,metal);
            box(cx-uz*3.4,cz+ux*3.4,ux,uz,10.8,1.36,y,y+.83,shade,metal);
          }
          break;
        }
      }
    }
    for(const batch of batches.values()) {
      if(batch.i.length) meshes.push(batch.finish(scene,panorama,selected));
    }
    const stats={
      structures:records.size, matched:[...records.values()].filter(r=>r.profile).length,
      residential:[...records.values()].filter(r=>r.home==='house').length,
      garages:[...records.values()].filter(r=>r.home==='garage').length,
      apartments:[...records.values()].filter(r=>r.home==='apartment').length,
      pitched:[...records.values()].filter(r=>r.sloped).length,
      visible:records.size, detailed:records.size,
      triangles:meshes.reduce((n,m)=>n+m.geometry.drawRange.count/3,0),
      draws:meshes.filter(m=>m.visible).length, changes:0, distant:0
    };
    stats.fullTriangles=stats.triangles;
    const lastEye=new T.Vector3(Infinity,Infinity,Infinity),lastDir=new T.Vector3();
    const frustum=new T.Frustum(), pv=new T.Matrix4(),eye=new T.Vector3(),look=new T.Vector3();
    let dirty=true,lastZoom=0,lastProjection=0,lastAspect=0;
    // Measured outlines and roofs stay complete through the far clip.
    // Remove projecting details first, then omit individual ground-floor bays.
    // The expanded frustum also keeps nearby off-camera shadow casters.
    function update(camera) {
      if(!camera)return stats;
      camera.updateWorldMatrix(true,false);
      eye.setFromMatrixPosition(camera.matrixWorld);
      look.setFromMatrixColumn(camera.matrixWorld,2).negate().normalize();
      const proj=camera.projectionMatrix.elements;
      if(!dirty && lastEye.distanceToSquared(eye)<36 && lastDir.dot(look)>.9985 &&
         camera.zoom===lastZoom && proj[5]===lastProjection && proj[0]===lastAspect)return stats;
      dirty=false;lastEye.copy(eye);lastDir.copy(look);lastZoom=camera.zoom;
      lastProjection=proj[5];lastAspect=proj[0];
      frustum.setFromProjectionMatrix(pv.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
      let changeBody=false,changeDetail=false;stats.visible=0;stats.detailed=0;stats.distant=0;
      for(const record of records.values()){
        if(!record.visible)continue;
        const radius=record.radius, dist=eye.distanceTo(record.center);
        const margin=radius+22+dist*.085;
        let show=true;
        if(dist>radius+Math.max(145,record.height*1.7) && selected.value!==record.serial){
          for(const plane of frustum.planes)if(plane.distanceToPoint(record.center)<-margin){show=false;break}
        }
        const limit=(record.profile?550:275)+radius+Math.min(180,record.height*1.25);
        const detail=show && (dist<limit+(record.detail?24:0)||selected.value===record.serial);
        const far=!!record.proxy && show && selected.value!==record.serial &&
          dist>radius+(record.range||1280)*(record.far ? .91 : 1)*Math.max(1,proj[5]*.72);
        if(record.body!==show || record.far!==far)changeBody=true;
        if(record.detail!==detail)changeDetail=true;
        record.body=show;record.detail=detail;record.far=far;
        if(show)stats.visible++;
        if(far)stats.distant++;
        if(detail)stats.detailed++;
      }
      if(changeBody||changeDetail){
        for(const batch of batches.values())if(batch.detail?changeDetail:changeBody)batch.compact();
        stats.changes++;
      }
      stats.draws=0;stats.triangles=0;
      for(const mesh of meshes) {
        if(!mesh.visible)continue;
        stats.draws++;stats.triangles+=mesh.geometry.drawRange.count/3;
      }
      return stats;
    }
    function setVisible(id,visible) {
      const record=records.get(id);
      if(!record || record.visible===Boolean(visible)) return;
      record.visible=Boolean(visible);
      dirty=true;
      for(const {batch} of record.ranges)batch.compact();
    }
    function hitId(hit) {
      const serial=hit?.object?.geometry?.attributes?.serial;
      return serial&&hit.face?ids[serial.getX(hit.face.a)]??null:null;
    }
    function highlight(id) {
      const next=records.get(id)?.serial??-1;
      if(selected.value!==next)dirty=true;
      selected.value=next;
    }
    function dispose() {
      for(const mesh of meshes) {
        scene.remove(mesh); mesh.geometry.dispose(); mesh.material.dispose();
      }
      for(const batch of batches.values()) if(batch.map) batch.map.dispose();
      panorama.dispose(); records.clear(); batches.clear(); meshes.length=0;
    }
    return {meshes,hitId,setVisible,highlight,dispose,update,stats};
  };
})();

