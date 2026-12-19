(() => {
  'use strict';

  // English remains in the HTML as a readable, search-friendly no-JS fallback.
  // Only trusted, locally authored translations are rendered as HTML below.
  const chinese = {
    'badge.iclrCount': '2 篇',
    'news.iclr': '🎉 <a href="#rivet">RIVET</a> 和 <a href="#terraweave">TerraWeave</a> 获 <strong>ICLR 2027</strong> 录用！',
    'news.cvpr': '📝 <a href="#selectrelay">SelectRelay</a> 和 <a href="#geocooker">GeoCooker</a> 已投稿至 <strong>CVPR 2027</strong>。',
    'link.figure': '方法图',
    'venue.terraweave': '<span class="venue-name">ICLR 2027</span> · 第四作者',
    'paper.terraweave': '工具调用成功后，下一步需要的数据仍可能缺失。TerraWeave 检查每一步是否满足后续任务的前提条件，据此训练智能体，并从同一状态出发，对比启用与停用一项技能时的结果，判断该技能是否值得保留。',
    'figure.terraweave.alt': 'TerraWeave 根据已验证的执行状态训练策略并评估技能',
    'figure.terraweave.open': '查看 TerraWeave 方法图原图（在新标签页打开）',
    'venue.selectrelay': '<span class="venue-name">已投稿至 CVPR 2027</span> · 第一作者',
    'paper.selectrelay': '给“离电线杆最近的车”换色或把它移除，编辑器都应选中同一辆车。SelectRelay 从指代分割标注中学习目标选择规则，让不同编辑操作复用同一选择，无需为每条新规则额外收集编辑图像对。',
    'figure.selectrelay.alt': 'SelectRelay 在不同编辑操作间共享目标地址，并按操作读取图像特征',
    'figure.selectrelay.open': '查看 SelectRelay 方法图原图（在新标签页打开）',
    'venue.geocooker': '<span class="venue-name">已投稿至 CVPR 2027</span> · 第四作者',
    'paper.geocooker': '训练预算有限时，下一次实验该改模型的哪一部分？GeoCooker 从小目标定位不准等具体问题出发，提出可执行的改进方案，再用实际训练和评测得到的增益引导树搜索，选择下一轮实验。',
    'figure.geocooker.alt': 'GeoCooker 用遥感任务诊断和实测增益引导 EO-UCT 搜索',
    'figure.geocooker.open': '查看 GeoCooker 方法图原图（在新标签页打开）',
    'name': '张晖耀',
    'tagline': '🎓 中国科学院大学硕士研究生 <span>·</span> 🧠 多模态推理 <span>·</span> 🔬 统一视觉理解与生成',
    'language.label': '页面语言',
    'about.intro': '你好，我是<strong>张晖耀</strong>，目前在<a href="https://english.ucas.ac.cn/" target="_blank" rel="noreferrer">中国科学院大学（UCAS）</a>攻读计算机技术硕士，师从李叶老师。同时，我也在<strong>清华大学 THUNLP 与启元实验室</strong>开展科研合作，由郭宗昊老师指导。此前，我曾在中国电信 TeleAI · 星辰通用人工智能实验室实习。',
    'about.research': '我的研究方向是<strong>多模态推理</strong>与<strong>统一视觉理解和生成</strong>。我关注模型如何依据视觉证据作出判断，如何在不同编辑操作中选中同一个目标，以及对地观测智能体如何验证工具返回的结果。',
    'badge.eccvCount': '2 篇',
    'badge.authorRole': '一作／共同一作',
    'badge.authorCount': '4 篇',
    'badge.scope': '统计下方选列论文中的第一作者或共同第一作者成果',
    'about.details': '详细介绍',
    'about.detailResearch': '在 <a href="#selectrelay">SelectRelay</a> 中，我研究如何让图像编辑模型复用从分割任务中学到的目标选择规则。在对地观测方向，我们通过 <a href="#terraweave">TerraWeave</a> 和 <a href="#geocooker">GeoCooker</a> 研究智能体如何从工具执行结果中学习，以及如何依据实验结果选择下一步的模型改进方案。',
    'about.background': '<a href="#rivet">CROSS-Bench 与 RIVET</a> 关注视觉证据是否真正影响了它所支持的候选答案。RIVET 和 TerraWeave 均获 <strong>ICLR 2027</strong> 录用。此前，我还研究了无外部提示分割（IP-SAM）与细长结构建模（FGOS-Net），两篇工作均获 <strong>ECCV 2026</strong> 录用。',
    'nav.email': '<span>✉️</span>邮箱',
    'nav.scholar': '<span>🎓</span>谷歌学术',
    'nav.wechat': '<span>💬</span>微信',
    'nav.publications': '<span>📄</span>论文成果',
    'contact.invite': '欢迎交流科研想法，也欢迎因共同的兴趣认识彼此。邮箱：<a href="mailto:zhanghuiyao25@mails.ucas.ac.cn">zhanghuiyao25@mails.ucas.ac.cn</a>，或通过微信联系我。',
    'contact.links': '联系方式与学术链接',
    'contact.wechatTitle': '微信联系',
    'contact.close': '关闭微信联系卡片',
    'contact.qrAlt': '我的微信联系卡片，扫描二维码添加好友。',
    'contact.note': '欢迎交流科研想法与共同兴趣。添加时请简单介绍一下自己。',
    'contact.full': '查看二维码原图 ↗',
    'section.news': '近期动态',
    'news.scholarship': '🎓 我获得了<strong>2026 年硕士研究生国家奖学金</strong>！',
    'news.rivet': '🎉 我们公开了 <a href="https://arxiv.org/abs/2610.09550" target="_blank" rel="noreferrer">CROSS-Bench 与 RIVET</a>，研究视觉证据与候选答案之间的绑定及使用。',
    'news.qiyuan': '🔬 我加入<strong>清华大学 THUNLP 与启元实验室</strong>开展科研合作，研究统一视觉理解与生成。',
    'news.eccv': '🎉 <a href="https://arxiv.org/abs/2603.27250" target="_blank" rel="noreferrer">IP-SAM</a> 和 <a href="https://arxiv.org/abs/2603.28503" target="_blank" rel="noreferrer">FGOS-Net</a> 被 <strong>ECCV 2026</strong> 录用！',
    'news.teleai': '🧑‍💻 我加入<strong>中国电信 TeleAI · 星辰通用人工智能实验室</strong>，担任<strong>视觉理解研发中心实习生</strong>，研究多模态推理与 MLLM 后训练。',
    'news.fgos': '🎉 我们公开了 <a href="https://arxiv.org/abs/2603.28503" target="_blank" rel="noreferrer">FGOS-Net</a>，研究面向细长结构的状态空间模型。',
    'news.fluxamba': '🎉 我们公开了 <a href="https://arxiv.org/abs/2601.17288" target="_blank" rel="noreferrer">Fluxamba</a>，用于地质线性构造分割。',
    'news.argus': '🎉 我们公开了 <a href="https://arxiv.org/abs/2508.18050" target="_blank" rel="noreferrer">ArgusCogito</a>，一个跨模态思维链推理框架。',
    'news.grape': '🍇 <strong>YOLOv8-GP</strong> 发表于 <strong>Computers and Electronics in Agriculture</strong>（<strong>SCI Q1</strong>）。',
    'section.education': '教育经历',
    'education.ucas': '中国科学院大学（UCAS）',
    'education.masters': '计算机技术专业硕士研究生 · 李叶老师指导',
    'education.scholarship': '<strong>2026 年硕士研究生国家奖学金</strong>',
    'education.mastersFocus': '研究方向：多模态推理、基础模型适配与统一视觉理解生成。',
    'education.gxu': '广西大学',
    'education.bachelors': '工学学士（机械电子工程） · 陈继清老师指导',
    'education.bachelorsFocus': '具备机电系统、计算机视觉与机器人方向的交叉学科背景。',
    'section.experience': '科研经历',
    'date.present': '至今',
    'experience.qiyuan': '清华大学 THUNLP 与启元实验室',
    'experience.qiyuanRole': '<strong>科研合作</strong> · 郭宗昊老师指导',
    'experience.qiyuanResearch': '以 BAGEL 为主要基础模型，研究视觉理解、指代分割与图像编辑之间的对象对应及空间一致性，负责模型架构设计、实现与训练评测。相关研究仍在进行中。',
    'experience.teleai': '中国电信 TeleAI · 星辰通用人工智能实验室',
    'experience.teleaiRole': '<strong>视觉理解研发中心实习生</strong> · 王楚轶老师指导',
    'experience.teleaiResearch': '开展多模态推理与后训练研究，设计 CROSS-Bench 评测协议与 RIVET 接口，检验视觉证据是否作用于它所支持的候选答案，并将证据绑定与决策更新强度分开建模。',
    'experience.tecsu': '中国科学院空间应用工程与技术中心',
    'experience.tecsuRole': '<strong>硕士研究生</strong> · 李叶老师指导',
    'experience.tecsuResearch': '研究提示条件基础模型适配、跨模态推理与几何感知状态空间模型，面向伪装目标、医学图像及遥感影像分割等任务。',
    'section.publications': '代表论文',
    'link.scholar': '[谷歌学术]',
    'link.paper': '论文',
    'link.projectPage': '项目主页',
    'venue.rivet': '<span class="venue-name">ICLR 2027</span> · 第一作者',
    'venue.fgos': '<span class="venue-name">ECCV 2026</span> · 第二作者',
    'venue.ipsam': '<span class="venue-name">ECCV 2026</span> · 第一作者',
    'venue.fluxamba': '<span class="venue-name">arXiv 预印本，2026</span> · 第二作者 · 在审',
    'venue.argus': '<span class="venue-name">arXiv 预印本，2025</span> · 共同第一作者 · 在审',
    'venue.grape': '<span class="venue-name" lang="en" translate="no">Computers and Electronics in Agriculture</span> · SCI Q1 · 2024',
    'paper.rivet': '模型即使读对了图像中的线索，也可能用它支持错误的答案。CROSS-Bench 检验当线索与候选答案的对应关系改变时，证据的影响能否随之转移。RIVET 为每个候选答案分别组合证据，并独立控制证据对判断的影响强度。',
    'paper.fgos': '常规逐行扫描会让状态传播横穿细长目标，而不是沿其走向延续。FGOS-Net 通过频率—几何解耦与几何条件扫描，保持与结构方向一致的连续传播。',
    'paper.ipsam': '针对自动部署时缺少人工提示的接口失配，IP-SAM 通过内生提示生成与背景门控，恢复 SAM2 原生的提示条件解码；实验覆盖伪装目标、显著目标与医学息肉分割。',
    'paper.fluxamba': '刚性扫描路径容易割裂弯曲地质结构。Fluxamba 结合拓扑感知的特征校正与方向敏感的上下文聚合，在行星与地球遥感影像中保持微弱线性构造的连续性。',
    'paper.argus': '针对目标与背景高度相似的分割难题，ArgusCogito 将全局场景推理、聚焦定位与迭代掩码细化串联为零样本跨模态推理流程，并在伪装目标与医学图像分割中验证其适用性。',
    'paper.grape': '多阶段的果实检测与采摘点定位增加了机器人采摘的处理复杂度。YOLOv8-GP 以轻量化关键点检测网络同步预测葡萄果串与采摘点。',
    'section.life': '科研之外',
    'life.tea': '我很享受一个人待着的时光。无论是在工位还是家里，泡上一壶茶，就能安安静静地做很久自己喜欢的事。有时是学习、写代码，琢磨手头的研究；有时是读书、看电影，或者追几集动漫。遇到真正喜欢的作品，故事里的人物和情节，往往会在脑海里停留很久。',
    'life.running': '我也很喜欢运动，尤其是跑步。晚上戴上耳机，听着音乐，迎着风跑起来，呼吸和脚步渐渐找到自己的节奏。我很喜欢风吹过脸颊的感觉，也一直喜欢《强风吹拂》中那些关于奔跑的画面。除了跑步，平时还会打篮球、羽毛球、乒乓球，踢足球，偶尔也和朋友打打台球。',
    'life.weekends': '周末喜欢和朋友出去走走，不一定要有明确的目的地。颐和园是我很喜欢的地方，尤其是天气晴朗的时候，沿着湖边散散步、晒晒太阳，看到喜欢的景色就随手拍下来。和朋友边走边聊，享受这样不紧不慢的下午，就很舒服。',
    'life.games': '游戏也是生活中少不了的一部分。《王者荣耀》玩得比较认真，每个赛季都会打到50星以上；《CS2》和《鸣潮》也都很喜欢。有时自己安静地玩一会儿，有时和朋友一起开黑，认真打上几局。',
    'life.balance': '我喜欢这样的日常：一个人的时候，可以安静地做自己喜欢的事；走出门，也有风、有阳光，还有朋友。',
    'section.hero': '我的英雄 · Lionel Messi',
    'hero.admiration': '梅西一直是我很敬佩的人。我喜欢他在球场上的想象力，也喜欢他对足球始终如一的热爱与投入。那些精彩的进球和耀眼的荣誉固然令人赞叹，但真正让我长久欣赏他的，还有他对身边人的责任感，以及我从他身上看到的善良与温柔。',
    'hero.barcelona': '我也很幸运，曾有机会去到巴塞罗那，走进巴萨的球场与展馆。那些曾经只能隔着屏幕看到的球衣、奖杯和熟悉的画面，如今就真实地出现在眼前。看着这些记录着岁月与荣耀的展品，那些关于足球的记忆仿佛也变得更加鲜活。这是我一直很珍惜的一段经历。',
    'hero.research': '我也希望能够像他一样，在自己热爱的领域里不断追求卓越。对我而言，这个领域是科研。我希望始终保有对新问题的好奇、对不同思路的探索，以及挑战困难问题的勇气；不只是完成一篇篇论文，更希望能够做出真正有创造力、有价值的研究。',
    'hero.aspiration': '当然，除了希望自己在专业上有所成就，我也很在意自己会成为一个怎样的人。我希望无论以后走到哪里，都能保留那份善意和责任感，认真对待身边的人，成为一个值得信赖、也让人愿意亲近的人。',
    'footer': '© 张晖耀 &nbsp;·&nbsp; 最近更新：2026 年 12 月 &nbsp;·&nbsp; <a href="https://www.goatcounter.com/help/privacy" target="_blank" rel="noreferrer">匿名访问统计</a>',
    'image.profile': '张晖耀',
    'image.ucas': '中国科学院大学校徽',
    'image.gxu': '广西大学校徽',
    'image.tsinghua': '清华大学校徽',
    'image.teleai': '中国电信 TeleAI 标识',
    'image.tecsu': '中国科学院空间应用工程与技术中心标识',
    'figure.rivet.open': '查看 RIVET 模型结构大图（在新标签页打开）',
    'figure.rivet.alt': '论文图 3：RIVET 模型结构',
    'figure.fgos.open': '查看 FGOS-Net 模型结构大图（在新标签页打开）',
    'figure.fgos.alt': 'FGOS-Net 模型结构',
    'figure.ipsam.open': '查看 IP-SAM 模型结构大图（在新标签页打开）',
    'figure.ipsam.alt': 'IP-SAM 模型结构',
    'figure.fluxamba.open': '查看 Fluxamba 模型结构大图（在新标签页打开）',
    'figure.fluxamba.alt': 'Fluxamba 模型结构',
    'figure.argus.open': '查看 ArgusCogito 模型结构大图（在新标签页打开）',
    'figure.argus.alt': 'ArgusCogito 跨模态推理框架',
    'figure.grape.open': '查看 YOLOv8-GP 模型结构大图（在新标签页打开）',
    'figure.grape.alt': 'YOLOv8-GP 葡萄果串与采摘点检测结构',
    'photo.beginnings.open': '查看梅西与罗纳尔迪尼奥的完整照片（在新标签页打开）',
    'photo.beginnings.alt': '年轻的梅西在罗纳尔迪尼奥背上庆祝',
    'photo.lights.open': '查看球场灯光下的梅西原图（在新标签页打开）',
    'photo.lights.alt': '灯光下的梅西与远处的看台',
    'photo.road.open': '查看梅西走过世界杯奖杯的原图（在新标签页打开）',
    'photo.road.alt': '梅西从世界杯奖杯旁走过',
    'photo.together.open': '查看苏亚雷斯、内马尔与梅西的原图（在新标签页打开）',
    'photo.together.alt': '苏亚雷斯、内马尔与梅西并肩庆祝',
    'photo.ten.open': '查看梅西举起十号球衣的原图（在新标签页打开）',
    'photo.ten.alt': '梅西举起巴塞罗那十号球衣',
    'photo.joy.open': '查看梅西微笑的原图（在新标签页打开）',
    'photo.joy.alt': '身穿阿根廷训练服微笑的梅西',
    'photo.crest.open': '查看我与巴塞罗那队徽的合影（在新标签页打开）',
    'photo.crest.alt': '我站在巴塞罗那队徽旁',
    'photo.exhibition.open': '查看我在梅西展区的完整照片（在新标签页打开）',
    'photo.exhibition.alt': '我在梅西展区观看奖杯与球衣',
    'photo.trophies.open': '查看我在奖杯展厅的完整照片（在新标签页打开）',
    'photo.trophies.alt': '我在巴塞罗那奖杯展厅的留影'
  };

  const storageKey = 'huiyao-homepage-language';
  const switcher = document.querySelector('.language-switch');
  const newsList = document.getElementById('news-list');
  const newsButton = document.getElementById('news-toggle-btn');
  const announcement = document.getElementById('language-status');
  const description = document.querySelector('meta[name="description"]');
  const englishTitle = document.title;
  const englishDescription = description?.content || '';

  // Do not replace outer sections: anchors, open details and expanded news survive.
  const contentNodes = [...document.querySelectorAll('[data-i18n]')].map(node => ({
    node, key: node.dataset.i18n, english: node.innerHTML
  }));
  const attributeNodes = ['alt', 'title', 'aria'].flatMap(kind => {
    const attribute = kind === 'aria' ? 'aria-label' : kind;
    return [...document.querySelectorAll(`[data-i18n-${kind}]`)].map(node => ({
      node, attribute, key: node.getAttribute(`data-i18n-${kind}`), english: node.getAttribute(attribute)
    }));
  });
  const dateNodes = [...document.querySelectorAll('.edu-years time, .exp-period time, [data-month]')].map(node => ({
    node, english: node.textContent, month: node.getAttribute('datetime') || node.dataset.month
  }));
  let currentLanguage = 'en';

  function normalizeLanguage(value) {
    if (typeof value !== 'string') return null;
    const normalized = value.toLowerCase();
    return normalized === 'en' ? 'en' : ['zh', 'zh-cn'].includes(normalized) ? 'zh' : null;
  }

  function readPreference() {
    const fromUrl = normalizeLanguage(new URL(window.location.href).searchParams.get('lang'));
    if (fromUrl) return fromUrl;
    try {
      return normalizeLanguage(window.localStorage.getItem(storageKey)) || 'en';
    } catch {
      return 'en';
    }
  }

  function updateNewsButton() {
    const expanded = newsList.classList.contains('news-expanded');
    newsButton.setAttribute('aria-expanded', String(expanded));
    newsButton.textContent = currentLanguage === 'zh'
      ? (expanded ? '收起动态 ▴' : '更多动态 ▾')
      : (expanded ? 'Show less ▴' : 'Show more ▾');
  }

  function setLanguage(language, { remember = false, writeUrl = false, announce = false } = {}) {
    currentLanguage = normalizeLanguage(language) || 'en';
    const isChinese = currentLanguage === 'zh';
    document.documentElement.lang = isChinese ? 'zh-CN' : 'en';
    document.title = isChinese ? '张晖耀 | 学术主页' : englishTitle;
    if (description) description.content = isChinese
      ? '张晖耀的个人学术主页：中国科学院大学硕士研究生，研究多模态推理、统一视觉理解与生成，以及对地观测智能体。'
      : englishDescription;

    contentNodes.forEach(({ node, key, english }) => {
      node.innerHTML = isChinese && Object.hasOwn(chinese, key) ? chinese[key] : english;
    });
    attributeNodes.forEach(({ node, attribute, key, english }) => {
      node.setAttribute(attribute, isChinese && Object.hasOwn(chinese, key) ? chinese[key] : english);
    });
    dateNodes.forEach(({ node, english, month }) => {
      node.textContent = isChinese ? month.replace('-', '.') : english;
    });
    switcher.querySelectorAll('button').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.language === currentLanguage));
    });
    updateNewsButton();

    if (remember) {
      try { window.localStorage.setItem(storageKey, currentLanguage); } catch { /* Storage can be disabled. */ }
    }
    if (writeUrl) {
      try {
        const url = new URL(window.location.href);
        url.searchParams.set('lang', currentLanguage);
        window.history.replaceState(window.history.state, '', url);
      } catch { /* Language switching also works when history is restricted. */ }
    }
    if (announce) announcement.textContent = isChinese ? '页面已切换为中文。' : 'Page language switched to English.';
  }

  switcher.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.language, {
      remember: true, writeUrl: true, announce: true
    }));
  });
  newsButton.addEventListener('click', () => {
    newsList.classList.toggle('news-expanded');
    updateNewsButton();
  });
  window.addEventListener('popstate', () => setLanguage(readPreference()));

  setLanguage(readPreference());
  switcher.hidden = false;
  newsButton.hidden = false;
})();
