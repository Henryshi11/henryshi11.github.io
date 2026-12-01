(() => {
  "use strict";
  const image = name => "./assets/prompts/"+name+".webp";
  const sceneBrief = "An adult woman with a black bob pauses at her open apartment door, holding a closed, rain-wet umbrella point down. Frame her in profile from head to knees. The wet street catches the evening light. No captions or lettering.";
  const studies = [
    {id:"tidal-shelf", group:"scenes", title:"Tidal Shelf", image:image("tidal-shelf"), alt:"Turquoise shallows and a pale sandbar bordering an indigo channel.", run:"./assets/prompts/tidal-shelf.html", prompt:"Build a full-viewport animated aerial view of a sunlit tidal shelf. Shape a crescent of pale sand, clear turquoise shallows and a deep indigo channel. Let refraction drift across the seabed and fine white foam trace the slowly advancing tide. Keep the frame quiet and text-free, and hold a still frame for reduced motion."},
    {id:"lotus-light", group:"scenes", title:"Lotus Light", image:"./assets/work/livingpond.jpg", alt:"Koi under floating lotus leaves in rippling sunlight.", run:"#project/livingpond", prompt:"Create an overhead pond scene. Let warm sand show through clear jade water. Group broad lotus leaves near the edges. Keep the centre open for a few orange and white koi. Sunlight should break into moving patterns on the bottom. Use slow movement, gentle ripples and a fixed camera."},
    {id:"rain-gouache", group:"comics", title:"Limited-palette gouache", image:image("rain-gouache"), alt:"A woman with a wet umbrella, painted in burnt sienna and teal.", prompt:sceneBrief+" Matte gouache, burnt sienna and deep teal, amber streetlight, broad shapes and dry-brush texture."},
    {id:"rain-screentone", group:"comics", title:"Ink & screentone", image:image("rain-screentone"), alt:"The same rainlit doorway drawn with black ink and halftone dots.", prompt:sceneBrief+" Black ink on white paper, halftone screentones, controlled hatching and generous white space."},
    {id:"rain-webtoon", group:"comics", title:"Colour webtoon", image:image("rain-webtoon"), alt:"The same figure in a cinnamon coat with cel-shaded lavender reflections.", prompt:sceneBrief+" Colour webtoon, clean variable-width ink lines, cel shading, a cinnamon coat, dusky lavender and coral reflections."}
  ];
  for(const [id,title] of [["pocket-aquarium","Pocket Aquarium"],["chalkboard-runner","Chalkboard Runner"]]){
    const project=window.portfolioCatalog.projects.find(p=>p.id===id);
    studies.push({id:"brief-"+id,group:"interactive",title,image:project.image,alt:project.summary,run:"#project/"+id,prompt:project.sample});
  }
  const groups=[["scenes","Scenes"],["comics","Comic Styles"],["interactive","Interactive"]];
  function render(host, group, escape) {
    const current=groups.some(([key])=>key===group)?group:"scenes";
    const tabs=groups.map(([key,label])=>'<a href="#prompts/'+key+'" '+(key===current?'aria-current="page"':'')+'>'+label+'</a>').join("");
    const list=studies.filter(s=>s.group===current);
    host.innerHTML='<nav class="study-tabs" aria-label="Prompt collections">'+tabs+'<a href="./resources/prompts/">Practical prompts</a></nav><div class="study-wall '+current+'">'+list.map(s=>
      '<button class="study" data-study="'+s.id+'"><span class="mat"><img src="'+s.image+'" alt="'+escape(s.alt)+'"></span><span class="study-name">'+escape(s.title)+' <span aria-hidden="true">↗</span></span></button>').join("")+'</div>';
    host.querySelectorAll("[data-study]").forEach(b=>b.addEventListener("click",()=>openStudy(list.find(s=>s.id===b.dataset.study),b,escape)));
  }
  function openStudy(study,button,escape){
    const dialog=document.createElement("dialog");
    dialog.className="study-view "+study.group;
    dialog.setAttribute("aria-labelledby","study-heading");
    dialog.innerHTML='<button class="close" aria-label="Close preview">×</button><div class="study-preview"><img src="'+study.image+'" alt="'+escape(study.alt)+'"></div><div class="study-copy"><h2 id="study-heading">'+escape(study.title)+'</h2><p class="prompt-text">'+escape(study.prompt)+'</p><div class="actions"><button class="action copy-prompt">Copy prompt</button>'+(study.run?'<a class="text-link" href="'+study.run+'">Open scene ↗</a>':'')+'</div><span class="copy-status" role="status"></span></div>';
    function close(){dialog.close();}
    dialog.querySelector(".close").onclick=close;
    if(study.run)dialog.querySelector("a").addEventListener("click",close);
    dialog.addEventListener("click",e=>{if(e.target===dialog)close();});
    dialog.addEventListener("close",()=>{dialog.remove();if(button.isConnected)button.focus();},{once:true});
    dialog.querySelector(".copy-prompt").onclick=async()=>{
      const field=dialog.querySelector(".prompt-text"),status=dialog.querySelector(".copy-status");
      try{await navigator.clipboard.writeText(study.prompt);status.textContent="Copied.";}
      catch{const range=document.createRange();range.selectNodeContents(field);const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range);status.textContent="Prompt selected. Use your device’s copy command.";}
    };
    document.body.append(dialog);dialog.showModal();
  }
  window.promptGallery={render};
})();
