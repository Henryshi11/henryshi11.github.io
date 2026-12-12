/* Highlight the available moves in place. Keep the centre of the slope clear. */
(() => {
  'use strict';
  const $=id=>document.getElementById(id);
  function create(ride){
    const s=ride.state,guide=$('moves'),tab=$('unfold'),compact=$('tcompact');
    const actions=[...guide.querySelectorAll('li')],foot=guide.querySelector('footer');
    const label=$('jumpLabel'),jump=$('tjump'),grab=$('tgrab');
    const pads=['spin','flip','cork'].map(name=>[name,$('t'+name)]);
    function toggle(){
      const closed=!guide.hidden;
      guide.hidden=closed;tab.hidden=!closed;
      compact.setAttribute('aria-expanded',String(!closed));
      compact.setAttribute('aria-label',closed?'Show aerial moves':'Hide aerial moves');
      $('touch').classList.toggle('compact',closed);
      $('world').focus({preventScroll:true});
    }
    $('fold').onclick=tab.onclick=compact.onclick=toggle;
    function update(){
      const air=s.phase==='air',spare=s.airLeft-s.remaining;
      const selected=s.grabBlend>.14?s.grabStyle:'';
      const boost=air&&!s.braking&&s.speed>7&&s.airTime+s.landingETA>.36&&s.landingETA<=Ride.pumpWindow;
      if(document.body.classList.contains('touch')){
        jump.classList.toggle('window',boost);
        grab.classList.toggle('lit',!!selected);
        for(const [move,pad] of pads)pad.classList.toggle('lit',move===s.maneuver);
        return;
      }
      if(guide.hidden)return;
      for(const item of actions){
        const m=item.dataset.act,span=Ride.durations[m]||.20;
        const flag=selected===m||s.maneuver===m?'lit':s.nextMove===m?'queued':air&&spare<span*.90?'short':'';
        if(item.className!==flag)item.className=flag;
      }
      const name=boost?'Boost':air?'Land':'Jump';
      if(label.textContent!==name)label.textContent=name;
      foot.classList.toggle('lit',boost||ride.input.held);
    }
    return {toggle,update};
  }
  globalThis.PeakCoach={create};
})();
