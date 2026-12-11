/* Original traveler silhouettes and bicycle coachwork. All geometry shares the rider's paint material. */
(function (scope) {
  "use strict";
  const characters=[
    {id:"iris",name:"Iris",description:"Straw field hat, chestnut bob, and a slung map satchel",color:"#bd7552",skin:0xe3a477,shadow:0xce9073,hair:0x743d32,light:0xad6850,iris:0x3d8d71},
    {id:"ren",name:"Ren",description:"Deep indigo crop, courier strap, and brass mail pouch",color:"#41516a",skin:0xeabe99,shadow:0xd29d79,hair:0x293344,light:0x616f83,iris:0x4777a6},
    {id:"orin",name:"Orin",description:"Silver topknot, lapis ribbon, and indigo mantle",color:"#9cb8be",skin:0xac7457,shadow:0x975e4a,hair:0xcdcebd,light:0xffefd6,iris:0xb57c37}
  ];
  const bikes=[
    {id:"road",name:"Azure Road",description:"Indigo diamond frame, drop bars, and supple road tires",color:"#38568f"},
    {id:"step",name:"Meadow Cruiser",description:"Sage step-through frame, wicker basket, and cream fenders",color:"#86afa1"},
    {id:"gravel",name:"Terra Gravel",description:"Ochre wide-tire frame, frame pack, and rear expedition rack",color:"#bb664b"}
  ];
  function makeCharacters({T,V,batch,headGroup,bodyGroup}) {
    const tau=Math.PI*2,zero=V(0,0,0);
    function surface(parts,steps,sides,sample,reverse=false){
      const pos=[],cols=[],ix=[];
      for(let j=0;j<=steps;j++)for(let i=0;i<sides;i++){
        const [x,y,z,c]=sample(j/steps,tau*i/sides,j);
        pos.push(x,y,z);cols.push(c.r,c.g,c.b);
        if(!j)continue;
        const v=(j-1)*sides+i,w=(j-1)*sides+(i+1)%sides;
        if(reverse)ix.push(v,v+sides,w+sides,v,w+sides,w);
        else ix.push(v,w,w+sides,v,w+sides,v+sides);
      }
      const g=new T.BufferGeometry();
      g.setAttribute("position",new T.Float32BufferAttribute(pos,3));
      g.setAttribute("color",new T.Float32BufferAttribute(cols,3));g.setIndex(ix);
      g.computeVertexNormals();parts.geo(g,zero,0xffffff);g.dispose();
    }
    // The broad side of a tapered lock stays tangent to the head. Offset
    // highlights travel down each strand instead of wrapping the whole head.
    function lock(parts,coords,width,depth,base,glint){
      const curve=new T.CatmullRomCurve3(coords.map(q=>V(...q))),steps=12;
      const p=V(),d=V(),u=V(),n=V(),q=V(),last=V();
      const shade=new T.Color(base),bright=new T.Color(glint),mixed=new T.Color();
      surface(parts,steps,8,(t,a)=>{
        if(a===0){
          curve.getPointAt(t,p);curve.getTangentAt(t,d);
          n.copy(p).sub(center).normalize();
          u.crossVectors(n,d).normalize();
          if(u.dot(last)<0)u.negate();
          last.copy(u);n.crossVectors(d,u).normalize();
        }
        const r=(.012+.988*Math.pow(Math.sin(Math.PI*(.19+.81*t)),.73))*(1-.42*t);
        const cs=Math.cos(a),sn=Math.sin(a);
        q.copy(p).addScaledVector(u,width*r*cs).addScaledVector(n,depth*r*sn);
        const crest=Math.pow(.5+.5*Math.sin(a+.48),4);
        mixed.copy(shade).lerp(bright,(.05+.23*crest+.26*crest*Math.exp(-((t-.39)**2)/.009))*(1-.60*t));
        return [q.x,q.y,q.z,mixed];
      });
    }
    const center=V(0,1.690,-.151);
    function hairCap(parts,style){
      const base=new T.Color(style.hair),bright=new T.Color(style.light),c=new T.Color();
      const iris=style.id==="iris",ren=style.id==="ren";
      surface(parts,19,48,(t,a)=>{
        const back=(1+Math.cos(a))/2;
        const edge=(ren?1.25:iris?1.14:1.41)+back*(ren?1.08:iris?1.27:1.00)+.036*Math.sin(5*a+1)+.037*Math.sin(9*a-.4);
        const phi=.002+(edge-.002)*t,sn=Math.sin(phi);
        const strand=Math.cos(13*a+2.15*t+.48*Math.sin(4*a));
        const r=sn*(1+.017*strand*t)*(1+(iris?.16:.014)*back*t*t);
        const y=1.693+.139*Math.cos(phi)-(iris?.035:0)*back*t*t;
        c.copy(base).lerp(bright,.05+.11*(1-t)+.09*(.5+.5*strand)*sn);
        return [.121*r*Math.sin(a),y,-.151+.128*r*Math.cos(a),c];
      },true);
    }
    // Eyelids, brows and iris follow the curved cheek. Keep two poses, so only
    // a short blink changes the vertices; the rest of the head stays batched.
    function paintEyes(head,c,index){
      const iris=index===0,ren=index===1;
      const rings=[[1.630,-.168,.099,.101],[1.653,-.164,.105,.110],
        [1.679,-.159,.104,.114],[1.708,-.156,.108,.113],[1.745,-.151,.102,.107]];
      function faceZ(x,y){
        let i=1;
        while(i<rings.length-1&&y>rings[i][0])i++;
        const a=rings[i-1],b=rings[i],k=(y-a[0])/(b[0]-a[0]);
        const lerp=i=>a[i]+k*(b[i]-a[i]);
        return lerp(1)-lerp(3)*Math.sqrt(Math.max(0,1-(x/lerp(2))**2));
      }
      const p=[],closed=[],colors=[],nx=[],ix=[];
      const ink=iris?0x482127:ren?0x151929:0x382132;
      const brow=iris?0x723729:ren?0x293344:0x927664;
      const irisColor=new T.Color(c.iris);
      const rim=new T.Color(ink),pigment=new T.Color(),shine=new T.Color(0xfffbea).multiplyScalar(2.5);
      const white=new T.Color(0xfff7e3),dark=new T.Color(0x282337);
      const x0=.021,w=ren?.048:.051;
      const curve=t=>1.670+(t-.5)*(ren?.005:.003)+.0017*Math.sin(t*Math.PI);
      const close=t=>1.668+.003*(t-.5)-.0022*Math.sin(t*Math.PI);
      const arch=t=>Math.pow(Math.max(0,Math.sin(Math.PI*t)),.74);
      const upper=t=>curve(t)+(iris?.0122:ren?.0088:.011)*arch(t);
      const lower=t=>curve(t)-(iris?.0107:ren?.0089:.0091)*arch(t);
      for(const s of [-1,1]){
        // A strip has two edges on the open eye and follows the lash on closure.
        function strip(x1,x2,count,sample,fixed=false,lash=false){
          const start=p.length/3;
          for(let i=0;i<=count;i++){
            const t=i/count,x=x1+(x2-x1)*t,k=(x-x0)/w;
            for(let edge=0;edge<2;edge++){
              const [y,depth,tint]=sample(t,k,edge),shut=fixed?y:close(k)+(lash?edge*.0032*arch(t):0);
              p.push(s*x,y,faceZ(x,y)-depth);
              closed.push(s*x,shut,faceZ(x,shut)-(fixed||lash?depth:.0006));
              const rgb=tint.isColor?tint:pigment.setHex(tint);
              colors.push(rgb.r,rgb.g,rgb.b);
              const v=V(s*x/.104,(y-1.675)/.14,(faceZ(x,y)+.159)/.114).normalize();
              nx.push(v.x,v.y,v.z);
            }
            if(i){
              const a=start+(i-1)*2;
              if(s===1)ix.push(a,a+1,a+2,a+2,a+1,a+3);
              else ix.push(a,a+2,a+1,a+2,a+3,a+1);
            }
          }
        }
        strip(x0,x0+w,18,(t,k,e)=>[e?upper(t):lower(t),.0018+.001*arch(t),
          e?0xcfc1bd:white]);
        const mid=ren?.043:.0442;
        function disc(x,y,rx,ry,d,hi,lo=hi,fixed=false){
          strip(x-rx,x+rx,12,(t,k,e)=>{
            const yy=y+ry*Math.sqrt(Math.max(0,1-(t*2-1)**2))*(e?1:-1);
            return [fixed?yy:Math.max(lower(k),Math.min(upper(k),yy)),d,e?hi:lo];
          },fixed);
        }
        const height=iris?.012:ren?.010:.011,cy=1.673;
        disc(mid,cy,.0105,height,.0032,rim);
        disc(mid,cy,.0090,height-.0012,.00375,rim,irisColor);
        disc(mid,cy+.001,.0055,height*.68,.0042,dark);
        disc(mid-s*.003,cy+.003,.0026,.0027,.00485,shine);
        disc(mid+s*.004,cy-.005,.0012,.0013,.00485,white);
        strip(x0-.001,x0+w+(ren?.001:.005),21,(t,k,e)=>{
          const a=Math.max(0,Math.min(1,k)),tip=Math.max(0,k-1);
          const y=upper(a)+(tip>0?tip*.033:0)-.0012*arch(t);
          return [y+e*(.0037+.0015*t)*arch(t),.0052,ink];
        },false,true);
        strip(.021,.073,16,(t,k,e)=>{
          const y=(iris?1.693:1.697)+(ren?.008:.003)*(t-.5)+(ren?.006:.0075)*Math.sin(Math.PI*t);
          return [y+e*(ren?.0072:.0051)*arch(.12+.88*t),.0014,brow];
        },true);
        if(iris){
          for(const [x,y,r] of [[.057,1.650,.0011],[.067,1.648,.0013],[.073,1.652,.001],[.061,1.645,.00085]])
            disc(x,y,r,r,.0015,0xb56c50,0xb56c50,true);
        }
      }
      const g=new T.BufferGeometry(),pos=new T.Float32BufferAttribute(p,3);
      g.setAttribute("position",pos);
      g.setAttribute("normal",new T.Float32BufferAttribute(nx,3));
      g.setAttribute("color",new T.Float32BufferAttribute(colors,3));g.setIndex(ix);
      const painted=batch();painted.geo(g,zero,0xffffff);g.dispose();
      const eyes=painted.finish(head,"Painted eyelids · "+c.id);
      const attr=eyes.geometry.attributes.position;attr.setUsage(T.DynamicDrawUsage);
      let last=0;
      return function blink(time){
        const t=(time+index*.61)%11.9;
        const since=t<5?t-3.1:t<8?t-6.32:t-10.63;
        const amount=since<0||since>.198?0:since<.069?T.MathUtils.smoothstep(since,0,.069):
          1-T.MathUtils.smoothstep(since,.082,.198);
        if(last===amount)return;
        last=amount;
        for(let i=0;i<p.length;i++)attr.array[i]=p[i]+(closed[i]-p[i])*amount;
        attr.needsUpdate=true;
      };
    }
    function travelHat(parts){
      // A woven sun hat with a rolled brim and warm underside. The rear
      // binding runs all the way to the two loose ribbons on the wind rig.
      const cz=-.150,ochre=new T.Color(0xb87832),oat=new T.Color(0xffe7a8),c=new T.Color();
      const ribbon=new T.Color(0x933327),gold=new T.Color(0xea9750);
      const weave=(a,j)=>.034*Math.cos(a*20+j*1.2)+(j%2?.055:-.055);
      surface(parts,26,48,(t,a,j)=>{
        const phi=t*1.57,r=Math.cos(phi)**.82,x=Math.sin(a),z=Math.cos(a);
        const edge=t*r*(.012*z+.006*x);
        return [.136*r*x,1.735+.141*Math.sin(phi)+edge,cz+.146*r*z+.005*t,
          c.copy(ochre).lerp(oat,.62+.25*Math.sin(phi)+weave(a,j))];
      });
      const bow=(a,t)=>{
        const x=Math.sin(a),z=Math.cos(a);
        return 1.733+.003*z+t*t*(.021*x*x+.007*x-.006*Math.max(0,-z));
      };
      const brim=(a,t)=>V((.130+.098*t)*Math.sin(a),bow(a,t),cz+(.138+.074*t)*Math.cos(a));
      const rim=[[0,-.004,.18],[.6,-.004,.31],[.97,-.003,.35],[1,0,.45],
        [.998,.003,.56],[.983,.004,.90],[.93,.003,.52],[.88,.003,.73],
        [.78,.003,.70],[.68,.003,.74],[.57,.003,.64],[.46,.003,.73],[.35,.003,.60],[.2,.003,.68],[0,.003,.33]];
      surface(parts,rim.length-1,64,(t,a,j)=>{
        const [r,h,l]=rim[j],p=brim(a,r);
        return [p.x,p.y+h,p.z,c.copy(ochre).lerp(oat,l+weave(a,j))];
      });
      surface(parts,6,48,(t,a,j)=>{
        const x=Math.sin(a),z=Math.cos(a),r=1-.018*t*t;
        return [.137*r*x,1.738+.027*t+.002*z,cz+.147*r*z+.001,
          c.copy(ribbon).lerp(gold,[.10,.01,.25,.12,.02,.49,.03][j])];
      });
      for(const s of [-1,1]){
        parts.ball(V(s*.021,1.754,.000),V(.019,.012,.006),0xbd492b,[0,s*.17,s*.22]);
        parts.cable([V(s*.009,1.751,.002),V(s*.015,1.744,.026),V(s*.018,1.742,.062)],.007,0x9b3e2c);
      }
      parts.ball(V(0,1.752,.001),V(.009,.010,.007),0xdda452);
      // A small pressed daisy and two leaves tuck into the band.
      const stem=V(-.136,1.755,-.128);
      parts.cable([V(-.138,1.748,-.102),stem,V(-.126,1.778,-.156)],.0034,0x547044);
      const petal=new T.SphereGeometry(1,7,5),rot=new T.Quaternion();
      for(let i=0;i<7;i++){
        const a=i*tau/7;
        const v=stem.clone().add(V(-.004,.012*Math.cos(a),.012*Math.sin(a)));
        parts.geo(petal,v,i%2?0xfff6cf:0xffedbb,rot.setFromAxisAngle(V(1,0,0),a),V(.004,.011,.006));
      }
      parts.geo(petal,V(-.145,1.755,-.128),0xffb53a,null,V(.007,.008,.008));
      for(const s of [-1,1]){
        parts.geo(petal,V(-.129,1.765,-.128+s*.026),0x739349,
          rot.setFromAxisAngle(V(1,0,0),s*1.07),V(.004,.020,.009));
      }
      petal.dispose();
    }
    return characters.map((c,index)=>{
      const hair=batch(),outfit=batch(),jewels=batch();
      const head=new T.Group(),torso=new T.Group();headGroup.add(head);bodyGroup.add(torso);
      const H=(coords,w,d)=>lock(hair,coords,w,d,c.hair,c.light);
      hairCap(hair,c);
      const blink=paintEyes(head,c,index);
      if(c.id==="iris"){
        // The bob turns under at the jaw and separates into a wind-swept fringe.
        hair.ball(V(0,1.658,-.106),V(.112,.077,.091),0x69332b);
        for(const s of [-1,1]){
          H([[s*.061,1.765,-.233],[s*.091,1.718,-.236],[s*.105,1.680,-.206],
            [s*.112,1.617,-.185],[s*.101,1.588,-.196]],.032,.018);
          H([[s*.073,1.740,-.259],[s*.097,1.705,-.233],
            [s*.101,1.670,-.218],[s*.106,1.653,-.206]],.019,.012);
          H([[s*.094,1.759,-.080],[s*.118,1.708,-.101],
            [s*.122,1.632,-.109],[s*.101,1.586,-.125]],.034,.020);
          H([[s*.092,1.733,-.087],[s*.116,1.689,-.096],
            [s*.124,1.635,-.083],[s*.127,1.612,-.052]],.021,.014);
          hair.ball(V(s*.120,1.627,-.141),V(.005,.007,.005),0xf6c763);
        }
        for(let k=-4;k<=4;k++){
          const a=k*.276,x=.113*Math.sin(a),z=.130*Math.cos(a),w=k*.58;
          H([[x*.80,1.751,z*.84-.151],[x,1.698,z-.146],
            [x*1.04+.006*Math.cos(w),1.624+.006*Math.cos(k),z*.99-.143],
            [x*.93+.017*Math.cos(w),1.574+.009*Math.cos(k*1.2),z*.69-.134]],.033,.019);
        }
        H([[-.045,1.765,-.240],[-.022,1.734,-.266],[.013,1.718,-.280],[.060,1.700,-.252]],.020,.013);
        H([[-.018,1.760,-.256],[.015,1.738,-.269],[.046,1.724,-.263],[.086,1.695,-.236]],.023,.012);
        H([[-.013,1.754,-.263],[-.037,1.724,-.265],[-.067,1.707,-.252],[-.091,1.670,-.222]],.026,.015);
        H([[-.038,1.735,-.260],[-.032,1.719,-.267],[-.040,1.704,-.269],[-.078,1.689,-.241]],.012,.007);
        travelHat(hair);
        outfit.cable([V(-.114,1.465,-.160),V(-.064,1.375,-.120),V(-.022,1.325,-.073),
          V(.032,1.267,-.030),V(.111,1.138,.088),V(.138,1.105,.169)],.014,0x814e36);
        // Brass strap buckle + map scroll tube + brass compass charm on Iris's satchel
        outfit.rod(V(-.042,1.323,-.094),V(-.012,1.341,-.094),.0038,0xe2b665);
        outfit.rod(V(-.029,1.307,-.080),V(.001,1.325,-.080),.0038,0xe2b665);
        outfit.rod(V(-.042,1.323,-.094),V(-.029,1.307,-.080),.0038,0xe2b665);
        outfit.rod(V(-.012,1.341,-.094),V(.001,1.325,-.080),.0038,0xe2b665);
        outfit.ball(V(.138,1.105,.169),V(.042,.061,.069),0x915b3d,[.25,0,.15]);
        outfit.ball(V(.165,1.12,.160),V(.017,.035,.061),0xb98457);
        outfit.ball(V(.178,1.102,.158),V(.005,.009,.008),0xe6be6e);
        outfit.rod(V(.125,1.168,.118),V(.155,1.160,.222),.013,0xf2e3be);
      }else if(c.id==="ren"){
        // A cropped back and staggered forelock make a broken silhouette.
        H([[-.081,1.789,-.139],[-.044,1.814,-.210],[-.005,1.790,-.261],
          [.017,1.743,-.280],[.065,1.688,-.259]],.041,.023);
        H([[-.075,1.808,-.127],[-.021,1.820,-.191],[.033,1.795,-.232],
          [.057,1.741,-.256],[.107,1.689,-.224]],.043,.027);
        H([[-.077,1.807,-.133],[-.008,1.820,-.127],[.067,1.810,-.179],
          [.102,1.741,-.216],[.117,1.697,-.192]],.040,.026);
        H([[-.094,1.770,-.180],[-.066,1.800,-.230],[-.040,1.775,-.261],
          [-.032,1.734,-.269],[-.005,1.689,-.274]],.033,.021);
        H([[-.071,1.773,-.200],[-.083,1.757,-.225],[-.081,1.726,-.249],
          [-.052,1.698,-.262]],.020,.016);
        H([[.056,1.774,-.132],[.048,1.820,-.139],[.012,1.844,-.139],[-.021,1.844,-.117]],.016,.012);
        for(const s of [-1,1]){
          H([[s*.049,1.811,-.149],[s*.102,1.770,-.172],[s*.119,1.717,-.174],[s*.106,1.642,-.174]],.029,.016);
          H([[s*.080,1.784,-.182],[s*.119,1.745,-.171],[s*.124,1.700,-.145],[s*.127,1.687,-.098]],.026,.017);
          H([[s*.060,1.795,-.112],[s*.102,1.770,-.127],[s*.124,1.712,-.094],[s*.117,1.673,-.056]],.030,.022);
        }
        for(let k=-3;k<=3;k++){
          const angle=k*.34,x=.116*Math.sin(angle),z=.126*Math.cos(angle);
          H([[x*.41-.017,1.807,z*.42-.152],[x*.75-.009,1.776,z*.76-.144],
            [x+.004,1.701,z-.149],[x*.94+.014,1.651+.015*Math.sin(k),z*.89-.149],
            [x*.81+.017,1.606+.020*Math.cos(k*1.6),z*.77-.166]],.035,.021);
        }
        outfit.cable([V(.128,1.453,-.146),V(.080,1.388,-.126),V(-.008,1.29,-.059),
          V(-.084,1.19,.031),V(-.137,1.110,.155)],.017,0x6e4034);
        outfit.rod(V(.040,1.321,-.109),V(.012,1.338,-.109),.0045,0xe7b150);
        outfit.rod(V(.028,1.304,-.097),V(.000,1.321,-.097),.0035,0xe7b150);
        outfit.ball(V(-.152,1.092,.172),V(.053,.065,.084),0x624238,[.09,0,-.20]);
        outfit.ball(V(-.190,1.105,.158),V(.017,.045,.080),0xad7750);
        outfit.ball(V(-.204,1.094,.154),V(.006,.011,.009),0xefc981);
      }else{
        // A gathered chignon and a continuous lapis band sit over the swept-back waves.
        hair.ball(V(0,1.830,-.042),V(.066,.064,.067),0xbec2b4,[-.33,0,.10]);
        for(let k=0;k<7;k++){
          const a=k*tau/7,x=.061*Math.cos(a),z=.063*Math.sin(a);
          H([[x*.22,1.765,-.064+z*.7],[x,1.823,-.044+z],[x*.83,1.876,-.041+z*.8],
            [x*.12,1.893,-.040+z*.08]],.024,.016);
        }
        for(let k=-3;k<=3;k++){
          const a=k*.39,x=.120*Math.sin(a),z=.127*Math.cos(a);
          H([[x*.43,1.798,z*.53-.145],[x*.77,1.768,z*.87-.146],[x,1.695,z-.146],
            [x*.90,1.638,z*.94-.158],[x*.68,1.602+.011*Math.abs(k),z*.71-.150]],.031,.013);
        }
        const lapis=new T.Color(0x126979),edge=new T.Color(0xdaa852),cband=new T.Color();
        surface(hair,4,48,(t,a,j)=>{
          const x=Math.sin(a),z=Math.cos(a),r=1-.047*t;
          return [.130*x*r,1.734+.014*z+t*.021, -.151+.138*z*r,
            cband.copy(lapis).lerp(edge,j%4===0?.84:.0)];
        });
        hair.ball(V(0,1.731,-.287),V(.012,.017,.005),0xe4b556);
        hair.ball(V(0,1.732,-.293),V(.008,.011,.004),0x44c4bf);
        for(const s of [-1,1]){
          H([[s*.008,1.722,-.272],[s*.044,1.718,-.269],[s*.085,1.703,-.241],
            [s*.115,1.669,-.204],[s*.102,1.614,-.194]],.013,.010);
          H([[s*.023,1.821,-.116],[s*.080,1.789,-.186],[s*.114,1.735,-.202],
            [s*.120,1.681,-.192],[s*.109,1.618,-.208],[s*.121,1.586,-.189]],.026,.016);
          H([[s*.009,1.769,-.254],[s*.064,1.791,-.235],[s*.100,1.777,-.189],
            [s*.105,1.737,-.101],[s*.102,1.713,-.085]],.025,.012);
          jewels.cable([V(s*.123,1.646,-.145),V(s*.133,1.624,-.143),V(s*.128,1.601,-.140),V(s*.117,1.619,-.143)],.003,0xe2b368);
          outfit.ball(V(s*.150,1.452,-.069),V(.063,.043,.077),0x485774,[.22,0,-s*.28]);
          outfit.cable([V(s*.180,1.450,-.127),V(s*.205,1.445,-.071),V(s*.178,1.461,-.012)],.004,0xc39359);
        }
        hair.rod(V(-.087,1.824,-.024),V(.095,1.858,-.053),.0045,0xefc97e);
        hair.ball(V(-.086,1.824,-.024),V(.013,.013,.012),0x4898a4);
      }
      hair.finish(head,"Hair, eyes and face painting · "+c.id);
      if(c.id==="orin")jewels.finish(head,"Gilt earrings");
      outfit.finish(torso,"Travel wear · "+c.id);
      return {head,torso,blink};
    });
  }
  function makeBikes({T,V,batch,lean,forkGroup,crank,rear,front,seatTube,headTop,headBase}){
    const alloy=0xb9c2bc,bronze=0xa87b48,dark=0x33424a,cream=0xf0dfb9,hide=0x684436;
    const spec=[
      {tube:0x324883,trim:0x6687ad,grip:[0,.055,.043],width:1},
      {tube:0x79a99b,trim:0xaed3b3,grip:[.028,.092,.116],width:1.24},
      {tube:0xb15e42,trim:0xd88f5b,grip:[.054,.066,.068],width:1.62}
    ];
    const origin=V(0,0,0),at=(x,y,z)=>V(x,y,z);
    const detail=new T.SphereGeometry(1,9,6);
    function inlay(batch,point,radii,color,tilt){
      const q=tilt?new T.Quaternion().setFromEuler(new T.Euler(...tilt)):null;
      batch.geo(detail,point,color,q,radii);
    }
    function fender(parts,wheel,start,end,tint){
      const pos=[],ix=[],rows=35,across=7;
      for(let j=0;j<=rows;j++)for(let k=0;k<=across;k++){
        const a=start+(end-start)*j/rows,side=k/across*2-1;
        const r=.382-.012*side*side;
        pos.push(wheel.x+.032*side,wheel.y+r*Math.cos(a),wheel.z+r*Math.sin(a));
        if(j&&k){const v=j*(across+1)+k;ix.push(v-across-2,v,v-across-1,v-across-2,v-1,v);}
      }
      const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setIndex(ix);g.computeVertexNormals();
      parts.geo(g,origin,tint);g.dispose();
      for(const s of [-1,1]){
        const side=[];
        for(let k=0;k<=10;k++){
          const a=start+(end-start)*k/10;
          side.push(V(s*.032,wheel.y+.370*Math.cos(a),wheel.z+.370*Math.sin(a)));
        }
        parts.cable(side,.003,bronze);
        const a=end-.10;parts.rod(V(s*.034,wheel.y,wheel.z),V(s*.028,wheel.y+.376*Math.cos(a),wheel.z+.376*Math.sin(a)),.0038,alloy);
      }
    }
    function basket(parts){
      // Two elliptical rims and crossing willow strips keep the basket visibly hollow.
      const sample=(a,t)=>at((.127+.046*t)*Math.cos(a),.786+.161*t,-.697+(.103+.027*t)*Math.sin(a));
      for(let i=0;i<20;i++){
        const a=i*Math.PI/10;
        parts.cable([sample(a-.075,0),sample(a,.49),sample(a+.080,1)],.0046,i%2?0xb47f49:0xd5aa71);
      }
      for(let j=0;j<=6;j++){
        const row=[];for(let k=0;k<=24;k++)row.push(sample(k*Math.PI/12,j/6));
        parts.cable(row,j===0||j===6?.0068:.0046,j%2?0xca995f:0xb38251);
      }
      for(let k=-2;k<=2;k++)parts.rod(at(k*.04,.785,-.772),at(k*.04,.785,-.621),.005,0xa37144);
      for(const s of [-1,1])parts.rod(at(s*.062,.383,-.559),at(s*.118,.785,-.684),.0053,alloy);
    }
    function bedroll(frame){
      // A rolled blanket with two leather straps sits crosswise on the rack.
      const y=.821,z=.56;
      frame.rod(at(-.127,y,z),at(.127,y,z),.068,0xdfa457);
      for(const s of [-1,1]){
        frame.rod(at(s*.065,y,z),at(s*.086,y,z),.0715,hide);
        frame.rod(at(s*.119,y,z),at(s*.129,y,z),.069,0xecc382);
        frame.rod(at(s*.129,y,z),at(s*.130,y,z),.055,0xb77648);
        const curl=[];
        for(let k=0;k<16;k++){
          const a=k*.70,r=.008+.00315*k;
          curl.push(at(.131*s,y+r*Math.sin(a),z+r*Math.cos(a)));
        }
        frame.cable(curl,.0055,0xe5b265);
        inlay(frame,at(.075*s,y+.028,z+.065),at(.014,.010,.004),0xedbb61);
      }
      frame.rod(at(-.090,.751,.405),at(.090,.751,.405),.007,dark);
      frame.rod(at(-.089,.753,.705),at(.089,.753,.705),.007,dark);
    }
    const models=bikes.map((def,i)=>{
      const frame=batch(),fork=batch(),c=spec[i],isRoad=i===0,isStep=i===1;
      const end=V(0,.981,.278),top=headTop,down=headBase;
      frame.rod(seatTube,end,.0165,alloy);
      // Polished seatpost collar clamp + brass head-tube crest badge & artisan lug rings
      const seatAxis=end.clone().sub(seatTube).normalize();
      frame.rod(seatTube,seatTube.clone().addScaledVector(seatAxis,.018),isRoad?.023:.029,alloy);
      frame.rod(seatTube.clone().addScaledVector(seatAxis,.018),
        seatTube.clone().addScaledVector(seatAxis,.025),isRoad?.023:.029,bronze);
      frame.ball(down.clone().lerp(top,.52).add(at(0,0,-.028)),V(.009,.022,.006),0xe0b465);
      frame.rod(top.clone().add(at(0,-.018,0)),top.clone().add(at(0,.004,0)),isRoad?.0285:.0345,alloy);
      frame.rod(down.clone().add(at(0,-.004,0)),down.clone().add(at(0,.018,0)),isRoad?.0285:.0345,alloy);
      frame.rod(crank,seatTube,isRoad?.020:.026,c.tube);
      frame.rod(down,top,isRoad?.026:.032,c.trim);
      if(isStep){
        frame.cable([down,at(0,.617,-.315),at(0,.441,-.143),at(0,.396,-.018),at(0,.438,.065),at(0,.563,.137)],.026,c.tube);
        frame.cable([at(0,.795,-.383),at(0,.728,-.314),at(0,.524,-.104),at(0,.471,.003),at(0,.520,.105)],.0165,c.trim);
        fender(frame,rear,-.85,1.90,cream);fender(fork,front,-1.46,1.09,cream);basket(fork);
        // Enamel guard runs clear of the crank and follows the upper chain.
        frame.cable([at(.060,.322,-.026),at(.060,.397,-.004),at(.060,.433,.063),
          at(.060,.425,.221),at(.060,.399,.543)],.0155,c.tube);
        frame.rod(at(.063,.429,.073),at(.063,.395,.543),.010,cream);
        inlay(frame,at(.059,.34,.06),at(.008,.084,.084),c.tube);
        fork.rod(at(0,.826,-.793),at(0,.826,-.856),.033,bronze);
        inlay(fork,at(0,.826,-.857),at(.029,.029,.013),0xffefb3);
        // A small field bouquet tucked into the basket.
        for(let j=0;j<5;j++){
          const x=(j-2)*.037,z=-.690+.046*Math.cos(2.6*j),y=.955+.042*Math.sin(1.1+j*1.75);
          const tip=at(x-.055,y,z),color=[0xe99354,0xffedc4,0xedb33d,0xfffce1,0xbf85b1][j];
          fork.rod(at(-.026,.805,-.680),tip,.004,0x627338);
          inlay(fork,tip.clone().add(at(-.012,-.020,.006)),at(.021,.047,.014),0x627c46,[0,.34,-.64]);
          inlay(fork,tip,at(.030,.019,.031),color,[.3,0,.55]);
          inlay(fork,tip.clone().add(at(-.008,.014,.005)),at(.011,.011,.011),0xe29738);
        }
      }else{
        const tubeTop=isRoad?seatTube:at(0,.760,.204);
        frame.rod(tubeTop,top,isRoad?.018:.023,c.tube);frame.rod(down,crank,isRoad?.023:.031,c.tube);
        for(const [a,b,l] of [[.122,.192,c.trim],[.203,.219,cream],[.232,.248,bronze],[.264,.276,cream]])
          frame.rod(down.clone().lerp(crank,a),down.clone().lerp(crank,b),isRoad?.024:.032,l);
        if(isRoad)for(const [a,b,l] of [[.66,.72,c.trim],[.73,.75,cream],[.76,.82,bronze],[.83,.89,cream]])
          frame.rod(tubeTop.clone().lerp(top,a),tubeTop.clone().lerp(top,b),.019,l);
        // Classic alloy down-tube bottle cage + cream-and-cobalt cycling bidon (water bottle)
        const bStart=down.clone().lerp(crank,.58).add(at(0,.042,.018));
        const bEnd=down.clone().lerp(crank,.37).add(at(0,.046,.012));
        frame.rod(bStart,bEnd,.031,0xf4ebd2);
        for(const a of [.13,.21,.63])frame.rod(bStart.clone().lerp(bEnd,a),
          bStart.clone().lerp(bEnd,a+(a>.5?.18:.039)),.032,a>.5?c.tube:bronze);
        frame.rod(bEnd,bEnd.clone().lerp(bStart,-.15),.024,c.tube);
        frame.ball(bEnd.clone().lerp(bStart,-.22),V(.011,.011,.011),bronze);
        for(const s of [-1,1])frame.cable([bStart.clone().add(at(0,-.016,0)),bStart.clone().lerp(bEnd,.5).add(at(s*.034,.005,0)),bEnd.clone().add(at(0,-.014,0))],.0028,alloy);
        // Rear dual-pivot caliper brake bridge & Bowden cable along top tube
        const rearBridge=seatTube.clone().lerp(at(0,.36,.55),.30);
        frame.rod(at(-.032,rearBridge.y,rearBridge.z),at(.032,rearBridge.y,rearBridge.z),.006,alloy);
        for(const s of [-1,1])frame.rod(at(s*.024,rearBridge.y,rearBridge.z),at(s*.021,rearBridge.y-.032,rearBridge.z+.012),.0045,dark);
        frame.cable([top.clone().add(at(.014,-.014,.04)),tubeTop.clone().add(at(.014,-.012,-.04)),rearBridge.clone().add(at(.018,.025,-.02)),rearBridge.clone().add(at(.022,.004,0))],.0024,dark);
        if(!isRoad){
          // A stitched triangular half-frame bag leaves the bottle and crank clear below.
          const outline=[[.20,.761],[-.316,.838],[-.288,.752],[-.044,.584],[.112,.616]];
          const face=new T.Shape();outline.forEach(([z,y],idx)=>idx?face.lineTo(z,y):face.moveTo(z,y));face.closePath();
          const pack=new T.ExtrudeGeometry(face,{depth:.060,bevelEnabled:true,bevelSegments:2,steps:1,bevelSize:.006,bevelThickness:.006});
          const q=new T.Quaternion().setFromAxisAngle(V(0,1,0),-Math.PI/2);
          frame.geo(pack,V(.030,0,0),0x48524b,q);pack.dispose();
          for(const s of [-1,1]){
            frame.cable([at(s*.039,.749,.177),at(s*.039,.775,.037),at(s*.039,.802,-.220)],.0047,0xbd9b72);
            frame.rod(at(s*.054,.383,.55),at(s*.088,.751,.698),.008,0x505557);
            frame.rod(at(s*.054,.383,.55),at(s*.088,.748,.409),.008,0x505557);
            frame.rod(at(s*.087,.748,.402),at(s*.087,.753,.714),.008,0x505557);
          }
          bedroll(frame);
        }
      }
      for(const s of [-1,1]){
        const drop=at(s*.058,.36,.55);
        frame.rod(drop,crank.clone().add(at(s*.041,0,0)),isRoad?.012:.016,c.trim);
        frame.rod(drop,seatTube.clone().add(at(s*.023,0,0)),isRoad?.011:.014,c.tube);
        fork.cable([down,at(s*.047,.653,-.432),at(s*.064,.437,-.528),at(s*.069,.36,-.56)],isRoad?.0135:isStep?.016:.020,c.tube);
        // Front brake caliper arms & brake pads at fork crown
        fork.rod(at(0,.688,-.426),at(s*.025,.666,-.438),.0052,alloy);
        fork.rod(at(s*.022,.658,-.434),at(s*.020,.644,-.442),.0045,dark);
      }
      const light=isRoad?at(0,.894,.295):isStep?at(0,.37,.934):at(0,.757,.715);
      if(isRoad)frame.rod(at(0,.887,.248),light,.011,alloy);
      inlay(frame,light,at(.024,.025,.016),dark);
      inlay(frame,light.clone().add(at(0,.002,.010)),at(.020,.020,.014),0xe64527);
      inlay(frame,light.clone().add(at(.003,.008,.022)),at(.010,.007,.003),0xffb14c);
      const lift=c.grip[1],back=c.grip[2],width=c.grip[0];
      const stem=at(0,1.001+lift,-.479+back*.35);
      fork.cable([top,at(0,.977+lift,-.334),stem],.0165,isRoad?c.tube:alloy);
      const bell=at(-.101,1.035+lift,-.480+back*.61);
      fork.rod(bell.clone().add(at(0,-.034,0)),bell,.009,alloy);
      inlay(fork,bell,at(.024,.016,.024),0xe5ae55);
      inlay(fork,bell.clone().add(at(0,.015,0)),at(.006,.004,.006),0x92532e);
      for(const s of [-1,1]){
        const grip=(x,y,z)=>at(s*(x+width),y+lift,z+back);
        if(isStep){
          fork.cable([stem,at(s*.100,1.012+lift,-.499+back*.6),at(s*.185,1.012+lift,-.482+back*.8),grip(.197,1.006,-.549),grip(.197,1.003,-.502)],.013,alloy);
          fork.rod(grip(.197,1.004,-.563),grip(.197,1.004,-.489),.015,hide);
        }else{
          fork.cable([stem,grip(.097,1.012,-.482),grip(.194,1.007,-.504),grip(.197,.995,-.574)],.013,alloy);
          fork.cable([grip(.194,1.006,-.502),grip(.197,.994,-.575),grip(.204,.960,-.603),grip(.206,.919,-.588),grip(isRoad?.201:.225,.911,-.530)],.014,isRoad?0x4c3a36:dark);
        }
        fork.cable([grip(.194,.998,-.557),grip(.205,.970,-.590),grip(.198,.941,-.575)],.006,alloy);
        fork.cable([grip(.194,.970,-.572),grip(.161,.895,-.600),at(s*.085,.795,-.53),at(s*.029,.748,-.408)],.0028,dark);
      }
      return {frame:frame.finish(lean,"Frame and fittings · "+def.id),fork:fork.finish(forkGroup,"Steering and fittings · "+def.id),grip:c.grip,width:c.width};
    });
    detail.dispose();
    return models;
  }
  scope.RideAtelier={characters,bikes,makeCharacters,makeBikes};
})(globalThis);
