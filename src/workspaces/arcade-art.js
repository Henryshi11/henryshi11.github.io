/* Painted backgrounds, character drawing and animated details for the small Canvas games. */
window.ArcadeArt = (() => {
  "use strict";
  const TAU = Math.PI * 2;
  function painting(canvas, name, redraw) {
    const image = new Image();
    image.onload = () => { canvas.dataset.art = "ready"; redraw(); };
    image.onerror = () => { canvas.dataset.art = "unavailable"; };
    image.src = "./assets/arcade/" + name + ".webp";
    return (c, w, h) => {
      if (!image.complete || !image.naturalWidth) return;
      const scale = Math.max(w / image.naturalWidth, h / image.naturalHeight);
      const width = image.naturalWidth * scale, height = image.naturalHeight * scale;
      c.drawImage(image, (w-width)/2, (h-height)/2, width, height);
    };
  }
  function shape(c, path, fill, outline, weight = 1.5) {
    const ink = new Path2D(path);
    if (fill) { c.fillStyle=fill; c.fill(ink); }
    if (outline) { c.strokeStyle=outline; c.lineWidth=weight; c.lineJoin="round"; c.lineCap="round"; c.stroke(ink); }
  }
  function oval(c, x, y, rx, ry, fill, angle=0) {
    c.beginPath(); c.ellipse(x,y,rx,ry,angle,0,TAU); c.fillStyle=fill; c.fill();
  }
  function gloss(c, x, y, radius, colour) {
    const glow=c.createRadialGradient(x,y,0,x,y,radius);
    glow.addColorStop(0,colour); glow.addColorStop(1,"rgba(255,255,255,0)");
    c.fillStyle=glow; c.fillRect(x-radius,y-radius,radius*2,radius*2);
  }
  function tabby(c, x, floorY, time, squash, grounded, vy) {
    const stride=grounded?Math.sin(time*12):0, air=grounded?0:Math.tanh(vy/360);
    c.save(); c.translate(x,floorY-1); c.scale(1+squash*.20,1-squash*.19); c.rotate(air*.075);
    c.translate(0,grounded?-Math.abs(stride)*1.4:0);
    const ink="#6c402b", cream="#fff0cd";
    c.save();c.translate(-23,-24);c.rotate(-.10+Math.sin(time*5)*.1);
    const tail="M 0 3 Q -16 3 -23 -10 Q -31 -28 -23 -33 Q -17 -38 -14 -32 Q -12 -28 -17 -25 Q -22 -15 -7 -12 Q 1 -12 4 -4 Z";
    shape(c,tail,"#dd8952",ink,2);
    shape(c,"M-24 -29 Q-20 -23 -15 -26 M-23 -17 Q-19 -14 -15 -17",null,"#ac603b",3);c.restore();
    const fur=c.createLinearGradient(0,-61,0,-3);fur.addColorStop(0,"#ffd08b");fur.addColorStop(.55,"#f2ab66");fur.addColorStop(1,"#d58a55");
    shape(c,"M-34 -25 C-37 -43 -21 -52 -4 -50 C8 -53 25 -42 27 -26 C33 -8 15 -2 -4 -2 C-23 0 -33 -9 -34 -25Z",fur,ink,2.1);
    shape(c,"M-13 -5 C-12 -21 -2 -27 9 -25 Q22 -21 22 -9 Q7 -1 -13 -5Z",cream);
    shape(c,"M-26 -42 Q-29 -33 -22 -28 Q-25 -36 -19 -45 M-13 -48 Q-16 -39 -10 -33 Q-11 -41 -6 -47", "#c47a46");
    for(const [dx,phase] of [[-19,1],[17,-1]]) {
      c.save();c.translate(dx,grounded?stride*phase*1.8:-4);
      shape(c,"M-7 -10 Q-9 -2 -5 0 Q0 3 9 -1 Q11 -6 6 -9","#fbe0ab",ink,1.6);
      shape(c,"M2 -3 l0 2 M6 -4 l0 2",null,"#b48460",.85);c.restore();
    }
    c.save();c.translate(11,-42+stride*.8);
    shape(c,"M-18 -8 L-18 -24 Q-17 -28 -13 -24 L-3 -17 Q7 -20 14 -14 L24 -22 Q28 -21 26 -14 L24 -4 C32 9 23 19 10 20 C-7 23 -22 16 -22 4 Q-22 -4 -18 -8Z",fur,ink,1.9);
    shape(c,"M-15 -20 L-14 -11 L-8 -16Z M19 -12 L25 -18 L23 -8Z","#d8877d");
    shape(c,"M-4 -16 Q-4 -9 0 -6 L2 -16 M3 -17 Q4 -10 7 -8 L10 -15", "#b97444");
    shape(c,"M-12 6 C-6 0 0 5 4 6 Q12 0 19 5 Q23 10 18 15 C10 20 -7 19 -12 11Z",cream);
    for(const xx of [-6,13]){
      oval(c,xx,1,3.05,4.3,"#442d2e");oval(c,xx-.8,-.2,.95,1.22,"#fff9ea");
    }
    oval(c,-12,7,3.8,1.9,"#e79a83");oval(c,20,6,2.6,1.5,"#e79a83");
    shape(c,"M2 6 Q5 4 7 6 Q7 8 5 9 Q3 9 2 6Z","#ac6a61");
    shape(c,"M5 9 Q4 12 1 11 M5 9 Q7 12 10 10 M-11 9 l-9 -1 M-12 12 l-7 2 M19 9 l7 -2 M20 12 l6 1",null,ink,.95);
    c.restore();c.restore();
  }
  function dessert(c,x,y,w,id,kind,style,impact=0) {
    const height=78; c.save();c.translate(x,y); c.scale(1,1-impact*.06);
    const face=c.createLinearGradient(0,0,0,height);face.addColorStop(0,style.top);face.addColorStop(.32,style.side);face.addColorStop(1,style.trim);
    c.beginPath();c.roundRect(0,0,w,height,12);c.fillStyle=face;c.fill();
    c.save();c.clip();
    if(kind===1){
      c.lineWidth=2;
      for(let j=-height;j<w+height;j+=16){for(const sign of [-1,1]){c.beginPath();c.moveTo(j,8);c.lineTo(j+sign*height,height);c.strokeStyle="#9857237a";c.stroke();}}
      for(let j=0;j<4;j++){c.fillStyle=j%2?"#fbdeb477":"#8f562344";c.fillRect(0,height-18+j*4,w,2);}
    }else{
      for(let i=0;i<w;i+=18){
        const shift=Math.sin(i*.51+id);
        oval(c,i+8,27+shift*7,2.1,3.4,kind===0?"#fff1ae":"#759761",-0.3);
        oval(c,i+9,27+shift*7,0.8,1.8,kind===0?"#c05e79":"#dae2a5",-0.3);
      }
      for(let j=0;j<3;j++){
        const stop=50+j*6;c.beginPath();c.moveTo(0,stop);for(let xx=0;xx<=w;xx+=5)c.lineTo(xx,stop+2.5*Math.sin(xx*.055+j));c.lineWidth=2;c.strokeStyle="#ffffff35";c.stroke();
      }
    }
    c.restore();
    const icing=kind===0?"#fff0ea":kind===1?"#fff1c4":"#e2f4cf";
    c.beginPath();c.moveTo(0,3);c.quadraticCurveTo(w*.5,-6,w,3);c.lineTo(w,10);
    for(let xx=w;xx>0;){const to=Math.max(0,xx-18);c.quadraticCurveTo((xx+to)/2,13+4*Math.sin(xx+id),to,9);xx=to;}
    c.closePath();c.fillStyle=icing;c.fill();
    c.beginPath();c.moveTo(7,2);c.quadraticCurveTo(w*.5,-3,w-7,2);c.lineWidth=1.4;c.strokeStyle="#fffaf4";c.stroke();c.restore();
  }
  function chalkRunner(c,x,y,time,airborne){
    const stride=Math.sin(time*13);
    c.save();c.translate(x,y);c.rotate(airborne?-.11:.025*stride);
    const ink="#20394c",chalk="#f6e9be",warm="#efb762";
    shape(c,"M-8 4 Q-15 4 -21 1 Q-18 8 -11 10 Q-15 12 -19 12 Q-7 16 -3 9Z","#e69c6d",ink,1.25);
    for(const d of [-1,1]){
      const j=airborne?d*3:stride*d*5;
      shape(c,"M"+(d*5)+" 8 q"+j+" 5 "+j+" 8 l5 0",null,chalk,2.3);
    }
    shape(c,"M-11 5 Q-14 -3 -8 -12 Q-5 -17 0 -16 L-1 -20 Q2 -20 5 -16 Q16 -15 14 -5 L21 -2 L14 1 Q10 12 0 12 Q-8 12 -11 5Z",chalk,ink,1.6);
    shape(c,"M13 -4 l8 2 -7 3Z",warm,ink,1.05);
    shape(c,"M-10 2 Q-6 3 -2 -2 Q3 1 2 5 Q-2 10 -8 7Z","#c4cad0","#738fa0",1.1);
    shape(c,"M-7 5 l4 -2 M-6 7 l4 -2",null,"#e8ecdd",1);
    oval(c,8,-7,2.1,2.6,ink);oval(c,8.6,-7.8,.65,.85,"white");
    shape(c,"M-11 -1 Q0 4 8 0 L7 3 Q-1 7 -10 3Z","#d7875b",ink,.65);c.restore();
  }
  function eraser(c,x,y,w,h) {
    c.save();c.translate(x,y);
    const felt=c.createLinearGradient(0,9,0,h);felt.addColorStop(0,"#8194a2");felt.addColorStop(.48,"#485e71");felt.addColorStop(1,"#263749");
    c.fillStyle=felt;c.beginPath();c.roundRect(0,3,w,h-3,3);c.fill();
    for(let i=3;i<w-2;i+=3){c.strokeStyle=i%2?"#a7b7b777":"#293d5390";c.lineWidth=.7;c.beginPath();c.moveTo(i,12);c.lineTo(i-2,h-3);c.stroke();}
    const wood=c.createLinearGradient(0,0,0,12);wood.addColorStop(0,"#f3cc87");wood.addColorStop(.5,"#c99960");wood.addColorStop(1,"#967152");
    c.fillStyle=wood;c.beginPath();c.roundRect(-1,0,w+2,12,3);c.fill();c.strokeStyle="#e7d7a8";c.lineWidth=1;c.stroke();
    shape(c,"M4 5 Q15 3 24 5 T40 5 M9 9 Q22 7 34 9",null,"#95754f",.8);c.restore();
  }
  function swimmer(c,f,t) {
    const blue=f.group,tail=Math.sin(t*5.8+f.phase),body=blue?["#427ca3","#e3f9f3","#6ec9e4","#50628f"]:["#ae693a","#ffe3a2","#ffb965","#af5b4e"];
    c.save();c.translate(f.x,f.y);c.scale(f.dir*f.scale*1.10,f.scale*1.10);c.rotate(.038*Math.sin(t+f.phase));
    c.save();c.translate(-11,0);c.scale(.84+tail*.16,1);
    shape(c,"M2 0 Q-3 -4 -12 -8 Q-10 -4 -7 0 L-12 7 Q-4 5 2 1Z",body[3],body[0],.6);
    shape(c,"M-9 -5 L-1 0 -9 4",null,body[1],.55);c.restore();
    shape(c,"M-4 -4 Q-7 -10 -2 -11 Q5 -10 7 -4 M-3 4 L-6 10 Q1 9 5 4",body[2],body[0],.65);
    const iridescence=c.createLinearGradient(0,-7,0,7);iridescence.addColorStop(0,body[0]);iridescence.addColorStop(.37,body[2]);iridescence.addColorStop(.61,body[1]);iridescence.addColorStop(1,body[3]);
    shape(c,blue?"M-13 0 Q-4 -9 7 -5 Q14 -3 17 0 Q13 5 3 5 Q-5 5 -13 1Z":"M-13 0 Q-5 -10 6 -7 Q13 -6 17 0 Q13 6 5 7 Q-5 8 -13 1Z",iridescence,body[0],.7);
    shape(c,"M-10 0 Q0 -1 10 -2",null,blue?"#9efaff":"#fff2a9",1.1);
    shape(c,"M8 -4 Q5 0 8 3 M3 1 L-1 5 L2 1",null,body[0],.65);
    oval(c,12,-1.4,1.7,1.7,"#faf2d2");oval(c,12.2,-1.4,1.12,1.12,"#203442");c.restore();
  }
  return {painting, gloss, tabby, dessert, chalkRunner, eraser, swimmer};
})();
