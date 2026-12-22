<h1 align="center"><a href="https://zhang1huiyao.github.io/zhanghuiyao/">Huiyao Zhang · 张晖耀</a></h1>
<p align="center"><b>Multimodal Reasoning &nbsp;·&nbsp; Unified Visual Understanding and Generation</b></p>
<p align="center">
  <a href="https://zhang1huiyao.github.io/zhanghuiyao/?lang=en"><b>English homepage</b></a> &nbsp;·&nbsp;
  <a href="https://zhang1huiyao.github.io/zhanghuiyao/zh.html"><b>中文主页</b></a> &nbsp;·&nbsp;
  <a href="https://scholar.google.com/citations?user=4-_ZxF8AAAAJ">Google Scholar</a> &nbsp;·&nbsp;
  <a href="https://github.com/zhang1huiyao">GitHub profile</a>
</p>

<a href="https://zhang1huiyao.github.io/zhanghuiyao/"><img src="./assets/share-en.jpg" width="100%" alt="Huiyao Zhang, University of Chinese Academy of Sciences. Visit the academic homepage."></a>

I study how multimodal models acquire, transfer, and combine skills. I ask **which reasoning steps improve a decision** and **when learning to understand images helps a model generate or edit them**.

I’m a master’s student at **UCAS**, advised by **Prof. Ye Li** at the Chinese Academy of Sciences. My research spans visual reasoning at [TeleAI](https://zhang1huiyao.github.io/zhanghuiyao/#teleai), independent work on unified models at [CAS](https://zhang1huiyao.github.io/zhanghuiyao/#tecsu), and research on Earth observation models and agents with [THUNLP and QIYUAN Lab at Tsinghua](https://zhang1huiyao.github.io/zhanghuiyao/#qiyuan).

[Research overview](https://zhang1huiyao.github.io/zhanghuiyao/#profile) · [Experience](https://zhang1huiyao.github.io/zhanghuiyao/#experience) · [Honors](https://zhang1huiyao.github.io/zhanghuiyao/#honors) · [Beyond research](https://zhang1huiyao.github.io/zhanghuiyao/#miscellaneous)

<details>
<summary><b>中文介绍与主页导航</b></summary>

我是张晖耀，中国科学院大学硕士研究生，在中科院空间应用中心师从李叶老师。我的研究聚焦于**多模态推理**和**视觉理解与生成的统一建模**。我关注模型在何种条件下能组合不同任务中学到的能力，以及如何通过实验区分影响预测的步骤和真正改善判断的步骤。

我曾在中国电信 TeleAI 研究视觉推理与多模态后训练，在中科院自主开展了 SelectRelay 研究。目前与清华大学 THUNLP 及启元实验室合作，参与遥感版 SenseNova 的训练与评测，并在智能体组研究轨迹蒸馏。

我的论文获 ICLR 2027 和 ECCV 2026 各录用两篇，其中 RIVET 与 IP-SAM 为第一作者工作。我曾获 2026 年硕士研究生国家奖学金，并获评中国科学院大学优秀学生。

[研究概述](https://zhang1huiyao.github.io/zhanghuiyao/zh.html#profile) · [研究成果](https://zhang1huiyao.github.io/zhanghuiyao/zh.html#publications) · [科研经历](https://zhang1huiyao.github.io/zhanghuiyao/zh.html#experience) · [荣誉与奖励](https://zhang1huiyao.github.io/zhanghuiyao/zh.html#honors)

</details>

## 🔬 Selected work

<table>
  <thead>
    <tr>
      <th width="50%" align="left"><a href="https://arxiv.org/abs/2610.09550">RIVET</a> · ICLR 2027</th>
      <th width="50%" align="left"><a href="https://zhang1huiyao.github.io/zhanghuiyao/#selectrelay">SelectRelay</a> · Manuscript</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td width="50%"><a href="./assets/figures/rivet-model.png"><img width="100%" src="./assets/figures/rivet-model-960.webp" alt="RIVET groups visual evidence by candidate answer"></a></td>
      <td width="50%"><a href="./assets/figures/selectrelay-overview.png"><img width="100%" src="./assets/figures/selectrelay-overview-960.webp" alt="SelectRelay Figure 1 shows how object selection transfers from segmentation to editing"></a></td>
    </tr>
    <tr>
      <td width="50%" valign="top"><b>Multimodal reasoning</b><br>First author</td>
      <td width="50%" valign="top"><b>Unified understanding and generation</b><br>First author</td>
    </tr>
    <tr>
      <td width="50%" valign="top">Higher accuracy can hide errors in how a model uses visual cues. On 5,600 CROSS-Bench questions, RIVET raised mean accuracy by <b>5.70 percentage points</b> across four frozen backbones compared with their baselines without auxiliary evidence.</td>
      <td width="50%" valign="top">An editor can reuse selection rules learned from segmentation without new editing pairs for each rule. On BAGEL, the share of targets for which all four edits succeeded rose from <b>19.6% to 29.7%</b>.</td>
    </tr>
    <tr>
      <td width="50%"><a href="https://arxiv.org/pdf/2610.09550">Paper</a> · <a href="https://zhang1huiyao.github.io/zhanghuiyao/#rivet-results">Experiments</a></td>
      <td width="50%"><a href="./assets/figures/selectrelay-overview.png">Figure 1</a> · <a href="https://zhang1huiyao.github.io/zhanghuiyao/#selectrelay-results">Experiments</a></td>
    </tr>
  </tbody>
</table>

## 📑 Papers and resources

### Multimodal reasoning and agents

- **ICLR 2027** · [TerraWeave](https://openreview.net/forum?id=b70mkDXPZs) · Learning policies and reusable skills from verified tool use in Earth observation. [Experiments](https://zhang1huiyao.github.io/zhanghuiyao/#terraweave-results)
- **arXiv 2026** · [GeoCooker](https://arxiv.org/abs/2612.23801) · Searching for training recipes using measured performance gains. [Experiments](https://zhang1huiyao.github.io/zhanghuiyao/#geocooker-results)
- **arXiv 2025** · [ArgusCogito](https://arxiv.org/abs/2508.18050) · Cross-modal reasoning for camouflaged object segmentation. [Project](https://zhang1huiyao.github.io/ArgusCogito/) · [Code](https://github.com/FlyFlySheep/ArgusCogito)

### Visual perception

- **ECCV 2026** · [IP-SAM](https://doi.org/10.1007/978-3-032-37553-7_2) · Automatic segmentation without external prompts. [Project](https://zhang1huiyao.github.io/IP-SAM/) · [PDF](https://arxiv.org/pdf/2603.27250) · [BibTeX](./assets/citations/ipsam.bib)
- **ECCV 2026** · [FGOS-Net](https://doi.org/10.1007/978-3-032-37369-4_28) · Geometry-aware scans for thin structures. [Code](https://github.com/kbaijin/FGOS-Net) · [PDF](https://arxiv.org/pdf/2603.28503) · [BibTeX](./assets/citations/fgos.bib)
- **arXiv 2026** · [Fluxamba](https://arxiv.org/abs/2601.17288) · Topology-aware segmentation of geological lineaments in remote sensing imagery.
- **Computers and Electronics in Agriculture, 2024** · [YOLOv8-GP](https://doi.org/10.1016/j.compag.2024.108612) · Joint detection of grape clusters and picking points for robotic harvesting. [BibTeX](./assets/citations/grape.bib)

## About this repository

This repository hosts my bilingual academic website on GitHub Pages. Open [index.html](./index.html) for the English source or [zh.html](./zh.html) for Chinese. The [figures](./assets/figures) and [citations](./assets/citations) are available separately.

For research discussions, contact me by [email](mailto:zhanghuiyao25@mails.ucas.ac.cn) or [WeChat](./assets/contact/wechat-card.png).
