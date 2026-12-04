(() => {
  const specimens = window.uiSpecimens ??= {};
  const buttons = (choices, key, active) => choices.map(([value, label]) =>
    '<button type="button" data-' + key + '="' + value + '" aria-pressed="' + (value === active) + '">' + label + '</button>'
  ).join('');
  const selected = (host, key, value) => {
    for (const button of host.querySelectorAll('button[data-' + key + ']')) {
      button.setAttribute('aria-pressed', String(button.getAttribute('data-' + key) === value));
    }
  };
  const setText = (host, selector, value) => { host.querySelector(selector).textContent = value; };

  const files = {
    'manifest.txt': 'FIELD RECORDINGS\n4 tracks · stereo PCM · 48 kHz',
    'notes.md': 'Listen for the distance between the first bell and its echo.',
    'tracks.csv': 'id,title,seconds\n01,Glasshouse,138\n02,Underpass,94\n03,Switchyard,217\n04,First light,126'
  };
  const startLog = '<div class="sys-term-line"><b>~ $</b> ls</div><div class="sys-term-out">manifest.txt   notes.md   tracks.csv</div><div class="sys-term-line"><b>~ $</b> cat manifest.txt</div><div class="sys-term-out">FIELD RECORDINGS\n4 tracks · stereo PCM · 48 kHz</div>';
  specimens.terminal = {
    title: 'Field terminal',
    prompt: 'Build [product] as a keyboard-first local terminal. Use a near-black phosphor screen, mint monospace, a short session header, a scrollable transcript and one unmistakable command line. Give useful commands clickable shortcuts. Support command history with ↑ and ↓, render input literally, and explain unknown commands in the transcript. On phones keep the prompt full width and shortcut buttons reachable.',
    html: '<section class="sys-term"><header><span><i></i> Field terminal</span><small>tty / 01</small></header><div class="sys-term-shell"><div class="sys-term-path">archive <span>/</span> field-recordings</div><div class="sys-term-log" role="log" aria-label="Terminal output" tabindex="0">' + startLog + '</div><form class="sys-term-cmd"><label><b>~ $</b><input type="text" aria-label="Terminal command" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Enter a command"></label><button type="submit" aria-label="Run command">↵</button></form></div><footer><span>Run</span>' + ['help','ls','cat notes.md','history','clear'].map(cmd => '<button type="button" data-cmd="' + cmd + '">' + cmd + '</button>').join('') + '</footer></section>',
    mount(host) {
      const input = host.querySelector('input');
      const log = host.querySelector('.sys-term-log');
      const history = ['ls','cat manifest.txt'];
      let cursor = history.length;
      let draft = '';
      function run(text) {
        const raw = text.trim().slice(0, 240);
        if (!raw) return;
        const [command, ...args] = raw.split(/\s+/);
        history.push(raw);
        if (history.length > 40) history.shift();
        cursor = history.length;
        draft = '';
        input.value = '';
        if (command === 'clear') { log.replaceChildren(); return; }
        const outputs = {
          help: 'ls   pwd   cat <file>   echo <text>   history   clear',
          ls: Object.keys(files).join('   '), pwd: '/archive/field-recordings',
          cat: Object.hasOwn(files, args.join(' ')) ? files[args.join(' ')] : 'Usage: cat manifest.txt, notes.md or tracks.csv',
          echo: args.join(' '), history: history.map((s,i) => (i + 1) + '  ' + s).join('\n')
        };
        const line = document.createElement('div');
        line.className = 'sys-term-line';
        const prefix = document.createElement('b');
        prefix.textContent = '~ $ ';
        line.append(prefix, raw);
        const output = document.createElement('div');
        output.className = 'sys-term-out';
        output.textContent = Object.hasOwn(outputs, command) ? outputs[command] : 'Unknown command. Type help for the command list.';
        log.append(line, output);
        while (log.children.length > 80) log.firstElementChild.remove();
        log.scrollTop = log.scrollHeight;
      }
      host.querySelector('form').addEventListener('submit', e => { e.preventDefault(); run(input.value); });
      host.querySelector('footer').addEventListener('click', e => { const b = e.target.closest('[data-cmd]'); if (b) run(b.dataset.cmd); });
      input.addEventListener('keydown', e => {
        if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
        e.preventDefault();
        if (cursor === history.length) draft = input.value;
        cursor = Math.min(history.length, Math.max(0, cursor + (e.key === 'ArrowUp' ? -1 : 1)));
        input.value = history[cursor] ?? draft;
        input.setSelectionRange(input.value.length, input.value.length);
      });
    }
  };

  const rooms = [
    {id:'studio',name:'Studio',width:6,depth:4,rect:'44 29 240 160'},
    {id:'workshop',name:'Workshop',width:3,depth:4,rect:'284 29 120 160'},
    {id:'archive',name:'Archive',width:6,depth:2,rect:'44 189 240 80'},
    {id:'entry',name:'Entry',width:3,depth:2,rect:'284 189 120 80'}
  ];
  const roomButtons = rooms.map(r => [r.id,r.name]);
  function plan() {
    const fills = rooms.map((room,i) => {
      const [x,y,w,h] = room.rect.split(' ');
      return '<g data-area="' + room.id + '" class="' + (i ? '' : 'sys-plan-active') + '"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'"/><text x="'+(+x + 10)+'" y="'+(+y + 19)+'">0'+(i + 1)+'</text></g>';
    }).join('');
    return '<svg viewBox="0 0 437 296" class="sys-plan-svg" aria-label="Floor plan of a studio, workshop, archive and entry" role="img">' +
      fills + '<g class="sys-plan-detail" fill="none"><path d="M44 18H404 M44 13v10m360-10v10 M31 29v240m-5-240h10m-10 240h10"/><rect x="79" y="54" width="102" height="42"/><path d="M86 47h19v7m18-7h19v7m18-7h16v7M88 96v7h18v-7m20 0v7h18v-7"/><rect x="359" y="52" width="34" height="80"/><path d="M359 78h34m-34 27h34 M62 224h107v28H62zm26 0v28m27-28v28m27-28v28"/><path d="M177 189v-37a37 37 0 0 1 37 37m70-90h-37a37 37 0 0 1 37-37m34 127v-36a36 36 0 0 1 36 36m-13 80v-30a30 30 0 0 1 30 30"/></g>' +
      '<g class="sys-plan-walls" fill="none"><path d="M341 269H44V29h360v240h-33M284 29v33m0 37v170M44 189h133m37 0h104m36 0h50"/></g><g class="sys-plan-glass"><path d="M86 29h59m53 0h48M44 117v42m360-81v62M83 269h74"/><path transform="translate(0,3)" d="M86 29h59m53 0h48"/></g><g class="sys-plan-dims"><text x="210" y="14">9.0 m</text><text transform="translate(24 161) rotate(-90)">6.0 m</text></g></svg>';
  }
  specimens.blueprint = {
    title: 'Plan inspector',
    prompt: 'Design [product] like a measured architectural drawing. Give the drawing most of the page, with a cobalt drafting grid, white section cuts, fine cyan dimensions, numbered rooms and a compact title block. Selecting a room on the drawing or by button should highlight its geometry and reveal its actual dimensions and area. On phones place the inspector below the complete plan and keep every room keyboard accessible.',
    html: '<section class="sys-plan"><header><h3>Northlight Studio</h3><span>GROUND FLOOR</span></header><div class="sys-plan-main"><div class="sys-plan-paper">' + plan() + '</div><aside><div class="sys-plan-ref">ROOM <b>01</b></div><h4>Studio</h4><strong class="sys-plan-area">24 m²</strong><p class="sys-plan-size">6 m × 4 m</p><div class="sys-plan-rooms" aria-label="Select room">' + buttons(roomButtons,'room','studio') + '</div></aside></div><footer><span>A–01</span><span>Floor plan</span><span>Units · m</span></footer></section>',
    mount(host) {
      const selectRoom = id => {
        const n = rooms.findIndex(r => r.id === id);
        const r = rooms[n];
        selected(host,'room',id);
        for (const shape of host.querySelectorAll('[data-area]')) shape.classList.toggle('sys-plan-active',shape.dataset.area === id);
        setText(host,'.sys-plan-ref b','0' + (n + 1));
        setText(host,'aside h4',r.name);
        setText(host,'.sys-plan-area', (r.width * r.depth) + ' m²');
        setText(host,'.sys-plan-size',r.width + ' m × ' + r.depth + ' m');
      };
      host.querySelector('.sys-plan-main').addEventListener('click', e => {
        const target = e.target.closest('[data-room],[data-area]');
        if (target) selectRoom(target.dataset.room || target.dataset.area);
      });
    }
  };

  const channels = {
    downlink:{name:'Downlink',unit:'Mbps',series:[38,40,39,47,49,44,42,50,48,53,52,49,55,51,57,43,45,53,63,67,61,65,63,72]},
    thermal:{name:'Thermal',unit:'°C',series:[23,22,23,24,26,27,26,24,23,24,25,26,29,31,32,28,27,25,24,25,27,28,27,26]},
    supply:{name:'Supply',unit:'V',series:[28.1,28.2,28,27.9,27.8,27.9,28,28.1,28,28.2,28.1,28.3,28.4,28.3,28.2,28.2,28.1,28.1,28,28.2,28.3,28.5,28.4,28.3]}
  };
  function graph(channel, hours) {
    const data = channels[channel];
    const values = data.series.slice(-hours);
    const min = Math.min(...values), max = Math.max(...values);
    const pad = (max - min) * .18 || .1;
    const pts = values.map((v,i) => [8 + i * 464 / (values.length - 1), 116 - (v - min + pad) * 107 / (max - min + pad * 2)]);
    const coords = pts.map(([x,y]) => x.toFixed(1) + ',' + y.toFixed(1)).join(' ');
    const last = pts.at(-1);
    const chart = '<svg viewBox="0 0 480 130" preserveAspectRatio="none" role="img" aria-label="'+data.name+' over '+hours+' hours, minimum '+min+' and maximum '+max+' '+data.unit+'"><g class="sys-tlm-grid"><path d="M8 12h464M8 45h464M8 79h464M8 115h464M8 8v110m116-110v110m116-110v110m116-110v110m116-110v110"/></g><polygon class="sys-tlm-fill" points="8,121 '+coords+' 472,121"/><polyline class="sys-tlm-line" points="'+coords+'"/><circle cx="'+last[0]+'" cy="'+last[1]+'" r="3.2"/></svg>';
    return {chart, value: values.at(-1), max, min, start: (24 - hours).toString().padStart(2,'0') + ':00'};
  }
  const firstGraph = graph('downlink',24);
  specimens.telemetry = {
    title:'Telemetry replay',
    prompt:'Build [product] as a telemetry replay console. Put channel selection on a narrow left rail and a wide, labeled time-series trace on the right. Use a carbon background, faint graticule, amber signal and aligned numeric readouts. Switching the channel or time range must update the plotted samples, units, high and low together. Keep channels and ranges reachable above the plot on small screens.',
    html:'<section class="sys-tlm"><header><div class="sys-tlm-sign" aria-hidden="true"><i></i><i></i><i></i><i></i></div><h3>Telemetry replay</h3><span>ORBIT 018</span></header><div class="sys-tlm-main"><div class="sys-tlm-channels" aria-label="Telemetry channel">'+buttons(Object.entries(channels).map(([k,v])=>[k,v.name]),'channel','downlink')+'</div><div class="sys-tlm-panel"><div class="sys-tlm-top"><div><span class="sys-tlm-quantity">Downlink</span><p><b class="sys-tlm-val">72</b> <em>Mbps</em></p></div><div class="sys-tlm-hours" aria-label="Time range">'+buttons([['6','6h'],['12','12h'],['24','24h']],'hours','24')+'</div></div><div class="sys-tlm-plot">'+firstGraph.chart+'</div><div class="sys-tlm-axis"><span>00:00</span><span>UTC</span><span>23:00</span></div><footer><span>Low <b class="sys-tlm-low">38 Mbps</b></span><span>High <b class="sys-tlm-high">72 Mbps</b></span></footer></div></div></section>',
    mount(host) {
      let channel = 'downlink', hours = '24';
      host.querySelector('.sys-tlm').addEventListener('click', e => {
        const b = e.target.closest('[data-channel],[data-hours]');
        if (!b) return;
        channel = b.dataset.channel || channel;
        hours = b.dataset.hours || hours;
        const data = channels[channel], g = graph(channel,Number(hours));
        selected(host,'channel',channel); selected(host,'hours',hours);
        host.querySelector('.sys-tlm-plot').innerHTML = g.chart;
        setText(host,'.sys-tlm-quantity',data.name); setText(host,'.sys-tlm-val',g.value);
        setText(host,'.sys-tlm-panel em',data.unit); setText(host,'.sys-tlm-axis span',g.start);
        setText(host,'.sys-tlm-low',g.min+' '+data.unit); setText(host,'.sys-tlm-high',g.max+' '+data.unit);
      });
    }
  };

  const meterAngle = value => -49 + (value + 20) * 98 / 23;
  const db = value => value > 0 ? '+' + value : String(value);
  function gauge() {
    let marks = '';
    for (let v = -20; v <= 3; v++) {
      const a = meterAngle(v), rad = a * Math.PI / 180, major = [-20,-15,-10,-5,0,3].includes(v);
      marks += '<line x1="180" y1="43" x2="180" y2="'+(major ? 54 : 49)+'" stroke="'+(v > 0 ? '#a03d27' : '#2c3029')+'" transform="rotate('+a+' 180 166)"/>';
      if (major) marks += '<text x="'+(180 + 139*Math.sin(rad))+'" y="'+(170 - 139*Math.cos(rad))+'" text-anchor="middle">'+db(v)+'</text>';
    }
    return '<svg viewBox="35 5 290 168" role="img" aria-label="Analog level meter"><path d="M85 83 A126 126 0 0 1 275 83" stroke="#605c46" fill="none"/>'+marks+'<text class="sys-vu-letters" x="180" y="101" text-anchor="middle">VU</text><path class="sys-vu-needle" d="M180 166V48" transform="rotate('+meterAngle(-6)+' 180 166)"/><circle cx="180" cy="166" r="11" fill="#353b34"/></svg>';
  }
  specimens.instrument = {
    title:'Level calibrator',
    prompt:'Make [product] feel like a physical bench instrument. Set a large ivory analog VU scale into an olive metal faceplate, with engraved labels, a red needle and a tactile reference fader. Calibrate the tick marks to the actual input range. Changing the fader must move the needle and update a numeric reading; bypass should park the needle while preserving the setting. Stack the gauge and controls on phones, and support keyboard adjustment.',
    html:'<section class="sys-vu"><header><span class="sys-vu-screw"></span><h3>Level calibrator</h3><span class="sys-vu-model">VU–01</span><span class="sys-vu-screw"></span></header><div class="sys-vu-inner"><div class="sys-vu-glass">'+gauge()+'</div><div class="sys-vu-control"><label><span>Reference level</span><output>−6 dB</output><input type="range" min="-20" max="3" step="1" value="-6" aria-label="Reference level in decibels"></label><div class="sys-vu-ends"><span>−20 dB</span><span>+3 dB</span></div><button type="button" aria-pressed="false" class="sys-vu-bypass"><i></i> Bypass</button></div></div><footer><i class="sys-vu-led"></i><span>Meter engaged</span><div aria-hidden="true"></div></footer></section>',
    mount(host) {
      const input = host.querySelector('input'), bypass = host.querySelector('.sys-vu-bypass');
      function update() {
        const muted = bypass.getAttribute('aria-pressed') === 'true';
        const level = Number(input.value);
        setText(host,'output',db(level).replace('-','−') + ' dB');
        host.querySelector('.sys-vu-needle').setAttribute('transform','rotate('+meterAngle(muted ? -20 : level)+' 180 166)');
        setText(host,'footer span',muted ? 'Meter bypassed' : 'Meter engaged');
        host.querySelector('.sys-vu-led').classList.toggle('sys-vu-off', muted);
      }
      input.addEventListener('input',update);
      bypass.addEventListener('click',()=>{bypass.setAttribute('aria-pressed', String(bypass.getAttribute('aria-pressed') !== 'true')); update();});
    }
  };

  const bodies = [
    {name:'Ember',radius:45,period:36,angle:.4,color:'#f1ad82'},
    {name:'Iris',radius:84,period:88,angle:3.8,color:'#e1b5ef'},
    {name:'Lumen',radius:127,period:160,angle:.9,color:'#a6c8f8'}
  ];
  function sky(active, day) {
    const stars = Array.from({length:48},(_,i) => '<circle cx="'+((i*137+13)%380)+'" cy="'+((i*i*7+19)%220)+'" r="'+(i%4 ? '.65':'1.2')+'"/>').join('');
    const orbitPaths = bodies.map(b=>'<ellipse cx="188" cy="112" rx="'+b.radius+'" ry="'+(b.radius*.54)+'" transform="rotate(-16 188 112)"/>').join('');
    const planets = bodies.map((b,i) => {
      const phi = b.angle + day * Math.PI * 2 / b.period, a = -16 * Math.PI / 180;
      const x = b.radius*Math.cos(phi), y = b.radius*.54*Math.sin(phi);
      const px=188+x*Math.cos(a)-y*Math.sin(a), py=112+x*Math.sin(a)+y*Math.cos(a);
      return '<g data-planet="'+i+'" transform="translate('+px+' '+py+')"><circle r="15" fill="transparent"/>'+(i===active?'<circle r="10" fill="none" stroke="'+b.color+'" stroke-width="1" stroke-dasharray="2 2"/>':'')+'<circle r="'+(i+3.4)+'" fill="'+b.color+'"/></g>';
    }).join('');
    return '<svg viewBox="0 0 380 220" role="img" aria-label="Three orbit paths around Vela, with '+bodies[active].name+' selected"><g fill="#e8dded" opacity=".73">'+stars+'</g><g fill="none" stroke="#826b87" stroke-width=".9">'+orbitPaths+'</g><circle cx="188" cy="112" r="14" fill="#ffe6aa" opacity=".07"/><circle cx="188" cy="112" r="8" fill="#ffe6aa" opacity=".18"/><circle cx="188" cy="112" r="4" fill="#ffebb9"/>'+planets+'</svg>';
  }
  specimens.orbital = {
    title:'Vela orbit atlas',
    prompt:'Design [product] as an interactive orbital atlas. Anchor the composition on a midnight star chart with three tilted paths and a softly lit central point. Use a high-contrast serif for the selected body, tiny catalog numerals and a compact instrument strip. Give every selectable point a corresponding labeled button. Advancing time should reposition the bodies from their different orbital periods. On a narrow screen place the chart above its controls.',
    html:'<section class="sys-sky"><header><span>Vela orbit atlas</span><small>Orbital model</small></header><div class="sys-sky-main"><div class="sys-sky-map">'+sky(1,0)+'</div><div class="sys-sky-readout"><div class="sys-sky-index">BODY <span>02 / 03</span></div><h3>Iris</h3><p>Orbital period <b>88 days</b></p><div class="sys-sky-list" aria-label="Select body">'+buttons(bodies.map((b,i)=>[String(i),b.name]),'body','1')+'</div></div></div><footer><span>Simulation day <b>0</b></span><button type="button" class="sys-sky-step">Advance 7 days <span aria-hidden="true">→</span></button></footer></section>',
    mount(host) {
      let active = 1, day = 0;
      host.querySelector('.sys-sky').addEventListener('click', e => {
        const control = e.target.closest('[data-body],[data-planet],.sys-sky-step');
        if (!control) return;
        if (control.matches('.sys-sky-step')) day += 7;
        else active = Number(control.dataset.body ?? control.dataset.planet);
        host.querySelector('.sys-sky-map').innerHTML=sky(active,day);
        const b=bodies[active];
        setText(host,'.sys-sky-index span','0'+(active+1)+' / 03');
        setText(host,'h3',b.name); setText(host,'.sys-sky-readout p b',b.period+' days');
        setText(host,'footer b',day); selected(host,'body',String(active));
      });
    }
  };
})();
