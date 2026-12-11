import { buildReply, detectLanguage, examplePrompts, pick, topicFor } from './dialogue.js?v=mix1';
import { createStudio } from './matinee.js';

const copy = {
  zh: {
    skip:'跳到输入框', workspace:'对话实验室', newChat:'新对话', modeLabel:'切换模型', sideFoot:'免费使用 · 无需登录',
    chat:'对话', image:'生成蛙图', language:'回复语言', auto:'自动', openMenu:'打开侧栏', closeMenu:'关闭侧栏', tools:'对话工具', history:'本页对话', emptyHistory:'发送第一条消息后，这里会显示对话。',
    examples:'试试这些开场', messages:'对话记录', promptLabel:'输入提示词', keyHint:'Enter 发送', send:'发送', stop:'停止', close:'关闭',
    disclaimer:'娱乐模拟 · 浏览器本地运行 · 无需登录', chatPlaceholder:'问奶蛙任何事…', imagePlaceholder:'描述你的理想画面…',
    chatHero:['奶蛙开麦了','你出题，奶蛙接梗。聊完还能做成三格漫画。'],
    imageHero:['奶蛙画廊','说个场景，奶蛙从收藏里挑一张图配上梗。'],
    strip:'做成漫画', studio:'奶蛙漫画社', shelf:'挑一篇三格漫画，改个结局', lineOne:'你的台词', lineTwo:'奶蛙的回答', local:'只在你的浏览器里制作。', trim:'长对话已节选，原聊天不变。',
    imageMode:'Frog Image', replyName:'MilkFrog AI', retry:'重试', share:'分享', download:'保存大图', done:'蛙考完成', preview:'已停止', ready:'蛙图已选好',
    thinking:['正在分析问题…','发现重大逻辑漏洞，继续蛙考…','正在复核结论…'], imageThinking:['正在读取画面描述…','正在挑奶蛙梗图…','正在配梗…'],
    shareTitle:'分享这一轮', shareIntro:'复制对话文字，或保存一张带提问和回答的 PNG 分享卡。', shareTextLabel:'可分享的对话文字', copyText:'复制文字', saveCard:'保存 PNG', deviceShare:'系统分享', copied:'已复制对话', selectText:'文字已选中，可手动复制。', saving:'已发起 PNG 下载', exportError:'图片导出失败，可以复制文字。',
    exportNote:'MilkFrog AI · 娱乐模拟',
    imageSaved:'已发起大图下载',
    imageExamples:[['orbit','一座星际文明'],['case','一张专业证件照'],['image','一幅雨夜电影海报'],['bowl','奶蛙版《最后的晚餐》']]
  },
  en: {
    skip:'Skip to message', workspace:'Conversation lab', newChat:'New chat', modeLabel:'Switch model', sideFoot:'Free to use · No login',
    chat:'Chat', image:'Create frog image', language:'Reply language', auto:'Auto', openMenu:'Open sidebar', closeMenu:'Close sidebar', tools:'Chat tools', history:'Chats in this tab', emptyHistory:'A chat appears here after its first message.',
    examples:'Try a prompt', messages:'Conversation', promptLabel:'Enter a prompt', keyHint:'Enter to send', send:'Send', stop:'Stop', close:'Close',
    disclaimer:'Entertainment simulation · Runs in your browser · No login', chatPlaceholder:'Ask MilkFrog anything…', imagePlaceholder:'Describe the image you want…',
    chatHero:['The frog is in.','Ask a question. Get a punchline. Turn the chat into a comic.'],
    imageHero:['Frog gallery','Name a scene for a captioned pick from the Naiwa collection.'],
    strip:'Make comic', studio:'Comic studio', shelf:'Pick a comic. Rewrite the ending.', lineOne:'Your line', lineTwo:'MilkFrog’s reply', local:'Made locally in this browser.', trim:'Long lines are excerpted. Your chat stays intact.',
    imageMode:'Frog Image', replyName:'MilkFrog AI', retry:'Retry', share:'Share', download:'Save full image', done:'Deep Frog Thinking complete', preview:'Stopped', ready:'Meme selected',
    thinking:['Analyzing the question…','Critical logic error. Thinking continues…','Checking the conclusion…'], imageThinking:['Reading the image prompt…','Picking a Naiwa image…','Writing a meme caption…'],
    shareTitle:'Share this exchange', shareIntro:'Copy the conversation or save the prompt and reply together as a PNG card.', shareTextLabel:'Shareable conversation text', copyText:'Copy text', saveCard:'Save PNG', deviceShare:'Device share', copied:'Conversation copied', selectText:'Text selected. You can copy it manually.', saving:'PNG download started', exportError:'Image export failed. You can still copy the text.',
    exportNote:'MilkFrog AI · Entertainment simulation',
    imageSaved:'Full image download started',
    imageExamples:[['orbit','An interstellar civilization'],['case','A professional headshot'],['image','A movie poster in the rain'],['bowl','The Last Supper, but it’s Naiwa']]
  }
};

const modes = {
  instant:{ name:'Frog-1 Instant', icon:'bolt', zh:'直接回答', en:'Immediate reply' },
  thinking:{ name:'Frog-1 Thinking', icon:'spark', zh:'深度蛙考 · 5–15 秒', en:'Deep · 5–15 s', min:5200, normal:7500, max:14500, pulse:250 },
  ultra:{ name:'Frog-1 Ultra', icon:'orbit', zh:'长时蛙考 · 30–60 秒', en:'Extended · 30–60 s', min:30000, normal:35000, max:59000, pulse:330 }
};

// Existing Naiwa fan images from Naiwa Hub. Keep the source URLs with the bundled media.
const memeGallery = [
  { id:'starry', source:'dot-naiwa-0354', title:{zh:'星月奶蛙夜',en:'The Starry Naiwa Night'}, theme:'space', keys:/星月|星夜|梵高|星际|宇宙|太空|星空|银河|starry|van gogh|interstellar|galaxy|universe|outer space/iu },
  { id:'globe', source:'dot-naiwa-0550', title:{zh:'手指碰到星空',en:'Touching the Stars'}, theme:'space', keys:/星空|星际|宇宙|太空|航天|宇航员|星球|地球仪|天文|astronaut|astronomy|interstellar|planet|cosmos|space/iu },
  { id:'wave', source:'dot-naiwa-0351', title:{zh:'神奈川冲浪奶蛙',en:'The Great Wave of Naiwa'}, theme:'travel', keys:/神奈川|海浪|海边|海啸|冲浪|海洋|出海|大海|沙滩|wave|surf|ocean|beach|tsunami/iu },
  { id:'supper', source:'dot-naiwa-0357', title:{zh:'最后的晚餐奶蛙',en:'The Last Naiwa Supper'}, theme:'food', keys:/最后的晚餐|下饭|晚餐|宴会|菜单|聚餐|做饭|美食|火锅|意大利面|混凝土|餐厅|supper|dinner|banquet|cooking|restaurant|pasta/iu },
  { id:'scream', source:'community-naiwa-c27421f2e090', title:{zh:'奶蛙版《呐喊》',en:'Naiwa’s The Scream'}, theme:'reaction', keys:/呐喊|尖叫|震惊|离谱|破防|恐怖|惊悚|吓|崩溃|加班|the scream|scream|shocked|horror|panic|meltdown/iu },
  { id:'mona', source:'community-naiwa-28949b3cf7a7', title:{zh:'《蒙娜丽莎》里的奶蛙',en:'Naiwa as the Mona Lisa'}, theme:'portrait', keys:/蒙娜丽莎|达芬奇|达·芬奇|微笑|油画|古典|肖像|文艺复兴|mona lisa|da vinci|renaissance|oil painting|portrait/iu },
  { id:'suit', source:'ghn-nailongnaiwa-c8cb24d085d9', title:{zh:'西装奶蛙',en:'Naiwa in a Suit'}, theme:'work', keys:/西装|证件照|商务|面试|上班|加班|打工|开会|老板|班味|简历|headshot|linkedin|suit|business|office|meeting|job interview/iu },
  { id:'rain', source:'dot-naiwa-0369', title:{zh:'雨街里的奶蛙',en:'Naiwa on a Rainy Street'}, theme:'rain', keys:/电影|海报|雨夜|巴黎|街道|下雨|雨天|雨街|小雨|rain|poster|movie|film noir|paris|street/iu },
  { id:'umbrella', source:'dot-naiwa-0603', title:{zh:'雨伞下的奶蛙',en:'Naiwa Under an Umbrella'}, theme:'rain', keys:/雨伞|雨夜|下雨|雨天|大雨|emo|忧郁|电影|海报|umbrella|rain|rainy|poster|sad/iu },
  { id:'laugh', source:'dot-naiwa-0032', title:{zh:'经典奶蛙捧腹大笑',en:'Classic Belly-Laugh Naiwa'}, theme:'reaction', keys:/捧腹|哈哈|大笑|搞笑|绷不住|名场面|抽象|laugh|funny|reaction|hahaha/iu },
  { id:'selfie', source:'dot-naiwa-0016', title:{zh:'对镜自拍的奶蛙',en:'Naiwa’s Mirror Selfie'}, theme:'portrait', keys:/自拍|拍照|头像|证件照|镜子|朋友圈|相机|selfie|headshot|mirror|profile picture|camera/iu },
  { id:'study', source:'dot-naiwa-0548', title:{zh:'读到这一页的奶蛙',en:'Naiwa Reads On'}, theme:'school', keys:/读书|阅读|学习|作业|学校|上课|考试|大学|论文|图书馆|book|read|study|homework|school|library|exam/iu },
  { id:'philosophy', source:'dot-naiwa-0381', title:{zh:'《苏格拉底之死》奶蛙版',en:'The Death of Socrates, Naiwa Edition'}, theme:'school', keys:/苏格拉底|哲学|论文|古希腊|学术|辩论|人生意义|socrates|philosoph|ancient greece|academic|debate|thesis/iu }
];

const memeCaptions = {
  zh: {
    space:[['领域展开','领域展开开得太远，地球收到了漫游账单。'],['硬控','这片星空把飞船硬控了三十秒，导航员还以为是红灯。'],['显眼包','银河系唯一一个会主动开闪光灯的显眼包。']],
    travel:[['特种兵式旅游','一分钟打卡富士山，回程由浪花直接送到家。'],['city 不 city','浪都快拍到脸上了，他还在问这地方 city 不 city。'],['硬控','海浪把整个行程硬控了十秒，旁边的蛙以为自己在拍慢动作。']],
    food:[['电子榨菜','一桌人都坐齐了，只有负责选下饭视频的搭子还没决定。'],['九转大肠','评委吃完九转大肠，把所有人都请来参加复盘。'],['饭搭子','饭搭子说各付各的，结果十三只蛙共用一张优惠券。']],
    reaction:[['显眼包','群里说低调一点，显眼包把这张设成了会议背景。'],['质疑、理解、成为','质疑奶蛙，理解奶蛙，看到排班表以后成为奶蛙。'],['水灵灵地','就这么水灵灵地把自己的笑声发进了工作群。']],
    portrait:[['凡尔赛文学','只是随手一拍，摄影师刚好叫达·芬奇。'],['多巴胺穿搭','朋友：今天走低调路线。奶蛙：多巴胺浓度已拉满。'],['显眼包','明明是集体照，显眼包却提前把相框也带来了。']],
    work:[['班味','人还没开口，班味已经帮它打完卡了。'],['打工人','打工人穿上西装以后，周一终于把它当成了竞争对手。'],['内卷','公司要求证件照体现加班经验，于是他直接站到了周日晚上。']],
    rain:[['city 不 city','一场雨把街景拍成了电影，奶蛙只关心今天还 city 不 city。'],['班味','本来想拍雨夜电影海报，结果镜头里全是下班的人。'],['搭子','雨夜散步搭子带了把伞，奶蛙带了两份加班通知。']],
    school:[['内卷','别人交一页读书笔记，奶蛙交了一本书的出版计划。'],['质疑、理解、成为','质疑导师，理解导师，最后成了第一个催作业的人。'],['硬控','老师一句“这页要考”，把全班硬控到下课。']]
  },
  en: {
    space:[['Only in Ohio','Mission control traced the signal to Ohio. The moon says that sounds right.'],['6-7','The telescope is pointed exactly 6–7 degrees to the left of whatever that was.'],['aura points','Naiwa has gained enough aura points to become a navigation star.']],
    travel:[['Only in Ohio','The travel brochure says beachfront. The small print says Only in Ohio.'],['This Is Fine','The tour guide labeled the wave This Is Fine and went back to checking tickets.']],
    food:[['Fanum Tax','The frog who called this a potluck was the first to collect Fanum Tax.'],['Let him cook','They said let him cook. Nobody mentioned there would be twelve guests.']],
    reaction:[['This Is Fine','The group chat filed the picture under This Is Fine, then turned off notifications.'],['aura points','Lost 400 aura points trying to look normal in the group photo.']],
    portrait:[['aura points','The photographer said “just act natural,” so Naiwa spent 900 aura points posing.'],['Is this a pigeon?','The gallery’s facial recognition software has asked whether this is a pigeon.']],
    work:[['aura points','The tie gives you 400 aura. Hitting Reply All costs 401.'],['This Is Fine','The office is on fire, but the headshot is approved. This Is Fine.']],
    rain:[['Only in Ohio','This was supposed to be a rain scene. The forecast says it’s now legally Ohio.'],['Press F','Press F for the umbrella that was left in the meeting room.']],
    school:[['Nah, I’d win','The final exam has been answered with “nah, I’d win.”'],['6-7','The study guide said to read chapters 6–7. Naiwa took it as a personal mission.']]
  }
};

const imageTopicMap = { space:['space','science'], travel:['travel','sports'], food:['food'], reaction:['social','games','animals'], portrait:['social','image'], work:['work','money','tech'], rain:['travel'], school:['school','science'] };

function chooseMeme(turn) {
  const prompt = turn.prompt.normalize('NFKC');
  const topics = topicFor(turn.lang,prompt).map(([key]) => key);
  const choices = memeGallery.filter(entry => entry.id !== turn.lastMeme).map(entry => {
    const titleMatch = Object.values(entry.title).some(title => prompt.toLowerCase().includes(title.toLowerCase()));
    const score = (titleMatch ? 12 : 0) + (entry.keys.test(prompt) ? 5 : 0) + imageTopicMap[entry.theme].filter(topic => topics.includes(topic)).length;
    return {entry,score};
  });
  const best = Math.max(...choices.map(({score}) => score));
  const {entry} = pick(choices.filter(({score}) => score === best));
  const bank = memeCaptions[turn.lang][entry.theme];
  const mentioned = bank.filter(([meme]) => prompt.toLowerCase().includes(meme.toLowerCase()));
  const captions = mentioned.length ? mentioned : bank;
  return {entry, caption:pick(captions)[1]};
}


function makeShareCard(turn) {
  const canvas = document.createElement('canvas');
  canvas.width = 900;
  const ctx = canvas.getContext('2d');
  const textFont = '25px Segoe UI, Microsoft YaHei UI, PingFang SC, sans-serif';
  const promptFont = '600 28px Segoe UI, Microsoft YaHei UI, PingFang SC, sans-serif';
  function wrap(value, font) {
    ctx.font = font;
    const segmenter = typeof Intl.Segmenter === 'function' ? new Intl.Segmenter(turn.lang,{granularity:'grapheme'}) : null;
    return value.split('\n').flatMap(paragraph => {
      const units = paragraph.match(/[^\s\p{Script=Han}]+|\p{Script=Han}|\s+/gu) || [];
      const lines = [];
      let line = '';
      function append(unit) {
        if (line && ctx.measureText(line+unit).width > 747) { lines.push(line.trimEnd()); line = ''; }
        line += line ? unit : unit.trimStart();
      }
      units.forEach(unit => {
        if (ctx.measureText(unit).width <= 747) { append(unit); return; }
        const pieces = segmenter ? Array.from(segmenter.segment(unit), part => part.segment) : Array.from(unit);
        pieces.forEach(append);
      });
      return [...lines,line.trimEnd()];
    });
  }
  const prompts = wrap(turn.prompt, promptFont);
  const replies = wrap(turn.visible || (turn.status === 'stopped' ? copy[turn.lang].preview : ''), textFont);
  const laughLines = turn.laughter ? wrap(turn.laughter, textFont) : [];
  const image = turn.media?.image;
  const scale = image?.naturalWidth ? Math.min(768/image.naturalWidth,640/image.naturalHeight) : 0;
  const artWidth = scale ? Math.round(image.naturalWidth*scale) : 0;
  const artHeight = scale ? Math.round(image.naturalHeight*scale) : 0;
  const artName = artHeight ? wrap(turn.media.title,textFont) : [];
  canvas.height = 195 + prompts.length*40 + replies.length*37 + laughLines.length*37 + artHeight + artName.length*29 + (artHeight ? 22 : 0);
  const backdrop = ctx.createLinearGradient(0,0,900,canvas.height);
  backdrop.addColorStop(0,'#27203c');
  backdrop.addColorStop(1,'#12111d');
  ctx.fillStyle = backdrop;
  ctx.fillRect(0,0,900,canvas.height);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#614a7e';
  ctx.beginPath();
  ctx.roundRect(25,25,850,canvas.height-50,24);
  ctx.stroke();
  ctx.fillStyle = '#d9bfff';
  ctx.font = 'bold 32px Segoe UI, sans-serif';
  ctx.fillText('MilkFrog AI',66,84);
  ctx.fillStyle = '#aa9cba';
  ctx.font = '19px Segoe UI, Microsoft YaHei UI, sans-serif';
  ctx.textAlign = 'right';
  ctx.fillText(turn.view === 'image' ? 'Frog Image' : modes[turn.mode].name,832,82);
  ctx.textAlign = 'left';
  let y = 138;
  function paint(lines, font, color, height) {
    ctx.font = font;
    ctx.fillStyle = color;
    lines.forEach(line => { ctx.fillText(line,66,y); y += height; });
  }
  paint(prompts,promptFont,'#fcf7ff',40);
  y += 12;
  paint(laughLines,textFont,'#d2b5f4',37);
  paint(replies,textFont,'#eee7f6',37);
  if (artHeight) {
    ctx.drawImage(image,(canvas.width-artWidth)/2,y-3,artWidth,artHeight);
    y += artHeight + 28;
    paint(artName,'19px Segoe UI, Microsoft YaHei UI, sans-serif','#b1a3bf',29);
  }
  ctx.fillStyle = '#b1a3bf';
  ctx.font = '18px Segoe UI, Microsoft YaHei UI, sans-serif';
  ctx.fillText(copy[turn.lang].exportNote,66,canvas.height-46);
  return canvas;
}


const icons = {
  strip:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 4v16m0-8h11"/>',
  frog:'<path d="M4.5 10C3 6 5.2 3.8 8 4.4c1.1.2 2.1 1 2.6 2.2a12 12 0 0 1 2.8 0c.5-1.2 1.5-2 2.6-2.2 2.8-.6 5 1.6 3.5 5.6 1.2 1.2 1.9 2.6 1.9 4.4 0 3.5-4.2 5.3-9.4 5.3S2.6 17.9 2.6 14.4c0-1.8.7-3.2 1.9-4.4Z"/><path d="M7.8 9.1h.1m8.2 0h.1m-7.8 5.1c1.8 2 5.4 2 7.2 0"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', bolt:'<path d="m13 2-8 12h6l-1 8 9-12h-6l1-8Z"/>',
  spark:'<path d="M12 2.8 14.4 9.6 21.2 12l-6.8 2.4-2.4 6.8-2.4-6.8L2.8 12l6.8-2.4 2.4-6.8Z"/>',
  orbit:'<circle cx="12" cy="12" r="5.4"/><ellipse cx="12" cy="12" rx="10.5" ry="3.3" transform="rotate(-35 12 12)"/>',
  atom:'<circle cx="12" cy="12" r="1"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(45 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(-45 12 12)"/>',
  bowl:'<path d="M3 12h18a7 7 0 0 1-7 7h-4a7 7 0 0 1-7-7Zm5 8h8M9 4c-2 1 2 2 0 4m6-4c-2 1 2 2 0 4"/>',
  case:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m-13 5a22 22 0 0 0 18 0m-9 1v2"/>',
  chat:'<path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5 8.8 8.8 0 0 1-3.3-.7l-4.2 1.2 1.2-4.2a8.4 8.4 0 0 1-2.2-4.8 8.5 8.5 0 0 1 17 0Z"/>',
  image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.35"/><path d="m21 16-5-5-7 8"/>',
  globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>', close:'<path d="m6 6 12 12M18 6 6 18"/>',
  sidebar:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
  compose:'<path d="M12 5H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2v-6m-9 2 2.8-.5L20 6.3a1.4 1.4 0 0 0-2-2l-7.2 7.2L10 14Z"/>',
  send:'<path d="M12 19V5m-6 6 6-6 6 6"/>', stop:'<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" stroke="none"/>',
  retry:'<path d="M20 12a8 8 0 1 1-2.3-5.7L21 10m0-6v6h-6"/>',
  share:'<path d="M12 16V3m-4 4 4-4 4 4M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/>',
  copy:'<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  download:'<path d="M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4"/>'
};

const $ = id => document.getElementById(id);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];

const avatarSources = {idle:'./cover.webp', thinking:'./media/thinking.webp', laughing:'./media/laughing.webp'};
const fullExtensions = {"starry":"jpg","globe":"webp","wave":"jpg","supper":"jpg","scream":"jpg","mona":"jpg","suit":"jpg","rain":"png","umbrella":"jpg","laugh":"jpg","selfie":"jpg","study":"webp","philosophy":"png"};
const blankChat = () => ({ turns:[], drafts:{chat:'',image:''}, view:'chat' });
const state = { language:'auto', mode:'instant', view:'chat', active:null, shared:null, current:blankChat(), chats:[] };
state.turns = state.current.turns;
state.drafts = state.current.drafts;
const mobileLayout = window.matchMedia('(max-width: 680px)');
const deviceLanguage = /^zh\b/i.test(navigator.language) ? 'zh' : 'en';
const uiLang = () => state.language === 'auto' ? deviceLanguage : state.language;
const t = key => copy[uiLang()][key];
const modelName = turn => turn.view === 'image' ? copy[turn.lang].imageMode : modes[turn.mode].name;

function node(tag, className, label) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (label !== undefined) el.textContent = label;
  return el;
}
function icon(el, name) {
  el.dataset.icon = name;
  el.innerHTML = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
  return el;
}
function labelButton(button, key) {
  button.setAttribute('aria-label', t(key));
  button.title = t(key);
}
function action(key, graphic, onClick) {
  const button = node('button','reply-tool');
  button.type = 'button';
  button.append(icon(node('span'),graphic),node('span',null,t(key)));
  button.addEventListener('click',onClick);
  return button;
}

function setMenu(open, restoreFocus = true) {
  if (!mobileLayout.matches) {
    document.body.classList.toggle('sidebar-collapsed',!open);
    $('menu').setAttribute('aria-expanded',String(open));
    if (restoreFocus) $(open ? 'closeSidebar' : 'menu').focus();
    return;
  }
  document.body.classList.toggle('menu-open',open);
  $('scrim').hidden = !open;
  $('menu').setAttribute('aria-expanded',String(open));
  $('menu').setAttribute('aria-label',t(open ? 'closeMenu' : 'openMenu'));
  document.querySelector('.workspace').inert = open;
  if (open) $('newChat').focus();
  else if (restoreFocus) $('menu').focus();
}

function renderModes() {
  const container = $('modes');
  if (!container.childElementCount) {
    Object.entries(modes).forEach(([key, mode]) => {
      const button = node('button','mode-option');
      button.type = 'button';
      button.dataset.mode = key;
      const labels = node('span');
      labels.append(node('span','mode-name',mode.name),node('span','mode-meta'));
      button.append(icon(node('span','mode-glyph'),mode.icon),labels,node('span','mode-indicator'));
      button.addEventListener('click',() => {
        state.mode = key;
        if (state.view === 'image') setView('chat');
        $('modePicker').hidePopover();
        renderModes();
      });
      container.append(button);
    });
  }
  all('[data-mode]',container).forEach(button => {
    const key = button.dataset.mode;
    button.setAttribute('aria-pressed',String(state.view === 'chat' && state.mode === key));
    button.querySelector('.mode-meta').textContent = modes[key][uiLang()];
  });
  const currentModel = state.view === 'chat' ? modes[state.mode].name : t('imageMode');
  $('headerModelText').textContent = currentModel;
  $('composerModeText').textContent = currentModel;
  for (const id of ['headerMode','composerMode']) $(id).setAttribute('aria-label',`${t('modeLabel')} · ${currentModel}`);
  icon($('composerIcon'),state.view === 'chat' ? modes[state.mode].icon : 'image');
}

function renderLanding() {
  const [title,description] = t(state.view === 'chat' ? 'chatHero' : 'imageHero');
  $('heroTitle').textContent = title;
  $('heroText').textContent = description;
  $('heroPhoto').src = state.view === 'chat' ? './media/starry.webp' : './media/wave.webp';
  studio.refresh();
  const examples = state.view === 'image'
    ? t('imageExamples')
    : examplePrompts(uiLang()).map((prompt, i) => [['chat','spark','case','orbit'][i],prompt]);
  $('examples').replaceChildren(...examples.map(([symbol, prompt]) => {
    const button = node('button','example');
    button.type = 'button';
    button.append(icon(node('span'),symbol),node('span',null,prompt));
    button.addEventListener('click',() => startTurn(prompt));
    return button;
  }));
}

function renderChrome() {
  document.documentElement.lang = uiLang() === 'zh' ? 'zh-CN' : 'en';
  document.title = `MilkFrog AI · ${t('workspace')}`;
  all('[data-i]').forEach(el => { el.textContent = t(el.dataset.i); });
  all('[data-label]').forEach(el => labelButton(el,el.dataset.label));
  all('[data-view]').forEach(el => el.setAttribute('aria-pressed', String(el.dataset.view === state.view)));
  $('prompt').placeholder = t(state.view === 'chat' ? 'chatPlaceholder' : 'imagePlaceholder');
  renderModes();
  renderLanding();
  renderHistory();
  updateControls();
}

function setView(view) {
  if ($('toolPicker').matches(':popover-open')) $('toolPicker').hidePopover();
  if (document.body.classList.contains('menu-open')) setMenu(false);
  if (view === state.view) return;
  state.drafts[state.view] = $('prompt').value;
  state.view = view;
  state.current.view = view;
  $('prompt').value = state.drafts[view];
  renderChrome();
  fitPrompt();
}

function placePicker(picker) {
  const trigger = picker.trigger.getBoundingClientRect();
  const box = picker.getBoundingClientRect();
  const below = trigger.bottom + 8;
  const above = trigger.top - box.height - 8;
  picker.style.left = `${Math.max(8,Math.min(trigger.left,innerWidth - box.width - 8))}px`;
  picker.style.top = `${below + box.height <= innerHeight - 8 ? below : Math.max(8,above)}px`;
}

function togglePicker(picker, trigger) {
  if (picker.matches(':popover-open')) {
    const sameTrigger = picker.trigger === trigger;
    picker.hidePopover();
    if (sameTrigger) return;
  }
  picker.trigger?.setAttribute('aria-expanded','false');
  picker.trigger = trigger;
  picker.showPopover({source:trigger});
  trigger.setAttribute('aria-expanded','true');
  placePicker(picker);
  (picker.querySelector('[aria-pressed="true"]') || picker.querySelector('button')).focus({preventScroll:true});
}

function mountChat() {
  const populated = state.turns.length !== 0;
  const target = $(populated ? 'chatComposer' : 'homeComposer');
  const form = $('form');
  if (form.parentElement !== target) {
    const focused = form.contains(document.activeElement) ? document.activeElement : null;
    target.append(form);
    focused?.focus({preventScroll:true});
  }
  $('landing').hidden = populated;
  $('messages').hidden = !populated;
}

function renderHistory() {
  $('emptyHistory').hidden = state.chats.length !== 0;
  $('historyList').replaceChildren(...state.chats.map(chat => {
    const first = chat.turns[0];
    const title = first.prompt.replace(/\s+/gu,' ');
    const button = node('button','history-item');
    button.type = 'button';
    button.title = title;
    button.append(icon(node('span'),first.view === 'image' ? 'image' : 'chat'),node('span','history-title',title));
    button.setAttribute('aria-current',chat === state.current ? 'true' : 'false');
    button.addEventListener('click',() => openChat(chat));
    return button;
  }));
}

function openChat(chat) {
  if (document.body.classList.contains('menu-open')) setMenu(false);
  if (state.current === chat) return;
  if (state.active) endTurn(true);
  state.current.drafts[state.view] = $('prompt').value;
  state.current = chat;
  state.turns = chat.turns;
  state.drafts = chat.drafts;
  state.view = chat.view;
  state.shared = null;
  $('messages').replaceChildren(...chat.turns.map(turn => turn.container));
  $('prompt').value = chat.drafts[chat.view];
  mountChat();
  renderChrome();
  chat.turns.forEach(renderActions);
  fitPrompt();
  $('scrollArea').scrollTop = $('scrollArea').scrollHeight;
  if (!mobileLayout.matches) $('prompt').focus({preventScroll:true});
}

function fitPrompt() {
  const input = $('prompt');
  input.style.height = 'auto';
  input.style.height = `${Math.min(134,input.scrollHeight)}px`;
  updateControls();
}

function updateControls() {
  const running = Boolean(state.active);
  const send = $('send');
  const sendIcon = running ? 'stop' : 'send';
  send.disabled = !running && !$('prompt').value.trim();
  send.classList.toggle('is-stop',running);
  if (send.dataset.icon !== sendIcon) icon(send,sendIcon);
  labelButton(send,sendIcon);
  all('.reply-tool[data-retry]').forEach(el => { el.disabled = running; });
}

function atBottom() {
  const scroller = $('scrollArea');
  return scroller.scrollHeight - scroller.scrollTop - scroller.clientHeight < 52;
}
function followTail(force = false) {
  if (force) $('scrollArea').scrollTop = $('scrollArea').scrollHeight;
}
function notify(text) {
  if ($('shareDialog').open) {
    $('shareFeedback').hidden = false;
    $('shareFeedback').textContent = text;
    return;
  }
  $('announce').textContent = text;
  $('toast').textContent = text;
  $('toast').hidden = false;
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => { $('toast').hidden = true; },3200);
}

function makeTurn(prompt) {
  const lang = state.language === 'auto' ? detectLanguage(prompt, state.turns.at(-1)?.lang || uiLang()) : state.language;
  const container = node('article','turn');
  container.lang = lang === 'zh' ? 'zh-CN' : 'en';
  const bubble = node('div','user-bubble',prompt);
  bubble.dir = 'auto';
  const reply = node('div','reply');
  const content = node('div','reply-content');
  const head = node('div','reply-head');
  const turn = { prompt,lang,mode:state.mode,view:state.view,container,attempt:0 };
  head.append(node('strong',null,copy[lang].replyName),node('span','reply-model',modelName(turn)));
  content.append(head);
  if (turn.mode !== 'instant') {
    turn.thinking = node('details','thinking');
    turn.summary = node('summary');
    turn.laugh = node('pre');
    turn.thinking.append(turn.summary,turn.laugh);
    content.append(turn.thinking);
  }
  const answer = node('p','answer');
  const art = node('figure','card-art');
  art.hidden = true;
  const actions = node('div','reply-tools');
  content.append(answer,art,actions);
  const avatar = node('img','reply-avatar');
  avatar.alt = '';
  reply.append(avatar,content);
  container.append(bubble,reply);
  Object.assign(turn,{avatar,answer,art,actions});
  return turn;
}

function startTurn(raw) {
  const prompt = raw.trim().slice(0,1000);
  if (!prompt || state.active) return;
  const turn = makeTurn(prompt);
  state.turns.push(turn);
  if (!state.chats.includes(state.current)) {
    state.chats.unshift(state.current);
    renderHistory();
  }
  $('prompt').value = '';
  state.drafts[state.view] = '';
  fitPrompt();
  mountChat();
  $('messages').append(turn.container);
  runTurn(turn);
  followTail(true);
}

function renderActions(turn) {
  const retry = action('retry','retry',() => {
    if (state.active) return;
    turn.attempt += 1;
    runTurn(turn);
    (turn.thinking || turn.answer).scrollIntoView({block:'nearest'});
    $('send').focus({preventScroll:true});
  });
  retry.dataset.retry = '';
  turn.actions.replaceChildren(retry,action('share','share',() => openShare(turn)));
  if (turn.status === 'complete') turn.actions.append(action('strip','strip',() => studio.fromChat(turn)));
  if (turn.media) turn.actions.append(action('download','download',() => {
    downloadLink(turn.media.full, turn.media.filename);
    notify(t('imageSaved'));
  }));
}

function memeFile(entry) {
  const filename = entry.id + "." + fullExtensions[entry.id];
  return {src:"./media/" + entry.id + ".webp", full:"./media/full/" + filename, filename:"milkfrog-" + filename};
}

function prepareMeme(turn) {
  const {entry,caption} = chooseMeme(turn);
  const file = memeFile(entry);
  const image = node('img');
  const title = entry.title[turn.lang];
  image.alt = title;
  image.decoding = 'async';
  image.src = file.src;
  return {...file,entry,image,title,caption};
}

function showMeme(turn, media) {
  turn.lastMeme = media.entry.id;
  turn.media = media;
  turn.art.replaceChildren(media.image,node('figcaption',null,media.title));
  turn.art.hidden = false;
}

function runTurn(turn) {
  const language = copy[turn.lang];
  const isImage = turn.view === 'image';
  const media = isImage ? prepareMeme(turn) : null;
  const response = media ? media.caption : buildReply(turn, state.turns.slice(0, state.turns.indexOf(turn)));
  if (turn.mode === 'instant') {
    if (media) showMeme(turn,media);
    turn.visible = response;
    turn.answer.textContent = response;
    turn.status = 'complete';
    setAvatar(turn.avatar,'idle');
    $('announce').textContent = response;
    renderActions(turn);
    updateControls();
    return;
  }
  const plan = modes[turn.mode];
  const began = performance.now();
  const nominal = plan.normal + (Math.random()-.5)*(plan.normal-plan.min)*.9;
  const retryDelay = Math.min(turn.attempt,5) * (turn.mode === 'ultra' ? 4400 : 1300);
  const duration = isImage ? 2100 + Math.random()*380 : Math.min(plan.max,nominal + retryDelay);
  const laughAt = Math.min(2400,duration*.35);
  const glyphs = Array.from(response);
  const laughUnit = turn.lang === 'zh' ? '哈' : 'HA';
  const run = {turn,began,timer:0};
  state.active = run;
  turn.laughter = '';
  turn.visible = '';
  turn.media = null;
  turn.status = 'thinking';
  setAvatar(turn.avatar,'thinking');
  turn.thinking.open = true;
  turn.laugh.hidden = isImage;
  turn.laugh.textContent = '';
  turn.summary.textContent = (isImage ? language.imageThinking : language.thinking)[0];
  turn.answer.textContent = '';
  turn.art.hidden = true;
  turn.art.replaceChildren();
  turn.actions.replaceChildren();
  $('announce').textContent = turn.summary.textContent;
  updateControls();

  function tick() {
    if (state.active !== run) return;
    const closeToBottom = atBottom();
    const elapsed = performance.now() - began;
    const progress = Math.min(1,elapsed/duration);
    if (!isImage && elapsed >= laughAt) setAvatar(turn.avatar,'laughing');
    if (elapsed < duration) {
      const phase = progress < .44 ? 0 : progress < .76 ? 1 : 2;
      turn.summary.textContent = `${(isImage ? language.imageThinking : language.thinking)[phase]} ${Math.floor(elapsed/1000)} s`;
      if (!isImage) {
        const units = 3 + Math.floor(elapsed/plan.pulse)*2;
        const lines = [];
        const width = turn.lang === 'zh' ? 32 : 16;
        for (let left = units; left > 0; left -= width) lines.push(laughUnit.repeat(Math.min(left,width)));
        const laughter = lines.join('\n');
        if (laughter !== turn.laughter) {
          turn.laughter = laughter;
          turn.laugh.textContent = laughter;
        }
      }
    } else {
      if (turn.status === 'thinking') {
        turn.status = 'streaming';
        turn.summary.textContent = `${isImage ? language.ready : language.done} · ${(elapsed/1000).toFixed(1)} s`;
        if (!isImage) {
          turn.laughter += '!';
          turn.laugh.textContent = turn.laughter;
          turn.thinking.open = false;
        } else {
          showMeme(turn,media);
          turn.thinking.open = false;
        }
      }
      const count = Math.min(glyphs.length,Math.floor((elapsed-duration)/(isImage ? 10 : 12))+3);
      turn.visible = glyphs.slice(0,count).join('');
      turn.answer.textContent = turn.visible;
      if (count === glyphs.length) endTurn(false);
    }
    followTail(closeToBottom);
  }
  tick();
  run.timer = setInterval(tick,55);
}

function endTurn(stopped) {
  const run = state.active;
  if (!run) return;
  const {turn} = run;
  const language = copy[turn.lang];
  const closeToBottom = atBottom();
  clearInterval(run.timer);
  state.active = null;
  turn.status = stopped ? 'stopped' : 'complete';
  setAvatar(turn.avatar,'idle');
  if (stopped) {
    const time = (performance.now()-run.began)/1000;
    turn.summary.textContent = `${language.preview} · ${time.toFixed(1)} s`;
    if (turn.view === 'chat') {
      turn.laughter = `${turn.laughter}\n${turn.lang === 'zh' ? '哈。' : 'HA.'}`.trimStart();
      turn.laugh.textContent = turn.laughter;
      turn.thinking.open = true;
    }
  }
  $('announce').textContent = stopped ? language.preview : turn.view === 'chat' ? language.done : language.ready;
  renderActions(turn);
  updateControls();
  followTail(closeToBottom);
}

function setAvatar(img, expression) {
  if (img.dataset.expression === expression) return;
  img.dataset.expression = expression;
  img.src = avatarSources[expression];
}

function shareString(turn) {
  const language = copy[turn.lang];
  return [language.exportNote,modelName(turn),turn.prompt,turn.laughter,turn.visible,turn.media?.title,turn.status === 'stopped' && language.preview].filter(Boolean).join('\n\n');
}

function openShare(turn) {
  state.shared = turn;
  $('shareText').value = shareString(turn);
  $('shareFeedback').hidden = true;
  $('shareFeedback').textContent = '';
  $('nativeShare').hidden = typeof navigator.share !== 'function';
  $('shareDialog').showModal();
}

async function copyShare() {
  const input = $('shareText');
  try {
    await navigator.clipboard.writeText(input.value);
    notify(t('copied'));
    return;
  } catch {
    input.focus();
    input.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { /* Selection remains available. */ }
    notify(t(copied ? 'copied' : 'selectText'));
  }
}

function downloadLink(url, name) {
  const link = node('a');
  link.download = name;
  link.href = url;
  document.body.append(link);
  link.click();
  link.remove();
}
function downloadBlob(blob, name) {
  const url = URL.createObjectURL(blob);
  downloadLink(url, name);
  setTimeout(() => URL.revokeObjectURL(url), 15000);
}

function downloadPng(canvas, name) {
  canvas.toBlob(blob => {
    if (!blob) { notify(t('exportError')); return; }
    downloadBlob(blob,name);
    notify(t('saving'));
  },'image/png');
}

all('[data-icon]').forEach(el => icon(el,el.dataset.icon));
all('[data-view]').forEach(button => button.addEventListener('click',() => setView(button.dataset.view)));
all('[data-close]').forEach(button => button.addEventListener('click',() => button.closest('dialog').close()));
all('dialog').forEach(dialog => dialog.addEventListener('click',event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
}));
$('menu').addEventListener('click',() => setMenu(true));
$('closeSidebar').addEventListener('click',() => setMenu(false));
$('scrim').addEventListener('click',() => setMenu(false));
document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && document.body.classList.contains('menu-open')) setMenu(false);
});
mobileLayout.addEventListener('change',() => {
  document.body.classList.remove('menu-open');
  $('scrim').hidden = true;
  document.querySelector('.workspace').inert = false;
  $('menu').setAttribute('aria-expanded',String(!mobileLayout.matches && !document.body.classList.contains('sidebar-collapsed')));
});
$('newChat').addEventListener('click',() => openChat(blankChat()));
[['headerMode','modePicker'],['composerMode','modePicker'],['toolsButton','toolPicker']].forEach(([id,picker]) => {
  $(id).addEventListener('click',() => togglePicker($(picker),$(id)));
});
[$('modePicker'),$('toolPicker')].forEach(picker => {
  picker.addEventListener('beforetoggle',event => {
    if (event.newState !== 'closed') return;
    picker.trigger?.setAttribute('aria-expanded','false');
    if (picker.contains(document.activeElement)) picker.trigger?.focus({preventScroll:true});
  });
  picker.addEventListener('keydown',event => {
    const buttons = all('button',picker);
    const activeIndex = buttons.indexOf(document.activeElement);
    const next = { ArrowDown:(activeIndex + 1)%buttons.length, ArrowUp:(activeIndex + buttons.length - 1)%buttons.length, Home:0, End:buttons.length - 1 }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    buttons[next].focus({preventScroll:true});
  });
  window.addEventListener('resize',() => { if (picker.matches(':popover-open')) placePicker(picker); });
});
$('language').addEventListener('change',() => {
  state.language = $('language').value;
  renderChrome();
  state.turns.forEach(turn => { if (turn.status === 'complete' || turn.status === 'stopped') renderActions(turn); });
});
$('prompt').addEventListener('input',fitPrompt);
$('prompt').addEventListener('keydown',event => {
  if (event.key === 'Enter' && !event.shiftKey && !event.isComposing && event.keyCode !== 229) {
    event.preventDefault();
    if (!state.active) $('form').requestSubmit();
  }
});
$('form').addEventListener('submit',event => {
  event.preventDefault();
  if (state.active) endTurn(true);
  else startTurn($('prompt').value);
});
$('copyShare').addEventListener('click',copyShare);
$('saveShare').addEventListener('click',async () => {
  const turn = state.shared;
  if (!turn) return;
  try {
    const image = turn.media?.image;
    if (image && (!image.complete || !image.naturalWidth)) await image.decode();
    downloadPng(makeShareCard(turn),'milkfrog-exchange.png');
  } catch {
    notify(t('exportError'));
  }
});
$('nativeShare').addEventListener('click',async () => {
  try { await navigator.share({title:'MilkFrog AI',text:$('shareText').value}); }
  catch (error) { if (error.name !== 'AbortError') await copyShare(); }
});

const studio = createStudio({ $, uiLang, t, gallery:memeGallery, state, chooseMeme, downloadBlob });
$('openStrip').addEventListener('click',() => {
  if (document.body.classList.contains('menu-open')) setMenu(false);
  const latest = state.turns.findLast(turn => turn.status === 'complete');
  if (latest) studio.fromChat(latest);
  else studio.openStory(0);
});
$('menu').setAttribute('aria-expanded',String(!mobileLayout.matches));
mountChat();
renderChrome();
fitPrompt();


setAvatar(document.getElementById('brandPhoto'), 'idle');
document.querySelector('.shell').inert = false;
