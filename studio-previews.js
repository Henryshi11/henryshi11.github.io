(() => {
  "use strict";

  // Draw small editorial covers once at their intended crop. The workspaces stay
  // unloaded until a visitor opens a project.
  const width = 720, height = 420, tau = Math.PI * 2;
  const ink = "#193a34", cream = "#fff7e3";
  const covers = new Map();
  const photographs = {
    aurelride: "./aurelride/preview.webp", "snow-visit": "./studio-calgary.webp",
    "market-margin": "./studio-market.webp", "permit-watch": "./studio-fitout.webp",
    "cleaning-handover": "./studio-cleaning.webp"
  };

  function rect(c,x,y,w,h,color) { c.fillStyle=color; c.fillRect(x,y,w,h); }
  function ellipse(c,x,y,rx,ry,color,angle=0) {
    c.beginPath(); c.ellipse(x,y,rx,ry,angle,0,tau); c.fillStyle=color; c.fill();
  }
  function path(c,points,color,stroke=0) {
    c.beginPath(); points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
    if(stroke){c.lineWidth=stroke;c.lineCap="round";c.lineJoin="round";c.strokeStyle=color;c.stroke();}
    else{c.closePath();c.fillStyle=color;c.fill();}
  }
  function line(c,x,y,x2,y2,color,thickness=2) {path(c,[[x,y],[x2,y2]],color,thickness);}
  function label(c,text,x,y,size,color=ink,weight=650,face="Arial, sans-serif") {
    c.fillStyle=color;c.font=weight+" "+size+"px "+face;c.fillText(text,x,y);
  }
  function shade(c,top,bottom) {
    const g=c.createLinearGradient(0,0,width,height);g.addColorStop(0,top);g.addColorStop(1,bottom);rect(c,0,0,width,height,g);
  }
  function noise(n) { const v=Math.sin(n*78.233+1.345)*43758.5453;return v-Math.floor(v); }
  let grain;
  function finish(c) {
    if (!grain) {
      const tile=document.createElement("canvas"); tile.width=tile.height=80;
      const tx=tile.getContext("2d");const d=tx.createImageData(80,80);
      for(let i=0;i<d.data.length;i+=4){const a=noise(i);d.data[i]=d.data[i+1]=d.data[i+2]=a>.5?255:0;d.data[i+3]=Math.round(7+11*a);}
      tx.putImageData(d,0,0);grain=tile;
    }
    rect(c,0,0,width,height,c.createPattern(grain,"repeat"));
  }
  function round(c,x,y,w,h,r,color) {
    c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=color;c.fill();
  }
  function tick(c,x,y,scale,color) {path(c,[[x,y],[x+scale*.36,y+scale*.36],[x+scale,y-scale*.5]],color,Math.max(3,scale*.18));}
  function grid(c,x,y,w,h,step,color) {
    for(let a=x;a<=x+w;a+=step)line(c,a,y,a,y+h,color,1);
    for(let a=y;a<=y+h;a+=step)line(c,x,a,x+w,a,color,1);
  }
  function paper(c,background,accent,title,draw) {
    shade(c,background,accent);
    c.save();c.translate(364,226);c.rotate(-.073);
    rect(c,-197,-122,420,308,"#00000019");rect(c,-185,-166,423,313,"#ffffff4f");
    rect(c,-211,-149,424,311,cream);rect(c,-211,-149,424,10,ink);
    label(c,title,-180,-91,31,ink,700);line(c,-180,-69,180,-69,"#aeb49e",2);
    draw(c);c.restore();
  }
  function ruledList(c,rows) {
    rows.forEach(([name,value],i)=>{
      const y=-34+i*58;
      label(c,name,-180,y,21,"#475d53",550);label(c,value,66,y,21,ink,720);
      line(c,-180,y+15,178,y+15,"#b8beac",1);
    });
  }
  function checks(c,items) {
    items.forEach((text,i)=>{
      const y=-37+i*54;rect(c,-181,y-15,20,20,i===2?"#e9dac0":"#bfd4be");
      if(i<2)tick(c,-178,y-3,14,"#245b4f");label(c,text,-144,y+1,22,ink,600);line(c,-180,y+19,180,y+19,"#c7c7ad",1);
    });
  }
  function skyline(c) {
    shade(c,"#244e65","#c3b8a4");ellipse(c,500,120,42,42,"#dccbaf");
    for(let i=0;i<27;i++){
      const w=22+noise(i+30)*21,h=32+noise(i+42)*135,x=i*29-15;
      rect(c,x,282-h,w,h,i%3===0?"#4a727a":"#577680");
      for(let row=0;row<4;row++)for(let col=0;col<3;col++)if(noise(i+row*13+col)>.46)rect(c,x+4+7*col,287-h+9*row,3,3,"#d6b589");
    }
    rect(c,0,279,width,141,"#9ba9a4");path(c,[[0,304],[230,281],[430,304],[530,292],[720,311],[720,325],[0,334]],"#f3e6ce");
    for(let i=0;i<9;i++)line(c,-25+i*90,350+noise(i)*40,80+i*90,340+noise(i)*40,"#c3cebd",3);
  }
  function snowy(c){
    shade(c,"#8aa7b4","#dfe3ce");ellipse(c,529,88,47,47,"#f8d49e");
    path(c,[[-20,255],[115,148],[158,172],[282,58],[380,172],[445,104],[587,193],[694,115],[750,180],[750,385],[-20,385]],"#607f88");
    path(c,[[157,173],[282,58],[344,136],[302,113],[287,128],[271,86],[234,153],[226,134]],"#e6ece1");
    path(c,[[0,255],[145,228],[325,287],[490,189],[720,206],[720,420],[0,420]],"#cededc");
    path(c,[[0,253],[295,296],[429,278],[720,246],[720,420],[0,420]],"#eff3e8");
    for(let i=0;i<19;i++){const x=85+i*35,y=236+Math.sin(i*.45)*16,h=10+noise(i+18)*24;path(c,[[x-7,y],[x,y-h],[x+7,y]],"#526f71");}
    c.beginPath();c.moveTo(720,300);c.bezierCurveTo(390,305,260,324,320,420);c.strokeStyle="#a6c2c4";c.lineWidth=4;c.stroke();
    c.save();c.translate(355,300);c.rotate(-.09);line(c,-33,27,33,21,"#243c3d",8);path(c,[[-15,22],[-6,5],[13,7],[19,21]],"#253a40",8);
    path(c,[[-7,4],[-13,-10],[-2,-24],[12,-16],[16,2]],"#c56834");
    line(c,6,-15,25,-4,"#9f502d",6);ellipse(c,-1,-29,8,9,"#223739");c.restore();
  }
  function fish(c,x,y,s,angle,body,mark) {
    c.save();c.translate(x,y);c.rotate(angle);c.scale(s,s);
    path(c,[[-21,0],[-42,-13],[-34,0],[-42,12]],body);ellipse(c,0,0,27,10,body);
    if(mark){ellipse(c,2,-2,8,6,mark,.15);ellipse(c,-13,1,5,4,mark,-.3);}
    ellipse(c,20,-3,1.8,1.8,"#132e31");c.restore();
  }
  function pond(c){
    shade(c,"#183f46","#488978");
    for(let i=0;i<14;i++){const x=95+noise(i+2)*550,y=30+noise(i+18)*340; c.beginPath();c.ellipse(x,y,26+noise(i+17)*44,10+noise(i+41)*17,-.2,0,tau);c.strokeStyle="#cee0bc30";c.lineWidth=1.5;c.stroke();}
    fish(c,349,208,1.7,-.4,"#eee4c1","#b35e3c");fish(c,420,264,1.02,2.5,"#edb065","#914f39");fish(c,274,271,.87,-.3,"#ede6c4","#c16a41");
    [[119,119,58],[66,177,37],[172,71,33],[574,317,46],[639,258,55],[680,354,42]].forEach(([x,y,r],i)=>{
      c.beginPath();c.moveTo(x,y);c.ellipse(x,y,r,r*.65,-.32,.49,6.05);c.closePath();c.fillStyle=i%2?"#7fa675":"#92b177";c.fill();
      for(let j=0;j<5;j++){const a=.85+j*.94;line(c,x,y,x+Math.cos(a)*r*.79,y+Math.sin(a)*r*.45,"#4a795b66",1);}
    });
    for(let j=0;j<7;j++){const a=j*tau/7;ellipse(c,145+Math.cos(a)*9,99+Math.sin(a)*6,11,5,"#ebc0ab",a);}ellipse(c,145,99,5,4,"#d99350");
  }
  function hop(c){
    shade(c,"#dfbdab","#f1dfb4");ellipse(c,550,77,64,64,"#f3d791");
    path(c,[[0,252],[142,156],[279,285],[453,177],[610,241],[720,182],[720,420],[0,420]],"#cfab91");
    [[42,292,152,"#b67b61"],[298,303,161,"#b7a6b5"],[538,269,155,"#d1a06b"]].forEach(([x,y,w,col])=>{round(c,x,y,w,70,20,col);round(c,x,y,w,25,16,"#f2d9b4");});
    c.save();c.translate(352,224);c.rotate(-.12);c.beginPath();c.moveTo(-61,8);c.bezierCurveTo(-118,-27,-71,-65,-54,-42);c.strokeStyle="#b9713e";c.lineWidth=16;c.lineCap="round";c.stroke();
    path(c,[[-42,-30],[-41,-74],[-7,-48],[20,-49],[49,-72],[54,-27]],"#ca8849");
    ellipse(c,0,0,67,54,"#d79855");ellipse(c,1,20,43,28,"#f2ce8f");
    for(const x of [-19,18])ellipse(c,x,-6,4,5,"#433a2c");path(c,[[-5,1],[5,1],[0,6]],"#795039");
    ellipse(c,-31,46,16,9,"#b57943");ellipse(c,32,42,14,9,"#bd7d47");c.restore();
  }
  function optical(c){
    shade(c,"#102b3a","#19494a");grid(c,0,0,width,height,33,"#99d3bd1c");
    const rays=[[48,324],[212,324],[212,195],[384,195],[384,99],[599,99]];
    c.shadowColor="#a9eec5";c.shadowBlur=12;path(c,rays,"#b2e9be",4);c.shadowBlur=0;
    rays.slice(1,-1).forEach(([x,y],i)=>{const dy=i%2?-17:17;line(c,x-17,y+dy,x+17,y-dy,"#8fb7b4",9);line(c,x-17,y+dy-2,x+17,y-dy-2,"#d4e6cc",2);});
    ellipse(c,599,99,16,16,"#f2bd77");ellipse(c,599,99,8,8,"#fff3c2");rect(c,38,309,22,30,"#91b5aa");
  }
  function tower(c){
    shade(c,"#b3c5bc","#e1c3a0");ellipse(c,505,104,50,50,"#eed5a8");
    path(c,[[0,313],[161,182],[263,253],[412,164],[613,278],[720,170],[720,420],[0,420]],"#98ada1");
    path(c,[[0,347],[158,271],[302,315],[485,242],[720,325],[720,420],[0,420]],"#7b9689");
    rect(c,0,338,width,85,"#526d5f");line(c,0,337,width,337,"#e8ce9b",6);
    const tiles=[[274,296],[331,296],[388,296],[300,250],[357,250],[325,204],[325,159]];
    tiles.forEach(([x,y],i)=>{const col=["#bd8061","#d2aa6f","#78948b"][i%3];round(c,x,y,54,40,4,col);rect(c,x+3,y+2,48,7,"#ffffff36");rect(c,x+13,y+13,6,8,"#304c48");rect(c,x+34,y+13,6,8,"#304c48");});
    line(c,351,158,351,115,ink,3);path(c,[[352,115],[387,126],[352,136]],"#a65c3f");
  }
  function fishTank(c){
    shade(c,"#193e52","#386b72");
    for(let i=0;i<7;i++){const x=70+i*110;path(c,[[x,-10],[x+22,-10],[x-75,420],[x-112,420]],"#c2e1bd0d");}
    for(let i=0;i<12;i++){fish(c,110+i%6*47,130+Math.floor(i/6)*35+Math.sin(i)*15,.43+noise(i)*.24,-.15,"#e2bd79");}
    for(let i=0;i<15;i++){fish(c,365+i%6*39,219+Math.floor(i/6)*27+Math.sin(i)*10,.36+noise(i+4)*.23,Math.PI-.18,"#a6cabe");}
    for(let i=0;i<22;i++){const x=i*36+noise(i)*14,h=27+noise(i+8)*75;c.beginPath();c.moveTo(x,420);c.quadraticCurveTo(x-10,420-h/2,x+10,420-h);c.strokeStyle=i%2?"#35645e":"#537e6d";c.lineWidth=3+i%5;c.stroke();}
  }
  function chalk(c){
    shade(c,"#254c46","#173e39");line(c,0,314,width,314,"#d0cdb4",3);
    const pts=[];for(let i=0;i<30;i++){const x=170+i*12,y=302-4*152*(i/29)*(1-i/29);pts.push([x,y]);}
    pts.forEach(([x,y],i)=>{if(i%2===0)ellipse(c,x,y,3,3,"#c1c6a6");});
    ellipse(c,331,150,13,13,"#f8efd0");rect(c,334,272,52,40,"#b47760");rect(c,330,267,59,10,"#d19f80");
    for(let i=0;i<120;i++)ellipse(c,noise(i+30)*width,noise(i+68)*height,1.5,1.1,"#d4d6b660");
  }
  function sound(c){
    shade(c,"#2d5550","#9cb29a");
    for(let i=0;i<11;i++){c.beginPath();c.ellipse(399,281,50+i*15,14+i*5,0,0,tau);c.strokeStyle="rgba(231,237,194,"+(.49-i*.03)+")";c.lineWidth=2;c.stroke();}
    ellipse(c,310,188,65,64,"#aec8b5");ellipse(c,296,167,35,30,"#d0ddbf");ellipse(c,283,153,10,8,"#e7ebd0");
    ellipse(c,412,256,32,23,"#204b46");ellipse(c,409,250,31,21,"#bb9974");
  }
  function compactDoc(title,background,accent,rows) {
    return c=>paper(c,background,accent,title,ctx=>ruledList(ctx,rows));
  }
  function checklist(title,bg,accent,items){return c=>paper(c,bg,accent,title,ctx=>checks(ctx,items));}
  function map(c){
    shade(c,"#c7c8aa","#a7baa7");
    c.save();c.translate(350,195);c.rotate(-.33);grid(c,-470,-340,940,680,54,"#e8e1c7");
    for(let i=0;i<13;i++){const x=-350+noise(i)*730,y=-160+noise(i+31)*350;rect(c,x,y,25+noise(i+1)*75,18,"#8fa88e");}
    c.beginPath();c.moveTo(-500,-55);c.bezierCurveTo(-140,160,70,-130,510,5);c.strokeStyle="#6398a3";c.lineWidth=26;c.stroke();
    [[-90,-20],[37,72],[119,-85],[196,24]].forEach(([x,y])=>{ellipse(c,x,y,13,13,"#426c5b");ellipse(c,x,y,5,5,cream);});c.restore();
  }
  function tea(c){
    shade(c,"#c49872","#ddc4a1");ellipse(c,349,345,173,24,"#875f463d");
    c.save();c.translate(351,220);c.rotate(.08);path(c,[[-95,-130],[92,-125],[108,111],[78,126],[-103,117]],"#e4cca5");
    path(c,[[-95,-130],[-69,-113],[80,-112],[92,-125]],"#b29b75");rect(c,-72,-71,145,157,"#f5ead2");
    label(c,"PEAR",-57,-37,26,"#3b5740",700);label(c,"& GINGER",-57,-10,23,"#3b5740",700);
    ellipse(c,-3,34,18,20,"#9b9e59");ellipse(c,3,17,10,13,"#9b9e59");line(c,3,7,9,-4,"#61724d",3);c.restore();
  }
  function quiz(c){paper(c,"#655e86","#b0a4b8","Quiz builder",ctx=>{["A","B","C"].forEach((letter,i)=>{const y=-45+i*50;round(ctx,-180,y,355,37,6,i===1?"#c7dbc9":"#e7dfcb");label(ctx,letter,-163,y+26,21,ink);line(ctx,-123,y+20,100-i*16,y+20,i===1?"#628975":"#a9a995",4);if(i===1)tick(ctx,140,y+19,15,ink);});});}
  function dataChart(c){
    shade(c,"#152d39","#254b4e");grid(c,60,34,600,352,48,"#b8d2b431");
    const pts=[[44,302],[122,278],[177,292],[236,240],[298,253],[360,174],[415,127],[465,196],[515,181],[578,103],[676,73]];
    path(c,[...pts,[676,371],[44,371]],"#8ebc9636");path(c,pts,"#c6e4b6",6);
    [6,7,10].forEach(i=>{const [x,y]=pts[i];ellipse(c,x,y,8,8,"#e5b069");line(c,x,y+13,x,370,"#d4b2786b",1);});
  }
  function promptCards(c){
    shade(c,"#b3c8bd","#879f8f");c.save();c.translate(358,216);
    for(const [rot,x,y,col] of [[.12,37,-20,"#cbd8b8"],[-.14,-36,10,"#e9d3a7"],[-.035,0,0,cream]]){
      c.save();c.translate(x,y);c.rotate(rot);round(c,-192,-105,384,210,6,col);
      if(y===0){label(c,"Prompt card",-158,-43,36,ink,650);line(c,-158,-20,153,-20,"#aab9a1",2);
        ["Task","Inputs","Output"].forEach((s,i)=>{label(c,s,-158,13+26*i,16,"#58705d");line(c,-79,8+26*i,116-i*22,8+26*i,"#adbaa3",3);});}
      c.restore();
    }c.restore();
  }
  function study(c){
    paper(c,"#73918b","#c9c3a1","Differentiate",ctx=>{
      label(ctx,"y = x²",-170,22,46,"#35594e",500,"Georgia, serif");
      label(ctx,"y′ = 2x",-170,84,38,"#437462",500,"Georgia, serif");
      grid(ctx,34,-43,130,158,20,"#c4cfb6");path(ctx,[[35,-14],[60,31],[84,62],[103,71],[119,63],[139,37],[162,-10]],"#466f62",4);
      line(ctx,47,119,172,0,"#be8354",3);
    });
  }
  function conversation(c){
    shade(c,"#465d63","#a7ad96");path(c,[[0,308],[139,241],[269,284],[370,205],[531,250],[720,183],[720,420],[0,420]],"#527467");
    round(c,115,82,364,90,24,"#ecdfbf");path(c,[[144,162],[120,190],[179,162]],"#ecdfbf");
    label(c,"What do you remember?",143,137,25,ink,650);
    round(c,257,205,331,78,22,"#b6cfb9");path(c,[[545,271],[584,296],[572,269]],"#b6cfb9");
    for(let i=0;i<3;i++)ellipse(c,399+i*23,244,6,6,"#507665");
  }
  function comic(c){
    shade(c,"#bbaa92","#dfc7a3");c.save();c.translate(363,210);c.rotate(-.055);
    rect(c,-202,-135,406,273,"#694e3f22");rect(c,-209,-144,408,273,cream);
    [[-194,-128],[-2,-128],[-194,2],[-2,2]].forEach(([x,y],i)=>{
      c.save();c.translate(x,y);rect(c,0,0,177,113,"#263d3a");rect(c,3,3,171,107,["#a9bb9d","#d5a57b","#728780","#d8c993"][i]);
      path(c,[[3,101],[55,51+i*5],[96,81],[140,34+i*12],[173,74],[173,110],[3,110]],"#4b685b");
      ellipse(c,35+i*29,67,11,13,"#273f37");path(c,[[16+i*29,107],[24+i*29,79],[45+i*29,77],[58+i*29,108]],"#273f37");
      if(i===1||i===3){ellipse(c,132,25,25,13,cream);path(c,[[118,30],[112,45],[130,34]],cream);}
      c.restore();
    });c.restore();
  }
  const art = {
    "snow-visit":skyline, "market-margin":compactDoc("Market settlement","#947955","#d6b992",[["Flat stall","$160"],["Gross sales","$1,380"],["Forecast profit","$475.50"]]),
    "permit-watch":map, "asmr-maker":sound, "demo-recap":tea,
    "contractor-renewals":c=>paper(c,"#71988b","#adc6ac","Renewal calendar",ctx=>{grid(ctx,-180,-48,356,161,48,"#c4c9ae");[[0,0],[2,1],[4,1],[5,2]].forEach(([x,y],i)=>{round(ctx,-176+x*48,-44+y*48,38,33,4,["#bd8a61","#c4d3ac","#81a991","#d1b77c"][i]);});}),
    "cleaning-handover":checklist("Inspection record","#8daba8","#b3c6b0",["Reception","Meeting room","Loading bay"]),
    "bid-packet":checklist("Bid submission","#8e9685","#bdb5a1",["Scope of work","Insurance evidence","Signed schedules"]),
    "label-review":c=>paper(c,"#a8a288","#c7b886","Packaging proof",ctx=>{["EN","FR"].forEach((s,i)=>{const x=-178+i*187;rect(ctx,x,-44,169,153,i?"#e4d6b5":"#c9d6b8");label(ctx,s,x+12,-9,25,ink,740);for(let j=0;j<4;j++)line(ctx,x+12,14+j*20,x+135-(j%2)*22,14+j*20,"#84947f",3);});}),
    "supplier-quotes":compactDoc("Quote comparison","#839b8e","#b8b69a",[["Foothills Foods","$212.40"],["Bow Wholesale","$220.80"],["Required units","70"]]),
    "property-handover":c=>paper(c,"#879d9c","#c4c6ae","Condition record",ctx=>{["Move-in","Move-out"].forEach((s,i)=>{const x=-177+i*183;rect(ctx,x,-45,163,119,i?"#9aafa4":"#b2beb0");path(ctx,[[x+6,65],[x+58,8],[x+85,32],[x+127,-6],[x+157,24],[x+157,68]],i?"#628173":"#7a9180");label(ctx,s,x,105,20,ink);});}),
    "invoice-match":compactDoc("Invoice review","#8391a0","#b5bdaa",[["Invoice","$406"],["Work log","$413"],["Difference","−$7"]]),
    aurelride:snowy,"photon-maze":optical,teris:tower,"chonky-hop":hop,snowboard:snowy,livingpond:pond,
    "quiz-engine":quiz,"data-impact":dataChart,"prompt-catalog":promptCards,"study-practice":study,
    "conversation-companion":conversation,"retail-photo-brief":c=>{tea(c);const l=40;[[171,48,1,1],[548,48,-1,1],[171,372,1,-1],[548,372,-1,-1]].forEach(([x,y,a,b])=>{line(c,x,y,x+a*l,y,"#fdf3da",3);line(c,x,y,x,y+b*l,"#fdf3da",3);});},
    "chalkboard-runner":chalk,"pocket-aquarium":fishTank,"comic-storyboards":comic
  };
  window.studioPreview = id => {
    if (!Object.hasOwn(art,id)) return "";
    if (!covers.has(id)) {
      const canvas=document.createElement("canvas");canvas.width=width;canvas.height=height;
      const c=canvas.getContext("2d");const layers=[];
      if (Object.hasOwn(photographs,id)) layers.push("url("+photographs[id]+")");
      if (c) {art[id](c);finish(c);layers.push("url("+canvas.toDataURL("image/webp",.78)+")");}
      const style="display:block;width:100%;height:100%;aspect-ratio:12/7;overflow:hidden;background-color:#b7c5b8;background-position:center;background-size:cover;background-repeat:no-repeat";
      covers.set(id,'<span class="studio-preview studio-preview--'+id+'" aria-hidden="true" style="'+style+(layers.length?";background-image:"+layers.join(","):"")+'"></span>');
    }
    return covers.get(id);
  };
})();
