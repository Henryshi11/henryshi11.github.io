(() => {
  function create(T, scene, height) {
    const count=15, pins=Array.from({length:count},()=>new T.Vector2());
    const material=new T.ShaderMaterial({
      uniforms:{pins:{value:pins},opacity:{value:.3},softness:{value:.055}},
      transparent:true,depthWrite:false,side:T.DoubleSide,
      polygonOffset:true,polygonOffsetFactor:-2,
      vertexShader:`varying vec2 at;void main(){at=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`uniform vec2 pins[15];uniform float opacity,softness;varying vec2 at;
        float stroke(vec2 a,vec2 b,float r){vec2 d=b-a;float u=clamp(dot(at-a,d)/max(.0001,dot(d,d)),0.,1.);
          return length(at-a-u*d)-r;}
        void main(){float edge=length(at-pins[0])-.115;
          edge=min(edge,stroke(pins[1],pins[2],.172));
          edge=min(edge,stroke(pins[3],pins[4],.069));edge=min(edge,stroke(pins[4],pins[5],.048));
          edge=min(edge,stroke(pins[6],pins[7],.069));edge=min(edge,stroke(pins[7],pins[8],.048));
          edge=min(edge,stroke(pins[2],pins[9],.091));edge=min(edge,stroke(pins[9],pins[10],.075));
          edge=min(edge,stroke(pins[2],pins[11],.091));edge=min(edge,stroke(pins[11],pins[12],.075));
          edge=min(edge,stroke(pins[13],pins[14],.11));
          gl_FragColor=vec4(.20,.33,.48,(1.-smoothstep(-softness*.42,softness,edge))*opacity);}`
    });
    const segments=5,len=segments+1,geo=new T.BufferGeometry(),indices=[];
    for(let r=0;r<segments;r++)for(let c=0;c<segments;c++){const a=r*len+c,b=a+len;indices.push(a,b,a+1,b,b+1,a+1);}
    const pos=new T.BufferAttribute(new Float32Array(len*len*3),3).setUsage(T.DynamicDrawUsage);
    geo.setAttribute('position',pos);geo.setIndex(indices);
    const patch=new T.Mesh(geo,material);patch.frustumCulled=false;patch.renderOrder=1;scene.add(patch);
    const v=new T.Vector3(),light=new T.Vector3(.63,-.58,.48);
    return function update(state,n,markers){
      const air=Math.max(0,state.y-state.groundY),incidence=-light.dot(n);
      patch.visible=air<8&&incidence>.20;
      if(!patch.visible)return;
      let minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;
      for(let i=0;i<count;i++){
        const [bone,x,y,z]=markers[i];v.set(x,y,z).applyMatrix4(bone.matrixWorld);
        v.x-=state.x;v.y-=state.groundY;v.z-=state.z;
        v.addScaledVector(light,Math.max(0,v.dot(n)/incidence));pins[i].set(v.x,v.z);
        minX=Math.min(minX,v.x);maxX=Math.max(maxX,v.x);minZ=Math.min(minZ,v.z);maxZ=Math.max(maxZ,v.z);
      }
      const pad=.28+air*.025;
      patch.position.set(state.x,state.groundY+.036,state.z);
      for(let r=0;r<len;r++)for(let c=0;c<len;c++){
        const x=minX-pad+(maxX-minX+2*pad)*c/segments,z=minZ-pad+(maxZ-minZ+2*pad)*r/segments;
        pos.setXYZ(r*len+c,x,height(state.x+x,state.z+z)-state.groundY,z);
      }
      pos.needsUpdate=true;
      material.uniforms.opacity.value=.36*Math.min(1,(incidence-.2)*3.6)*Math.max(0,1-air/8);
      material.uniforms.softness.value=.047+air*.036;
    };
  }
  globalThis.PeakShadow={create};
})();
