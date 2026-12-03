'use strict';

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
      return globalThis.MilkFrogDialogue.answer('What can I make with rice and eggs?', lang, attempt);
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


(() => {
  'use strict';

  const samples = {
    en: [
      'Can you politely ask someone to hurry up?',
      'What can I make with rice and eggs?',
      'Which is bigger, 9.11 or 9.9?',
      'How do I stop procrastinating?'
    ],
    zh: [
      '帮我把“你倒是回个邮件啊”说得礼貌点。',
      '只有米饭和鸡蛋，能做什么？',
      '9.11 和 9.9 哪个大？',
      '怎么才能不拖延？'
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

  globalThis.MilkFrogDialogue = Object.freeze({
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


'use strict';

const copy = {
  zh: {
    skip:'跳到输入框', workspace:'对话实验室', newChat:'新对话', modeLabel:'切换模型', sideFoot:'免费使用 · 无需登录',
    chat:'对话', image:'生成蛙图', language:'回复语言', auto:'自动', openMenu:'打开侧栏', closeMenu:'关闭侧栏', tools:'对话工具', history:'本页对话', emptyHistory:'发送第一条消息后，这里会显示对话。',
    examples:'试试这些开场', messages:'对话记录', promptLabel:'输入提示词', keyHint:'Enter 发送', send:'发送', stop:'停止', close:'关闭',
    disclaimer:'娱乐模拟 · 浏览器本地运行 · 无需登录', chatPlaceholder:'问奶蛙任何事…', imagePlaceholder:'描述你的理想画面…',
    chatHero:['今天想蛙考什么？','本模型由一只蛙负责。'],
    imageHero:['你说场景，奶蛙配图。','从中文圈奶蛙梗图里挑一张，再配一句名梗。'],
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
    chatHero:['What shall we croak about?','A single frog runs this model.'],
    imageHero:['Name a scene. Get a Naiwa meme.','Pick a prompt and get a Chinese Naiwa meme with a caption from internet culture.'],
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
const pick = values => values[Math.floor(Math.random() * values.length)];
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
  const examples = state.view === 'image'
    ? t('imageExamples')
    : globalThis.MilkFrogDialogue.examples(uiLang()).map((prompt, i) => [['chat','spark','case','orbit'][i],prompt]);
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

function langFor(prompt) {
  if (state.language !== 'auto') return state.language;
  const han = (prompt.match(/\p{Script=Han}/gu) || []).length;
  const latin = (prompt.match(/\b[\p{Script=Latin}]{2,}\b/gu) || []).length;
  if (han && (han >= 2 || latin <= 2)) return han * 2 >= latin ? 'zh' : 'en';
  if (latin) return 'en';
  return state.turns.at(-1)?.lang || uiLang();
}

function topicFor(lang, prompt) {
  const other = lang === 'zh' ? 'en' : 'zh';
  const matching = new Set([...topics[lang],...topics[other]].filter(topic => topic[1].test(prompt)).map(topic => topic[0]));
  return [...matching].map(key => topics[lang].find(topic => topic[0] === key));
}

function buildReply(turn) {
  const previousTurn = state.turns[state.turns.indexOf(turn) - 1];
  const quick = globalThis.milkFrogQuickReply(turn.prompt, turn.lang, turn.attempt, previousTurn);
  if (quick) return quick;
  const answer = globalThis.MilkFrogDialogue.answer(turn.prompt, turn.lang, turn.attempt);
  if (answer) return answer;

  const normalized = value => value.normalize('NFKC').toLowerCase().replace(/[’']/g, "'").replace(/\s+/gu, ' ').trim();
  const question = normalized(turn.prompt);
  const meme = banks[turn.lang].find(([name]) => question.includes(normalized(name)));
  if (meme) {
    if (/what does|what is|what's|explain|mean|是什么意思|什么意思|解释|是什么梗/i.test(question)) return meme[2];
    if (turn.lang === 'zh') return `${meme[4]}，${meme[5]}。`;
    return meme[4][0].toUpperCase() + meme[4].slice(1) + '. ' + meme[5][0].toUpperCase() + meme[5].slice(1) + '.';
  }
  if (previousTurn?.unanswered || /[?？]\s*$|^(?:谁|哪|为什么|什么|请问)|^(?:how|who|what|why|when|where)\b/iu.test(turn.prompt)) {
    turn.unanswered = true;
    return turn.lang === 'zh' ? '这题我真不知道。托着腮也没想起来。' : 'I don’t know that one. I did put my hand on my chin, for what it’s worth.';
  }
  turn.unanswered = true;
  return turn.lang === 'zh'
    ? '我还没听懂。能说一个你想解决的具体情况吗？'
    : 'I’m missing the specifics. What’s one example of the problem you want to solve?';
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
  const lang = langFor(prompt);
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
  const response = media ? media.caption : buildReply(turn);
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

$('menu').setAttribute('aria-expanded',String(!mobileLayout.matches));
setAvatar($('heroPhoto'),'idle');
mountChat();
renderChrome();
fitPrompt();


setAvatar(document.getElementById('brandPhoto'), 'idle');
document.querySelector('.shell').inert = false;
