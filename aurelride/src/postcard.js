globalThis.RidePostcard=function(view,title,travel,elevation,notify){
  'use strict';
  const image=document.createElement('canvas');
  const width=view.width,height=view.height;
  const unit=Math.min(width,height)/840;
  const border=Math.round(21*unit),footer=Math.round((width<height?128:105)*unit);
  image.width=width+2*border;
  image.height=height+footer+border;
  const ctx=image.getContext('2d');
  ctx.fillStyle='#fff9e7';ctx.fillRect(0,0,image.width,image.height);
  ctx.drawImage(view,border,border);
  const y=height+border, left=border+unit*8, right=width+border-unit*8;
  ctx.textBaseline='middle';
  ctx.fillStyle='#143e37';
  ctx.font='italic '+Math.round(44*unit)+'px Georgia,serif';
  ctx.fillText(title,left,y+footer*.50,width*.56);
  ctx.textAlign='right';
  ctx.fillStyle='#9c6226';
  ctx.font='bold '+Math.round(19*unit)+'px Georgia,serif';
  ctx.fillText('A U R E L R I D E',right,y+footer*.34);
  ctx.fillStyle='#245241';
  ctx.font=Math.round(21*unit)+'px sans-serif';
  const stamp=(travel/1000).toFixed(2)+' km ridden    /    '+Math.round(elevation)+' m elevation';
  ctx.fillText(stamp,right,y+footer*.68,width*.40);
  image.toBlob(blob=>{
    if(!blob){notify('Could not save postcard');return;}
    const link=document.createElement('a'), url=URL.createObjectURL(blob);
    link.href=url;link.download='AurelRide-'+title.replace(/[^\w]+/g,'-')+'.jpg';
    document.body.append(link);link.click();link.remove();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
    notify('Postcard ready');
  },'image/jpeg',.96);
};

