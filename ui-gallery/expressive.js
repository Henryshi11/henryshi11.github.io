(() => {
  const specimens = window.uiSpecimens ||= {};
  const stampShapes = {
    Eye: '<ellipse cx="50" cy="50" rx="44" ry="26" fill="#fff7dc" stroke="#28203a" stroke-width="5"/><circle cx="50" cy="50" r="18" fill="#7b60e5"/><circle cx="50" cy="50" r="9" fill="#28203a"/><circle cx="54" cy="45" r="3" fill="white"/>',
    Sun: '<path d="m50 2 8 16 16-8 1 19 19 1-9 17 14 10-18 7 4 19-19-1-6 16-14-12-14 11-4-18-19 1 6-18-14-10 17-8-3-19 19 3 3-18 12 13z" fill="#ffb62c" stroke="#31233c" stroke-width="3"/><circle cx="50" cy="51" r="17" fill="none" stroke="#31233c" stroke-width="3"/>',
    Ripple: '<path d="M10 60C23 14 40 91 52 45S77 68 90 22" fill="none" stroke="#2b2035" stroke-width="17" stroke-linecap="round"/><path d="M10 56C23 10 40 87 52 41S77 64 90 18" fill="none" stroke="#fd799c" stroke-width="11" stroke-linecap="round"/>'
  };
  function stampIcon(name) {
    return '<svg aria-hidden="true" viewBox="0 0 100 100" focusable="false">' + stampShapes[name] + '</svg>';
  }
  const startingStamps = [
    { name: 'Eye', x: 41, y: 43, turn: -13 }, { name: 'Sun', x: 72, y: 29, turn: 10 },
    { name: 'Ripple', x: 64, y: 74, turn: 18 }
  ];
  function stampMarkup(stamp) {
    return '<span class="ex-m-stamp" style="left:' + stamp.x + '%;top:' + stamp.y + '%;--turn:' + stamp.turn + 'deg">' + stampIcon(stamp.name) + '</span>';
  }
  specimens.brutalist = {
    title: 'Poster press',
    prompt: 'Build a two-ink poster press for [product]. Give the live proof most of the screen: two lines of tight, oversized grotesk type, a halftone disc and a hard black trim rule. Set a compact tool strip beside it with a headline field and three labeled ink swatches. Edits must update the proof on input. Use square edges, an offset print shadow and an explicit selected mark. Stack the proof above its tools on phones.',
    html: `<div class="ex-b-press">
      <div class="ex-b-proof" data-ink="acid"><div class="ex-b-halftone" aria-hidden="true"></div><div class="ex-b-type"><span>OFF</span><span>SET</span></div><div class="ex-b-stripes" aria-hidden="true"></div></div>
      <div class="ex-b-tools"><h2>Poster press</h2><label>Headline<input type="text" maxlength="18" value="OFF SET" autocomplete="off" spellcheck="false"></label>
      <fieldset><legend>Ink</legend><div class="ex-b-swatches"><button type="button" data-ink="acid" aria-pressed="true">Acid</button><button type="button" data-ink="red" aria-pressed="false">Flame</button><button type="button" data-ink="ice" aria-pressed="false">Ice</button></div></fieldset></div></div>`,
    mount(host) {
      const proof = host.querySelector('.ex-b-proof');
      const lines = proof.querySelectorAll('.ex-b-type span');
      host.querySelector('input').addEventListener('input', event => {
        const words = event.target.value.trim().toUpperCase().split(/\s+/);
        const split = Math.ceil(words.length / 2);
        const first = words.slice(0, split).join(' ');
        const second = words.slice(split).join(' ');
        lines[0].textContent = first;
        lines[1].textContent = second;
        const chars = Math.max(3, first.length, second.length);
        proof.style.setProperty('--type-size', Math.min(30, 140 / chars) + 'cqi');
      });
      host.querySelectorAll('button[data-ink]').forEach(button => button.addEventListener('click', () => {
        proof.dataset.ink = button.dataset.ink;
        host.querySelectorAll('button[data-ink]').forEach(option => option.setAttribute('aria-pressed', String(option === button)));
      }));
    }
  };
  specimens.memphis = {
    title: 'Sticker desk',
    prompt: 'Make [product] a Memphis-style stamp desk. Mount an ivory dotted sheet on a lilac desktop, give it a slightly offset edge, and surround it with a small tray of original graphic stamps. Use three different silhouettes with heavy dark outlines. Selecting a stamp changes the tool; clicking the sheet places it at that exact point. Provide undo and keyboard placement. Put the tray below the paper on narrow screens.',
    html: `<div class="ex-m-desk"><div class="ex-m-paperwrap"><button type="button" class="ex-m-paper" aria-label="Place selected stamp on the paper"><span class="ex-m-corner" aria-hidden="true"></span><span class="ex-m-stickers" aria-hidden="true">${startingStamps.map(stampMarkup).join('')}</span></button></div>
      <div class="ex-m-tray"><h2>Stamp box</h2><p>Pick a stamp, then tap the paper.</p><div class="ex-m-choices">${Object.keys(stampShapes).map((name, i) => '<button type="button" data-stamp="' + name + '" aria-pressed="' + (i === 0) + '">' + stampIcon(name) + '<span>' + name + '</span></button>').join('')}</div>
      <button type="button" class="ex-m-undo">↶ Undo</button><output class="ex-visually-hidden" aria-live="polite"></output></div></div>`,
    mount(host) {
      let active = 'Eye';
      const pieces = startingStamps.slice();
      const paper = host.querySelector('.ex-m-paper');
      const display = host.querySelector('.ex-m-stickers');
      const undo = host.querySelector('.ex-m-undo');
      const status = host.querySelector('output');
      host.querySelectorAll('[data-stamp]').forEach(button => button.addEventListener('click', () => {
        active = button.dataset.stamp;
        host.querySelectorAll('[data-stamp]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      }));
      paper.addEventListener('click', event => {
        const rect = paper.getBoundingClientRect();
        const clamp = value => Math.max(6, Math.min(94, value));
        const x = event.detail ? clamp((event.clientX - rect.left) / rect.width * 100) : 20 + pieces.length * 17 % 60;
        const y = event.detail ? clamp((event.clientY - rect.top) / rect.height * 100) : 20 + pieces.length * 29 % 60;
        const stamp = { name: active, x, y, turn: (pieces.length * 17 % 46) - 22 };
        pieces.push(stamp);
        display.insertAdjacentHTML('beforeend', stampMarkup(stamp));
        undo.disabled = false;
        status.textContent = active + ' placed. ' + pieces.length + ' stamps on the paper.';
      });
      undo.addEventListener('click', () => {
        pieces.pop();
        display.lastElementChild?.remove();
        undo.disabled = !pieces.length;
        status.textContent = pieces.length + ' stamps on the paper.';
      });
    }
  };
  const maze = ['......#.', '.##.....', '....#.#.', '.#..#...', '.#....#.', '...##...'];
  const stars = [[3, 0], [7, 4], [0, 5]];
  const moves = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  function mazeCells(x, y, score) {
    return maze.map((row, cy) => [...row].map((cell, cx) => {
      let type = cell === '#' ? 'wall' : 'floor';
      if (x === cx && y === cy) type = 'player';
      else if (stars[score]?.[0] === cx && stars[score][1] === cy) type = 'star';
      return '<i class="ex-a-cell ex-a-' + type + '"></i>';
    }).join('')).join('');
  }
  specimens.arcade = {
    title: 'Star circuit',
    prompt: 'Turn [product] into a pocket arcade cabinet. Build a dark eight-column playfield with raised maze walls, a high-contrast player sprite and one blinking-free gold pickup. Place a segmented score readout above the screen and tactile directional keys on the side. Arrow keys and touch buttons must move one square, respect walls and register each pickup. Add a reset and a clear end state. Fold the controls below the screen on mobile.',
    html: `<div class="ex-a-cabinet"><div class="ex-a-face"><div class="ex-a-scoreline"><h2>Star circuit</h2><span>Stars <b>0/3</b></span></div>
      <div class="ex-a-screen" tabindex="0" role="group" aria-label="Maze, move with the arrow keys"><div class="ex-a-grid" aria-hidden="true">${mazeCells(0, 0, 0)}</div></div></div>
      <div class="ex-a-controls"><p class="ex-a-msg" aria-live="polite">Reach the gold star.</p><div class="ex-a-pad" role="group" aria-label="Move">${Object.keys(moves).map((name, i) => '<button type="button" data-move="' + name + '" aria-label="Move ' + name + '">' + ['▲', '▼', '◀', '▶'][i] + '</button>').join('')}</div><button type="button" class="ex-a-reset">Restart</button></div></div>`,
    mount(host) {
      let x = 0, y = 0, score = 0;
      const screen = host.querySelector('.ex-a-screen');
      const grid = host.querySelector('.ex-a-grid');
      const message = host.querySelector('.ex-a-msg');
      const hud = host.querySelector('.ex-a-scoreline b');
      function draw(messageText) {
        grid.innerHTML = mazeCells(x, y, score);
        hud.textContent = score + '/3';
        const done = score === stars.length;
        message.textContent = done ? 'All stars collected!' : messageText;
        screen.setAttribute('aria-label', 'Maze. Row ' + (y + 1) + ', column ' + (x + 1) + '. ' + (done ? 'Complete.' : 'Star at row ' + (stars[score][1] + 1) + ', column ' + (stars[score][0] + 1) + '.'));
        host.querySelectorAll('[data-move]').forEach(key => { key.disabled = done; });
      }
      function move(direction) {
        if (score >= stars.length) return;
        const [dx, dy] = moves[direction];
        const nx = x + dx, ny = y + dy;
        if (maze[ny]?.[nx] !== '.') {
          message.textContent = 'Wall. Try another way.';
          return;
        }
        x = nx; y = ny;
        const caught = x === stars[score][0] && y === stars[score][1];
        if (caught) score++;
        draw(caught ? 'Got it! Find the next star.' : 'Reach the gold star.');
      }
      host.querySelectorAll('[data-move]').forEach(button => button.addEventListener('click', () => move(button.dataset.move)));
      host.querySelector('.ex-a-cabinet').addEventListener('keydown', event => {
        const key = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right' }[event.key];
        if (key) { event.preventDefault(); move(key); }
      });
      host.querySelector('.ex-a-reset').addEventListener('click', () => { x = 0; y = 0; score = 0; draw('Reach the gold star.'); });
      draw('Reach the gold star.');
    }
  };
  const sold = new Set(['A2', 'A3', 'B5', 'C1', 'C2', 'D4', 'E3']);
  const seatRows = [...'ABCDE'].map(row => '<div class="ex-d-row"><span>' + row + '</span>' + Array.from({ length: 6 }, (_, n) => {
    const seat = row + (n + 1);
    return '<button type="button" data-seat="' + seat + '" aria-label="Seat ' + seat + (sold.has(seat) ? ', taken" disabled' : '" aria-pressed="false"') + '>' + (n + 1) + '</button>';
  }).join('') + '</div>').join('');
  specimens.deco = {
    title: 'Theatre seating',
    prompt: 'Design an Art Deco seat selector for [product]. Frame a symmetric seating plan beneath an arched stage with hairline brass rules on deep petrol green. Leave an actual aisle in the grid and distinguish taken seats with engraved hatching. Attach a cream admission ticket to the side, with a serif show title and live seat numbers. Selecting a seat toggles it on the ticket. Move the ticket below the map on phones.',
    html: `<div class="ex-d-theatre"><div class="ex-d-map"><div class="ex-d-stage"><span>Stage</span></div><div class="ex-d-rows" role="group" aria-label="Choose seats">${seatRows}</div><div class="ex-d-key"><span><i></i>Available</span><span><i></i>Taken</span></div></div>
      <div class="ex-d-ticket"><span class="ex-d-venue">Lyric Theatre</span><h2>The Midnight<br> Revue</h2><div class="ex-d-fan" aria-hidden="true">✦</div>
      <div class="ex-d-stub"><span>Your seats</span><output aria-live="polite">Choose a seat</output><button type="button" disabled>Clear selection</button></div></div></div>`,
    mount(host) {
      const selection = new Set();
      const output = host.querySelector('output');
      const clear = host.querySelector('.ex-d-stub button');
      function update() {
        host.querySelectorAll('[data-seat]:enabled').forEach(seat => seat.setAttribute('aria-pressed', String(selection.has(seat.dataset.seat))));
        output.textContent = selection.size ? [...selection].sort().join(' · ') : 'Choose a seat';
        clear.disabled = !selection.size;
      }
      host.querySelectorAll('[data-seat]:enabled').forEach(button => button.addEventListener('click', () => {
        const name = button.dataset.seat;
        if (selection.has(name)) selection.delete(name);
        else selection.add(name);
        update();
      }));
      clear.addEventListener('click', () => { selection.clear(); update(); });
    }
  };

  const fernFronds = Array.from({ length: 10 }, (_, i) => {
    const t = i / 10, y = 135 - i * 10, x = 112 + 20 * t, w = 53 * (1 - t * .8);
    return '<path d="M' + x + ' ' + y + 'q-' + w + ' 2 -' + w + ' -22q20 2 ' + w + ' 22m0 0q' + w + ' -3 ' + w + ' -32q-23 10 -' + w + ' 32z"/>';
  }).join('');
  const plants = [
    { name: 'Monstera', latin: 'Monstera deliciosa', place: 'East window', tasks: ['Check soil', 'Turn the pot', 'Wipe the leaves'], illustration: '<path class="ex-n-stem" d="M81 173q12-63 40-103M80 173Q70 147 64 124"/><path d="M118 72C84 26 43 56 48 93q3 21 28 40l-4-19 14 26 15 10-2-25 9 25q25-10 40-43l-23 13 30-24 5-17-21 12 24-24q-5-30-25-20-9 4-20 25z"/><path class="ex-n-vein" d="M103 145q3-42 33-89m-31 65-32-43m37 28 33-30"/><path d="M64 129q-24-2-31-33 29 1 41 31z"/>' },
    { name: 'Bird’s-nest fern', latin: 'Asplenium nidus', place: 'Kitchen shelf', tasks: ['Check soil', 'Inspect fronds', 'Empty the saucer'], illustration: '<path class="ex-n-stem" d="M99 173q18-47 34-149"/>' + fernFronds },
    { name: 'Rubber plant', latin: 'Ficus elastica', place: 'Studio corner', tasks: ['Check soil', 'Turn the pot', 'Dust the leaves'], illustration: '<path class="ex-n-stem" d="M88 176q9-65 25-145"/><path d="M96 142Q51 142 41 106q43-7 57 31zm5-32q33-61 76-54-13 45-76 54zm5-22q-43-3-47-41 34 3 48 35zm4-37q1-29 26-40 4 28-26 40z"/><path class="ex-n-vein" d="m47 111 44 27m15-32 58-41m-99-9 37 28"/>' }
  ];
  function plate(plant) {
    return '<svg viewBox="0 0 210 195" aria-hidden="true" focusable="false"><g class="ex-n-engraving">' + plant.illustration + '</g></svg>';
  }
  function careRows(plant, done) {
    return plant.tasks.map((task, i) => '<label><input type="checkbox" data-care="' + i + '"' + (done.has(i) ? ' checked' : '') + '><span>' + task + '</span></label>').join('');
  }
  specimens.botanical = {
    title: 'Plant journal',
    prompt: 'Build a botanical field journal for [product]. Give each specimen a large two-tone ink illustration on a pale oval plate and pair it with a typeset name, italic Latin name and a ruled observation sheet. Use leaf-green ink, fine rules and warm uncoated paper. Index tabs switch specimens; each one keeps its own checkable care list and completion count as the user browses. On a narrow screen, center the plate above the notes.',
    html: `<div class="ex-n-journal"><div class="ex-n-tabs" role="group" aria-label="Plant index">${plants.map((plant, i) => '<button type="button" data-plant="' + i + '" aria-pressed="' + (i === 0) + '">' + ['Monstera', 'Fern', 'Rubber plant'][i] + '</button>').join('')}</div>
      <div class="ex-n-page"><div class="ex-n-plate">${plate(plants[0])}</div><div class="ex-n-entry"><span class="ex-n-location">East window</span><h2>Monstera</h2><p class="ex-n-latin">Monstera deliciosa</p><div class="ex-n-carehead"><h3>Care log</h3><output aria-live="polite">0 of 3</output></div><div class="ex-n-care">${careRows(plants[0], new Set())}</div></div></div></div>`,
    mount(host) {
      let plantIndex = 0;
      const checked = plants.map(() => new Set());
      const care = host.querySelector('.ex-n-care');
      const count = host.querySelector('output');
      const updateCount = () => { count.textContent = checked[plantIndex].size + ' of ' + plants[plantIndex].tasks.length; };
      care.addEventListener('change', e => {
        if (!e.target.matches('[data-care]')) return;
        const i = Number(e.target.dataset.care);
        if (e.target.checked) checked[plantIndex].add(i);
        else checked[plantIndex].delete(i);
        updateCount();
      });
      host.querySelectorAll('[data-plant]').forEach(button => button.addEventListener('click', () => {
        plantIndex = Number(button.dataset.plant);
        const plant = plants[plantIndex];
        host.querySelectorAll('[data-plant]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
        host.querySelector('.ex-n-entry h2').textContent = plant.name;
        host.querySelector('.ex-n-location').textContent = plant.place;
        host.querySelector('.ex-n-latin').textContent = plant.latin;
        host.querySelector('.ex-n-plate').innerHTML = plate(plant);
        care.innerHTML = careRows(plant, checked[plantIndex]);
        updateCount();
      }));
    }
  };
})();
