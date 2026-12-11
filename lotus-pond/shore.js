(() => {
  'use strict';
  const q = id => document.getElementById(id);
  const canvas = q('pond'), dock = q('dock'), panel = q('panel');
  const pond = window.__pond, apply = window.livelyPropertyListener;
  const header = document.querySelector('header');
  const showStill = () => {
    if (pond) pond.hostPaused = true;
    canvas.hidden = dock.hidden = q('actions').hidden = q('restore').hidden = true;
    header.hidden = q('fallback').hidden = false;
  };
  if (!pond || !apply) { showStill(); return; }
  canvas.addEventListener('webglcontextlost', showStill);
  dock.hidden = q('actions').hidden = false;
  const settings = pond.settings;
  if (location.protocol === 'file:') document.querySelector('.home').href = 'https://henryshi11.github.io/#projects';
  const controls = [...panel.querySelectorAll('input,select')];
  const sky = ['cycle', 'day', 'gold', 'moon'];
  const weather = ['auto', 'sunny', 'rain'];
  const key = 'livingpond:scene:2';
  let paused = false;
  let timer;
  function notice(message) {
    clearTimeout(timer);
    q('notice').textContent = message;
    timer = setTimeout(() => { q('notice').textContent = ''; }, 3600);
  }
  function setPause(value) {
    paused = value;
    pond.pause(value);
    q('pause').querySelector('use').setAttribute('href', value ? '#play' : '#stop');
    const action = value ? 'Resume' : 'Pause';
    q('pause').setAttribute('aria-label', action);
    q('pause').title = action + ' (Space)';
    notice(value ? 'Paused' : 'Playing');
  }
  function sync() {
    document.body.classList.toggle('feeding', settings.feed);
    q('food').setAttribute('aria-pressed', String(settings.feed));
    q('ripple').setAttribute('aria-pressed', String(!settings.feed));
    q('amount').hidden = settings.weather === 'sunny';
    const values = {
      weather: weather.indexOf(settings.weather), light: sky.indexOf(settings.light),
      rainAmount: Math.round(settings.rainAmount * 100), fishCount: settings.fishCount,
      fps: settings.fpsCap === 30 ? 0 : 1, quality: [.6, .8, 1].indexOf(settings.renderScale)
    };
    for (const input of controls) {
      const value = values[input.name];
      if (input.type === 'radio') input.checked = Number(input.value) === value;
      else {
        input.value = String(value);
        if (input.type === 'range') input.nextElementSibling.textContent = value + (input.name === 'rainAmount' ? '%' : '');
      }
    }
    try { localStorage.setItem(key, JSON.stringify(values)); } catch {}
  }
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '{}');
    for (const name of ['weather', 'light', 'rainAmount', 'fishCount', 'fps', 'quality']) {
      if (Number.isFinite(saved[name]) && !(name === 'quality' && saved[name] === 2)) apply(name, saved[name]);
    }
  } catch {}
  sync();
  function instruction() {
    notice(settings.feed ? 'Tap the water to feed the koi' : 'Touch the water to make ripples');
  }
  const onReady = () => {
    q('save').disabled = false;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) setPause(true);
    else instruction();
  };
  if (canvas.dataset.ready) onReady();
  else {
    const observer = new MutationObserver(() => { observer.disconnect(); onReady(); });
    observer.observe(canvas, { attributes: true, attributeFilter: ['data-ready'] });
  }
  controls.forEach(input => {
    input.addEventListener('input', () => {
      if (paused) setPause(false);
      apply(input.name, Number(input.value));
      sync();
    });
  });
  function scene(open, focus = false) {
    panel.hidden = !open;
    q('tuning').setAttribute('aria-expanded', String(open));
    if (focus) (open ? panel.querySelector('input:checked') : q('tuning')).focus();
  }
  function feed(value) {
    if (paused) setPause(false);
    apply('feed', value);
    scene(false);
    sync();
    instruction();
  }
  function quiet(value) {
    scene(false);
    dock.hidden = header.hidden = value;
    q('restore').hidden = !value;
    if (!value) q('quiet').focus({preventScroll:true});
  }
  q('ripple').onclick = () => feed(false);
  q('food').onclick = () => feed(true);
  q('pause').onclick = () => setPause(!paused);
  q('quiet').onclick = () => quiet(true);
  q('restore').onclick = () => quiet(false);
  q('tuning').onclick = e => scene(panel.hidden, e.detail === 0);
  q('close').onclick = () => scene(false, true);
  canvas.addEventListener('pointerdown', () => {
    scene(false);
    if (paused) setPause(false);
  });
  q('save').onclick = () => {
    // Repaint in this same task so the GPU backbuffer has not been discarded.
    pond.render();
    canvas.toBlob(blob => {
      if (!blob) { notice('Snapshot unavailable'); return; }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'LivingPond-' + new Date().toISOString().replace(/[:.]/g,'-') + '.png';
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 30000);
      notice('Snapshot captured');
    }, 'image/png');
  };
  window.addEventListener('keydown', e => {
    if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.repeat) return;
    const k = e.key.toLowerCase();
    if (k === 'escape') {
      if (dock.hidden) quiet(false);
      else if (!panel.hidden) scene(false, true);
      return;
    }
    if (e.target.matches('input, select, textarea')) return;
    if (k === 'h') quiet(!dock.hidden);
    if (k === 'f') feed(settings.feed);
    if (k === 'w' || k === 'l') {
      if (paused) setPause(false);
      sync();
      notice(k === 'w' ? ['Auto weather','Clear skies','Rain'][weather.indexOf(settings.weather)] :
        ['Day and night','Daylight','Dusk','Moonlight'][sky.indexOf(settings.light)]);
    }
    if (e.target.matches('button,a')) return;
    if (k === ' ') { e.preventDefault(); setPause(!paused); }
    if (k === 'enter') { if (paused) setPause(false); pond.clickAt(.5,.5); }
  });
})();
