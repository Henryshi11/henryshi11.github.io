(() => {
  const parts = [
    { id: "grille", name: "Grille", material: "Perforated aluminium", detail: "The folded lip seats against the cabinet rim." },
    { id: "driver", name: "Driver", material: "54 mm paper cone", detail: "A soft surround suspends the cone above the magnet." },
    { id: "cabinet", name: "Cabinet", material: "Mineral composite", detail: "A recessed baffle locates the driver at four mounting points." }
  ];
  const frontMatrix = "matrix(.87 .30 0 .93 0 0)";
  const face = (content, depth = 0) =>
    '<g transform="translate(' + depth * .83 + ' ' + depth * -.47 + ')"><g transform="' + frontMatrix + '">' + content + '</g></g>';
  const rim = (r, fill, stroke = "none", width = 1) =>
    '<circle r="' + r + '" fill="' + fill + '" stroke="' + stroke + '" stroke-width="' + width + '"/>';
  const slab = (width, height, radius, fill, stroke = "none") =>
    '<rect x="' + (-width / 2) + '" y="' + (-height / 2) + '" width="' + width + '" height="' + height + '" rx="' + radius + '" fill="' + fill + '" stroke="' + stroke + '"/>';
  const gray = (value, warmth = 0) => 'rgb(' + (value + warmth) + ' ' + value + ' ' + (value - warmth) + ')';

  function corners(x, y, fill) {
    return [-1, 1].flatMap(i => [-1, 1].map(j =>
      '<circle cx="' + (i*x) + '" cy="' + (j*y) + '" r="3.2" fill="' + fill + '"/>'
    )).join("");
  }

  function grille() {
    // One perforation path keeps hundreds of small drill holes out of the DOM.
    const holes = [];
    for (let row = -15; row <= 15; row++) {
      for (let col = -12; col <= 12; col++) {
        const x = col * 4.8 + (Math.abs(row) % 2) * 2.4, y = row * 4.22;
        if (Math.abs(x) > 57 || Math.abs(x) > 53 && Math.abs(y) > 58) continue;
        holes.push('M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'h.01');
      }
    }
    return face(slab(141,159,15,"#494841","#222521"),5) +
      face(slab(141,159,15,"#cbc7b9","#e9e4d7") +
        slab(131,149,11,"#a9a89a","#9a978a") +
        '<path d="' + holes.join("") + '" stroke="#3c3e37" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M-55 -76H55" stroke="#f5f0e5" stroke-width="1.4"/>');
  }

  function driver() {
    let magnet = "", cone = "";
    for (let depth = 46; depth >= 25; depth -= 2) magnet += face(rim(28, gray(63 + Math.floor((46-depth)/2),2)), depth);
    for (let r = 52; r >= 13; r -= 1) {
      const value = Math.round(160 + (r-13)*1.5);
      cone += rim(r, 'rgb(' + value + ' ' + Math.round(value*.44) + ' ' + Math.round(value*.21) + ')');
    }
    const struts = Array.from({length:8}, (_,i) =>
      '<g transform="rotate('+(i*45)+')"><path d="M-4-49 -7-24 7-24 4-49Z" fill="#55574c"/><path d="M-3-47 -4-28" stroke="#b2b0a2"/></g>'
    ).join("");
    return magnet + face(struts,14) + face(rim(64,"#35372f","#818276",1.2),7) +
      face('<rect x="-52" y="-52" width="104" height="104" rx="13" fill="#252822" stroke="#75766b"/>' +
        corners(46,46,"#b7b2a1") + rim(62,"#484a40","#9a9a8c",1.3) + rim(58,"#1c1f1b") +
        rim(55,"#494940","#67685b") + rim(53,"#34362e") + cone +
        [22,29,36,42,48].map(r=>rim(r,"none","#ad5c38",.7)).join("") +
        rim(18,"#35392f","#262921",1.6) + rim(15,"none","#5a5b49",.7) +
        '<path d="M-10-9 Q-4-15 4-13" fill="none" stroke="#777969" stroke-width="1.5"/>');
  }

  function cabinet() {
    let depthShell = "";
    for (let d = 75; d >= 1; d -= 1.5) {
      const value = Math.round(144 + (75-d)*.40);
      depthShell += face(slab(152,166,17,gray(value,7)), d);
    }
    const rings = [57,52,47,42].map(r=>rim(r,"none","#383a32",1)).join("");
    const topFacet = '<path d="M-51.3-94.9 10.9-130.1 113.5-94.7Q120-92.5 123.8-85.8L62-50.8Q57-57.6 51.3-59.5Z" fill="#fff2d7" opacity=".24"/>' +
      '<path d="M3.4-109.5 8.4-112.4 75.6-89.3 70.6-86.4Z" fill="#646458" opacity=".65"/>';
    return depthShell + topFacet + face(slab(152,166,17,"#ddd8c6","#eee7d6") +
      slab(139,153,13,"#aaa899","#b5b2a1") + rim(64,"#413f33","#737268",1.6) +
      rim(59,"#22271f") + rings + corners(53,60,"#56584c") +
      '<path d="M-58-78H59" stroke="#f4eee0" stroke-width="1.7"/>') +
      '<g transform="matrix(.83 -.47 0 .93 66 20)"><rect x="26" y="26" width="24" height="9" rx="4.5" fill="#515448"/>' +
      '<rect x="29" y="29" width="18" height="3" rx="1.5" fill="#272b22"/><circle cx="60" cy="30.5" r="2.1" fill="#ab4d2a"/></g>';
  }

  function positions(percent) {
    const t = percent / 100, x = 299 + 57*t, y = 167 - 19*t;
    return { cabinet:[x,y], driver:[x-6-98*t,y+4+52*t], grille:[x-15-213*t,y+8+98*t] };
  }
  const at = (position) => 'translate('+position[0].toFixed(1)+' '+position[1].toFixed(1)+')';
  const art = {grille:grille(),driver:driver(),cabinet:cabinet()};
  const callouts = {grille:[-38,50,-54,22],driver:[-8,48,-5,37],cabinet:[68,9,34,16]};
  function partDrawing(id,index,position) {
    const [x,y,dx,dy] = callouts[id];
    return '<g class="str-part" data-piece="'+id+'" transform="'+at(position)+'">'+art[id] +
      '<g class="str-tag"><path d="M'+x+' '+y+'l'+dx+' '+dy+'" fill="none"/><circle cx="'+(x+dx)+'" cy="'+(y+dy)+'" r="8.6"/>' +
      '<text x="'+(x+dx)+'" y="'+(y+dy+3)+'">'+(index+1)+'</text></g></g>';
  }
  function drawing() {
    const initial = positions(84);
    return '<svg class="str-drawing" viewBox="38 12 466 344" aria-hidden="true" focusable="false">' +
      '<g class="str-floor" fill="none" stroke="#646254"><path d="M58 285 260 355 500 221M85 267 309 344M128 243 353 320M171 220 399 296M213 196 444 271M260 183 490 249M102 300 344 164M157 320 404 181M211 340 457 202"/></g>' +
      '<ellipse cx="286" cy="284" rx="111" ry="13" transform="rotate(-15 286 284)" fill="#080a07" opacity=".22"/>' +
      '<g stroke="#aa976e" opacity=".45" stroke-width=".8" stroke-dasharray="4 5"><path d="M48 292 476 94M109 337 482 161"/></g>' +
      parts.map((p,i)=>partDrawing(p.id,i,initial[p.id])).reverse().join("")+'</svg>';
  }
  const active = parts[1];
  const selector = parts.map((p,i)=>'<button type="button" data-select="'+p.id+'" aria-pressed="'+(p===active)+'"><small>0'+(i+1)+'</small>'+p.name+'</button>').join("");
  const registry = window.uiSpecimens ||= {};
  registry.strata = {
    title: "Speaker assembly",
    prompt: "Build a spatial parts inspector for [product]. Draw an orthographic exploded assembly on a charcoal drafting field. Carry one oblique axis through every part so they nest correctly when assembled. Differentiate perforated metal, paper and composite with fine geometry, warm bone surfaces and a burnt-orange focal element. Link the numbered part list to markers on the drawing. Scrub separation with a keyboard-accessible slider. Stack the controls below the object on phones.",
    html: '<div class="str-app" data-active="driver"><div class="str-scene"><header><h2>Mono speaker</h2><span>Exploded view</span></header>' + drawing() +
      '</div><div class="str-controls"><h3>Components</h3><div class="str-parts" role="group" aria-label="Speaker components">'+selector+'</div>' +
      '<div class="str-info" aria-live="polite"><strong>'+active.material+'</strong><p>'+active.detail+'</p></div>' +
      '<label class="str-range"><span>Separation <output>84%</output></span><input type="range" min="0" max="100" value="84" aria-label="Part separation"></label></div></div>',
    mount(host) {
      const app = host.querySelector(".str-app"), range = app.querySelector("input"), out = app.querySelector("output");
      const artwork = [...app.querySelectorAll("[data-piece]")];
      const controls = [...app.querySelectorAll("[data-select]")];
      function separate() {
        const value = Number(range.value), next = positions(value);
        for (const piece of artwork) piece.setAttribute("transform", at(next[piece.dataset.piece]));
        out.textContent = value+"%";
      }
      function select(id) {
        const part = parts.find(part=>part.id===id);
        app.dataset.active = id;
        controls.forEach(button=>button.setAttribute("aria-pressed",String(button.dataset.select===id)));
        app.querySelector(".str-info strong").textContent = part.material;
        app.querySelector(".str-info p").textContent = part.detail;
        if (id!=="grille" && Number(range.value)<20) { range.value=84; separate(); }
      }
      for (const button of controls) button.addEventListener("click",()=>select(button.dataset.select));
      for (const piece of artwork) piece.addEventListener("click",()=>select(piece.dataset.piece));
      range.addEventListener("input",separate);
    }
  };
})();
