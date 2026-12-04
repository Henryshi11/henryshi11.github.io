(() => {
  const specimens = window.uiSpecimens ||= {};
  const pieces = [
    { name: "Luna moth", latin: "Actias luna", number: "I", order: "Lepidoptera", finish: "Champagne on malachite" },
    { name: "Sacred scarab", latin: "Scarabaeus sacer", number: "II", order: "Coleoptera", finish: "Pale gold on oxblood" }
  ];
  const range = (length, draw) => Array.from({ length }, (_, i) => draw(i)).join("");
  const mirror = (art, x = 240) => art + '<g transform="translate(' + x + ' 0) scale(-1 1)">' + art + '</g>';
  function star(x, y, size) {
    return '<path transform="translate('+ x +' '+ y +') scale('+size+')" d="M0-1 Q.12-.14 1 0 Q.12.14 0 1 Q-.12.14-1 0 Q-.12-.14 0-1Z" fill="currentColor"/>';
  }
  function rings(radius, petals) {
    const ring = range(petals, i => '<ellipse rx="'+ radius +'" ry="'+ (radius * .26).toFixed(1) +'" transform="rotate('+ (180 * i / petals).toFixed(1) +')" />');
    return '<g fill="none" stroke="currentColor" stroke-width=".56">'+ ring +'</g>';
  }
  function frame() {
    const corner = '<path d="M19 58V29Q29 29 29 19H66M23 48V33Q33 32 34 23H48M21 24L25 20M31 40Q37 38 41 30Q42 39 31 40ZM21 55Q26 48 33 48Q30 54 21 55Z"/>';
    const corners = mirror(corner);
    const laurel = '<g stroke-width=".7"><path d="M32 274Q51 269 65 255"/>'+range(6,i=>'<path d="M'+(35+i*4.4)+' '+(273-i*2.3)+'q0-4 3-7q.8 4-3 7m0 0q4 0 7-3q-4-.6-7 3"/>')+'</g>';
    return '<g class="gf-frame" fill="none" stroke="currentColor"><rect x="8" y="8" width="224" height="348" rx="9" stroke-width=".9"/><rect x="12" y="12" width="216" height="340" rx="7" stroke-width=".55"/><g stroke-width=".95">'+ corners +'<g transform="translate(0 364) scale(1 -1)">'+corners+'</g></g>'+mirror(laurel)+'</g>';
  }
  function firmament() {
    const stars = [[40,112,3],[70,92,1.6],[177,86,2.3],[203,117,2.5],[45,232,2.8],[194,223,1.8],[59,251,1.5],[164,245,2],[166,104,1.3],[80,111,1.1]];
    return '<g class="gf-sky" fill="none" stroke="currentColor"><circle cx="120" cy="165" r="77" stroke-width=".5"/><circle cx="120" cy="165" r="71" stroke-width=".55" stroke-dasharray="1.2 4"/>'+range(60,i=>'<path transform="rotate('+ i*6 +' 120 165)" d="M120 86v'+(i%5===0?'7':'2.2')+'" stroke-width=".8"/>')+'</g><g class="gf-stars">'+stars.map(([x,y,s])=>star(x,y,s)).join("")+'</g>';
  }
  function moth() {
    const hind = '<path d="M119 153Q94 143 58 164Q48 185 60 202Q69 217 77 233Q80 248 74 258Q92 254 92 230Q91 214 99 199Q115 186 121 164Z" fill="#6c8063"/><path d="M116 159Q88 170 60 184M118 159Q89 181 68 203M117 162Q89 189 79 215M114 169Q87 197 84 228Q88 241 79 251" fill="none"/><path d="M63 193Q86 187 101 173M69 201Q84 198 94 188" fill="none" opacity=".67"/>';
    const fore = '<path d="M119 153Q94 129 70 115Q42 96 25 78Q25 106 32 125Q36 141 46 152Q49 161 58 164Q72 179 95 172Q111 169 121 158Z" fill="#aeb688"/><path d="M118 154Q65 134 26 81Q41 115 71 139Q51 131 32 121M117 155Q75 149 46 151M116 156Q83 159 63 168M111 153Q62 139 35 128M106 150Q71 132 41 105" fill="none" stroke="#4d5943" stroke-width="1.4"/><path d="M27 86Q34 127 55 153Q65 166 85 169M38 112Q59 139 88 150" fill="none" stroke="#f8e5aa" stroke-width=".8"/><path d="M63 136Q73 126 82 133Q83 144 74 148Q67 146 63 136Z" fill="#414a3c"/><ellipse cx="73" cy="138" rx="4.8" ry="6.3" fill="#d7b773" transform="rotate(-36 73 138)"/><path d="M70 139Q74 139 76 135" fill="none" stroke="#f2e4bb"/>';
    const antenna = '<path d="M119 143Q111 121 98 117" fill="none"/>'+range(7,i=>'<path d="M'+(116-i*2.15)+' '+(135-i*2.55)+'q-4-1-7-5m7 5q-1-4-1-8" fill="none" stroke-width=".7"/>');
    const hatching = '<g fill="none" stroke="#ece1ac" stroke-width=".5" opacity=".87">'+
      range(22,i=>'<path d="M'+(30+i*2.1).toFixed(1)+' '+(93+i*2.45).toFixed(1)+'q1.3 4.4 4.7 8.3"/>')+
      range(17,i=>'<path d="M'+(64+i*1.85).toFixed(1)+' '+(198-i*1.6).toFixed(1)+'q3-1 6.5-4.8"/>')+'</g>';
    return '<g stroke="#e7ce8e" stroke-width="1.1" stroke-linejoin="round">'+mirror(hind)+mirror(fore)+mirror(hatching)+mirror(antenna)+'<path d="M117 140Q121 136 124 141L126 155Q124 176 120 185Q114 168 114 151Z" fill="#cbb782"/><path d="M116 145L123 148M116 150L124 153M116 157L123 160M117 164L121 166M119 172L121 174" fill="none" stroke="#74613c" stroke-width="1.5"/></g>';
  }
  function scarab() {
    const legs = '<g fill="none" stroke="#d0ae6f" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"><path d="M101 149Q90 142 78 138L67 113L62 110L61 104M94 173L74 181L57 159L52 160M96 200L81 214L74 231L65 236"/><path d="M66 114L71 110M72 129L76 124M61 166l4-4M77 225l6-2" stroke-width="1.3"/></g>';
    const shell = '<path d="M118 156Q99 148 92 163Q82 181 91 204Q99 222 119 227Z" fill="#a5854d" stroke="#eed99e" stroke-width="1.4"/>'+range(6,i=>'<path d="M'+(115-i*3.3)+' 158 Q'+(111-i*5)+' 181 '+(118-i*2.1)+' '+(221-i*1.8)+'" fill="none" stroke="#594738" stroke-width="1.2"/>');
    const sun = '<g stroke="#d5b679" fill="none"><circle cx="120" cy="107" r="17"/><circle cx="120" cy="107" r="13" stroke-width=".65"/>'+range(19,i=>'<path transform="rotate('+i*360/19+' 120 107)" d="M120 86v-3" stroke-width=".8"/>')+'</g>';
    return sun+mirror(legs)+mirror(shell)+'<path d="M96 151Q99 139 108 136L111 129L116 130L120 127L124 130L129 129L131 136Q143 138 145 151Q132 162 120 162Q108 160 96 151Z" fill="#c4a162" stroke="#fae7ad" stroke-width="1.3"/><path d="M101 150Q119 155 139 149M108 144Q119 148 131 144" fill="none" stroke="#73573b"/><path d="M119 164v61" stroke="#f2db92" stroke-width="1.4"/>';
  }
  function face(index, reverse) {
    const p = pieces[index];
    const picture = reverse
      ? '<g transform="translate(120 168)">'+rings(68,24)+'<circle r="44" stroke="currentColor" stroke-width=".7" fill="none"/><circle r="24" fill="var(--gf-ground)" stroke="currentColor"/>'+star(0,0,14)+'</g>'
      : firmament() + (index === 0 ? moth() : scarab());
    return '<svg aria-hidden="true" focusable="false" viewBox="0 0 240 364">'+frame()+picture+
      '<g fill="none" stroke="currentColor" stroke-width=".7"><path d="M30 276H102m36 0h72M63 316H107m26 0h44"/></g>'+star(120,276,4)+star(120,316,2.6)+'</svg>'+
      '<span class="gf-topmark"><span>✦</span> NOCTURNE <span>✦</span></span>'+
      '<span class="gf-inscription">'+(reverse ? 'Cabinet seal' : p.latin)+'</span><span class="gf-serial">'+(reverse ? 'NATURAL HISTORY' : p.order.toUpperCase())+' · '+p.number+'</span>';
  }
  function plates(i) {
    return '<span class="gf-facet gf-front">'+face(i,false)+'</span><span class="gf-facet gf-back">'+face(i,true)+'</span>';
  }
  function choices() {
    return pieces.map((p,i)=>'<button type="button" data-gf-piece="'+i+'" aria-pressed="'+(i===0)+'"><span class="gf-number">'+p.number+'</span>'+p.name+'<span class="gf-mark" aria-hidden="true">◆</span></button>').join("");
  }
  specimens.gilded = {
    title: "The Nocturne Folio",
    prompt: "Design [product] as a collector’s cabinet. Set a tall, flippable specimen card on dark velvet beside a two-entry folio index. Draw an original natural-history engraving, fine sunburst ticks, guilloché seal and corner tooling inside a restrained champagne-metal edge. Give the reverse its own die engraving. Let the selected specimen change both faces, and let pointer position move a narrow foil highlight. Support tap and keyboard flips, stack the cabinet on small screens and keep reduced-motion transitions static.",
    html: '<div class="gf-folio" data-piece="0"><div class="gf-display"><button class="gf-card" type="button" aria-label="Flip Luna moth card" aria-pressed="false"><span class="gf-turn">'+plates(0)+'</span></button></div>'+
      '<div class="gf-index"><div class="gf-rule" aria-hidden="true"><span>✦</span></div><h2>The Nocturne<br><em>Folio</em></h2><div class="gf-list" role="group" aria-label="Choose specimen">'+choices()+'</div><div class="gf-tools"><button class="gf-flip" type="button"><span aria-hidden="true">⤾</span> <span data-gf-action>See reverse</span></button><span class="gf-finish">'+pieces[0].finish+'</span></div></div></div>',
    mount(host) {
      const folio = host.querySelector(".gf-folio"), card = folio.querySelector(".gf-card");
      const action = folio.querySelector("[data-gf-action]");
      let selected = 0, reverse = false;
      function flip(to) {
        reverse = to;
        card.dataset.reverse = String(reverse);
        card.setAttribute("aria-pressed",String(reverse));
        action.textContent = reverse ? "See front" : "See reverse";
      }
      folio.addEventListener("click", e => {
        const button = e.target.closest("button");
        if (!button) return;
        if (button.hasAttribute("data-gf-piece")) {
          const next = Number(button.dataset.gfPiece);
          if (selected === next) return;
          selected = next;
          folio.dataset.piece = String(next);
          folio.querySelector(".gf-turn").innerHTML = plates(next);
          folio.querySelector(".gf-finish").textContent = pieces[next].finish;
          folio.querySelectorAll("[data-gf-piece]").forEach(b => b.setAttribute("aria-pressed",String(b===button)));
          card.setAttribute("aria-label","Flip "+pieces[next].name+" card");
          flip(false);
        } else if (button === card || button.matches(".gf-flip")) flip(!reverse);
      });
      const motion = matchMedia("(prefers-reduced-motion: reduce)");
      let rect;
      card.addEventListener("pointerenter",()=>{ rect=card.parentElement.getBoundingClientRect(); });
      card.addEventListener("pointermove", e => {
        if (e.pointerType === "touch" || motion.matches || !rect) return;
        const x = Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));
        const y = Math.max(0,Math.min(1,(e.clientY-rect.top)/rect.height));
        card.style.setProperty("--gf-shine",(23+52*x)+"%");
        card.style.setProperty("--gf-lean",((x-.5)*9)+"deg");
        card.style.setProperty("--gf-nod",((.5-y)*7)+"deg");
      });
      card.addEventListener("pointerleave",()=>{card.removeAttribute("style");rect=null;});
    }
  };
})();
