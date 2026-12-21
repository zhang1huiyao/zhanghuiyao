(() => {
'use strict';
const alternate = {"header.brand":"张晖耀 <span lang=\"en\">Huiyao Zhang</span>","chapter.about":"简介","chapter.news":"动态","chapter.publications":"研究成果","chapter.experience":"科研经历","chapter.education":"教育经历","chapter.honors":"荣誉奖励","chapter.miscellaneous":"科研之外","name":"张晖耀 <small lang=\"en\">Huiyao Zhang</small>","ucas.role":"硕士研究生","ucas.org":"中国科学院大学","thu.role":"科研合作","thu.org":"<a href=\"#qiyuan\">清华大学</a> <a href=\"https://nlp.csai.tsinghua.edu.cn/\" target=\"_blank\" rel=\"noreferrer\">THUNLP</a> 与<a href=\"#qiyuan\">启元实验室</a>","about.research":"我的研究聚焦于<strong><span class=\"keep\">多模态推理</span></strong>和<strong><span class=\"keep\">视觉理解与生成的统一建模</span></strong>。我关注模型<span class=\"keep\">如何习得</span>这些<span class=\"keep\">能力</span>，以及在<span class=\"keep\">何种条件</span>下<span class=\"keep\">能够</span><span class=\"keep\">迁移</span>和<span class=\"keep\">组合</span>已有<span class=\"keep\">能力</span>，解决训练中<span class=\"keep\">未见</span>的<span class=\"keep\">问题</span>。<span class=\"keep\">长期而言</span>，我希望探索<span class=\"keep\">智能体</span>如何对<span class=\"keep\">环境</span><span class=\"keep\">建模</span>、<span class=\"keep\">预测</span><span class=\"keep\">行动后果</span>，并在<span class=\"keep\">不确定条件</span>下<span class=\"keep\">规划与决策</span>。","about.open":"研究概述","about.intro":"我在 <a href=\"#iclr\"><span class=\"keep\">ICLR 2027</span></a> 和 <a href=\"#eccv\"><span class=\"keep\">ECCV 2026</span></a> 各有<span class=\"keep\">两篇论文</span>获<span class=\"keep\">录用</span>，其中<span class=\"keep\">两篇</span>为<strong><span class=\"keep\">第一作者论文</span></strong>。<span class=\"award\">我曾获 <a class=\"honor\" href=\"#honors\"><span class=\"keep\">2026 年</span><span class=\"keep\">硕士研究生国家奖学金</span></a>。</span>","about.mentors":"我在<a href=\"#tecsu\"><span class=\"keep\">中科院空间应用中心</span></a>师从<strong><span class=\"keep\">李叶老师</span></strong>，<span class=\"keep\">曾在</span><a href=\"#teleai\"><span class=\"keep\">中国电信 TeleAI</span></a> 实习，研究<span class=\"keep\">视觉推理</span>。<span class=\"keep\">目前</span>，我与<a href=\"#qiyuan\"><span class=\"keep\">清华大学</span> THUNLP 及<span class=\"keep\">启元实验室</span></a><span class=\"keep\">合作</span>，研究<span class=\"keep\">遥感多模态基础模型</span>与<span class=\"keep\">智能体</span>。","nav.scholar":"谷歌学术","nav.wechat":"微信","about.details":"研究概述","profile.perception":"<strong>视觉感知与表征学习</strong>我早期在机器视觉领域研究目标定位与精细<span class=\"keep\">分割</span>。随着<span class=\"keep\">视觉模型</span>从单<span class=\"keep\">任务</span><span class=\"keep\">训练</span>走向大规模预<span class=\"keep\">训练</span>，我开始关注通用<span class=\"keep\">视觉表征</span>应该保留哪些信息。<span class=\"keep\">识别</span>物体时，模型往往需要忽略<span class=\"keep\">姿态</span>或位置的变化，而在<span class=\"keep\">空间推理</span>和<span class=\"keep\">图像编辑</span>中，这些变化可能恰恰决定了<span class=\"keep\">结果</span>是否<span class=\"keep\">正确</span>。","profile.reasoning":"<strong>多模态推理</strong>随着模型开始交替使用语言、图像和外部工具进行<span class=\"keep\">推理</span>，不同的<span class=\"keep\">推理路径</span>可能得到相同的<span class=\"keep\">答案</span>。在多模态<span class=\"keep\">后训练</span>中，仅凭最终<span class=\"keep\">答案</span>是否<span class=\"keep\">正确</span>，很难<span class=\"keep\">判断</span>一条轨迹中哪些步骤值得学习。","profile.unified":"<strong>统一理解与生成</strong>统一架构让同一模型兼具<span class=\"keep\">图像理解</span>与生成能力。我研究一类<span class=\"keep\">任务</span>的<span class=\"keep\">训练</span>如何影响另一类<span class=\"keep\">任务</span>的<span class=\"keep\">表现</span>，尤其关注模型能否<span class=\"keep\">组合</span>分别学到的能力，解决<span class=\"keep\">训练</span>中未见过的<span class=\"keep\">任务</span>。评估不同的<span class=\"keep\">表征共享</span>方式和<span class=\"keep\">训练目标</span>时，我看重的是在<span class=\"keep\">训练数据量</span>和<span class=\"keep\">计算预算</span>相当的条件下，模型能否保持这种<span class=\"keep\">泛化优势</span>。","profile.interaction":"在<span class=\"keep\">推理过程</span>中，模型可以<span class=\"keep\">生成图像</span>来检验假设，也可以在<span class=\"keep\">隐空间</span>中<span class=\"keep\">模拟变换</span>。我关注模型如何决定哪些<span class=\"keep\">可能性</span>值得<span class=\"keep\">推演</span>，以及<span class=\"keep\">推演</span><span class=\"keep\">结果</span>能否帮助模型<span class=\"keep\">修正</span><span class=\"keep\">判断</span>。","profile.agents":"<strong>世界模型与交互式智能体</strong>当<span class=\"keep\">推演</span>的对象从静态场景变为动态环境时，<span class=\"keep\">智能体</span>还需要考虑自身的行动会怎样改变未来的状态。我希望探索<span class=\"keep\">智能体</span>如何借助世界模型比较不同行动可能产生的后果，再根据实际<span class=\"keep\">观测</span><span class=\"keep\">修正</span><span class=\"keep\">预测</span>，逐步学会在陌生环境中调整计划。","about.close":"收起研究概述","contact.wechatTitle":"微信联系","contact.note":"欢迎交流科研想法与共同兴趣。添加时请简单介绍一下自己。","contact.full":"查看二维码原图 ↗","section.news":"近期动态","news.iclr":"<a href=\"#rivet\">RIVET</a> 和 <a href=\"#terraweave\">TerraWeave</a> 获 <strong class=\"conf\"><span class=\"keep\">ICLR 2027</span></strong> 录用。","news.scholarship":"我获得了 <strong><span class=\"keep\">2026 年</span>硕士<span class=\"keep\">研究</span>生国家奖学金</strong>。","news.rivet":"我们完成了 <a href=\"https://arxiv.org/abs/2610.09550\" target=\"_blank\" rel=\"noreferrer\"><span class=\"keep\">CROSS-Bench</span> 和 RIVET</a> 的研究工作。","news.qiyuan":"我开始与<a href=\"#qiyuan\"><span class=\"keep\">清华大学</span> THUNLP 和<span class=\"keep\">启元实验室</span></a><span class=\"keep\">合作</span>，<span class=\"keep\">参与</span><span class=\"keep\">遥感领域</span> SenseNova 的<span class=\"keep\">训练与评测</span>。","news.eccv":"<a href=\"https://arxiv.org/abs/2603.27250\" target=\"_blank\" rel=\"noreferrer\"><span class=\"keep\">IP-SAM</span></a> 和 <a href=\"https://arxiv.org/abs/2603.28503\" target=\"_blank\" rel=\"noreferrer\"><span class=\"keep\">FGOS-Net</span></a> 获 <strong class=\"conf\"><span class=\"keep\">ECCV 2026</span></strong> 录用。","news.teleai":"我加入<a href=\"#teleai\">中国电信 TeleAI <span class=\"keep\">星辰通用人工智能实验室</span></a>，<span class=\"keep\">开展</span><span class=\"keep\">视觉推理</span><span class=\"keep\">研究</span>。","news.fgos":"我们公开了 <a href=\"https://arxiv.org/abs/2603.28503\" target=\"_blank\" rel=\"noreferrer\"><span class=\"keep\">FGOS-Net</span></a>，<span class=\"keep\">研究</span>面向细长结构的状态空间<span class=\"keep\">模型</span>。","news.fluxamba":"我们公开了 <a href=\"https://arxiv.org/abs/2601.17288\" target=\"_blank\" rel=\"noreferrer\">Fluxamba</a>，用于地质线性构造<span class=\"keep\">分割</span>。","news.argus":"我们公开了 <a href=\"https://arxiv.org/abs/2508.18050\" target=\"_blank\" rel=\"noreferrer\">ArgusCogito</a>，<span class=\"keep\">一个</span>跨模态思维链推理框架。","news.grape":"<strong><span class=\"keep\">YOLOv8-GP</span></strong> 发表于 <strong>Computers and Electronics in Agriculture</strong>（<strong>SCI Q1</strong>）。","section.publications":"研究成果","research.count":"<span class=\"unit\" tabindex=\"-1\" id=\"iclr\"><b>ICLR 2027</b><span class=\"count\">× 2</span><a href=\"#rivet\">RIVET</a><a href=\"#terraweave\">TerraWeave</a></span><span class=\"unit\" tabindex=\"-1\" id=\"eccv\"><b>ECCV 2026</b><span class=\"count\">× 2</span><a href=\"#ipsam\">IP-SAM</a><a href=\"#fgos\">FGOS-Net</a></span>","link.scholar":"谷歌学术 ↗","topic.link.featured":"代表作","topic.short.featured":"代表作","topic.link.agents":"<span class=\"keep\">推理</span>与<span class=\"keep\">智能体</span>","topic.short.agents":"<span class=\"keep\">推理</span>与<span class=\"keep\">智能体</span>","topic.link.perception":"视觉感知","topic.short.perception":"视觉感知","topic.title.featured":"代表性工作","link.paper":"论文","topic.title.agents":"<span class=\"keep\">多模态推理</span>与<span class=\"keep\">智能体</span>","group.agents.note":"工具调用、实验反馈与策略学习","link.projectPage":"项目主页","link.code":"代码","topic.title.perception":"视觉感知","group.perception.note":"精细分割、几何结构与目标定位","section.experience":"科研与实习经历","date.present":"至今","experience.qiyuan":"<span class=\"keep\">清华大学</span> THUNLP 与<span class=\"keep\">启元实验室</span>","experience.qiyuanRole":"<span class=\"role-main\"><strong>科研合作</strong></span><span class=\"role-extra\"><span class=\"keep\">郭宗昊老师</span>指导</span>","experience.qiyuanResearch":"<strong>遥感多模态模型。</strong>我在启元实验室研究通用多模态模型如何适应地球观测任务。团队使用自行准备的数据训练了遥感版 <strong>SenseNova</strong>，计划将该模型开源。我参与了模型训练与评测，覆盖项目中的全部遥感下游任务。我还比较了 <span class=\"keep\">SenseNova-Vision</span>、BAGEL 和 Cheers 在指代分割中的掩码生成表现，评估了 <span class=\"keep\">SenseNova-Vision</span> 的跨数据集泛化能力。","experience.qiyuanMethods":"<strong>遥感智能体。</strong>我目前在智能体组参与轨迹蒸馏，研究哪些多步工具调用轨迹适合作为地理空间任务的训练示范。我对执行轨迹进行采样，逐步比对原始影像、裁剪区域与工具输出，区分<span class=\"keep\">识别错误</span>、<span class=\"keep\">观测不足</span>与<span class=\"keep\">推理错误</span>。","experience.teleai":"<span class=\"role-main\">中国电信 TeleAI</span><span class=\"role-extra\"><span class=\"keep\">星辰通用人工智能实验室</span></span>","experience.teleaiRole":"<span class=\"role-main\"><strong>视觉理解研发中心<span class=\"keep\">研究</span><span class=\"keep\">实习</span>生</strong></span><span class=\"role-extra\"><span class=\"keep\">王楚轶老师</span>指导</span>","experience.teleaiResearch":"我在实习期间研究视觉推理与多模态后训练，为 <span class=\"keep\">CROSS-Bench</span> 设计了配对反事实实验，检验模型能否忽略无关线索，以及当线索转而支持另一答案时，模型能否相应调整判断。","experience.teleaiMethods":"我开发了 <a href=\"#rivet\">RIVET</a>，通过控制视觉输入、模型容量和训练条件，检验按候选答案组织视觉信息对决策的影响，并在 <span class=\"keep\">Qwen2.5-VL</span>、<span class=\"keep\">InternVL3.5</span> 等四个冻结骨干模型上<span class=\"keep\">验证了该方法</span>。","experience.tecsu":"中国科学院空间应用工程与技术中心","experience.tecsuRole":"<span class=\"role-main\"><strong>硕士<span class=\"keep\">研究</span>生</strong></span><span class=\"role-extra\"><span class=\"keep\">李叶老师</span>指导</span>","experience.tecsuResearch":"<strong>统一多模态模型。</strong>我在所内自主开展了 <a href=\"#selectrelay\">SelectRelay</a> 研究，探索模型在分割任务中学到的目标选择能力能否泛化到不同的编辑操作。我设计了跨操作共享的目标表征，并通过注意力路由让模型按编辑类型读取原图特征。在 BAGEL 和 OmniGen2 上，我完成了模型适配、LoRA 微调与对照实验，并开展了<span class=\"keep\">百卡规模</span>的分布式训练与推理。","experience.planar":"<strong>视觉感知与科学成像。</strong>我在 <a href=\"#ipsam\"><span class=\"keep\">IP-SAM</span></a> 中研究如何自动生成空间提示，在 <a href=\"#fgos\"><span class=\"keep\">FGOS-Net</span></a> 中研究如何保持细长结构的连通性。针对神舟二十号涡虫再生实验显微影像中的气泡和环状干扰，我开发了 <strong><span class=\"keep\">Planar-SAM</span></strong>，结合前景与背景双路自动提示和多尺度边界精炼提取虫体轮廓，用于定量分析再生过程中的<span class=\"keep\">形态变化</span>。","section.education":"教育经历","education.ucas":"<span class=\"keep\">中国科学院大学</span>（UCAS）","education.masters":"<span class=\"role-main\">计算机技术硕士<span class=\"keep\">研究生</span></span><span class=\"role-extra\">李叶老师指导</span>","education.mastersFocus":"<span class=\"keep\">培养单位</span>为<a href=\"#tecsu\">中国科学院空间应用工程与技术中心</a>。","education.gxu":"广西大学","education.bachelors":"<span class=\"role-main\">工学学士（机械电子工程）</span><span class=\"role-extra\"><span class=\"keep\">陈继清老师</span>指导</span>","education.bachelorsFocus":"专业排名<strong><span class=\"keep\">前 5%</span></strong>。本科阶段研究<span class=\"keep\">机器视觉</span>，结合目标检测与<span class=\"keep\">关键点定位</span>，实现<a href=\"#grape\"><span class=\"keep\">机器人采摘</span></a>中的果串识别与<span class=\"keep\">采摘点定位</span>。","section.honors":"荣誉与奖励","awards.scholarships":"奖学金与个人荣誉","awards.scholarships0":"硕士<span class=\"keep\">研究生国家奖学金</span>","awards.scholarships1":"中国科学院大学三好学生","awards.scholarships2":"广西大学优秀毕业生","awards.scholarships3":"广西壮族自治区人民政府奖学金","awards.scholarships4":"国家励志奖学金","awards.teams":"<span class=\"keep\">论文</span>与<span class=\"keep\">团队奖项</span>","awards.teams0":"IPICE 最佳<span class=\"keep\">论文</span>奖 · MouseAgent <small>第三作者</small>","awards.teams1":"国际基因工程机器大赛<span class=\"keep\">（iGEM）铜奖</span> <small>学生负责人</small>","awards.teams2":"中国国际大学生创新大赛 · <span class=\"keep\">全国铜奖两项</span>","awards.teams3":"“挑战杯”全国大学生课外学术<span class=\"keep\">科技作品竞赛</span><span class=\"keep\"> · 全国银奖</span>","awards.teams4":"全国大学生节能减排<span class=\"keep\">社会实践</span>与<span class=\"keep\">科技竞赛</span><span class=\"keep\"> · 全国三等奖</span>","event.caption":"学术交流","event.poster":"<b><span class=\"keep\">ECCV 2026</span></b> · 瑞典马尔默 · 2026 年 9 月","event.text":"我以第一作者身份在主会海报环节展示了 <a href=\"#ipsam\"><span class=\"keep\">IP-SAM</span></a>，与同行讨论了自动提示的设计、实验结果及方法的适用范围。","section.life":"科研之外","life.tea":"一壶茶常常能陪我度过一个下午。有时我写代码，琢磨手头还没想明白的<span class=\"keep\">问题</span>，有时就读书、看电影，或者追几集动漫。遇到喜欢的作品，里面的人物和情节会在脑海里停留很久。","life.running":"我喜欢在晚上戴着耳机去跑步。迎着风跑一阵，呼吸和脚步渐渐合上了节拍，我总会想起《强风吹拂》里的那些画面。平时还会打篮球、羽毛球、乒乓球，踢足球，偶尔和朋友打几局台球。","life.weekends":"天气好的周末，我喜欢和朋友去颐和园，沿着湖边慢慢走，边聊边拍照。晚上也会约着打几局游戏。《王者荣耀》我玩得挺认真，每个赛季都会打到 50 星以上，也喜欢《CS2》和《鸣潮》。","section.hero":"我的英雄 · Lionel Messi","hero.admiration":"看梅西踢球这么多年，我还是常常猜不到他下一脚会把球传到哪里。我喜欢他在球场上的想象力，也敬佩他对足球始终如一的热爱，以及他对队友的责任感和对身边人的温柔。","hero.barcelona":"在巴塞罗那，我走进了巴萨的球场和展馆。站在那些球衣与奖杯前，我会想起很多年前隔着屏幕看过的比赛。那些熟悉的瞬间一下子变得很近，这也是那次旅行中我最珍惜的记忆。","hero.research":"我希望自己做研究时也能一直保有好奇心，愿意花时间和一个难题较劲，做出真正有创造力的工作。我也希望自己是个善良、可靠的人，让一起工作和生活的朋友感到踏实。","jump.top":"返回顶部 ↑","footer":"<span>© 张晖耀</span><span>更新于 2026 年 12 月</span><a href=\"https://www.goatcounter.com/help/privacy\" target=\"_blank\" rel=\"noreferrer\">匿名访问统计</a>","fig.zoom":"缩放","fig.close":"关闭","fig.source":"大图 ↗","contact.close":"关闭微信联系卡片","contact.links":"联系方式与学术链接","contact.qrAlt":"我的微信联系卡片，扫描二维码添加好友。","figure.argus.alt":"ArgusCogito 跨模态推理框架","figure.argus.open":"查看 ArgusCogito 模型结构大图","figure.fgos.alt":"FGOS-Net 模型结构","figure.fgos.open":"查看 FGOS-Net 模型结构大图","figure.fluxamba.alt":"Fluxamba 模型结构","figure.fluxamba.open":"查看 Fluxamba 模型结构大图","figure.geocooker.alt":"GeoCooker 用遥感任务诊断和实测增益引导 EO-UCT 搜索","figure.geocooker.open":"查看 GeoCooker 方法图大图","figure.grape.alt":"YOLOv8-GP 葡萄果串与采摘点检测结构","figure.grape.open":"查看 YOLOv8-GP 模型结构大图","figure.ipsam.alt":"IP-SAM 模型结构","figure.ipsam.open":"查看 IP-SAM 模型结构大图","figure.rivet.alt":"论文图 3：RIVET 模型结构","figure.rivet.open":"查看 RIVET 模型结构大图","figure.selectrelay.alt":"SelectRelay 图 1。模型从掩码中学习选择规则，在新场景中选中同一辆车，分别完成换色和移除。","figure.selectrelay.open":"放大 SelectRelay 图 1","figure.terraweave.alt":"TerraWeave 根据已验证的执行状态训练策略并评估技能","figure.terraweave.open":"查看 TerraWeave 方法图大图","header.menu":"章节菜单","image.gxu":"广西大学校徽","image.profile":"张晖耀","image.tecsu":"中国科学院空间应用工程与技术中心标识","image.teleai":"中国电信 TeleAI 标识","image.tsinghua":"清华大学校徽","image.ucas":"中国科学院大学校徽","jump.label":"栏目导航","language.label":"页面语言","photo.beginnings.alt":"年轻的梅西在罗纳尔迪尼奥背上庆祝","photo.beginnings.open":"查看梅西与罗纳尔迪尼奥的完整照片（在新标签页打开）","photo.crest.alt":"我站在巴塞罗那队徽旁","photo.crest.open":"查看我与巴塞罗那队徽的合影（在新标签页打开）","photo.exhibition.alt":"我在梅西展区观看奖杯与球衣","photo.exhibition.open":"查看我在梅西展区的完整照片（在新标签页打开）","photo.joy.alt":"身穿阿根廷训练服微笑的梅西","photo.joy.open":"查看梅西微笑的原图（在新标签页打开）","photo.lights.alt":"灯光下的梅西与远处的看台","photo.lights.open":"查看球场灯光下的梅西原图（在新标签页打开）","photo.road.alt":"梅西从世界杯奖杯旁走过","photo.road.open":"查看梅西走过世界杯奖杯的原图（在新标签页打开）","photo.ten.alt":"梅西举起巴塞罗那十号球衣","photo.ten.open":"查看梅西举起十号球衣的原图（在新标签页打开）","photo.together.alt":"苏亚雷斯、内马尔与梅西并肩庆祝","photo.together.open":"查看苏亚雷斯、内马尔与梅西的原图（在新标签页打开）","photo.trophies.alt":"我在巴塞罗那奖杯展厅的留影","photo.trophies.open":"查看我在奖杯展厅的完整照片（在新标签页打开）","topic.aria.agents":"多模态推理与智能体，共 3 篇","topic.aria.featured":"代表性工作，共 2 篇","topic.aria.perception":"视觉感知，共 4 篇","topics.nav":"按研究主题浏览","profile.learning":"我通过<span class=\"keep\">受控干预</span>，区分哪些步骤影响了模型的<span class=\"keep\">预测</span>，哪些步骤真正改善了<span class=\"keep\">判断</span>。我希望通过<span class=\"keep\">过程监督</span>，让模型学会在给定的<span class=\"keep\">计算预算</span>下，<span class=\"keep\">判断</span>何时需要重新观察，何时可以借助语言或<span class=\"keep\">视觉表征</span>继续<span class=\"keep\">推演</span>。","news.completed":"我们完成了 <a href=\"#selectrelay\">SelectRelay</a> 和 <a href=\"#geocooker\">GeoCooker</a> 两项研究。","study.rivet.more":"实验细节","study.rivet.read":"<span class=\"finding-line\"><strong>准确率与证据利用。</strong>CROSS-Bench 包含 2.8 万个决策问题。我们用配对实验使线索失效，或改变线索所支持的答案。归一化效应转移得分衡量线索的影响随之转移的程度。在 960 个干预评测样本上，无约束融合的准确率高于 RIVET（84.58% 对 83.33%）。分别在各自符合条件的样本上计算时，其归一化效应转移得分却更低（0.072 对 0.651）。</span><span class=\"finding-line\"><strong>等容量对照。</strong>在预测证据、模型容量及训练条件一致时，分别在原始线索对各自有帮助的样本上评估，融合基线得分为 <strong>0.512</strong>（547 例），RIVET 为 <strong>0.651</strong>（521 例），见预印本 <span class=\"keep\">arXiv v2</span> 表 1b。</span><span class=\"finding-line\"><strong>共同样本。</strong>会议稿在两种方法都受益的 489 个样本上报告的得分分别为 <strong>0.526</strong> 和 <strong>0.643</strong>。上方准确率增幅则来自完整测试集，各骨干模型分别与自己的无辅助证据基线比较，见表 2a。</span>","study.rivet.summary":"更高的准确率并不意味着模型能更好地利用视觉证据。当线索转而支持另一答案时，模型未必会相应调整置信度。RIVET 按候选答案组织证据，独立控制更新幅度。在 <span class=\"keep\">CROSS-Bench</span> 的 <span class=\"keep\">5,600 道测试题</span>上，四个冻结骨干模型的准确率较各自无辅助证据的基线平均提高了 <b><span class=\"keep\">5.70 个百分点</span></b>。","topic.lead.rivet":"多模态推理","venue.rivet":"<span class=\"venue-name\"><span class=\"keep\">ICLR 2027</span></span> · 第一作者","study.selectrelay.more":"实验细节","study.selectrelay.read":"四项编辑分别为换色、材质替换、图案替换和移除。每次编辑均从原图独立开始，且须保留与编辑无关的内容。在相同初始权重和训练数据下，BAGEL 的单次编辑成功率从 <span class=\"keep\">64.2% 提高至 70.7%</span>。为原生编辑器额外提供 <span class=\"keep\">512 对</span>新规则的编辑样本后，单次成功率为 70.3%，四项均成功的目标占比为 <strong>26.0%</strong>，仍低于未增加样本的 SelectRelay（<strong>29.7%</strong>）。在 OmniGen2 上，四项均成功的目标占比从 <span class=\"keep\">10.1% 提高至 16.8%</span>。","study.selectrelay.summary":"SelectRelay 研究统一模型的组合泛化。它将从指代分割中学到的目标选择规则与已有的图像编辑能力组合。无需为新规则增加配对编辑样本，BAGEL 上换色、材质替换、图案替换和移除四项独立编辑均成功的目标占比从 <b><span class=\"keep\">19.6% 提高至 29.7%</span></b>。","topic.lead.selectrelay":"统一理解与生成","venue.selectrelay":"<span class=\"venue-name\">研究手稿，2026</span> · 第一作者","study.terraweave.more":"实验结果","study.terraweave.read":"我们冻结策略，从相同的执行状态出发，分别启用和关闭候选技能，以估计其增量贡献。在策略训练采样预算一致时，TerraWeave 的答案得分和生成工具执行得分分别为 50.37% 和 77.01%，ReSkill 分别为 48.11% 和 74.25%。推理时关闭技能库，训练后的策略仍取得 49.19% 的答案得分。","study.terraweave.summary":"TerraWeave 根据执行状态核验后续步骤的依赖条件是否满足，据此分配动作奖励并筛选可复用技能，使遥感智能体的策略与技能协同演化。在 OpenEarthAgent 的 <span class=\"keep\">1,169 项</span>任务上，答案得分较 ReSkill 提高了 <b><span class=\"keep\">2.26 个百分点</span></b>。","venue.terraweave":"<span class=\"venue-name\"><span class=\"keep\">ICLR 2027</span></span> · 第四作者","study.geocooker.more":"实验结果","study.geocooker.read":"以 <span class=\"keep\">YOLO26n-OBB</span> 为起点，GeoCooker 根据定位偏差与漏检提出改进方案。在 0.50 至 0.95 的 IoU 阈值范围内，<span class=\"keep\">DOTA-v2.0</span> 上的 mAP 从 38.98% 提高至 42.74%，HRSC2016 上的 AP 从 69.94% 提高至 74.88%。在 HRSC2016 开发集上首次超过 73% AP，GeoCooker 与 Greedy LLM 分别使用了 3.29 和 15.76 个 NPU 小时。","study.geocooker.summary":"GeoCooker 根据检测误差和实测增益引导树搜索，在 <span class=\"keep\">DOTA-v2.0</span> 上将 mAP 提高了 <span class=\"keep\">3.76 个百分点</span>。在 HRSC2016 开发集上首次超过 <span class=\"keep\">73% AP</span> 时，相比 <span class=\"keep\">Greedy LLM</span>，GeoCooker 的 NPU 时数减少了 <b>79%</b>。","venue.geocooker":"<span class=\"venue-name\">arXiv 预印本，2026</span> · 第四作者","study.argus.summary":"ArgusCogito 融合颜色、深度与语义信息，利用 <span class=\"keep\">SAM 2</span> 预测的掩码迭代优化点提示，以改善伪装目标的分割边界。在 Kvasir 息肉分割的零样本评测中，自适应 Fβ 达到 <b>0.725</b>。","venue.argus":"<span class=\"venue-name\">arXiv 预印本，2025</span> · 共同第一作者","study.ipsam.summary":"IP-SAM 从图像中自动学习前景与背景提示，保留并冻结原有的提示编码器，使 <span class=\"keep\">SAM 2</span> 能够在无人工提示的条件下完成分割。仅使用 <span class=\"keep\">Kvasir-SEG</span> 训练时，模型在 <span class=\"keep\">CVC-ClinicDB</span> 上的平均 Dice 系数达到 <b>0.840</b>。","venue.ipsam":"<span class=\"venue-name\"><span class=\"keep\">ECCV 2026</span></span> · 第一作者","study.fgos.summary":"逐行序列化可能使细长曲线上的相邻像素在序列中相距很远。FGOS-Net 根据各频带的局部几何结构调整状态空间模型的扫描方向。在 <span class=\"keep\">Massachusetts Roads</span> 上，clDice 达到 <b>80.86%</b>，较 SCSegamba 提高了 <span class=\"keep\">7.46 个百分点</span>。","venue.fgos":"<span class=\"venue-name\"><span class=\"keep\">ECCV 2026</span></span> · 第二作者","study.fluxamba.summary":"Fluxamba 沿局部走向聚合特征，在月表与地球遥感影像中保持微弱地质线状构造的连续性。模型参数量为 <span class=\"keep\">339 万</span>，在 <span class=\"keep\">LROC-Lineament</span> 上的 F1 达到 <b>89.22%</b>。","venue.fluxamba":"<span class=\"venue-name\">arXiv 预印本，2026</span> · 第二作者","study.grape.summary":"面向机器人采摘，YOLOv8-GP 在一次前向计算中同时完成果串检测与采摘点定位。与 <span class=\"keep\">YOLOv8n-Pose</span> 相比，模型参数量减少了 47.7%，果串检测 AP50 从 <b><span class=\"keep\">86.4% 提高至 89.7%</span></b>。","venue.grape":"<span class=\"venue-name\" lang=\"en\" translate=\"no\">Computers and Electronics in Agriculture</span> <span class=\"venue-info\"><span class=\"meta-separator\">· </span><span class=\"keep\">SCI Q1 · 2024</span></span>"};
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
