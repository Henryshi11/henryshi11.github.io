/* Individually mounted, resolution-independent treasure art. Each instance
   gets its own paint servers so a collapsed HUD can't hide an award's fills. */
(() => {
  'use strict';
  const ink='#132439', gold='url(#@gold)', gilt='url(#@gilt)', ivory='#fffde5';
  const path=(d,fill,stroke,width=2)=>`<path d="${d}" fill="${fill}"${stroke?` stroke="${stroke}" stroke-width="${width}"`:''}/>`;
  const ball=(x,y,r,fill,stroke='none',width=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${width}"/>`;
  const pair=art=>art+'<g transform="translate(120 0) scale(-1 1)">'+art+'</g>';
  const spark=(x,y,r,fill='white')=>`<g transform="translate(${x} ${y}) scale(${r/10})">`+
    path('M0-12Q1-1 9 0Q1 1 0 12Q-1 1-9 0Q-1-1 0-12',fill)+'</g>';
  function gradient(id,colors,radial=false){
    const tag=radial?'radialGradient':'linearGradient';
    const geometry=radial?'cx=".32" cy=".23" r=".8"':'x1=".23" y1="0" x2=".6" y2="1"';
    return `<${tag} id="@${id}" ${geometry}>`+colors.split(' ').map((color,i,list)=>
      `<stop offset="${i/(list.length-1)}" stop-color="#${color}"/>`).join('')+`</${tag}>`;
  }
  const metals=gradient('gold','fffed3 ffe052 ffa414 ffdd4e af400a')+
    gradient('gilt','fffb99 ffba15 eb7411 9d360c')+
    gradient('pearl','ffffff ffffbd ffc21e db5d00 862307',true);

  function coin(){
    const spoke=i=>{
      const a=i*Math.PI/8,r=i%2?12:i%4?23:32;
      return [60+Math.round(Math.sin(a)*r),57-Math.round(Math.cos(a)*r)];
    };
    const rays=Array.from({length:16},(_,i)=>spoke(i));
    const star=path('M'+rays.join(' ')+'Z','#ffcf33','#963610',5)+
      rays.map((p,i)=>path('M60 57L'+p+' '+rays[(i+1)%16]+'Z',
        [ivory,'#ffde53','#fffbb3','#ffb916','#ffeb68','#f38a09','#ffb715','#d25b00',
         '#fda512','#e06f00','#ffd128','#ffab0c','#fff9ac','#ffc51d',ivory,'#ffc319'][i])).join('');
    return ball(60,60,53,ink,ink,3)+ball(60,61,51,'#a0430d')+
      path('M16 77Q59 101 104 76L101 87Q60 130 19 88Z',gilt)+
      ball(60,57,50,gold,'#884018')+ball(60,57,46,'none','#fff698',2)+
      ball(60,57,39,gilt,'#c05d09',3)+ball(60,57,36,'none','#ffee65',1.4)+
      pair(path('M32 36L39 32L37 39Z M34 76L40 81L33 82Z','#fff490'))+
      star+spark(30,22,11)+spark(92,88,6);
  }
  function diamond(){
    return gradient('ice','dbffff 4af1ff 0687f4 1214a2')+
      path('M6 45L27 16H93L114 45L60 107Z','url(#@ice)','#0b244e',5)+
      path('M8 45L28 17L37 45Z','#b5fbff')+
      path('M28 17H60L37 45Z','#09b2ff')+
      path('M37 45L60 17L83 45Z','#f2ffff')+
      path('M60 17H92L83 45Z','#18e7ff')+
      path('M83 45L92 17L112 45Z','#007bd3')+
      path('M8 45H37L60 104Z','#0588ed')+
      path('M8 45L34 60L60 104Z','#104cbf')+
      path('M37 45H83L60 104Z','#50faff')+
      path('M37 45L60 57L60 104Z','#1cd0fd')+
      path('M60 104L83 45L112 45Z','#094ec7')+
      path('M83 45L112 45L80 62Z','#0cadfa')+
      path('M8 45H111M28 18L37 45L60 18L83 45L92 18M37 45L60 104L83 45','none','#abfaff',1.7)+
      path('M10 42L28 18H90','none',ivory,2.9)+spark(36,43,14)+spark(75,23,6);
  }
  function crown(){
    const ruby=gradient('ruby','ff99b6 ff2848 bd0032 570427');
    return ruby+
      path('M12 39L33 27L60 44L87 27L108 39L95 88H25Z','#b33210',ink,4)+
      pair(path('M16 42L33 27L43 66Z','#fe9711')+ball(33,28,5,'url(#@pearl)',ink,2.5))+
      path('M10 37L38 56L60 17L82 56L110 37L96 90Q60 104 24 90Z',gold,ink,4)+
      pair(path('M13 41L37 58L30 74Z','#ffec78')+
        path('M37 58L59 22L45 63Z',ivory)+
        path('M13 41L30 74L25 82Z','#cb5e09')+
        path('M27 66L32 60L37 69L33 75Z','#971223','#fff399',2))+
      path('M60 21L83 59L69 66Z',gilt)+
      path('M22 79Q60 91 98 79L96 98Q60 110 24 98Z',gold,ink,4)+
      path('M24 82Q60 93 96 82L95 88Q60 99 25 88Z','#fffaaa')+
      path('M60 40L79 65L60 91L41 65Z',gold,'#9d4005',2.5)+
      path('M60 47L73 65L60 83L47 65Z','url(#@ruby)','#751439',2)+
      path('M48 65L60 48L56 65Z M56 65L60 82L48 65Z','#ff758a')+
      path('M60 48L72 65H56Z','#ff244a')+
      pair(ball(12,37,7,'url(#@pearl)',ink,3))+
      ball(60,17,8,'url(#@pearl)',ink,3)+spark(55,59,7)+spark(82,87,7);
  }
  function crest(){
    const wing=path('M40 45Q24 44 5 21Q6 45 17 54L10 50Q12 65 24 71L19 70Q25 86 44 88Z',gold,ink,4)+
      path('M40 48Q23 46 9 32Q13 51 37 60Z M37 62L15 55Q22 69 39 73Z M39 75L24 73L38 83Z','#d4edff','#784cb3',2)+
      path('M40 48Q23 46 9 32Q20 47 39 54Z M16 56L39 63V68Z','white');
    return gradient('violet','ffaeff b549ff 5d10c9 29005d')+
      pair(wing)+
      path('M60 15Q76 29 93 30L89 64Q86 92 60 110Q34 92 31 64L27 30Q44 29 60 15Z',gold,ink,4)+
      path('M60 24Q74 34 85 36L81 65Q79 85 60 99Q41 85 39 65L35 36Q46 34 60 24Z','url(#@violet)','#692967',3)+
      path('M60 27L82 38L60 49L37 38Z','#e292ff')+
      path('M38 38L60 49L41 67Z','#b354ff')+
      path('M41 67L60 49L60 96Z','#7520eb')+
      path('M82 38L60 49L79 67Z M41 67L60 96L49 69Z','#42068e')+
      path('M79 67L60 96L71 69Z M41 67L37 38L49 69Z','#c866ff')+
      path('M60 32L66 55L80 61L66 67L60 89L54 67L40 61L54 55Z',gold,'#671776',2)+
      path('M60 34V86L56 64L41 61L56 58Z',ivory)+
      path('M48 14L60 7L72 14L60 28Z',gold,ink,3)+path('M53 15L60 11L67 15L60 23Z','#9233ff')+
      spark(60,59,9)+spark(83,34,7);
  }
  function phoenix(){
    const wings=path('M58 64C34 53 40 27 21 11Q27 26 22 35L6 15Q3 40 18 55L7 50Q12 71 33 74L20 77Q37 88 53 76Z','url(#@flame)',ink,4)+
      path('M57 67Q30 59 9 25Q13 54 42 65L16 59Q34 80 57 67Z','#fa5807')+
      path('M43 57Q28 43 28 25Q41 38 43 57Z M50 66Q23 56 13 36Q32 57 50 66Z M45 70L22 65Q30 72 45 70Z','#ffed58')+
      path('M56 67Q37 54 36 42Q44 43 56 67Z M46 70Q35 72 30 78Q42 80 46 70Z','#ffc118');
    return gradient('flame','fff496 ffc21b ff8100 f72917 b30924')+
      pair(wings)+
      path('M51 67Q52 82 32 97Q47 96 53 89Q54 103 46 113Q62 110 68 91L82 101Q79 83 66 70Z','url(#@flame)',ink,4)+
      path('M58 75Q58 88 42 93L57 85Q63 94 53 108Q69 97 62 76Z','#ffcb16')+
      path('M62 86Q39 65 51 45L41 42L48 37L39 27L54 29L51 18L62 25Q79 29 82 42L71 39Q63 44 70 53Q79 64 62 86Z',gold,ink,3.6)+
      path('M62 82Q46 66 54 49L61 59L68 50Q75 64 62 82Z','#ff5f08')+
      path('M61 35L72 34L68 39Z',ink)+
      path('M56 29L55 24L67 31L52 35L46 31Z',ivory)+
      path('M61 53L65 62L70 63L64 68L62 77L58 68L53 63L59 62Z','#fff686')+
      spark(62,64,6)+spark(87,43,6);
  }
  function orrery(){
    const orbit='M11 86C-7 54 92-4 109 34C124 66 27 116 11 86Z';
    const front='M11 86C27 116 124 66 109 34';
    const stars=[[39,48,2],[58,33,1.5],[81,52,2],[62,90,1],[49,87,1.5],[90,62,1.2],[30,68,1.6]];
    return gradient('cosmos','6bdfff 126dff 18278d 140b52 4817ab',true)+
      path(orbit,'none',ink,10)+path(orbit,'none',gold,6)+
      ball(60,60,42,gold,ink,4)+ball(60,60,37,'url(#@cosmos)','#8b460a',2)+
      path('M29 47Q58 32 93 60M33 82Q68 92 91 53M44 32Q32 60 69 95M66 24Q94 40 70 94','none','#51a0fe',1.3)+
      stars.map(([x,y,r])=>ball(x,y,r,'#d0ffff')).join('')+
      path('M60 28L67 49L85 55L67 62L60 84L53 62L35 55L53 49Z',gold,'#58145c',2)+
      path('M60 29V79L56 58L36 55L56 52Z','white')+
      path(front,'none',ink,11)+path(front,'none',gold,7)+path('M14 85C33 105 111 65 107 34','none',ivory,1.8)+
      ball(39,90,7,'url(#@pearl)',ink,2)+
      path('M46 18L55 14L60 5L65 14L74 18L65 22L60 31L55 22Z',gold,ink,2.4)+
      spark(60,55,14)+spark(60,18,6)+spark(87,72,8);
  }

  const art=[coin,diamond,crown,crest,phoenix,orrery].map(draw=>draw());
  let serial=0;
  function icon(index){
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    svg.setAttribute('viewBox','0 0 120 120');
    svg.setAttribute('aria-hidden','true');
    svg.setAttribute('focusable','false');
    svg.setAttribute('stroke-linejoin','round');
    svg.setAttribute('stroke-linecap','round');
    const key='peakGem'+(++serial)+'-';
    svg.innerHTML=('<defs>'+metals+'</defs>'+(art[index]||art[0])).replace(/@/g,key);
    return svg;
  }
  globalThis.PeakJewels={icon};
})();
