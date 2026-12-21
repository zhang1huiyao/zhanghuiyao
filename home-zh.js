(() => {
'use strict';
const alternate = {"header.brand":"Huiyao Zhang <span lang=\"zh-CN\">张晖耀</span>","chapter.about":"About","chapter.news":"News","chapter.publications":"Research","chapter.experience":"Experience","chapter.education":"Education","chapter.honors":"Honors","chapter.miscellaneous":"Beyond Research","name":"Huiyao Zhang <small lang=\"zh-CN\">张晖耀</small>","ucas.role":"Master’s student","ucas.org":"<span class=\"full-school\">University of Chinese Academy of Sciences</span><span class=\"short-school\">UCAS</span>","thu.role":"Research collaboration","thu.org":"<a href=\"https://nlp.csai.tsinghua.edu.cn/\" target=\"_blank\" rel=\"noreferrer\">THUNLP</a> &amp; <a href=\"#qiyuan\">QIYUAN Lab</a><span class=\"full-prefix\">, <a href=\"#qiyuan\">Tsinghua<span class=\"uni-tail\"> University</span></a></span>","about.research":"I study <strong><span class=\"keep\">multimodal reasoning</span></strong> and <strong>unified visual understanding and generation</strong>. I am particularly interested in how models learn these abilities and when they can transfer and combine them to solve unfamiliar tasks. My long-term goal is to build agents that model their environment, anticipate the consequences of their actions, and <span class=\"keep\">plan under uncertainty</span>.","about.open":"Research Overview","about.intro":"I have authored four papers accepted at <a href=\"#iclr\"><span class=\"keep\">ICLR 2027</span></a> and <a href=\"#eccv\"><span class=\"keep\">ECCV 2026</span></a>, including one <strong><span class=\"keep\">first-author paper</span></strong> at each conference. <span class=\"keep\">I received</span> the <a class=\"honor\" href=\"#honors\"><span class=\"keep\">2026 National Scholarship</span> for <span class=\"keep\">Master’s Students</span></a>.","about.mentors":"I am advised by <strong><span class=\"keep\">Prof. Ye Li</span></strong> at the <a href=\"#tecsu\">Chinese Academy of Sciences</a>. I studied visual reasoning as an intern at <a href=\"#teleai\">TeleAI</a> and now work with <a href=\"#qiyuan\">THUNLP and <span class=\"keep\">QIYUAN Lab</span></a> at Tsinghua on multimodal foundation models and agents for <span class=\"keep\">Earth observation</span>.","nav.scholar":"Scholar","nav.wechat":"WeChat","about.details":"Research Overview","profile.perception":"<strong>Visual Perception and Representation Learning</strong>My early work in machine vision focused on object localization and fine-grained segmentation. As the field moved from task-specific models to large-scale visual pretraining, I became interested in what a visual representation should preserve. Changes in pose or position may be irrelevant to object recognition, yet the same changes can determine whether a model infers a spatial relation or edits an image correctly.","profile.reasoning":"<strong>Multimodal Reasoning</strong>As models learn to interleave language, images, and tool use, very different reasoning paths can lead to the same answer. This poses a challenge for multimodal post-training. A correct answer alone tells us little about which steps a model should learn to repeat.","profile.unified":"<strong>Unified Understanding and Generation</strong>Shared architectures allow a single model to understand and generate images. I study when training on one task improves performance on another. One test is whether a model can combine skills in ways it has never seen during training. To understand how shared representations and training objectives affect this ability, I look for gains that persist when training data and compute are held constant.","profile.interaction":"At inference time, a model can generate an image to test a hypothesis or simulate a transformation in latent space. I am interested in how the model decides which possibilities to explore and whether it uses the results to revise its judgment.","profile.agents":"<strong>World Models and Interactive Agents</strong>For an agent planning its next move, the question is how the scene would evolve under different actions. I want to understand how agents use world models to compare possible futures, revise their predictions as new observations arrive, and adapt their plans in unfamiliar environments.","about.close":"Collapse overview","contact.wechatTitle":"Connect on WeChat","contact.note":"Happy to connect over research, ideas, or shared interests. Please include a brief introduction when adding me.","contact.full":"Open full-size QR code ↗","section.news":"News","news.iclr":"<a href=\"#rivet\">RIVET</a> and <a href=\"#terraweave\">TerraWeave</a> were accepted at <strong class=\"conf\"><span class=\"keep\">ICLR 2027</span></strong>.","news.scholarship":"I received the <strong>2026 National Scholarship for Master’s Students</strong>.","news.rivet":"We completed <a href=\"https://arxiv.org/abs/2610.09550\" target=\"_blank\" rel=\"noreferrer\"><span class=\"keep\">CROSS-Bench</span> and RIVET</a>.","news.qiyuan":"I began working with <a href=\"#qiyuan\">THUNLP and <span class=\"keep\">QIYUAN Lab</span></a> at Tsinghua on SenseNova for <span class=\"keep\">remote sensing</span>.","news.eccv":"<a href=\"https://arxiv.org/abs/2603.27250\" target=\"_blank\" rel=\"noreferrer\"><span class=\"keep\">IP-SAM</span></a> and <a href=\"https://arxiv.org/abs/2603.28503\" target=\"_blank\" rel=\"noreferrer\"><span class=\"keep\">FGOS-Net</span></a> were accepted at <strong class=\"conf\"><span class=\"keep\">ECCV 2026</span></strong>.","news.teleai":"I joined <a href=\"#teleai\">TeleAI’s <span class=\"keep\">Xingchen AGI Lab</span></a> as a research intern in visual reasoning.","news.fgos":"We released <a href=\"https://arxiv.org/abs/2603.28503\" target=\"_blank\" rel=\"noreferrer\"><span class=\"keep\">FGOS-Net</span></a> for thin-structure segmentation with state space models.","news.fluxamba":"We released <a href=\"https://arxiv.org/abs/2601.17288\" target=\"_blank\" rel=\"noreferrer\">Fluxamba</a> for geological lineament segmentation.","news.argus":"We released <a href=\"https://arxiv.org/abs/2508.18050\" target=\"_blank\" rel=\"noreferrer\">ArgusCogito</a>, a multimodal <span class=\"keep\">chain-of-thought</span> framework.","news.grape":"<strong><span class=\"keep\">YOLOv8-GP</span></strong> was published in <strong>Computers and Electronics in Agriculture</strong> (<strong>SCI Q1</strong>).","section.publications":"Research","research.count":"<span class=\"unit\" tabindex=\"-1\" id=\"iclr\"><b>ICLR 2027</b><span class=\"count\">× 2</span><a href=\"#rivet\">RIVET</a><a href=\"#terraweave\">TerraWeave</a></span><span class=\"unit\" tabindex=\"-1\" id=\"eccv\"><b>ECCV 2026</b><span class=\"count\">× 2</span><a href=\"#ipsam\">IP-SAM</a><a href=\"#fgos\">FGOS-Net</a></span>","link.scholar":"Google Scholar ↗","topic.link.featured":"Selected Work","topic.short.featured":"Selected","topic.link.agents":"Reasoning &amp; Agents","topic.short.agents":"Reasoning &amp; Agents","topic.link.perception":"Visual Perception","topic.short.perception":"Perception","topic.title.featured":"Selected Work","link.paper":"Paper","topic.title.agents":"Multimodal Reasoning &amp; Agents","group.agents.note":"Tool use, experimental feedback, and policy learning","link.projectPage":"Project Page","link.code":"Code","topic.title.perception":"Visual Perception","group.perception.note":"Segmentation, geometric structure, and localization","section.experience":"Research Experience","date.present":"Present","experience.qiyuan":"THUNLP &amp; <span class=\"keep\">QIYUAN Lab</span>, Tsinghua University","experience.qiyuanRole":"<span class=\"role-main\"><strong>Research Collaboration</strong></span><span class=\"role-extra\">Mentored by <span class=\"keep\">Zonghao Guo</span></span>","experience.qiyuanResearch":"<strong>Multimodal models for Earth observation.</strong> At QIYUAN Lab, I study how general-purpose models adapt to geospatial tasks. I contributed to training and evaluating a remote sensing version of <strong>SenseNova</strong> on data our team curated, covering all downstream tasks in the project. We plan to open-source the model. I also compared <span class=\"keep\">SenseNova-Vision</span>, BAGEL, and Cheers on referring segmentation and evaluated how well <span class=\"keep\">SenseNova-Vision</span> transfers across datasets.","experience.qiyuanMethods":"<strong>Remote sensing agents.</strong> My work on trajectory distillation focuses on which tool-use demonstrations help agents learn to solve geospatial tasks. I sample execution traces and compare the original imagery, cropped regions, and tool outputs at each step to distinguish recognition errors from incomplete observations and faulty reasoning.","experience.teleai":"<span class=\"role-main\">TeleAI, China Telecom</span><span class=\"role-extra\"><span class=\"keep\">Xingchen AGI Lab</span></span>","experience.teleaiRole":"<span class=\"role-main\"><strong>Research Intern, Visual Understanding R&amp;D Center</strong></span><span class=\"role-extra\">Mentored by <span class=\"keep\">Chuyi Wang</span></span>","experience.teleaiResearch":"At TeleAI, <span class=\"keep\">I studied</span> visual reasoning and multimodal <span class=\"keep\">post-training</span>. I designed paired counterfactual tests for <span class=\"keep\">CROSS-Bench</span> to measure whether a model ignores irrelevant cues and redirects its confidence when a cue supports a different answer.","experience.teleaiMethods":"I developed <a href=\"#rivet\">RIVET</a> and compared it with a fusion baseline under matched training conditions to study the effect of grouping observations by candidate answer. <span class=\"keep\">I evaluated</span> the method across four frozen backbones, including <span class=\"keep\">Qwen2.5-VL</span> and <span class=\"keep\">InternVL3.5</span>.","experience.tecsu":"Technology and Engineering Center for Space Utilization, CAS","experience.tecsuRole":"<span class=\"role-main\"><strong>Graduate Student Researcher</strong></span><span class=\"role-extra\">Supervised by <span class=\"keep\">Prof. Ye Li</span></span>","experience.tecsuResearch":"<strong>Independent research.</strong> I initiated <a href=\"#selectrelay\">SelectRelay</a> to investigate whether object selection rules learned from segmentation could transfer across editing operations. <span class=\"keep\">I designed</span> a shared representation of the target and an attention router that selects source features for each operation. <span class=\"keep\">I adapted</span> BAGEL and OmniGen2 with LoRA, ran controlled experiments, and scaled distributed training and inference to roughly <span class=\"keep\">100 accelerators</span>.","experience.planar":"<strong>Visual perception and scientific imaging.</strong> My work on <a href=\"#ipsam\"><span class=\"keep\">IP-SAM</span></a> addressed automatic prompt generation, while <a href=\"#fgos\"><span class=\"keep\">FGOS-Net</span></a> focused on preserving the connectivity of thin structures. For the <span class=\"keep\">Shenzhou-20</span> planarian regeneration experiment, <span class=\"keep\">I developed</span> <strong><span class=\"keep\">Planar-SAM</span></strong> to extract body contours from microscopy images. It combines automatic foreground and background prompts with multiscale boundary refinement to separate the contours from bubbles and ring artifacts, enabling quantitative analysis of changes in body shape.","section.education":"Education","education.ucas":"University of Chinese Academy of Sciences (UCAS)","education.masters":"<span class=\"role-main\">M.S. in Computer Technology (expected 2028)</span><span class=\"role-extra\">Advised by Prof. Ye Li</span>","education.mastersFocus":"Graduate research at the <a href=\"#tecsu\">Technology and Engineering Center for Space Utilization</a>, Chinese Academy of Sciences.","education.gxu":"Guangxi University","education.bachelors":"B.Eng. in Mechatronic Engineering, supervised by <span class=\"keep\">Prof. Jiqing Chen</span>","education.bachelorsFocus":"I ranked in the <strong>top 5%</strong> of my major. My undergraduate research in <span class=\"keep\">machine vision</span> combined object detection and keypoint localization for <a href=\"#grape\"><span class=\"keep\">robotic harvesting</span></a>.","section.honors":"Selected Honors &amp; Awards","awards.scholarships":"Scholarships &amp; Distinctions","awards.scholarships0":"National Scholarship for Master’s Students","awards.scholarships1":"Outstanding Student, UCAS","awards.scholarships2":"Outstanding Graduate, Guangxi University","awards.scholarships3":"Guangxi Government Scholarship","awards.scholarships4":"National Encouragement Scholarship","awards.teams":"Paper &amp; Team Awards","awards.teams0":"IPICE Best Paper Award · MouseAgent <small>(third author)</small>","awards.teams1":"iGEM · Bronze Medal <small>(student team lead)</small>","awards.teams2":"China International College Students’ Innovation Competition · Two national bronze awards","awards.teams3":"Challenge Cup · National Silver Award","awards.teams4":"National Energy Conservation and Emission Reduction Competition · Third Prize","event.caption":"Conference Presentation","event.poster":"<b>ECCV 2026</b> · Malmö, Sweden · September 2026","event.text":"As first author, I presented <a href=\"#ipsam\"><span class=\"keep\">IP-SAM</span></a> at the main conference poster session. I discussed the design, experimental results, and limitations of automatic prompting with fellow researchers.","section.life":"Beyond Research","life.tea":"I can happily spend an afternoon with a pot of tea and a problem I haven’t solved yet. Sometimes I end up writing code, sometimes reading a book or watching a few episodes of anime. The best stories tend to stay with me long after the credits roll.","life.running":"I like running in the evening, with music in my headphones and the wind on my face. There’s a moment when my breathing settles into the rhythm of my footsteps. It reminds me of the running scenes in <em>Run with the Wind</em>. I also play basketball, badminton, table tennis and football, and occasionally shoot pool with friends.","life.weekends":"On sunny weekends, I often walk around the Summer Palace with friends, stopping by the lake to take photos. We also play <em>Honor of Kings</em> online. I take it seriously enough to pass 50 stars each season. I enjoy <em>Counter-Strike 2</em> and <em>Wuthering Waves</em> too.","section.hero":"My Hero · Lionel Messi","hero.admiration":"What I love about watching Lionel Messi is his imagination. Even after years of following his games, I still find myself surprised by the pass he sees or the space he finds. I admire the responsibility he takes for his team and the warmth he shows the people around him.","hero.barcelona":"In Barcelona, I visited FC Barcelona’s stadium and museum. Standing in front of the shirts and trophies, I kept remembering matches I had watched from far away. It felt strange and wonderful to be so close to objects I had known for years only through a screen.","hero.research":"In my own work, I hope to keep that sense of curiosity and the patience to stay with a difficult problem. I also hope to be someone my colleagues and friends can count on.","jump.top":"Back to top ↑","footer":"<span>© Huiyao Zhang</span><span>Updated Dec. 2026</span><a href=\"https://www.goatcounter.com/help/privacy\" target=\"_blank\" rel=\"noreferrer\">Anonymous analytics</a>","fig.zoom":"Zoom","fig.close":"Close","fig.source":"Full size ↗","contact.close":"Close WeChat contact card","contact.links":"Contact and academic links","contact.qrAlt":"My WeChat contact card. Scan the QR code to add me.","figure.argus.alt":"ArgusCogito reasoning framework","figure.argus.open":"Open full-size ArgusCogito architecture","figure.fgos.alt":"FGOS-Net model architecture","figure.fgos.open":"Open full-size FGOS-Net architecture","figure.fluxamba.alt":"Fluxamba model architecture","figure.fluxamba.open":"Open full-size Fluxamba architecture","figure.geocooker.alt":"GeoCooker uses remote sensing diagnostics and measured gains to guide EO-UCT search","figure.geocooker.open":"Open the full-size GeoCooker figure","figure.grape.alt":"YOLOv8-GP grape and picking-point detection architecture","figure.grape.open":"Open full-size YOLOv8-GP architecture","figure.ipsam.alt":"IP-SAM model architecture","figure.ipsam.open":"Open full-size IP-SAM architecture","figure.rivet.alt":"RIVET model architecture from Figure 3 of the paper","figure.rivet.open":"Open full-size RIVET architecture","figure.selectrelay.alt":"SelectRelay Figure 1. Learning a selection rule from masks, selecting a car in a new scene, and reusing that selection for recoloring and removal.","figure.selectrelay.open":"Enlarge SelectRelay Figure 1","figure.terraweave.alt":"TerraWeave links verified execution states to policy learning and skill evaluation","figure.terraweave.open":"Open the full-size TerraWeave figure","header.menu":"Section menu","image.gxu":"Guangxi University","image.profile":"Huiyao Zhang","image.tecsu":"Technology and Engineering Center for Space Utilization","image.teleai":"TeleAI","image.tsinghua":"Tsinghua University","image.ucas":"UCAS","jump.label":"Sections","language.label":"Page language","photo.beginnings.alt":"A young Lionel Messi celebrating on Ronaldinho's back","photo.beginnings.open":"View full photo: Beginnings (opens in a new tab)","photo.crest.alt":"Huiyao standing beside a large FC Barcelona crest","photo.crest.open":"View full photo: Huiyao at the FC Barcelona crest (opens in a new tab)","photo.exhibition.alt":"Huiyao looking at Messi's trophies and shirt beside a large photograph of Messi","photo.exhibition.open":"View full photo: Huiyao at the Messi exhibition (opens in a new tab)","photo.joy.alt":"Lionel Messi smiling in an Argentina training shirt","photo.joy.open":"View full photo: Still the same joy (opens in a new tab)","photo.lights.alt":"Lionel Messi on a floodlit pitch, with the stands behind him","photo.lights.open":"View full photo: Under the lights (opens in a new tab)","photo.road.alt":"Lionel Messi walking past the World Cup trophy","photo.road.open":"View full photo: The long road (opens in a new tab)","photo.ten.alt":"Lionel Messi holding up his number 10 Barcelona shirt","photo.ten.open":"View full photo: The number 10 (opens in a new tab)","photo.together.alt":"Luis Suárez, Neymar, and Lionel Messi celebrating together","photo.together.open":"View full photo: Better together (opens in a new tab)","photo.trophies.alt":"Huiyao standing between trophy displays in the FC Barcelona exhibition","photo.trophies.open":"View full photo: Huiyao in the trophy hall (opens in a new tab)","topic.aria.agents":"Multimodal Reasoning and Agents, 3 papers","topic.aria.featured":"Selected work, 2 papers","topic.aria.perception":"Visual Perception, 4 papers","topics.nav":"Browse research by topic","profile.learning":"I use controlled interventions to distinguish steps that change a prediction from those that improve it. I study how process supervision can help a model decide when to gather more information, reason in language, or transform a visual representation within a fixed inference budget.","news.completed":"We completed our work on <a href=\"#selectrelay\">SelectRelay</a> and <a href=\"#geocooker\">GeoCooker</a>.","study.rivet.more":"Study details","study.rivet.read":"<span class=\"finding-line\"><strong>Accuracy and evidence use.</strong> CROSS-Bench contains 28,000 decision problems. In paired tests we made a cue irrelevant or changed which answer it supported. Normalized effect transfer measures how much of the cue’s influence shifts to that answer. On the 960-case intervention set, unconstrained fusion was more accurate than RIVET (84.58% vs. 83.33%). Yet its normalized effect transfer was lower (0.072 vs. 0.651), measured on each method’s own eligible cases.</span><span class=\"finding-line\"><strong>Matched comparison.</strong> With the same predicted evidence, capacity, and training, the fusion baseline scored <strong>0.512</strong> on 547 cases and RIVET <strong>0.651</strong> on 521. Each method was scored where the original cue helped it (arXiv v2, Table 1b).</span><span class=\"finding-line\"><strong>Shared cases.</strong> On the 489 cases where both benefited, the scores were <strong>0.526</strong> and <strong>0.643</strong> (conference manuscript). The average accuracy gain above uses the full test set and a separate baseline for each backbone (Table 2a).</span>","study.rivet.summary":"Higher accuracy can mask a failure to update confidence when visual evidence shifts to favor another answer. RIVET groups cues by candidate answer and controls the size of each update. On 5,600 <span class=\"keep\">CROSS-Bench</span> questions, four frozen backbones gained <b><span class=\"keep\">5.70 percentage points</span></b> in mean accuracy over their baselines without <span class=\"keep\">auxiliary evidence</span>.","topic.lead.rivet":"Multimodal Reasoning","venue.rivet":"<span class=\"venue-name\"><span class=\"keep\">ICLR 2027</span></span> · <span class=\"keep\">First author</span>","study.selectrelay.more":"Study details","study.selectrelay.read":"Each target is tested independently on recoloring, material replacement, pattern replacement, and removal. Each edit starts from the original image and must preserve unrelated content. With matched initial weights and training data, success per request on BAGEL rose from <span class=\"keep\">64.2% to 70.7%</span>. With 512 additional editing pairs for the new rules, the native editor reached 70.3% per request and succeeded on all four edits for <strong>26.0%</strong> of targets, compared with <strong>29.7%</strong> for SelectRelay without those pairs. On OmniGen2, the proportion of targets passing all four edits rose from <span class=\"keep\">10.1% to 16.8%</span>.","study.selectrelay.summary":"SelectRelay combines object selection rules learned from segmentation masks with editing skills learned from image pairs. It lets an editor apply a new rule across multiple operations without new editing pairs for that rule. On BAGEL, the share of targets for which all four edits succeeded rose from <b><span class=\"keep\">19.6% to 29.7%</span></b>.","topic.lead.selectrelay":"Unified Understanding and Generation","venue.selectrelay":"<span class=\"venue-name\">Manuscript, 2026</span> · <span class=\"keep\">First author</span>","study.terraweave.more":"Results","study.terraweave.read":"We estimated the contribution of each skill by freezing the policy and running it from the same execution state with and without the skill. With matched rollout budgets for policy training, TerraWeave scored 50.37% on answer quality and 77.01% on generation tool execution, compared with 48.11% and 74.25% for ReSkill. With the skill bank disabled at inference, the trained policy retained an answer score of 49.19%.","study.terraweave.summary":"TerraWeave jointly trains policies and refines reusable skills for Earth observation agents. It credits actions that satisfy verified prerequisites for later steps. On <span class=\"keep\">1,169 OpenEarthAgent tasks</span>, its answer score exceeded ReSkill’s by <b><span class=\"keep\">2.26 percentage points</span></b>.","venue.terraweave":"<span class=\"venue-name\"><span class=\"keep\">ICLR 2027</span></span> · <span class=\"keep\">Fourth author</span>","study.geocooker.more":"Results","study.geocooker.read":"Starting from <span class=\"keep\">YOLO26n-OBB</span>, GeoCooker proposes model changes based on localization errors and missed detections. Across IoU thresholds from 0.50 to 0.95, mAP on <span class=\"keep\">DOTA-v2.0</span> rose from 38.98% to 42.74% and AP on HRSC2016 from 69.94% to 74.88%. GeoCooker first exceeded 73% development AP in <span class=\"keep\">3.29 NPU-hours</span>, compared with <span class=\"keep\">15.76 NPU-hours</span> for Greedy LLM.","study.geocooker.summary":"GeoCooker uses detection errors and measured gains to guide a tree search over model changes. It raised mAP on <span class=\"keep\">DOTA-v2.0</span> by 3.76 percentage points and first exceeded 73% AP on the HRSC2016 development set using <b><span class=\"keep\">79% fewer NPU-hours</span></b> than Greedy LLM.","venue.geocooker":"<span class=\"venue-name\">arXiv preprint, 2026</span> · <span class=\"keep\">Fourth author</span>","study.argus.summary":"ArgusCogito integrates color, depth, and semantic cues to segment camouflaged objects. It refines point prompts iteratively using masks predicted by <span class=\"keep\">SAM 2</span>. In zero-shot evaluation on Kvasir, it achieved an adaptive <span class=\"keep\">Fβ</span> of <b>0.725</b>.","venue.argus":"<span class=\"venue-name\">arXiv preprint, 2025</span> · <span class=\"keep\">Co-first author</span>","study.ipsam.summary":"IP-SAM enables <span class=\"keep\">SAM 2</span> to segment images without manual prompts. It learns foreground and background prompts from the image while keeping the original prompt encoder frozen. Trained only on <span class=\"keep\">Kvasir-SEG</span>, it achieved a mean Dice score of <b>0.840</b> on <span class=\"keep\">CVC-ClinicDB</span>.","venue.ipsam":"<span class=\"venue-name\"><span class=\"keep\">ECCV 2026</span></span> · <span class=\"keep\">First author</span>","study.fgos.summary":"Row-wise serialization can separate neighboring pixels along thin, curved structures. FGOS-Net adapts the scan direction of a state space model to local geometry in each frequency band. On <span class=\"keep\">Massachusetts Roads</span>, it achieved <b><span class=\"keep\">80.86% clDice</span></b>, <span class=\"keep\">7.46 percentage points</span> above SCSegamba.","venue.fgos":"<span class=\"venue-name\"><span class=\"keep\">ECCV 2026</span></span> · <span class=\"keep\">Second author</span>","study.fluxamba.summary":"Fluxamba aggregates features along local orientations to preserve the continuity of faint geological lineaments in lunar and terrestrial imagery. With <span class=\"keep\">3.39 million parameters</span>, it achieved an F1 score of <b>89.22%</b> on <span class=\"keep\">LROC-Lineament</span>.","venue.fluxamba":"<span class=\"venue-name\">arXiv preprint, 2026</span> · <span class=\"keep\">Second author</span>","study.grape.summary":"YOLOv8-GP jointly detects grape clusters and localizes cutting points for robotic harvesting in a single forward pass. Relative to <span class=\"keep\">YOLOv8n-Pose</span>, it reduced the parameter count by 47.7% and improved cluster detection AP50 from <b><span class=\"keep\">86.4% to 89.7%</span></b>.","venue.grape":"<span class=\"venue-name\">Computers and Electronics in Agriculture</span> <span class=\"venue-info\"><span class=\"meta-separator\">· </span><span class=\"keep\">SCI Q1 · 2024</span></span>"};
const pageLanguage = document.documentElement.lang === 'zh-CN' ? 'zh' : 'en';
const $=s=>document.querySelector(s);
const all=s=>Array.from(document.querySelectorAll(s));
// Load a paper only when it approaches the viewport. Intrinsic sizes reserve its space.
function loadThumb(im){
 if(!im?.dataset.deferred)return;
 // Assign the responsive set once. The placeholder is the fallback until the first candidate is ready.
 im.sizes=im.dataset.sizes;
 if('srcset' in im)im.srcset=im.dataset.candidates;
 else im.src=im.dataset.deferred;
 im.loading='eager';
 delete im.dataset.deferred;delete im.dataset.candidates;delete im.dataset.sizes;
}
const waiting=all('img[data-deferred]');
if('IntersectionObserver' in window){
 const withinReach=new IntersectionObserver(entries=>{
   for(const e of entries)if(e.isIntersecting){loadThumb(e.target);withinReach.unobserve(e.target)}
 },{rootMargin:'300px 0px'});
 waiting.forEach(im=>withinReach.observe(im));
 window.addEventListener('beforeprint',()=>{withinReach.disconnect();waiting.forEach(loadThumb)},{once:true});
}else{waiting.forEach(loadThumb)}
const db=all('[data-i18n]').map(n=>[n,n.dataset.i18n,n.innerHTML]);
const attrs=['alt','title','aria'].flatMap(k=>all('[data-i18n-'+k+']').map(n=>{
 const a=k==='aria'?'aria-label':k;
 return [n,a,n.getAttribute('data-i18n-'+k),n.getAttribute(a)]
}));
const languageBar=$('.language-switch'), newsList=$('#news-list'),newsToggle=$('#news-toggle-btn');
const meta = {"en":{"title":"Huiyao Zhang · 张晖耀 | Multimodal Reasoning and Unified Visual Understanding and Generation","description":"Huiyao Zhang, University of Chinese Academy of Sciences. Multimodal reasoning, unified visual understanding and generation, and how skills transfer and combine across tasks.","url":"https://zhang1huiyao.github.io/zhanghuiyao/","locale":"en_US","image":"https://zhang1huiyao.github.io/zhanghuiyao/assets/share-en.jpg","image:alt":"Huiyao Zhang · 张晖耀, University of Chinese Academy of Sciences"},"zh":{"title":"张晖耀 · Huiyao Zhang | 多模态推理与视觉理解和生成的统一建模","description":"张晖耀，中国科学院大学硕士研究生。研究多模态推理与视觉理解和生成的统一建模，关注能力迁移、组合与跨任务泛化。","locale":"zh_CN","image":"https://zhang1huiyao.github.io/zhanghuiyao/assets/share-zh.jpg","image:alt":"张晖耀 · Huiyao Zhang，中国科学院大学","url":"https://zhang1huiyao.github.io/zhanghuiyao/zh.html"}};
function preferred(){
 const requested=new URL(location.href).searchParams.get('lang');
 return requested && /^(zh|en)(-|_|$)/i.test(requested) ? requested.slice(0,2).toLowerCase() : pageLanguage;
}
// Preserve the full, ordered byline in HTML, print and no-script mode.
const shortLists=[];
let lang,showAll=false,firstPaint=true;
for(const list of all('.pub-authors')){
 const names=Array.from(list.querySelectorAll('.author-name'));
 const position=names.findIndex(n=>n.querySelector('.self'));
 if(position<0||names.length<=3)continue;
 const visible=Math.max(3,position+1);
 if(visible>=names.length)continue;
 const rest=document.createElement('span');
 const id=list.closest('li').id;
 rest.id=id+'-additional-authors';rest.className='other-authors';
 // Keep a break point between individual names, never inside a surname.
 for(const item of names.slice(visible)){rest.append(item,document.createTextNode(' '))}
 const toggle=document.createElement('button');
 toggle.type='button';toggle.className='byline-toggle';
 toggle.setAttribute('aria-controls',rest.id);
 const prefix=document.createDocumentFragment();
 for(const name of names.slice(0,visible)){if(prefix.childNodes.length)prefix.append(' ');prefix.append(name)}
 const tail=document.createElement('span');
 tail.className='author-end';
 tail.append(prefix.lastElementChild,' ',rest,toggle);
 list.replaceChildren(prefix,tail);
 const record={list,toggle,rest,total:names.length,id,expanded:false};
 shortLists.push(record);
 toggle.addEventListener('click',()=>{
  record.expanded=!record.expanded;
  updateAuthors(record);
 });
}
function updateAuthors({list,toggle,rest,total,id,expanded}){
 const zh=lang==='zh';
 rest.hidden=!expanded;
 list.classList.toggle('is-short',!expanded);
 toggle.textContent=expanded?(zh?'收起':'Less'):'et al.';
 toggle.lang=expanded&&zh?'zh-CN':'en';
 toggle.setAttribute('aria-expanded',String(expanded));
 const study=list.closest('li').dataset.name;
 const message=zh?(expanded?'收起作者名单':'查看全部 '+total+' 位作者'):(expanded?'Collapse author list':'Show all '+total+' authors');
 toggle.setAttribute('aria-label',study+' · '+message);toggle.title=message;
}

function news(){
 all('.news-hidden').forEach(row=>row.hidden=!showAll);
 newsToggle.setAttribute('aria-expanded',String(showAll));
 const more=all('.news-hidden').length;
 newsToggle.textContent=lang==='zh'?(showAll?'收起动态 ↑':'更多动态 ('+more+') ↓'):(showAll?'Show less ↑':'More news ('+more+') ↓')
}
function translate(next,remember=false){
 lang=next; const cn=lang==='zh';
 document.documentElement.lang=cn?'zh-CN':'en';
 shortLists.forEach(updateAuthors);
 const info=meta[lang];
 document.title=info.title;
 for (const prop of ['title','description','image','image:alt']) {
   const value=info[prop];
   for(const n of all('meta[property="og:'+prop+'"],meta[name="twitter:'+prop+'"]')) n.content=value;
 }
 $('meta[name=description]').content=info.description;
 $('meta[property="og:locale"]').content=info.locale;
 $('meta[property="og:locale:alternate"]').content=meta[cn?'en':'zh'].locale;
 $('meta[property="og:url"]').content=info.url;
 $('link[rel=canonical]').href=info.url;
 if (!firstPaint || next!==pageLanguage) {
   for(const [n,k,initial] of db){
     const value=next===pageLanguage?initial:alternate[k];
     if (n.innerHTML!==value) n.innerHTML=value;
   }
   for(const [n,a,k,initial] of attrs)n.setAttribute(a,next===pageLanguage?initial:alternate[k]);
 }
 firstPaint=false;
 all('time[datetime]').forEach(t=>{
  const [year,month]=t.dateTime.split('-')
  t.textContent=cn?year+'.'+month:t.classList.contains('news-date')?month+'/'+year:['Jan.','Feb.','Mar.','Apr.','May','Jun.','Jul.','Aug.','Sep.','Oct.','Nov.','Dec.'][Number(month)-1]+'\u00a0'+year;
 });
 all('.view-figure').forEach(btn=>{
   const t=btn.closest('li').querySelector('.pub-thumb').getAttribute('aria-label');
   btn.setAttribute('aria-label',t);btn.title=t;
 });
 all('[data-language]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.language===lang)));
 news();
 if(remember){
  try{if(window===window.parent)localStorage.setItem('huiyao-homepage-language',lang)}catch{}
  const url=new URL(location.href);
  url.searchParams.set('lang',lang);
  if(/^https?:$/.test(location.protocol)){
    url.pathname=url.pathname.replace(/(?:index|zh)\.html$/,'')+(cn?'zh.html':'');
  }
  try{history.replaceState(null,'',url)}catch{}
  $('#language-status').textContent=cn?'已切换为中文':'Switched to English';
 }
}
newsToggle.onclick=()=>{showAll=!showAll;news();mark()};
// Only the latest navigation may correct a late font reflow. Stop as soon as the
// reader moves on, including when a pending overview is closed or re-opened.
let positionRevision=0;
function releasePosition(){positionRevision++}
for(const type of ['pointerdown','touchstart','wheel','keydown','hashchange','popstate']){
 window.addEventListener(type,releasePosition,{capture:true,passive:true});
}
document.addEventListener('click',releasePosition,true);

function keepPosition(node,offset){
 const revision=++positionRevision;
 const align=()=>{
  if(revision!==positionRevision || !node.getClientRects().length)return;
  const dy=node.getBoundingClientRect().top-offset;
  if(Math.abs(dy)>.5)scrollBy({top:dy,behavior:'instant'});
 };
 // Reading geometry starts the new language's font requests before we sample ready.
 align();
 if(document.fonts?.status==='loading'){
  document.fonts.ready.then(()=>requestAnimationFrame(align));
 }
}
function switchLanguage(next){
 if(lang===next)return;
 releasePosition();
 const topics=$('.topic-index').getBoundingClientRect(),h=$('.topline').getBoundingClientRect().bottom;
 const edge=(topics.top<=h+2&&topics.bottom>h?topics.bottom:h)+3;
 const choices=scrollY>100?all('.venue-map,.bio-more:not([hidden]) .profile-details,.group-header,.pub-item,.edu-item,.exp-item,.personal-section,#honors,#news').map(n=>({n,r:n.getBoundingClientRect()})).filter(x=>x.r.bottom>edge+24&&x.r.top<innerHeight*.66):[];
 const reader=choices.find(x=>x.r.top>=edge-4&&x.r.top<=edge+55)||choices[0];
 translate(next,true);
 if(reader)keepPosition(reader.n,reader.r.top);
}
all('[data-language]').forEach(n=>n.onclick=()=>switchLanguage(n.dataset.language));
translate(preferred());languageBar.hidden=false;newsToggle.hidden=false;
window.addEventListener('popstate',()=>{if(preferred()!==lang)translate(preferred())});
const dialog=$('#paper-zoom'), area=$('.image-area'), full=$('.image-area img'), zoom=$('.magnify');
function magnify(on,x=.5,y=.5){
 area.classList.toggle('magnified',on);
 zoom.setAttribute('aria-pressed',String(on));
 area.scrollTo(on?Math.max(0,area.scrollWidth*x-area.clientWidth/2):0,on?Math.max(0,area.scrollHeight*y-area.clientHeight/2):0);
}
function flip(e){
 const box=full.getBoundingClientRect();
 const point=e.target===full&&box.width?[(e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height]:[.5,.5];
 magnify(!area.classList.contains('magnified'),...point)
}
zoom.onclick=flip;full.onclick=flip;
$('.dismiss').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
let generation=0, figureOrigin=null;
dialog.addEventListener('close',()=>{generation++;magnify(false);full.removeAttribute('src'); if(figureOrigin){figureOrigin.focus({preventScroll:true});figureOrigin=null}});
for(const link of all('.pub-thumb')){
 const actions=link.closest('li').querySelector('.pub-actions');
 const trigger=document.createElement('button');
 trigger.type='button';
 trigger.className='view-figure';
 trigger.setAttribute('aria-haspopup','dialog');
 const label=()=>{const t=link.getAttribute('aria-label');trigger.setAttribute('aria-label',t);trigger.title=t};
 label();
 trigger.addEventListener('click',()=>{figureOrigin=trigger;link.click()});
 actions.append(trigger);
 link.addEventListener('click',async e=>{
  if(!dialog.showModal||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
  e.preventDefault();
  const small=link.querySelector('img'), file=link.href, attempt=++generation;
  loadThumb(small);
  $('#figure-caption').textContent=link.closest('li').dataset.name;
  $('.original').href=file;full.alt=small.alt;full.src=small.currentSrc&&!small.currentSrc.startsWith('data:')?small.currentSrc:file;
  full.width=Number(small.getAttribute('width'));full.height=Number(small.getAttribute('height'));
  area.setAttribute('aria-label',small.alt);
  dialog.showModal();magnify(false);$('.dismiss').focus();
  if(full.src===file)return;
  const high=new Image();high.src=file;
  try{await high.decode();if(dialog.open&&generation===attempt)full.src=file}catch{}
 });
}
// The return point belongs to this reading session, independent of the section height.
const profile = $('#profile');
const profileArea = profile.parentElement;
const overviewLink = $('#overview-link');
const closeOverview = $('#overview-close');
const overviewHeading = $('#overview-heading');
let returnPoint = null;
overviewLink.hidden = closeOverview.hidden = false;
function displayProfile(show) {
  profileArea.hidden = !show;
  overviewLink.setAttribute('aria-expanded',String(show));
  document.documentElement.classList.toggle('reading-profile',show);
}
function showProfile() {
  returnPoint = { y:scrollY, offset:overviewLink.getBoundingClientRect().top };
  displayProfile(true);
  if(!previewFrame){
    const url=new URL(location.href);
    url.hash='profile';
    try{history.replaceState(null,'',url)}catch{}
  }
  overviewHeading.focus({preventScroll:true});
  profile.scrollIntoView({block:'start', behavior:'instant'});
  keepPosition(overviewHeading,overviewHeading.getBoundingClientRect().top);
  mark();
}
function dismissProfile() {
  const item = returnPoint;
  returnPoint = null;
  const url = new URL(location.href);
  if(!previewFrame && (url.hash==='#profile'||url.searchParams.get('expand')==='profile')){
    if(url.hash==='#profile')url.hash='';
    url.searchParams.delete('expand');
    history.replaceState(null,'',url);
  }
  displayProfile(false);
  overviewLink.focus({preventScroll:true});
  releasePosition();
  if(item?.y>0)keepPosition(overviewLink,item.offset);
  else window.scrollTo({top:0,behavior:'instant'});
  mark();
}
overviewLink.addEventListener('click',()=>profileArea.hidden ? showProfile() : dismissProfile());
closeOverview.addEventListener('click',dismissProfile);
profile.addEventListener('keydown',e=>{
  if(e.key==='Escape'){ e.preventDefault(); dismissProfile(); }
});
displayProfile(false);

// Section links can open a short note without reloading the page.
const params=new URL(location.href).searchParams;
const previewFrame=window!==window.parent && params.get('preview')==='1';
function followSection(initial=false){
 const hash=location.hash.slice(1);
 const id=hash.replace(/-results$/,'');
 const target=document.getElementById(id);
 if(!target && hash)return;
 const expand=initial && params.get('expand');
 if(previewFrame)all('details[open]').forEach(d=>d.open=false);
 if(previewFrame || id==='profile' || expand==='profile'){
   returnPoint=null;
   displayProfile(id==='profile'||expand==='profile');
 }
 if(hash.endsWith('-results')||expand==='results'){
  const result=target?.querySelector('details.finding');
  if(result)result.open=true;
 }
 if(target && (previewFrame || id==='profile' || hash.endsWith('-results'))){
  const revision=++positionRevision;
  requestAnimationFrame(()=>{
    if(revision!==positionRevision || hash!==location.hash.slice(1) || !target.getClientRects().length)return;
    target.scrollIntoView({block:'start',behavior:'instant'});
    keepPosition(target,target.getBoundingClientRect().top);
  });
 }
}
followSection(true);
window.addEventListener('hashchange',()=>followSection());
// The two lead studies share the same top edge on wide screens.
const sections=all('section[id]'),links=all('.jump a');
const topicLinks=all('.topic-index a'),groups=all('.research-group');
let lastGroup,lastSection;
function mark(){
 const id=sections.filter(n=>n.getBoundingClientRect().top<140).at(-1)?.id;
 const current=({inspiration:'miscellaneous'})[id]||id;
 const group=groups.filter(n=>n.getBoundingClientRect().top<(innerWidth<=660?153:168)).at(-1)||groups[0];
 if(group===lastGroup && current===lastSection)return;
 lastGroup=group;lastSection=current;
 for(const a of topicLinks){
   const active=a.hash==='#'+group.id;
   if(active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')
 }
 for(const a of links){if(a.hash==='#'+current)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')}
}
const menu=$('.menu-toggle'), bar=$('.topline'), nav=$('.jump');
function setMenu(on){bar.classList.toggle('opened',on);menu.setAttribute('aria-expanded',String(on));}
menu.hidden=false;
menu.addEventListener('click',e=>{
 const on=!bar.classList.contains('opened');
 setMenu(on);
 if(on&&e.detail===0)nav.querySelector('a')?.focus();
});
document.addEventListener('click',e=>{if(!menu.contains(e.target))setMenu(false)});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&bar.classList.contains('opened')){setMenu(false);menu.focus()}
});
document.addEventListener('focusin',e=>{if(!bar.contains(e.target))setMenu(false)});
window.matchMedia('(min-width:760px)').addEventListener('change',()=>setMenu(false));
let pending=false;
window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;mark()})}},{passive:true});
mark()
window.addEventListener('resize', mark, {passive:true});
})();
