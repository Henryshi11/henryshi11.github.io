import { extraMemes, freshScenes } from './meme-shelf.js?v=mix1';

function milkFrogQuickReply(prompt, lang, attempt, previousTurn) {
  const text = prompt.trim().normalize('NFKC');
  const zh = lang === 'zh';
  const end = /[?!.。？！\s]+$/u;
  const question = text.replace(end, '');
  if (/^(?:你好(?:呀|啊)?|嗨|哈[啰喽罗]|在吗|hi(?: there)?|hello(?: there)?|hey(?: there)?)(?:[,， ]*(?:奶蛙|milkfrog|frog))?$/iu.test(question))
    return zh ? '在。你问，我听着。' : 'Hi. What’s on your mind?';
  if (/^(?:谢谢(?:你|啦|了)?|多谢|thanks(?: a lot)?|thank you(?: so much)?)$/iu.test(question))
    return zh ? '不客气。' : 'Anytime.';
  if (/^(?:讲(?:一)?个笑话|说(?:一)?个笑话|逗我笑|(?:can you |please )?(?:tell me a joke|make me laugh))$/iu.test(question))
    return zh ? (attempt % 2 ? '我申请了个远程岗位。面试官问我能不能偶尔离开池塘。我说，原来是混合办公。' : '面试官问我最大的缺点。我说，回答太快。他说，我还没问完。') :
      (attempt % 2 ? 'I applied for a remote job. They wanted me out of the pond twice a week. Turns out it was hybrid.' : 'The interviewer asked for my biggest weakness. I said, “I answer too quickly.” He said, “I was going to ask for your biggest strength.”');
  if (/^(?:哈{2,}|笑死(?:我了)?|(?:ha){2,}|lol|lmao)$/iu.test(question))
    return zh ? '你也开了深度思考？' : 'Oh, you have Thinking mode too?';
  if (previousTurn?.visible && /what two ingredients|name two things in your kitchen|冰箱里有哪两样|报两个家里有的食材/iu.test(previousTurn.visible)) {
    const simplePair = /^(?:(?:eggs?|(?:cooked )?rice)(?:\s*(?:and|&|,)\s*)?){2}$|^(?:(?:鸡蛋|米饭|剩饭)(?:和|[、，,])?){2}$/iu;
    if (simplePair.test(question) && /eggs?|鸡蛋/iu.test(question) && /rice|米饭|剩饭/iu.test(question))
      return commonReplies.answer('What can I make with rice and eggs?', lang, attempt);
  }
  if (/^(?:我(?:刚才|刚刚|上(?:一)?句)(?:问|说)(?:的)?(?:是)?(?:了)?什么|what (?:did i (?:just |last )?(?:ask|say)|was my (?:last|previous) question))$/iu.test(question)) {
    if (previousTurn) return zh ? `你刚才问的是「${previousTurn.prompt}」。` : `You asked, “${previousTurn.prompt}”`;
    return zh ? '这是这段对话的第一句。' : 'This is the first question in this chat.';
  }
  if (/^(?:再?短一?点|一句话(?:版|总结|说完)|简短(?:一?点|些)|精简(?:一?点|些)|(?:make (?:it|that) |say (?:it|that) )?shorter(?:,? please)?|in one sentence(?:,? please)?|tl;?dr)$/iu.test(question)) {
    if (!previousTurn?.visible) return zh ? '把想缩短的那句话贴过来。' : 'Which line should I shorten?';
    const first = previousTurn.visible.split(/\n|(?<=[。！？])|(?<=[.!?])\s/u).map(line => line.trim()).find(Boolean);
    return first || null;
  }
  const english = question.match(/^(?:how many (?:times (?:does (?:the letter )?["'“‘]?([a-z])["'”’]? (?:appear|occur) in)|(?:of the letter )?["'“‘]?([a-z])["'”’]?(?:['’]?s)? (?:are (?:there )?)?in)|count (?:the )?["'“‘]?([a-z])["'”’]?(?:['’]?s)? in) (?:the word )?["'“‘]?([a-z]+)["'”’]?$/iu);
  const chinese = question.match(/^["“‘「]?([a-z]+)["”’」]?\s*(?:这个(?:单)?词)?\s*(?:里(?:面)?|中)?\s*(?:一共)?\s*有?\s*(?:几|多少)\s*个\s*(?:字母\s*)?["“‘「]?([a-z])["”’」]?$/iu);
  if (english || chinese) {
    const word = english ? english[4] : chinese[1];
    const letter = english ? english[1] || english[2] || english[3] : chinese[2];
    const places = Array.from(word.toLowerCase(), (c, i) => c === letter.toLowerCase() ? i + 1 : 0).filter(Boolean);
    if (zh) return `${places.length} 个。${places.length ? `「${word}」的第 ${places.join('、')} 位是 ${letter}。` : `「${word}」里没有 ${letter}。`}`;
    if (!places.length) return `0. There is no “${letter}” in “${word}”.`;
    return `${places.length}. In “${word}”, ${places.length === 1 ? 'it’s at position' : 'they’re at positions'} ${places.join(', ')}.`;
  }
  const wash = /洗车(?:店|场)?|\bcar ?wash\b|\bwash my car\b/iu.test(text);
  const walk = /走(?:路|过?去)|步行|\bwalk(?:ing)?\b/iu.test(text);
  const drive = /开车|驾车|\bdriv(?:e|ing)\b/iu.test(text);
  if (wash && walk && drive) {
    if (/取车|提车|车(?:子)?已经在|\bpick(?:ing)? (?:it|my car) up\b|\bcar is already there\b/iu.test(text))
      return zh ? '走过去。车已经在洗车店了，回来那段才需要开。' : 'Walk there. Your car is already at the wash. You get to drive on the way back.';
    if (/问价|询价|打听|\bask (?:about )?(?:the )?price\b|\bget a quote\b/iu.test(text))
      return zh ? '只是问价，走过去就行。报价单用不着四个轮子。' : 'Walk over for a quote. A price check doesn’t need four wheels.';
    return zh ? (attempt % 2 ? '想洗车就开过去，想散步就走过去。这两件事里，只有一件能把车洗干净。' : '开车去。你走过去是到了，车还在家。') :
      (attempt % 2 ? 'Walk if you want a walk. Drive if you want the car washed.' : 'Drive. If you walk, the car is still at home.');
  }
  return null;
}


const commonReplies = (() => {
  'use strict';

  const samples = {
    en: [
      'Is cereal a soup?',
      'Why is rent so high?',
      'Explain quantum mechanics.',
      'Why is it Monday again?'
    ],
    zh: [
      '意大利面能拌混凝土吗？',
      '房租为什么这么贵？',
      '量子力学到底是什么？',
      '怎么又周一了？'
    ]
  };

  const topics = [
    {
      match: text => /催.{0,8}(进度|邮件|回复|对方)|你倒是回个邮件|你到底(看没看|回不回)邮件|politely.{0,24}(hurry|follow up|nudge)|polite.{0,9}(reminder|follow.up)|follow.up email/i.test(text),
      en: [
        '“Could you let me know when I can expect an update? I’ll plan the next step around it. Thanks!”\n\nIf you have a real deadline, give them the day. “ASAP” is a date that appears on nobody’s calendar.',
        '“Hi! Just following up on my last message. Would Thursday work for an update, or is another day more realistic?”\n\nSwap in your actual day. A date gives them something easier to answer than your growing silence.'
      ],
      zh: [
        '可以发：“想跟您确认一下，上封邮件里的事项大概什么时候方便回复？我好安排下一步，谢谢。”\n\n如果真有截止日期，就把日期写进去。“尽快”这一天，日历上找不到。',
        '“您好，跟进一下上次提到的事。您看周四前方便给个进展吗？时间紧的话，也请告诉我一个合适的日期。”\n\n把周四换成你真正在等的那天。蛙替你把三个问号都删了。'
      ]
    },
    {
      match: text => /thank.{0,8}(?:note|you|email).{0,32}interview|interview.{0,18}thank[- ]?you|面试.{0,8}(感谢信|感谢邮件)|(?:感谢信|感谢邮件).{0,6}面试/i.test(text),
      en: [
        '“Hi [name], thank you for talking with me today. I especially enjoyed our discussion about [one detail]. I’d be excited to work on that with the team. Best, [your name]”\n\nFill in the detail only that interviewer would recognise. That one line does most of the work.',
        '“Hi [name], I kept thinking about your question on [specific challenge] after we spoke. Thank you for sharing how the team approaches it. I’d love the chance to work on it with you.”\n\nIf nothing actually kept you thinking, use “I enjoyed hearing about” instead. Interviews already contain enough theatre.'
      ],
      zh: [
        '“您好，感谢您今天抽时间和我交流。聊到[具体问题]时，我尤其感兴趣，也很期待有机会参与团队在这方面的工作。谢谢！”\n\n括号里填一件只有在场的人才知道的小事。这一行比整段“受益匪浅”有用。',
        '“您好，今天听您介绍[团队正在解决的问题]，我对这个岗位有了更具体的认识。感谢您的时间，也期待后续交流。”\n\n具体到对方能记起那段谈话，就可以收笔了。'
      ]
    },
    {
      match: text => /^(?:please |can you |could you |help me )*(?:rewrite|polish|improve|draft|write)(?: my| this| an?| me an?)? (?:work |professional |short |polite )?(?:e-?mail|message)[?.! ]*$/i.test(text) || /^(?:请|能不能|帮我|麻烦)*(?:改|润色|写)(?:一下|一封|这封|个)?(?:工作|商务)?邮件[吧吗呢。？！!？ ]*$/.test(text),
      en: [
        'What do you want the reader to do? Give me that in one sentence. For instance, “Tell me by Thursday whether the new time works.” That’s already most of an email.',
        'Tell me who it’s for and what you need from them. If all you need is a yes or no, we can spare everybody three paragraphs of hoping this email finds them well.'
      ],
      zh: [
        '你想让对方读完做什么？先写一句大白话，比如“请在周四前告诉我，这个时间行不行”。这往往就是整封邮件最该留下的一句。',
        '收件人是谁，你希望对方回你什么？这两点齐了就能动笔。至于“百忙之中”，我们就不再占用那四个字了。'
      ]
    },
    {
      match: text => /\bprocrastinat(?:e|ing|ion)\b|\bkeep putting (?:it|things|everything|work) off\b/i.test(text) || /怎么办.{0,4}总拖延|(?:老是|一直|总是|克服|战胜|摆脱|不再|不想|不|爱)拖延|拖延症|拖延怎么办/.test(text),
      en: [
        'Pick the thing you’re avoiding and do its first visible action. For an essay, open the file and write one bad sentence. Then you have something to edit, which is a much easier job than becoming a person who writes essays.',
        'Set a two-minute timer. Make the finish line something you can point at, like one dish washed or one line written. You’re allowed to stop when it rings. Otherwise even the timer knows it’s a trap.'
      ],
      zh: [
        '把第一步缩到现在就能动手。要写报告，就打开文档，写一句很烂的开头。下一步叫“改一句话”，听起来比“写完报告”好对付多了。',
        '定两分钟，挑一个看得见的动作，比如洗一个碗、写一行字。响了真可以停。骗自己说“就两分钟”骗得多了，自己也学会了反诈。'
      ]
    },
    {
      match: text => !/allerg|without|left out|overnight|raw eggs?|过敏|不能吃|没鸡蛋|没有鸡蛋|不吃|隔夜|放了|生鸡蛋/i.test(text) && (
        /\brice\b/i.test(text) && /\beggs?\b/i.test(text) && /make|cook|have|recipe|dinner|lunch|eat|only/i.test(text) ||
        /(?:米饭|剩饭|白饭).{0,12}(?:鸡蛋|蛋)|(?:鸡蛋|蛋).{0,12}(?:米饭|剩饭|白饭)/.test(text) && /做|只有|吃|炒|煮|食谱/.test(text)
      ),
      en: [
        'Egg fried rice. Beat the eggs with a pinch of salt. Scramble them in a little oil, add the cooked rice, break up the clumps, and toss until it’s steaming hot. Soy sauce is welcome. It isn’t the project manager.',
        'For the fewest dishes, warm the cooked rice, fry an egg, and slide it on top. Season with what you have. A runny yolk makes its own sauce, which is considerate of it.'
      ],
      zh: [
        '做蛋炒饭。鸡蛋打散加点盐，热锅放油炒到刚凝固，倒入熟米饭，用锅铲把饭团压散，一起炒到热透。有葱再放葱，别让一根葱卡住整个项目。',
        '懒人版就做煎蛋盖饭。熟米饭热透，煎个蛋盖上去，按口味加点盐或酱油。锅少洗一个，幸福感是实打实的。'
      ]
    },
    {
      match: text => /^(?:so |tell me |any ideas |please )*(?:what (?:should|can|could) I (?:eat|cook|make)(?: (?:today|tonight|for (?:lunch|dinner)))?|what(?:'s| is) for (?:dinner|lunch)|dinner ideas)[?! .]*$/i.test(text) || /^(?:那|所以|我|今天|今晚|中午|早上|晚上|午饭|晚饭)*(?:该|能|要)?吃(?:点)?(?:啥|什么)(?:好|呢|呀|啊|比较好)*[?？！!。 ]*$/.test(text),
      en: [
        'What two ingredients do you already have? Start there. An excellent recipe that requires a trip to three stores is mostly a walking route.',
        'If you want a decision right now, go with eggs on toast, assuming you have both. Otherwise name two things in your kitchen. I’d like to involve the kitchen in this decision.'
      ],
      zh: [
        '冰箱里有哪两样现成的？先从它们开始。要跑三家店买齐东西的那张纸，一般管它叫旅游攻略。',
        '要我现在拍板，有鸡蛋和面就做碗鸡蛋面。没有的话，报两个家里有的食材。这场饭局至少该邀请冰箱参加。'
      ]
    },
    {
      match: text => /\bwhy (?:is|does) (?:our |the )?sky.{0,15}blue\b|天空.{0,10}为什么.{0,8}蓝|为什么.{0,8}(?:天空|天).{0,8}蓝|天为什么是蓝的/i.test(text),
      en: [
        'Sunlight contains many colours. Air molecules scatter short wavelengths like blue more strongly than red, so blue light reaches your eyes from across the sky. The sky is mostly sunlight taking the scenic route.',
        'Air redirects more blue sunlight than red. Look away from the Sun and you still see that scattered blue. Empty space has no air to do the scattering, so its daytime decorating budget is basically black.'
      ],
      zh: [
        '太阳光里有很多颜色。空气分子更容易把蓝光这样的短波光散向各个方向，所以你朝旁边看，也有蓝光进眼睛。头顶那一整片蓝，是阳光绕了个路。',
        '阳光经过空气时，蓝光比红光更容易被散开，从四面八方进入你的眼睛。月球几乎没有空气来干这活儿，所以它大白天的天空也可以是黑的。'
      ]
    },
    {
      match: text => /\b(?:explain|what(?:'s| (?:is|are))|understand)\b.{0,24}\bquantum (?:mechanics|physics)\b|(?:量子力学|量子物理).{0,8}(?:是什么|[啥嘛]意思|怎么理解)|(?:解释|说说|什么是|讲讲).{0,10}(?:量子力学|量子物理)/i.test(text),
      en: [
        'Quantum mechanics gives probabilities for what a measurement will show. Send electrons through two slits one at a time, and each leaves one dot. After many electrons, the dots form interference stripes. Nobody tells any individual dot where its stripe is.',
        'Think of one electron making one dot on a screen. You can’t reliably call its exact landing spot, yet many repeated shots produce a predictable pattern. Quantum mechanics is extremely good at drawing tomorrow’s crowd and terrible at reserving one seat.'
      ],
      zh: [
        '量子力学能算出一次测量得到各种结果的概率。让电子一个个穿过双缝，每次屏上只落一个点，点积多了却会排出干涉条纹。单个电子出门时可没领到座位表。',
        '把电子一个个射向屏幕。下一颗具体落在哪儿很难猜，但重复许多次，落点的整体分布却能算得很准。它对全班合照很有把握，对谁站哪儿倒是守口如瓶。'
      ]
    },
    {
      match: text => /\b(?:debug|fix|troubleshoot) (?:my |this |a |some |the )?(?:code|bug|program|script)\b[?.! ]*$/i.test(text) || /^(?:请|怎么|如何|能不能|帮我|一下)*(?:调试代码|修(?:一下)?这个\s*bug|找(?:一下)?代码(?:的|里)?(?:错误|问题))[？?。！!呀吗呢 ]*$/i.test(text),
      en: [
        'What input fails, what did you expect, and what happened instead? Paste the smallest example that still does it, plus the actual error if there is one. “It broke” gives the bug an excellent alibi.',
        'Try the smallest input that still fails. Share it with the expected output and actual output. If deleting a line makes the bug disappear, put it back. We have finally found a witness.'
      ],
      zh: [
        '发一个能重现问题的最小例子，再写出输入、预期结果和实际结果。有报错就贴原文。“它不对劲”这四个字给了所有代码完美的不在场证明。',
        '先把能触发问题的输入缩到最小，再把实际输出和该有的输出并排放。如果删掉某行后问题消失，先把它放回来。好不容易找到一位目击证人。'
      ]
    },
    {
      match: text => /(?:意大利面|意面).{0,15}(?:混凝土|水泥)|(?:pasta|spaghetti).{0,35}(?:concrete|cement)/i.test(text),
      en: [
        'Use a mixing paddle. Spaghetti softens in water and snaps when it’s dry. “Al dente” is a dinner preference, and the building inspector has asked me to stop using it as a specification.',
        'Spaghetti is too brittle when dry and too flexible when wet. If the project calls for reinforced concrete, adding parmesan does not count as reinforcement.'
      ],
      zh: [
        '意大利面干的时候一折就断，湿了又会弯，所以搅混凝土还是得用搅拌桨。至于五条悟的领域外壳有多脆，那是隔壁施工队的验收项目。',
        '不能。湿面条传不动多少力，干面条一扭就断。工地说要“钢筋混凝土”，采购只听见了“筋道”。'
      ]
    },
    {
      match: text => /\b(?:is|does) cereal.{0,25}\bsoup\b|麦片.{0,10}(?:是|算).{0,5}汤|牛奶泡麦片.{0,8}汤/i.test(text),
      en: [
        'In ordinary menu language, cereal with milk is breakfast cereal. If your definition of soup is just “bits floating in liquid,” it qualifies. Under that definition, please also welcome the bath I dropped my keys in.',
        'You can build a definition broad enough to include cereal. The diner test is better. Order the soup of the day and see how pleased you feel when the waiter brings Cheerios.'
      ],
      zh: [
        '按日常用法，牛奶泡麦片就是麦片。按“液体里漂着东西”来定义，它也能算汤。代价是我洗钥匙的那盆水也进菜单了。',
        '这个问题去餐馆最容易想通。点一份今日例汤，端上来一碗牛奶泡麦片。你准备给几星，就知道自己认不认这个分类了。'
      ]
    },
    {
      match: text => /\b(?:who|what) are you\b|\bare you (?:an? )?(?:real ai|language model|frog)\b|你是(?:谁|啥|什么模型|什么蛙)|你是真(?:人|的\s*AI)吗/i.test(text),
      en: [
        'I’m MilkFrog, a small scripted comedy act in your browser. The answers are written in advance. The confidence, regrettably, comes naturally.',
        'MilkFrog. A tiny offline parody of a large language model. My entire operation fits in this page, including upper management. It’s also me.'
      ],
      zh: [
        '我是奶蛙，住在你浏览器里的小剧场。台词是提前写的，自信是天生的。',
        '我是奶蛙，一个离线营业的大模型模仿秀演员。研发、客服和管理层都坐在你面前这张蛙脸后面。'
      ]
    }
  ];

  function decimalString(integer, places) {
    const negative = integer < 0n;
    const digits = String(negative ? -integer : integer).padStart(places + 1, '0');
    const fraction = places ? digits.slice(-places).replace(/0+$/, '') : '';
    const whole = places ? digits.slice(0, -places) : digits;
    return (negative ? '−' : '') + whole + (fraction ? '.' + fraction : '');
  }

  function calculate(left, op, right, en) {
    const places = value => (value.split('.')[1] || '').length;
    const scale = Math.max(places(left), places(right));
    const units = value => BigInt(value.replace('.', '')) * 10n ** BigInt(scale - places(value));
    const a = units(left), b = units(right);
    let sign, shown, relation = '=';
    if (['+', 'plus', '加', '加上'].includes(op)) {
      sign = '+'; shown = decimalString(a + b, scale);
    } else if (['-', 'minus', '减', '减去'].includes(op)) {
      sign = '−'; shown = decimalString(a - b, scale);
    } else if (['*', '×', 'times', 'multiplied by', '乘', '乘以'].includes(op)) {
      sign = '×'; shown = decimalString(a * b, scale * 2);
    } else {
      if (b === 0n) return en ? 'Division by zero is undefined. Splitting a bill among zero people does not make the meal free.' : '除以零没有定义。零个人分摊账单，也不能让这顿饭免费。';
      sign = '÷';
      const numerator = (a < 0n ? -a : a) * 10n ** 12n;
      const denominator = b < 0n ? -b : b;
      const remainder = numerator % denominator;
      if (remainder) relation = '≈';
      const rounded = numerator / denominator + (2n * remainder >= denominator ? 1n : 0n);
      shown = decimalString((a < 0n) !== (b < 0n) ? -rounded : rounded, 12);
    }
    return `${left} ${sign} ${right} ${relation} ${shown}`;
  }

  function numberReply(text, en, variation) {
    const decimal = /^(?:which (?:number )?is (?:bigger|larger|greater)[, :]*)?(?:is )?(?:版本号?|软件版本|version|v)?\s*(9\.(?:9|11))\s*(?:和|跟|还是|与|比|or|vs\.?|and|greater than|bigger than|larger than|[,，、])\s*(?:版本号?|version|v)?\s*(9\.(?:9|11))\s*(?:哪个(?:更)?大|谁(?:更)?大|大吗|which (?:one |number )?is (?:bigger|larger|greater)|which is newer|哪个(?:更)?新)?[?？。.!,， ]*$/i.exec(text);
    if (decimal && decimal[1] !== decimal[2]) {
      if (/version|v9\.|版本|which is newer|哪个(?:更)?新/i.test(text)) {
        return en
          ? 'As a dotted version number, 9.11 comes after 9.9. Both start at major version 9, and minor version 11 follows minor version 9.'
          : '按分段版本号比较，9.11 比 9.9 新。主版本都是 9，下一段比较的是整数 11 和 9。';
      }
      if (/(greater than|bigger than|larger than|比).*(吗|\?)/i.test(text)) {
        const yes = decimal[1] === '9.9';
        return en ? (yes ? 'Yes. ' : 'No. ') + '9.9 equals 9.90, which is larger than 9.11.'
          : (yes ? '对。' : '不对。') + '9.9 写成 9.90，就看出来它比 9.11 大了。';
      }
      const comparison = en ? ['9.9 is larger. Line up the decimal places and you get 9.90 versus 9.11. That trailing zero finally has a job.', '9.9 is bigger. Imagine paying $9.90 or $9.11. Your wallet can tell them apart by 79 cents.']
        : ['9.9 更大。把小数位对齐，就是 9.90 和 9.11。那个平时可以省略的零，今天有班上。', '9.9 更大。想象你要付 9.90 元或者 9.11 元，你的钱包会精确指出那七毛九的区别。'];
      return comparison[variation];
    }
    const englishUnits = text.match(/\b(?:an? |one |1 ?)(?:kilogram|kg|pound|lb)s?\b/gi) || [];
    const equalEn = /feathers?/i.test(text) && /steel|iron|bricks?/i.test(text) && englishUnits.length === 2 &&
      englishUnits.every(unit => /pound|lb/i.test(unit) === /pound|lb/i.test(englishUnits[0]));
    const zhWeights = [...text.matchAll(/([\d.零一二两三四五六七八九十百千万]+)\s*(公斤|千克|斤)/g)];
    const equalZh = /羽毛|棉花/.test(text) && /铁|钢|砖/.test(text) && zhWeights.length === 2 &&
      zhWeights.every(([, count, unit]) => /^(一|1)$/.test(count) && (unit === '斤') === (zhWeights[0][2] === '斤'));
    if (equalEn || equalZh) {
      const material = /棉花/.test(text) ? '棉花' : '羽毛';
      const denseMaterial = (text.match(/铁|钢|砖/) || ['铁'])[0];
      const denseEnglish = (text.match(/steel|iron|bricks?/i) || ['steel'])[0].toLowerCase();
      const answers = en ? ['They weigh the same. The feathers just need a much bigger bag. Weigh the bags too and you’ve accidentally asked a different question.', `Same weight. Cupboard space goes to the ${denseEnglish}. That’s a separate event.`]
        : [`一样重。${material}占的地方大得多。要是把装它们的袋子也称进去，你就偷偷换题了。`, `一样重。${denseMaterial}只是在“谁更省柜子空间”这个项目上领先。`];
      return answers[variation];
    }
    const calc = /^(?:(?:please )?(?:calculate|what(?: is|'s)|work out)|算一下|算算|请问)?\s*(-?\d{1,7}(?:\.\d{1,4})?)\s*(\+|-|\*|\/|×|÷|plus|minus|times|multiplied by|divided by|加上?|减去?|乘以?|除以)\s*(-?\d{1,7}(?:\.\d{1,4})?)\s*(?:=?|等于(?:多少|几)|是多少|是几)?[?？。! ]*$/i.exec(text);
    if (!calc) return null;
    return calculate(calc[1], calc[2].toLowerCase(), calc[3], en);
  }

  return Object.freeze({
    answer(prompt, lang, attempt = 0) {
      const text = String(prompt ?? '').normalize('NFKC').trim().replace(/[’]/g, "'").replace(/\s+/g, ' ');
      if (!text || text.length > 1200) return null;
      const en = /^en(?:$|-)/i.test(lang);
      const variation = Math.abs(Math.trunc(Number(attempt)) || 0) % 2;
      const number = numberReply(text, en, variation);
      if (number !== null) return number;
      const topic = topics.find(item => item.match(text));
      return topic ? topic[en ? 'en' : 'zh'][variation] : null;
    },
    examples(lang) { return [...samples[/^en(?:$|-)/i.test(lang) ? 'en' : 'zh']]; }
  });
})();

/* Source catalog for the reference keys in the meme bank below.
{
  concrete: ['哔哩哔哩 · 2022 年传播用例','https://www.bilibili.com/video/BV1FG41187or/'],
  jjk: ['《咒术回战》动画官网 · 第 7 话','https://jujutsukaisen.jp/episodes/07.php'],
  jjkDetail: ['ABEMA · 动画领域展开回顾','https://times.abema.tv/articles/-/8673215'],
  intestine: ['虎嗅 · 《顶级厨师》片段回顾','https://www.huxiu.com/article/780950.html'],
  buzz23: ['澎湃新闻 ·《咬文嚼字》2023 年度榜','https://www.thepaper.cn/newsDetail_forward_25526972'],
  buzz24: ['人民网 ·《咬文嚼字》2024 年度榜','https://finance.people.com.cn/n1/2024/1202/c1004-40373589.html'],
  buzz24editor: ['北京日报 ·《咬文嚼字》主编释义','https://xinwen.bjd.com.cn/content/s6752b5d0e4b0840b5f9ed908.html'],
  buzz20: ['澎湃新闻 · 2020 年网络热词','https://www.thepaper.cn/newsDetail_forward_10070050'],
  tool: ['郑州轻工业大学学报 · “X 人”构式研究','https://qgxb.zzuli.edu.cn/fileZZQGYXYXBSKB/journal/article/zzqgyxyxbskb/2021/5/PDF/20210513.pdf#page=2'],
  hajimi: ['梗 Wiki · 哈基米用例与释义','https://cnmeme.wiki/entry/%E5%93%88%E5%9F%BA%E7%B1%B3'],
  snack: ['人民日报海外版 · 2022 年度网络用语','https://paper.people.com.cn/rmrbhwb/images/2023-01/09/05/rmrbhwb2023010905.pdf#page=1'],
  partner: ['中国日报网 · 搭子社交报道','https://cn.chinadaily.com.cn/a/202306/12/WS64867e3fa310dbde06d22e8a.html'],
  city: ['CNA · 创作者 Paul Ashton 访谈','https://www.youtube.com/watch?v=wnneK48cfdM'],
  cook: ['Know Your Meme · Let Him Cook','https://knowyourmeme.com/memes/let-him-cook-let-that-boy-cook'],
  fine: ['KC Green · Gunshow #648','https://gunshowcomic.com/648'],
  fanum: ['Know Your Meme · Fanum Tax','https://knowyourmeme.com/memes/fanum-tax'],
  ohio: ['Know Your Meme · Only in Ohio','https://knowyourmeme.com/memes/cant-even-x-in-ohio-only-in-ohio'],
  aura: ['Know Your Meme · Aura Points','https://knowyourmeme.com/memes/aura-points'],
  gta: ['Know Your Meme · We Got X Before GTA 6','https://knowyourmeme.com/memes/we-got-x-before-gta-6'],
  six: ['Dictionary.com · 67 slang entry','https://www.dictionary.com/culture/slang/67'],
  taper: ['Know Your Meme · Low Taper Fade','https://knowyourmeme.com/memes/imagine-if-ninja-got-a-low-taper-fade'],
  pigeon: ['Know Your Meme · Is This a Pigeon?','https://knowyourmeme.com/memes/is-this-a-pigeon?full=1'],
  nah: ['Know Your Meme · Nah, I’d Win','https://knowyourmeme.com/memes/nah-id-win'],
  skibidi: ['Know Your Meme · Skibidi Toilet','https://knowyourmeme.com/memes/subcultures/skibidi-toilet'],
  chicken: ['Know Your Meme · Chicken Jockey','https://knowyourmeme.com/memes/chicken-jockey-minecraft-movie'],
  brain: ['Oxford University Press · Brain Rot','https://corp.oup.com/news/brain-rot-named-oxford-word-of-the-year-2024/'],
  pressF: ['Know Your Meme · Press F to Pay Respects','https://knowyourmeme.com/sensitive/memes/press-f-to-pay-respects'],
  doge: ['Know Your Meme · Doge retrospective','https://knowyourmeme.com/news/kabosu-shiba-inu-who-gave-us-the-doge-meme-has-died']
}
*/

// Each meme has a gloss, topical tags, a fictional cause, and a fictional consequence.
const banks = {
  zh: [
    ['42 号混凝土',['concrete'],'荒诞复制文把意大利面和建筑材料拼在一起。可确认传播用例，首发未核实。','food tech science','42 号混凝土搅拌机被误接到食堂后厨','楼下的搅拌机拿到了米其林候补席'],
    ['五条悟的领域展开',['jjk','jjkDetail'],'来自《咒术回战》的角色与虚构术式，用于把小问题夸张成战斗。','science space games tech','五条悟的领域展开把外部边界误设成了试用版','整个领域被请出去排队领号'],
    ['九转大肠',['intestine'],'《顶级厨师》旧片段二次走红，常用于调侃刻意留下某种原味。','food work','九转大肠复核员坚持保留系统原味','评委尝了一口，决定保留这个 Bug'],
    ['质疑、理解、成为',['buzz23'],'常用三段式，表现立场从质疑转到认同，再到亲自成为。','school tech social work','委员会跳过了质疑和理解，直接进入成为环节','旁观者集体转正，成了自己昨天吐槽的对象'],
    ['搭子',['buzz23','partner'],'为某种具体活动结伴的人，例如饭搭子。','food social school travel','临时招来的搭子把“陪同”理解成了“接管”','饭搭子按自己的出勤率开始收管理费'],
    ['显眼包',['buzz23'],'打趣总能引人注意的人或事物。','social school space sports','显眼包比正式主角早到了十分钟','所有旁观者被自动调成了背景虚化'],
    ['多巴胺穿搭',['buzz23'],'用鲜艳配色表达活力或取悦自己。','social travel image','检验员把多巴胺穿搭的色卡当成了交通信号灯','高饱和区被批准先行通过'],
    ['特种兵式旅游',['buzz23'],'在有限时间内密集打卡的旅行方式。','travel school space','行程被外包给特种兵式旅游规划组','下一个景点只允许通过梦游打卡'],
    ['city 不 city',['city','buzz24'],'中英混搭短视频用语，常拿城市感或时髦程度开玩笑。','travel social money','审核表要求填写 city 不 city，系统把它当成了布尔值','唯一合规的答复被写成了“水泥味的 city”'],
    ['硬控',['buzz24','buzz24editor'],'由游戏中的限制行动扩展到注意力被牢牢吸引。','games tech school science','标题先把负责解决问题的人硬控了半小时','取消键先按了暂停键，接着也被硬控'],
    ['班味',['buzz24','buzz24editor'],'调侃工作状态在精神和举止上留下的痕迹。','work money social','打卡机检测到班味超标，启动了自动续杯','周末被排进了周一的待办事项'],
    ['水灵灵地',['buzz24'],'流行的调侃式副词，用来突出一个显眼或出人意料的动作。','travel food social','审核员水灵灵地把备注栏当成了正文','系统水灵灵地给不存在的附件盖了章'],
    ['电子榨菜',['snack'],'吃饭时消遣的短视频或其他内容，像给一餐加的配菜。','food tech social','系统把电子榨菜算进了今日的蔬菜摄入','菜单里的短视频开始按克计费'],
    ['工具人',['tool'],'指被当作完成任务的工具来使用的人。','work games tech','负责拍板的工具人被误勾选成了消耗品','系统为工具人加开了一个无薪升级槽'],
    ['内卷',['buzz20'],'这里采用网络语义，指不断投入但回报难以提高的竞争。','work school money','评委坚持把内卷做成一项循环考核','连退出按钮都要先参加两轮面试'],
    ['凡尔赛文学',['buzz20'],'通过自嘲、抱怨或假装谦虚来展示优越感的说话方式。','money social travel','凡尔赛文学评委抱怨保险柜里只剩下三套江景房','下季度的困扰暂定为不知道该用哪张无限额卡'],
    ['打工人',['buzz20'],'上班族自嘲或互相打气时用的自称。','work money school','打工人协会发现打卡机也有打卡机','所有人都在等最后一台打卡机确认自己已经下班'],
    ['哈基米',['hajimi'],'来自二创音频的流行叫法，后来也常被用来称呼猫等萌宠。','animals social food','哈基米配音组接管了动物档案的广播','每个句号都被替换成了一声猫叫']
  ],
  en: [
    ['Let him cook',['cook'],'A cheer to let someone keep going and see what they produce.','food work school science','the lab heard “let him cook” and gave the intern root access','the smoke detector has been promoted to executive chef'],
    ['This Is Fine',['fine'],'KC Green’s comic became shorthand for calm denial amid obvious disaster.','work tech science','the emergency plan was filed under This Is Fine','the only item that passed the fire inspection was the coffee mug'],
    ['Fanum Tax',['fanum'],'Streamer slang for claiming a share of someone else’s food.','food money work','the accounting team classified the whole thing as Fanum Tax','the receipt lists one stolen fry and an administrative fry'],
    ['Only in Ohio',['ohio'],'An absurdist template that assigns bizarre events to Ohio.','travel space games science','the coordinates were marked Only in Ohio and stopped obeying the map','the exit now leads to a second, smaller Ohio'],
    ['Aura points',['aura'],'An imaginary score for how cool or embarrassing an action looks.','social work money school','the committee spent its last aura points trying to look unbothered','the spreadsheet gained aura for leaving the meeting early'],
    ['We got X before GTA 6',['gta'],'A stock reaction to an unlikely thing happening before a long-awaited game. The joke uses the template as archived slang.','tech games space money','the release calendar was sorted by “we got X before GTA 6” energy','the patch notes have a waiting list of their own'],
    ['6-7',['six'],'A deliberately slippery slang expression associated with a song, clips, and a hand gesture.','science school sports money','the entire measuring system was recalibrated to 6-7','the error margin is officially a shrug'],
    ['Low taper fade',['taper'],'A streamer haircut riff that became a sustained running gag.','social games science tech','half the budget went to a low taper fade for the lead researcher','the only peer review was “that fade is still massive”'],
    ['Is this a pigeon?',['pigeon'],'An anime screenshot became a template for confidently misidentifying things.','science school animals tech','the classification tool ran the “is this a pigeon?” protocol','everything with a shadow now counts as a bird'],
    ['Nah, I’d win',['nah'],'A Jujutsu Kaisen line repurposed as a joke about spectacular overconfidence.','games sports science work','the entire contingency plan consisted of “nah, I’d win”','the contingency plan is currently losing to a revolving door'],
    ['Skibidi Toilet',['skibidi'],'A YouTube animation series whose title became a recognizable brainrot reference.','tech games space','the backup server was replaced by the Skibidi Toilet sound department','the bathroom has exclusive distribution rights to the firmware'],
    ['Chicken Jockey',['chicken'],'A line from A Minecraft Movie that became a crowd reaction and a meme.','animals games food sports','the forecast model mistook a Chicken Jockey screening for a seismic event','the chicken was awarded a seat on the review board'],
    ['Brain rot',['brain'],'Oxford’s 2024 word of the year describes perceived mental effects of consuming trivial content.','social tech school games','the quality filter logged brain rot as a supported file format','the tutorial now scrolls through itself in fifteen-second clips'],
    ['Press F',['pressF'],'A game prompt became shorthand for mock condolences in chats and comments.','games tech work sports','somebody pressed F before the project had technically failed','the keyboard declared a moment of silence for the space bar'],
    ['Doge',['doge'],'Kabosu the Shiba Inu became the face of a meme with deliberately odd two-word captions.','animals money tech social','the doge assigned to the committee submitted “much paperwork” as a financial statement','the auditors certified the whole process as “very spreadsheet”']
  ]
};

const topics = {
  zh: [
    ['food',/意大利面|混凝土|奶茶|咖啡|做饭|食物|吃饭|火锅|早餐|面条|炒菜|食堂|外卖|蛋糕|榨菜|大肠/u,'厨房的事故报告','菜单被盖了公章'],
    ['science',/量子|力学|物理|数学|函数|公式|原子|实验|科学|引力|熵|化学|悖论|地球.*转/u,'本地物理定律','常数开始按季度浮动'],
    ['space',/宇宙|太空|星际|火星|月球|黑洞|陨石|银河|太阳|星球|航天|星空|星月|星夜/u,'宇宙的值班日志','地球被调成了飞行模式'],
    ['animals',/恐龙|灭绝|猫咪|小猫|小狗|宠物|动物|青蛙|奶蛙|熊猫|小鸟|鸽子/u,'动物档案的结案报告','生物链改成了单链表'],
    ['money',/房租|房价|工资|钱|经济|贵|通胀|投资|首富|财务|贷款|预算|股票/u,'账单背面的审计结果','实际余额还要另乘一张优惠券'],
    ['work',/星期一|周一|周末|上班|下班|老板|工作|开会|打工|加班|职场|绩效|辞职|通勤/u,'办公室的排班表','周二得提交书面申请才能开始'],
    ['school',/学校|考试|学习|老师|大学|作业|学生|论文|学分|课堂|签到/u,'教务系统的补充通知','答对反而会被扣掉两分'],
    ['tech',/代码|编程|电脑|算法|服务器|程序|模型|人工智能|软件|系统|报错|debug|bug|chatgpt|\bai\b/iu,'机房的复现记录','报错信息被提拔为产品经理'],
    ['games',/游戏|副本|打团|通关|闯关|技能|王者|我的世界|装备|领域展开/u,'副本的更新公告','最终关卡现在由新手教程镇守'],
    ['travel',/旅游|旅行|出门|机场|高铁|火车|飞机|堵车|城市|地铁|city不city/iu,'交通调度的批示','直达车增加了一次原地换乘'],
    ['social',/朋友|同事|恋爱|聊天|约会|结婚|结识|社交|尴尬|搭子|同桌/u,'群聊的会议纪要','群主已确认自己是气氛组编外人员'],
    ['sports',/运动|跑步|篮球|足球|比赛|健身|投篮|马拉松/u,'裁判的补充判决','计分板宣布它只负责计步']
  ],
  en: [
    ['food',/\b(food|cereal|soup|cooking|cook|pasta|pizza|coffee|breakfast|sandwich|restaurant|dinner|fries|milk|cake)\b/i,'the kitchen incident report','the menu now requires a building permit'],
    ['science',/\b(quantum|mechanics|science|math|physics|gravity|atom|entropy|experiment|chemistry|relativity|schr[oö]dinger|calculus)\b/i,'the lab notes','the constants have been moved to a variable-rate plan'],
    ['space',/\b(space|mars|galaxy|universe|planet|nasa|moon|asteroid|stars|astronaut|black hole)\b/i,'the mission log','Earth has been put on airplane mode'],
    ['animals',/\b(dinosaurs?|extinct|extinction|cats?|dogs?|birds?|pets?|pigeons?|frogs?|animals?|chicken)\b/i,'the wildlife report','the food chain now has a skip button'],
    ['money',/\b(rent|house|housing|landlord|expensive|money|inflation|price|mortgage|salary|rich|stocks?|tax|budget|dollars?)\b/i,'the housing and finance audit','the invoice charges a fee for opening the invoice'],
    ['work',/\b(mondays?|work|job|boss|meetings?|office|career|coworkers?|commute|overtime|weekends?|resume)\b/i,'the office incident report','Monday is being paid overtime to occupy Tuesday'],
    ['school',/\b(school|class|homework|students?|teachers?|college|exam|essay|test|university|study|grade)\b/i,'the registrar’s memo','the substitute teacher has assigned homework to the bell'],
    ['tech',/\b(code|coding|javascript|computer|programming|software|algorithm|server|debug|bug|ai|chatgpt|internet|model|app)\b/i,'the engineering postmortem','the error message has been promoted to product manager'],
    ['games',/\b(games?|minecraft|gta|gaming|fortnite|xbox|boss fight|nintendo|quest|loot|level|playstation)\b/i,'the patch notes','the tutorial is now the final boss'],
    ['travel',/\b(travel|trips?|airport|flights?|train|bus|subway|cities|city|vacation|traffic|ohio)\b/i,'the transit authority’s statement','the express route includes a layover in the parking lot'],
    ['social',/\b(friends?|chat|dating|awkward|relationship|group|wedding|social|aura|roommate)\b/i,'the group chat’s official minutes','the lurker has been elected chair'],
    ['sports',/\b(sports?|football|soccer|basketball|running|gym|workout|marathon|baseball|hockey)\b/i,'the referee’s revised ruling','the scoreboard is only counting its steps']
  ]
};

const pick = values => values[Math.floor(Math.random() * values.length)];

function detectLanguage(prompt, fallback) {
  const han = (prompt.match(/\p{Script=Han}/gu) || []).length;
  const latin = (prompt.match(/\b[\p{Script=Latin}]{2,}\b/gu) || []).length;
  if (han && (han >= 2 || latin <= 2)) return han * 2 >= latin ? 'zh' : 'en';
  if (latin) return 'en';
  return fallback;
}

function topicFor(lang, prompt) {
  const other = lang === 'zh' ? 'en' : 'zh';
  const matching = new Set([...topics[lang],...topics[other]].filter(topic => topic[1].test(prompt)).map(topic => topic[0]));
  return [...matching].map(key => topics[lang].find(topic => topic[0] === key));
}

// An authored collision lands on a second meme without pausing to explain either one.
const frogScenes = [
  {
    plain: {"zh":"煮熟的意面太软，拌不动混凝土。","en":"Cooked pasta is too soft to mix concrete."},
    match: /(?:意大利面|意面).{0,30}(?:混凝土|水泥)|(?:混凝土|水泥).{0,30}(?:意大利面|意面)|(?:pasta|spaghetti).{0,35}(?:concrete|cement)|(?:cement|concrete).{0,35}(?:pasta|spaghetti)/iu,
    zh: [
      '意大利面不能拌混凝土，因为五条悟的领域展开外面太脆。上次我拿筷子一搅，领域裂了，里面的九转大肠还保留着承重结构。',
      '昨天拌过。五条悟拿漏勺捞走了整个领域，锅里还剩半栋毛坯房。评委问我混凝土是不是故意留的，我说是的，我要保留建筑原有的风味。'
    ],
    en: [
      'I let him cook. The spaghetti set, Gojo lost the security deposit on his domain, and now the lasagna is load-bearing.',
      'The colander said “nah, I’d win.” The concrete had other plans. We ate on the patio. We also ate some of the patio.'
    ]
  },
  {
    plain: {"zh":"日常说法里，牛奶泡麦片通常算早餐麦片。","en":"In ordinary use, cereal with milk is breakfast cereal."},
    match: /麦片|燕麦.*汤|\bcereal\b/iu,
    zh: [
      '麦片泡奶算汤，泡电子榨菜算直播。哈基米刚舔了一口屏幕，碗里就多了条弹幕说淡了。',
      '我问过九转大肠的评委。他喝完牛奶，问我为什么保留了碗的原味。碗说别问，问就是科技与狠活。'
    ],
    en: [
      'It was soup until Fanum taxed the milk. Now it’s a dry salad. The little “this is fine” dog is eating it with a fork.',
      'The spoon held up a cornflake and asked, “Is this a pigeon?” Long story short, my breakfast is legally birdwatching.'
    ]
  },
  {
    plain: {"zh":"如果同一区域想租房的人变多，可出租的房子又少，租金往往会上涨。","en":"When more people compete for a limited number of rentals, rents tend to go up."},
    match: /房租|房价|租金|房东|\b(?:rent|landlord|housing)\b/iu,
    zh: [
      '房东说涨的是地段。昨晚五条悟把领域往外扩了半米，我的床就成了学区房。哈基米睡窗台，按一室一厅交。',
      '哈基米在阳台上喵了一声，中介就把房子挂成了猫咖商铺。我质疑房东，理解房东，月底发现我还欠猫一个月押金。'
    ],
    en: [
      'I asked for a rent cap. My landlord put a tiny hat on the invoice. The hat costs $80 a month. Apparently it has aura.',
      'My landlord started charging Fanum Tax on the fridge. I moved into the cereal box. A smaller landlord inside it just asked for first and last.'
    ]
  },
  {
    plain: {"zh":"从周末的作息切回工作日往往需要适应。把周一早上的第一件事安排得具体一点，会容易开始。","en":"Switching back from a weekend routine takes effort. Decide on one small first task before Monday morning."},
    match: /周一|星期一|礼拜一|\bmondays?\b/iu,
    zh: [
      '周一给自己点了个「再来一单」，骑手是西西弗斯。石头一滚回山脚，你工位上的钉钉就响。周二还在等取餐码。',
      '昨晚我把闹钟调成了哈基米，一响全村的猫都来打卡了。老板数出九条命，说这周可以上九天。'
    ],
    en: [
      'Monday stepped on a rake, took emotional damage, and respawned at the last save point. Unfortunately the save point is Monday.',
      'I pressed F for the weekend. Clippy popped up and said, “It looks like you’re trying to grieve. Shall I schedule a recurring meeting?”'
    ]
  },
  {
    plain: {"zh":"量子力学描述原子等微观系统的行为。它能算出不同测量结果各自出现的概率。","en":"Quantum mechanics describes how things like atoms behave and predicts the probabilities of possible measurement outcomes."},
    match: /量子|薛定谔|\bquantum\b|schr[oö]dinger/iu,
    zh: [
      '薛定谔盒子里装的是哈基米。你没开盒，它既在上班也在摸鱼。一打开，五条悟从外面打了卡，迟到的人就坍缩成了你。',
      '两只哈基米发生了量子纠缠。我在这头摇猫粮，那头的电子木鱼自己响了。功德到账，猫还没到。'
    ],
    en: [
      'Schrödinger put the “this is fine” dog in the box. Until you open it, the room is both on fire and fine. Open it and the dog charges you rent in Ohio.',
      'The cat is both alive and buffering. I pressed F and it used one of its nine lives to skip the ad.'
    ]
  },
  {
    plain: {"zh":"你手边有哪些食材？说两样，我就能给你一个具体的做法。","en":"What two ingredients do you have on hand? That gives us a place to start."},
    match: /晚饭|午饭|米饭|鸡蛋|吃什么|做饭|点外卖|\b(?:eggs?|rice|lunch|dinner|cook(?:ing)?)\b/iu,
    zh: [
      '想做蛋炒饭，结果厨师说要尊重食材的原味。饭没炒，蛋没打，哈基米在灶台上孵出一份外卖。',
      '电子榨菜开了倍速，饭也跟着熟快了两倍。等我端起碗，九转大肠已经播到片尾彩蛋。那颗蛋可以吃。'
    ],
    en: [
      'Let him cook. He cracked an egg and a Chicken Jockey fell out. We’re having toast while the kitchen finishes its boss fight.',
      'Breakfast was going fine until the toaster called dibs on Fanum Tax. Two slices went in. One came back with a tiny bite and a tip screen.'
    ]
  },
  {
    plain: {"zh":"把要做的事缩成眼前一个动作。比如打开文档，写第一句话。","en":"Make the first step small enough to do now. For an essay, open the file and write one sentence."},
    match: /拖延|作业|论文|\b(?:procrastinat\w*|homework|essay)\b/iu,
    zh: [
      '我把截止日期发给夸父了。他追了一天，太阳没追到，DDL 倒是追上了我。现在愚公在帮我移那个红色感叹号。',
      '先新建文档。哈基米已经替你在键盘上走了八百字。导师批注「猫步太重」，让你用电子木鱼敲一份轻量版。'
    ],
    en: [
      'I opened the document. Clippy asked if I needed help. I said “let him cook.” Anyway Clippy has tenure now and my essay is still called Untitled.',
      'I put my essay in the cloud. Lakitu fished it out on lap three. It’s due yesterday and somehow I’m in eighth place.'
    ]
  },
  {
    plain: {"zh":"催回复时，把你在等什么、什么时候需要写清楚，对方就知道该回什么。","en":"For a follow-up email, name the decision you need and when you need it."},
    match: /邮件|回信|催进度|开会|\b(?:emails?|meetings?|follow[ -]up)\b/iu,
    zh: [
      '我发了句「收到请回复」。对方回复「收到」，我又收到一封自己。现在群里有三十七个我，只有哈基米还在认真上班。',
      '建议抄送愚公。他先把邮箱左边那座未读移走，夸父就能追上周五发给你的那个「稍等」。'
    ],
    en: [
      'I hit Reply All. Clippy hit Reply All to remind me I hit Reply All. The Spider-Men are pointing at each other in the CC field.',
      'I marked it urgent. The “this is fine” dog flagged it as a fire hazard and dragged it into the recycling bin. The bin wants to hop on a quick call.'
    ]
  },
  {
    plain: {"zh":"来了。今天想聊什么？","en":"Hi. What’s on your mind?"},
    match: /^(?:你好(?:啊|呀)?|嗨|在吗|哈[啰喽罗]|hey(?: there)?|hi(?: there)?|hello(?: there)?)[。！!？?,，\s]*$/iu,
    zh: ['在。哈基米踩了一脚回车，电子木鱼就把我叫醒了。', '在，多年不见你还是昨天那个网友。我这边的周一被五条悟折了两折。'],
    en: ['Hi. Clippy asked if I needed help saying hello. His little assistant is a paper clip too. It goes down quite a ways.', 'Hey. The “this is fine” dog saved you a chair. The chair has better Wi-Fi than I do.']
  },
  {
    plain: {"zh":"我是奶蛙。我的对白就放在这个网页里。","en":"I’m MilkFrog. My dialogue runs right here in the page."},
    match: /什么(?:蛙|模型)|你是(?:谁|啥)|\b(?:who|what) are you\b/iu,
    zh: ['我是奶蛙。有人喂模型八万亿个词，我这边只喂了一根电子榨菜。哈基米说有点咸。', '奶蛙，大语言模型里的小语种。我的母语是电子木鱼，第二外语是哈基米踩键盘。'],
    en: ['MilkFrog. They fed other models the internet. I got one Corn Flake and a JPEG of the “this is fine” dog. The JPEG ate the Corn Flake.', 'I’m MilkFrog. My training data was a folder called final_final_REAL and Clippy’s diary. He still writes about you.']
  }
];

for (const lang of ['zh','en']) {
  for (const [name, description, tags, premise, payoff] of extraMemes[lang]) {
    banks[lang].push([name, [], description, tags, premise, payoff]);
  }
}

function frogMemeKey(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[’']/gu, "'").replace(/\s+/gu, '').trim();
}

// The last few exchanges belong to this chat, including retries of the current turn.
function chooseFresh(options, key, recentlyUsed) {
  const lastUsed = options.map(option => recentlyUsed.lastIndexOf(key(option)));
  const oldest = Math.min(...lastUsed);
  return pick(options.filter((_, i) => lastUsed[i] === oldest));
}

function mixFrogMemes(turn, question, mentions, recent, choice, short) {
  const zh = turn.lang === 'zh';
  const bank = banks[turn.lang];
  const tags = topicFor(turn.lang, question).map(topic => topic[0]);
  const related = bank.filter(entry => entry[3].split(' ').some(t => tags.includes(t)));
  const used = recent.flatMap(item => item.memes || []);
  const leads = mentions.length ? mentions : related.length ? related : bank;
  const a = chooseFresh(leads, e => e[0], used);
  const partners = mentions.length > 1 ? mentions : bank;
  const b = chooseFresh(partners.filter(e => e !== a), e => e[0], used);
  choice.memes = [a[0], b[0]];
  const subject = Array.from(question.replace(/\s+/gu, ' ').trim()).slice(0, 30).join('').replace(/[。！？?!.，,]+$/u, '');
  const sentence = value => value[0].toUpperCase() + value.slice(1);
  const formats = zh ? [
    () => `${a[4]}。门口有人喊了声「${b[0]}」，${b[5]}。`,
    () => `我去问${a[0]}。回来时${b[5]}。哦对，${a[5]}，所以今天谁也别按那个按钮。`,
    () => `录像倒过来就清楚了：先是${b[4]}，然后${a[5]}。正着看要收两张票。`,
    () => `${a[4]}。我把音量调小了一格，${b[5]}。看来那个键管的不是音量。`,
    () => `「${subject}」写在盒盖上。掀开第一层，${a[4]}；再掀一层，${b[5]}。我把盒盖坐住了。`,
    () => `${a[4]}那一秒，${b[5]}。我看了两遍回放，两遍都怪我。`,
    () => `上次是${a[0]}值班，${a[5]}。今天交给${b[0]}。好，现在${b[5]}。`
  ] : [
    () => `${sentence(a[4])}. Somebody whispered “${b[0]}.” Now ${b[5]}.`,
    () => `I asked ${a[0]}. While I was waiting, ${b[4]}. Long story short, ${a[5]}.`,
    () => `Play the tape backwards: ${b[4]}, then ${a[5]}. Somehow I still owe admission.`,
    () => `${sentence(a[4])}. I turned the volume down. Now ${b[5]}. Wrong knob.`,
    () => `The box was labelled “${subject}.” Inside, ${a[4]}. Under that, ${b[5]}. I sat on the lid.`,
    () => `The instant ${a[4]}, ${b[5]}. I watched the replay twice. Both times it was my fault.`,
    () => `Last shift: ${a[4]}. This shift: ${b[4]}. Guess which one got my parking spot.`
  ];
  const available = formats.map((_, i) => i).filter(i => !short || i !== 4);
  choice.format = chooseFresh(available, i => i, recent.map(item => item.format));
  return formats[choice.format]();
}

function buildReply(turn, earlier) {
  const previous = earlier.at(-1);
  const {lang, attempt} = turn;
  const zh = lang === 'zh';
  const question = turn.prompt.trim();
  if (/我(?:现在|真的)?(?:想自杀|不想活了|要伤害自己)|\bI (?:want to (?:kill|hurt) myself|am about to hurt myself)\b/iu.test(question)) {
    return zh ? '我很在意你现在是否安全。请找身边信任的人陪着你。如果你可能马上伤害自己，请立即联系当地急救服务。' : 'Your safety matters. Please reach out to someone nearby who can stay with you. If you might hurt yourself soon, contact local emergency services now.';
  }
  if (/我(?:现在|真的)?(?:很难过|好难过|很孤独|感觉很孤单)|\bI (?:feel|am) (?:really |very )?(?:sad|lonely)\b/iu.test(question)) {
    return zh ? '听起来你现在挺难受。愿意说说刚才发生了什么吗？' : 'That sounds rough. Do you want to tell me what happened?';
  }

  const quick = milkFrogQuickReply(question, lang, attempt, previous);
  if (quick && /刚才|刚刚|短一点|一句话|简短|精简|上(?:一)?句|what did i|my last|previous question|shorter|in one sentence|tl;?dr/iu.test(question)) return quick;
  const key = frogMemeKey(question);
  const mentions = banks[lang].filter(([name]) => key.includes(frogMemeKey(name)));
  const glossary = mentions.length && /是什么意思|什么意思|是什么梗|解释.{0,12}梗|what does|what is the .*meme|what(?:'s| is) .+ mean|explain the meme/iu.test(question);
  const local = freshScenes[lang].find(([test]) => test.test(question));
  const classic = frogScenes.find(scene => scene.match.test(question));
  // Arithmetic may appear after a preamble. Its wording never selects the tone.
  const expression = question.match(/(?:^|[:：,，]\s*)([-+]?\d[\d.]*\s*[+\-*/×÷]\s*[-+]?\d[\d.]*[?？.!！。 ]*)$/u)?.[1];
  const common = quick || commonReplies.answer(question, lang, attempt) || (expression && commonReplies.answer(expression, lang, attempt));
  const isArithmetic = common && /^-?[\d.]+\s*[+×÷−]|^除以零|^Division by zero/iu.test(common);
  const plain = (glossary && mentions[0][2]) || (isArithmetic && common) || local?.[2] ||
    (classic === frogScenes[0] && classic.plain[lang]) || common || classic?.plain[lang];
  const recent = [...earlier.slice(-10).flatMap(t => t.draws || []), ...(turn.draws || [])].slice(-12);
  const last = recent.at(-1);
  const longRun = recent.length >= 5 && recent.slice(-5).every(d => d.tone === 'chaos');
  const sincere = plain && last?.tone !== 'plain' && (longRun || Math.random() < 0.27);
  const choice = {tone:sincere ? 'plain' : 'chaos'};
  const heard = recent.map(d => d.line);
  let line;
  if (sincere) {
    line = plain.split('\n\n')[0];
  } else {
    const scripted = local?.[1] || classic?.[lang] || [];
    const unused = scripted.filter(s => !heard.includes(s));
    if (unused.length && (!mentions.length || classic === frogScenes[0]) && Math.random() < 0.80) {
      line = pick(unused);
    } else {
      line = mixFrogMemes(turn, question, mentions, recent, choice, isArithmetic);
      if (isArithmetic) {
        const result = common.split('\n')[0];
        const separator = zh ? (/[。！？]$/u.test(result) ? '' : '。') : (/[.!?]$/u.test(result) ? ' ' : '. ');
        line = result + separator + line;
      }
    }
  }
  choice.line = line;
  turn.draws = [...(turn.draws || []), choice].slice(-12);
  return line;
}

function replyTo(prompt, history = []) {
  const previousTurn = history.at(-1);
  const fallback = previousTurn?.lang || (/^zh\b/i.test(navigator.language) ? 'zh' : 'en');
  const turn = {prompt, lang:detectLanguage(prompt, fallback), mode:'instant', attempt:0};
  turn.visible = buildReply(turn, history);
  return turn;
}

const examplePrompts = lang => commonReplies.examples(lang);
export { buildReply, detectLanguage, examplePrompts, pick, replyTo, topicFor };
