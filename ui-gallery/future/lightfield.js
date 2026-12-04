(() => {
  const specimens = window.uiSpecimens ||= {};
  const tau = 2 * Math.PI;
  const forms = [
    { id: "fold", name: "Fold", icon: "M2 15C7 15 6 3 12 4s0 17 8 14l3-3" },
    { id: "vortex", name: "Vortex", icon: "M22 9c-2-7-14-6-17 1s4 13 10 9 3-12-3-9c-4 2-1 7 2 4" },
    { id: "knot", name: "Knot", icon: "M12 3c6 0 4 17-2 17s-9-10-5-13 19 5 17 10-12 1-13-7c-.5-4 1-7 3-7Z" }
  ];
  const initialPhase = 120;
  const filamentCount = 62;
  const steps = 80;

  // Project a sheet or a swept tube into the same optical aperture.
  function filamentPoint(form, u, v, phase) {
    let x, y, z;
    if (form === "fold") {
      const t = (u - .5) * 4.6;
      const width = (v * 2 - 1) * (.78 + .22 * Math.cos(t));
      const twist = 1.86 * t + phase * .52;
      x = 1.23 * t + 1.15 * Math.sin(2.22 * t + phase * .22) + width * .35 * Math.sin(twist);
      y = .94 * Math.sin(1.8 * t + phase * .48) + width * .97 * Math.cos(twist);
      z = .8 * Math.cos(2.17 * t) + width * Math.sin(twist);
    } else {
      const t = u * tau, strand = v * tau;
      if (form === "vortex") {
        const twist = strand + 2 * t + phase;
        const ring = 1.38 + .74 * Math.cos(twist) + .19 * Math.sin(3 * t + phase);
        x = ring * Math.cos(t);
        y = ring * Math.sin(t);
        z = .82 * Math.sin(twist) + .28 * Math.cos(2 * t - phase);
      } else {
        const twist = strand + 3 * t - phase;
        const ring = 1.43 + .62 * Math.cos(3 * t) + .32 * Math.cos(twist);
        x = ring * Math.cos(2 * t);
        y = ring * Math.sin(2 * t);
        z = .86 * Math.sin(3 * t) + .34 * Math.sin(twist);
      }
    }
    const turn = (form === "fold" ? .08 : .22) + phase * (form === "fold" ? .1 : .19);
    const tilt = form === "vortex" ? .99 : form === "knot" ? .52 : -.15;
    const a = x * Math.cos(turn) - y * Math.sin(turn);
    const b = x * Math.sin(turn) + y * Math.cos(turn);
    const depth = b * Math.sin(tilt) + z * Math.cos(tilt);
    const perspective = 7.8 / (7.8 - depth);
    return [a * perspective, -(b * Math.cos(tilt) - z * Math.sin(tilt)) * perspective];
  }

  function geometry(form, degrees) {
    const phase = degrees * Math.PI / 180;
    const curves = [];
    let left = Infinity, top = Infinity, right = -Infinity, bottom = -Infinity;
    for (let j = 0; j < filamentCount; j++) {
      const v = j / (form === "fold" ? filamentCount - 1 : filamentCount);
      const curve = [];
      for (let k = 0; k <= steps; k++) {
        const p = filamentPoint(form, k / steps, v, phase);
        left = Math.min(left, p[0]); right = Math.max(right, p[0]);
        top = Math.min(top, p[1]); bottom = Math.max(bottom, p[1]);
        curve.push(p);
      }
      curves.push(curve);
    }
    const width = form === "fold" ? 730 : form === "vortex" ? 555 : 525;
    const sx = Math.min(width / (right - left), 1.65 * 272 / (bottom - top));
    const sy = 272 / (bottom - top);
    const cx = (left + right) / 2, cy = (top + bottom) / 2;
    return curves.map(curve => curve.map(([x,y], i) =>
      (i ? "L" : "M") + (410 + (x - cx) * sx).toFixed(1) + " " + (153 + (y - cy) * sy).toFixed(1)
    ).join(""));
  }

  function pathMarkup(d, j) {
    const rib = j % 9 === 0;
    const brightness = .53 + .4 * Math.pow(Math.sin((j / filamentCount + .13) * Math.PI), 2);
    return '<path d="' + d + '" opacity="' + brightness.toFixed(2) + '" stroke-width="' + (rib ? 1.42 : .84) + '"/>';
  }

  const buttons = forms.map((form, i) => '<button type="button" data-lf-form="' + form.id +
    '" aria-pressed="' + (i === 0) + '"><svg viewBox="0 0 25 23" aria-hidden="true"><path d="' + form.icon +
    '"/></svg>' + form.name + '</button>').join("");
  specimens.lightfield = {
    title: "Interference loom",
    prompt: "Design an interactive light-sculpture instrument for [product]. Give the sculpture most of a deep-black optical aperture. Project dozens of closely spaced filaments into a folded sheet, a vortex or a trefoil; pass a single continuous spectrum across their crossings. Keep a pinned strip below with three contour-shaped preset buttons, a phase dial expressed as a slider, and a degree readout. Recompute geometry on input. Make every control usable on touch and keyboard; keep the sculpture still at rest.",
    html: '<section class="lf-instrument"><header class="lf-heading"><h2>Interference loom</h2>' +
      '<span class="lf-mode" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span></header>' +
      '<div class="lf-aperture"><svg class="lf-sculpture" aria-label="Fold light sculpture" role="img" viewBox="0 0 820 306"><g fill="none" stroke="#fcfdff" stroke-linecap="round" stroke-linejoin="round">' +
      geometry("fold", initialPhase).map(pathMarkup).join("") + '</g></svg><i class="lf-spectrum" aria-hidden="true"></i></div>' +
      '<div class="lf-controls"><div class="lf-forms" role="group" aria-label="Sculpture form">' + buttons + '</div>' +
      '<label class="lf-phase"><span>Phase</span><input type="range" min="0" max="360" step="1" value="' + initialPhase +
      '" aria-label="Phase in degrees"><output>' + initialPhase + '°</output></label></div></section>',
    mount(host) {
      const sculpture = host.querySelector(".lf-sculpture"), paths = [...sculpture.querySelectorAll("path")];
      const range = host.querySelector(".lf-phase input"), output = host.querySelector("output");
      const buttons = [...host.querySelectorAll("[data-lf-form]")];
      let form = "fold", pending = 0;
      function draw() {
        pending = 0;
        geometry(form, Number(range.value)).forEach((d, j) => paths[j].setAttribute("d", d));
      }
      function updatePhase() {
        output.value = range.value + "°";
        if (!pending) pending = requestAnimationFrame(draw);
      }
      range.addEventListener("input", updatePhase);
      for (const button of buttons) button.addEventListener("click", () => {
        form = button.dataset.lfForm;
        for (const option of buttons) option.setAttribute("aria-pressed", String(button === option));
        sculpture.setAttribute("aria-label", button.textContent.trim() + " light sculpture");
        if (pending) cancelAnimationFrame(pending);
        draw();
      });
      return () => cancelAnimationFrame(pending);
    }
  };
})();
