// Powder sticks to the actual moving jacket, helmet, gloves and boots.
// At the second push it breaks into separate, short-lived ballistic clumps.
(() => {
  'use strict';
  function create(T,scene,boarder){
    const rng=Course.random(65431),bits=[];
    const flakes=new T.InstancedMesh(new T.IcosahedronGeometry(1,1),
      new T.MeshStandardMaterial({roughness:1,color:0xe1f2ff}),64);
    flakes.visible=false;flakes.frustumCulled=false;scene.add(flakes);
    function patch(marker,x,y,z,r,at){
      bits.push({marker,x,y,z,r,at,fall:.49+rng()*.25,sx:.78+rng()*.48,sy:.66+rng()*.31,
        vx:(rng()-.5)*6.5,vy:1.6+rng()*2.8,vz:(rng()-.5)*4,theta:rng()*6.28,p:new T.Vector3(),free:false});
    }
    // Snow cap and large ear tufts. Leave the mirrored lens uncovered.
    patch(0,0,.136,0,.121,.22);
    patch(0,-.072,.11,.026,.086,.12);
    patch(0,.075,.123,-.022,.09,.54);
    for(let i=0;i<10;i++){
      const a=i*.6283;
      patch(0,.137*Math.cos(a),.045+rng()*.055,.124*Math.sin(a),.047+rng()*.036,rng()*.68);
    }
    for(let i=0;i<15;i++){
      const a=i*2.4;
      patch(1,.168*Math.cos(a),-.23+.29*rng(),.187*Math.sin(a),.077+rng()*.069,.06+rng()*.59);
    }
    for(const k of [2,3,4,5,6,7,8,9,10,11,12,13,14]){
      for(let j=0;j<2;j++){
        const a=j*3.14+.72*k;
        patch(k,.065*Math.cos(a),rng()*.093,.069*Math.sin(a),.045+rng()*.049,.04+rng()*.62);
      }
    }
    const tmp=new T.Object3D(),pos=new T.Vector3();
    let previous=0;
    function update(state,origin){
      const recovery=state.phase==='recover',rolling=state.phase==='tumble';
      if(!rolling&&!recovery){
        if(flakes.visible)for(const b of bits)b.free=false;
        flakes.visible=false;return;
      }
      const t=rolling?state.fallProgress:1,r=recovery?state.recoverProgress:0;
      const now=state.time;
      if(t<previous&&rolling)for(const b of bits)b.free=false;
      previous=t;
      let n=0;
      for(const b of bits){
        let size=b.r*Course.smooth(b.at,b.at+.12,t);
        if(size<.001)continue;
        const [joint,x,y,z]=boarder.markers[b.marker];
        pos.set(x+b.x,y+b.y,z+b.z).applyMatrix4(joint.matrixWorld);
        if(r>b.fall){
          if(!b.free){
            b.free=true;b.t0=now;b.p.copy(pos);b.p.z-=origin;b.p.y-=origin*.33;
            b.forward=.45*state.speed;
          }
          const d=now-b.t0;
          pos.copy(b.p);pos.x+=d*b.vx;pos.y+=d*(b.vy-9.5*d)+.33*origin;pos.z+=d*(b.vz-b.forward)+origin;
          size*=1-Course.smooth(.77,1,r);
        }else b.free=false;
        tmp.position.copy(pos);tmp.scale.set(size*b.sx,size*b.sy,size);
        tmp.rotation.set(b.theta,r*5,b.theta*.21);
        tmp.updateMatrix();flakes.setMatrixAt(n++,tmp.matrix);
      }
      flakes.count=n;flakes.visible=n>0;flakes.instanceMatrix.needsUpdate=true;
    }
    return update;
  }
  globalThis.PeakCoat={create};
})();
