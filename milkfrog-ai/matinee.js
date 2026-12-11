// Original starter strips. Every drawing is one of the local Naiwa gallery images.
const stories = [
  {
    en:['Quick sync', ['Can we skip the meeting?', 'I’ve sent a poll.'], ['And the verdict?', 'Everyone voted yes.'], ['Then why are we here?', 'To discuss the results.']],
    zh:['碰个头', ['这会能不开吗？','我发个投票。'],['投完了？','全票同意取消。'],['那现在开的是？','投票结果分析会。']],
    art:['suit','laugh','scream']
  },
  {
    en:['Open book', ['Did you study?', 'I memorized every page number.'], ['Is it an open-book exam?', 'Yes.'], ['So why the long face?', 'It’s an audiobook.']],
    zh:['开卷考', ['复习了吗？','每道题在第几页都背下来了。'],['开卷考？','是啊。'],['那你愁什么？','发的是有声书。']],
    art:['study','mona','rain']
  },
  {
    en:['Out of office', ['You wanted some space?', 'I booked a one-way trip.'], ['How far did you get?', 'The far side of the moon.'], ['No one can reach you now.', 'My boss just liked my photo.']],
    zh:['请假去月球', ['你说想静静？','我买了张单程票。'],['跑哪去了？','月球背面。'],['这下没人找得着了吧？','老板刚给我朋友圈点了个赞。']],
    art:['selfie','starry','globe']
  }
];

const button = (label, run) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = label;
  b.addEventListener('click',run);
  return b;
};

function excerpt(text,max) {
  text = text.replace(/\s+/gu,' ').trim();
  if (text.length <= max) return text;
  return text.slice(0,max - 1).replace(/[\uD800-\uDBFF]$/u, '') + '…';
}

// Leave words intact when possible, even for a mix of Latin and CJK text.
// Measure each row instead of assuming a character count in the output font.
function lines(ctx,text,font,width) {
  ctx.font = font;
  const rows = [];
  let row = '';
  function add(token) {
    if (row && ctx.measureText(row + token).width > width) {
      rows.push(row.trimEnd());
      row = '';
    }
    row += row ? token : token.trimStart();
  }
  for(const word of text.replace(/\s+/gu,' ').match(/[a-zA-Z0-9’']+|./gu) || []) {
    if (ctx.measureText(word).width <= width) add(word);
    else for (const char of word) add(char);
  }
  return [...rows,row.trimEnd()];
}

function draw(canvas, panels, art, lang) {
  const ink = '#14293a', paper = '#fff8e6', gold = '#ffcb51';
  const family = '"Segoe UI", "Microsoft YaHei UI", "PingFang SC", sans-serif';
  const qFont = '600 32px '+family, aFont = 'bold 39px '+family;
  const c = canvas.getContext('2d');
  const frames = panels.map(panel => {
    const q = lines(c,panel.q,qFont,607);
    const a = lines(c,panel.a,aFont,607);
    return { ...panel, q, a, height: Math.max(386, 167+q.length*42+a.length*51) };
  });
  canvas.width = 1080;
  canvas.height = 186 + frames.reduce((total,f)=>total + f.height + 20,0);
  const box = (color,...rect) => { c.fillStyle = color; c.fillRect(...rect); };
  const print = (text,font,color,x,y) => {
    c.font=font; c.fillStyle=color; c.fillText(text,x,y);
  };
  box(paper,0,0,1080,canvas.height);
  box(gold,30,29,1020,79);
  print('MilkFrog', 'italic bold 60px Georgia', ink,46,89);
  print('COMICS    /    '+String(frames.length).padStart(2,'0'), 'bold 28px Consolas, monospace', ink,765,80);
  let y=129;
  const centers = [];
  for (const [index,p] of frames.entries()) {
    const h = p.height, image = art.get(p.id);
    centers.push((y+h/2)/canvas.height);
    box(ink,30,y,1020,h);
    box('#faf1d7',381,y+5,664,h-10);
    // Keep the entire portrait visible in its cell, including tall or wide art.
    const scale = Math.min(341/image.naturalWidth,(h-10)/image.naturalHeight);
    const w = image.naturalWidth*scale, height = image.naturalHeight*scale;
    c.drawImage(image,35+(341-w)/2,y+(h-height)/2,w,height);
    box(gold,44,y+13,54,42);
    print('0'+(index+1),'bold 28px Consolas, monospace',ink,53,y+44);
    let lineY = y + (h - p.q.length*42 - p.a.length*51 - 70)/2;
    print(lang==='zh'?'你':'YOU','bold 23px '+family,'#5c6570',408,lineY);
    lineY += 42;
    for(const line of p.q) {print(line,qFont,'#495460',408,lineY); lineY+=42;}
    lineY+=10;
    print(lang==='zh'?'奶蛙':'MILKFROG','bold 23px '+family,'#975209',408,lineY);
    lineY+=47;
    for(const line of p.a) {print(line,aFont,ink,408,lineY); lineY+=51;}
    y+=h+20;
  }
  print('MILKFROG AI     /     NAIWA HUB ART','bold 22px Consolas, monospace',ink,32,y+23);
  return centers;
}

export function createStudio({$, uiLang, t, gallery, state, chooseMeme, downloadBlob}) {
  const dialog = $('stripDialog'), canvas = $('stripProof'), save = $('stripSave');
  const proof = canvas.parentElement;
  const art = new Map();
  let source = [], index = 0, count = 1, render = 0, centers = [];
  const panels = () => source.slice(-count);
  function centerPanel() {
    if (centers[index]) proof.scrollTop = canvas.offsetTop + centers[index]*canvas.clientHeight - proof.clientHeight/2;
  }
  function asset(id) {
    if (!art.has(id)) {
      const image = new Image();
      image.src = './media/'+id+'.webp';
      art.set(id,image);
    }
    return art.get(id);
  }
  async function repaint() {
    const token = ++render, selected = panels();
    save.disabled = true;
    $('stripNote').textContent = t('local');
    try {
      await Promise.all(selected.map(p=>asset(p.id).decode()));
      if (token !== render || !dialog.open) return;
      centers = draw(canvas,selected,art,uiLang());
      if (proof.hasAttribute('data-loading')) {
        proof.removeAttribute('data-loading');
        proof.scrollTop = 0;
      } else centerPanel();
      canvas.setAttribute('aria-label',selected.map(p=>p.q+' / '+p.a).join(' · '));
      save.disabled = false;
    } catch {
      if(token===render) {
        proof.removeAttribute('data-loading');
        $('stripNote').textContent = t('exportError');
      }
    }
  }
  function pickPanel(i) {
    index = i;
    const p = panels()[i];
    $('lead').value = p.q;
    $('punch').value = p.a;
    $('trimNotice').hidden = !panels().some(panel=>panel.trimmed);
    centerPanel();
    [...$('panelTabs').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
    [...$('artOptions').children].forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===p.id)));
  }
  function select(n) {
    count = n;
    const zh = uiLang()==='zh';
    [...$('turnCounts').children].forEach((b,j)=>b.setAttribute('aria-pressed',String(n===j+1)));
    $('panelTabs').replaceChildren(...panels().map((_,i)=>
      button(zh?'第 '+(i+1)+' 格':'Panel '+(i+1),()=>pickPanel(i))));
    pickPanel(n-1);
    repaint();
  }
  function open(data, fromChat) {
    source = data;
    const zh = uiLang()==='zh';
    canvas.width=1080;
    canvas.height=fromChat?592:1404;
    proof.dataset.loading=zh?'奶蛙正在排版…':'Laying out your comic…';
    $('turnCounts').replaceChildren(...data.map((_,i)=>button(
      i===0?(zh?'只选本轮':'Just this'):(zh?'最近 '+(i+1)+' 轮':'Last '+(i+1)),
      ()=>select(i+1))));
    $('turnCounts').hidden = !fromChat || data.length<2;
    $('artOptions').replaceChildren(...gallery.map(entry=>{
      const b=button('',()=>{
        panels()[index].id=entry.id;
        pickPanel(index);
        repaint();
      });
      b.dataset.id=entry.id;
      b.title=entry.title[uiLang()];
      const thumb=asset(entry.id);
      thumb.alt=b.title;
      b.append(thumb);
      return b;
    }));
    dialog.showModal();
    dialog.scrollTop=0;
    select(fromChat?1:data.length);
  }
  function fromChat(turn) {
    const recent = state.turns.slice(0,state.turns.indexOf(turn)+1)
      .filter(item=>item.status==='complete').slice(-3);
    open(recent.map(item=>{
      const id = item.media?.entry.id || chooseMeme(item).entry.id;
      return {q:excerpt(item.prompt,140),a:excerpt(item.visible,200),id,
        trimmed:item.prompt.length>140 || item.visible.length>200};
    }),true);
  }
  function openStory(i) {
    const story = stories[i];
    open(story[uiLang()].slice(1).map(([q,a],j)=>({q,a,id:story.art[j]})),false);
  }
  function refresh() {
    $('stripCovers').replaceChildren(...stories.map((story,i)=>{
      const b=button('',()=>openStory(i));
      const im = new Image();
      im.src='./media/'+story.art[0]+'.webp';
      im.alt='';
      const title = document.createElement('strong');
      title.textContent = story[uiLang()][0];
      b.append(im,title);
      return b;
    }));
  }
  for(const [id,field] of [['lead','q'],['punch','a']])
    $(id).addEventListener('input',()=>{
      panels()[index][field]=$(id).value;
      repaint();
    });
  save.addEventListener('click',()=>{
    canvas.toBlob(blob=>{
      if(blob) downloadBlob(blob,'milkfrog-comic.png');
      $('stripNote').textContent=t(blob?'saving':'exportError');
    },'image/png');
  });
  dialog.addEventListener('close',()=>{
    if(dialog.open) return;
    render++;
    source=[];
    centers=[];
    $('lead').value=$('punch').value='';
    canvas.width=1;
    canvas.removeAttribute('aria-label');
  });
  return {refresh,openStory,fromChat};
}
