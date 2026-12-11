/* Procedural Alpine Snowboard Web Audio Synthesizer
   Edge Carve Scrape, Powder Shhh, High-Altitude Cliff Wind, Ollie Pop, Stomp Chime & Tumble Whumps */
(() => {
  'use strict';

  function create() {
    let ctx = null;
    let enabled = true;
    let carveGain = null, carveFilter = null;
    let windGain = null, windFilter = null, pan = null, snow = null;

    function init() {
      if (ctx) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      ctx = new AudioCtx();

      // Shared 2-second pink/white noise buffer for snow carve & alpine wind
      const len = ctx.sampleRate * 2;
      const buf = snow = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < len; i++) {
        const w = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + w * 0.029;
        b1 = 0.985 * b1 + w * 0.032;
        b2 = 0.950 * b2 + w * 0.048;
        data[i] = (b0 + b1 + b2 + w * 0.18) * 0.45;
      }

      // Snow Carve Edge Channel
      const carveSrc = ctx.createBufferSource();
      carveSrc.buffer = buf;
      carveSrc.loop = true;
      carveFilter = ctx.createBiquadFilter();
      carveFilter.type = 'bandpass';
      carveFilter.frequency.value = 950;
      carveFilter.Q.value = 1.1;
      carveGain = ctx.createGain();
      carveGain.gain.value = 0;
      pan=ctx.createStereoPanner?.();
      carveSrc.connect(carveFilter).connect(carveGain);
      if(pan)carveGain.connect(pan).connect(ctx.destination);
      else carveGain.connect(ctx.destination);
      carveSrc.start();

      // Alpine Rushing Wind Channel
      const windSrc = ctx.createBufferSource();
      windSrc.buffer = buf;
      windSrc.loop = true;
      windFilter = ctx.createBiquadFilter();
      windFilter.type = 'lowpass';
      windFilter.frequency.value = 420;
      windGain = ctx.createGain();
      windGain.gain.value = 0;
      windSrc.connect(windFilter).connect(windGain).connect(ctx.destination);
      windSrc.start();
    }

    function resume() {
      if (!enabled) return;
      init();
      if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
    }

    function playRelease(load) {
      if(!enabled || !ctx)return;
      const t=ctx.currentTime,src=ctx.createBufferSource(),band=ctx.createBiquadFilter(),g=ctx.createGain();
      src.buffer=snow;band.type='bandpass';band.Q.value=.76;
      band.frequency.setValueAtTime(380,t);
      band.frequency.exponentialRampToValueAtTime(1600*load+600,t+.15);
      g.gain.setValueAtTime(0,t);
      g.gain.linearRampToValueAtTime(.34*load,t+.044);
      g.gain.exponentialRampToValueAtTime(.001,t+.32);
      src.connect(band).connect(g).connect(ctx.destination);
      src.start(t,Math.random());src.stop(t+.33);
    }

    function playPop(power=0) {
      if (!enabled || !ctx) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(155, t);
      osc.frequency.exponentialRampToValueAtTime(290+power*154, t + 0.085);
      g.gain.setValueAtTime(0.12+power*.055, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.12);
    }

    function playStomp(bigBonus=false,pumped=false,impact=.7) {
      if (!enabled || !ctx) return;
      const t = ctx.currentTime;
      // Soft powder thud
      const thud = ctx.createOscillator();
      const tg = ctx.createGain();
      thud.type = 'sine';
      thud.frequency.setValueAtTime(118, t);
      thud.frequency.exponentialRampToValueAtTime(42, t + 0.16);
      tg.gain.setValueAtTime(0.09+impact*.18, t);
      tg.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      thud.connect(tg).connect(ctx.destination);
      thud.start(t);
      thud.stop(t + 0.19);

      if(pumped)playRelease(1);
      const notes = pumped ? [659.25, 783.99, 1046.5, 1318.51] : bigBonus ? [523.25, 659.25, 783.99, 1046.5] : [523.25, 783.99];
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = 'sine';
        const st = t + i * 0.055;
        osc.frequency.setValueAtTime(freq, st);
        g.gain.setValueAtTime(0.09, st);
        g.gain.exponentialRampToValueAtTime(0.001, st + 0.22);
        osc.connect(g).connect(ctx.destination);
        osc.start(st);
        osc.stop(st + 0.24);
      });
    }

    function playGate(chain, perfect) {
      if (!enabled || !ctx) return;
      const notes = [392,440,523.25,587.33,659.25,783.99];
      const pitch = notes[Math.max(0,chain-1)%notes.length];
      for (let i=0; i<(perfect?3:2); i++) {
        const osc=ctx.createOscillator(), gain=ctx.createGain(), t=ctx.currentTime+i*.044;
        osc.type='sine';osc.frequency.value=pitch*[1,1.5,2][i];
        gain.gain.setValueAtTime(0,t);
        gain.gain.linearRampToValueAtTime(.077/(i+1),t+.01);
        gain.gain.exponentialRampToValueAtTime(.0001,t+.44);
        osc.connect(gain).connect(ctx.destination);osc.start(t);osc.stop(t+.45);
      }
    }

    function playWhump(intensity = 1) {
      if (!enabled || !ctx) return;
      const t = ctx.currentTime;
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(92 + Math.random() * 25, t);
      osc.frequency.exponentialRampToValueAtTime(34, t + 0.14);
      g.gain.setValueAtTime(Math.min(0.26, 0.16 * intensity), t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
      osc.connect(g).connect(ctx.destination);
      osc.start(t);
      osc.stop(t + 0.16);
    }

    function update(state, active) {
      if (!ctx) return;
      const t = ctx.currentTime;
      if (!enabled || !active) {
        carveGain.gain.setTargetAtTime(0, t, 0.08);
        windGain.gain.setTargetAtTime(0, t, 0.08);
        return;
      }

      const grounded = state.phase === 'carve';
      const spdNorm = Math.min(1, state.speed / 40);
      const edgeBite = .78*state.edgeLoad+.5*Math.abs(state.lean)+state.brakeSlide*.95;
      if(pan)pan.pan.setTargetAtTime(-state.lean*.78,t,.08);

      const targetCarve = grounded ? Math.min(0.22, spdNorm * (0.045 + edgeBite * 0.12)) : 0;
      carveGain.gain.setTargetAtTime(targetCarve, t, 0.05);
      carveFilter.frequency.setTargetAtTime(720 + edgeBite * 950 + spdNorm * 450, t, 0.06);

      const airBoost = state.phase === 'air' ? 1.45 : 1+.65*state.drivePulse+.4*state.releaseLoad;
      const targetWind = Math.min(0.20, Math.pow(spdNorm, 1.4) * 0.13 * airBoost);
      windGain.gain.setTargetAtTime(targetWind, t, 0.08);
      windFilter.frequency.setTargetAtTime(280 + spdNorm * 680 * airBoost, t, 0.08);
    }

    function setEnabled(on) {
      enabled = on;
      if (on) resume();
      else if (ctx) update({ speed: 0, phase: 'carve', lean: 0 }, false);
    }

    return {
      resume,
      setEnabled,
      get enabled() { return enabled; },
      playPop,
      playRelease,
      playGate,
      playStomp,
      playWhump,
      update
    };
  }

  globalThis.PeakAudio = { create };
})();
