"use client";

import { useState } from "react";

type View = "highlights" | "map" | "transcript" | "evidence";

const logicSteps = [
  { no: "01", time: "00:17–01:57", title: "AI 仍缺少共识", claim: "同一个“人工智能”，每个人想到的可能不是同一件事。", detail: "王坚从 ImageNet 回望上一轮变化：关键不只是算法或算力，而是数据重新定义了问题。由此提出本场核心追问——科学数据会怎样再次改变 AI？", link: "数据决定范式" },
  { no: "02", time: "01:57–05:03", title: "旧数据，新问题", claim: "让科学数据成为基础模型的“原住民”。", detail: "NEOWISE 案例是整场演讲的证据锚点：18 岁高中生 Matthew Paz 利用一颗已退役卫星的历史数据，筛出约 150 万个潜在新天体候选。数据原本并非为这个问题采集，却回答了新问题。", link: "NEOWISE → 范式革命" },
  { no: "03", time: "05:04–07:43", title: "LLM 首先是文本模型", claim: "Foundation Model 是更大的概念，LLM 只是其中一种。", detail: "王坚用古汉语和古拉丁文的断句、标点与空格类比 tokenization：今天的大语言模型把文本处理推到新高度，但它的基础仍然是文本数据。", link: "文本 → token → 模型" },
  { no: "04", time: "07:43–10:43", title: "AI4Science 的盲区", claim: "读过论文和代码，不等于理解了科学数据。", detail: "许多科学信息存在于光谱、声波、地震波、电磁场等非文本形态。若模型只学习论文，它看到的是人类已经写下的科学，而不是自然本身留下的数据。", link: "论文之外还有自然" },
  { no: "05", time: "10:43–12:07", title: "021：科学基础模型", claim: "文本、代码与科学数据进入同一个空间、同一个模型。", detail: "之江实验室将这一方向命名为 021。王坚强调它不只是面向某个行业的“垂直模型”，而是一类独立的基础模型：科学数据是 first-class citizen。", link: "科学数据成为原住民" },
  { no: "06", time: "12:07–16:41", title: "GeoGPT → AI 如数学", claim: "当时间精度提升，世界的历史会被重新理解。", detail: "以地层、化石和 Signor–Lipps effect 为例，演讲展示模型如何把物种与剖面数据放入统一时间轴。最终结论是：科学基础模型让 AI 从独立领域转向像数学一样的基础能力。", link: "案例 → 基础能力" },
];

const transcriptSections = [
  { time: "00:17–01:57", title: "开场：这是“开始的开始”", body: [
    "大家好，非常感谢有这次机会，把过去几年自己的一些经验和教训跟大家分享。人工智能是一个大家还没有共识的词，因为每个人讲这个词时，背后想的可能都是不同的东西。今天我只从自己的角度，讲一讲为什么这样一场革命其实是“开始的开始”。",
    "前面 John 的发言提到了 Geoffrey Hinton，也提到 ImageNet。事实上，在那个时刻，是数据驱动了行业变化。今天经过这么长时间的发展，我们可能又到了一个关键点：数据会重新让我们认识人工智能是什么。我要谈的是，为什么科学数据会让我们重新思考 AI。",
  ]},
  { time: "01:57–05:03", title: "目标：让科学数据成为基础模型的原住民", body: [
    "我们的目标很简单：让科学数据成为基础模型的“原住民”。我借用 first-class citizen 这个词，强调科学数据不应只是后来接入的附件，而应从模型诞生之初就在其中。",
    "一个多月前，之江实验室与瑞士的合作方开会，以天文学为例讨论数据和模型如何改变科学研究。这里最重要的关键词是“范式变化”。2024 年 11 月，《天文学期刊》发表了一篇只有一位作者的论文。作者 Matthew Paz 当时是一名 18 岁高中生，在 Caltech 实习。他使用已退役的 NEOWISE 卫星数据，筛出了约 150 万个潜在、此前未编目的天体候选。",
    "这颗卫星收集数据的原始目的并不是回答他的新问题。这提醒我们：人类对数据的理解远未穷尽。托马斯·库恩讨论科学革命时，一个关键逻辑就是从旧数据里发现新问题；伽利略也曾利用第谷的观测数据提出新的解释。",
  ]},
  { time: "05:04–07:43", title: "基础模型与文本的边界", body: [
    "2021 年，斯坦福研究者系统提出 Foundation Model 这一概念。今天中文里常把“大语言模型”简化成“大模型”，但 LLM 的完整含义仍是建立在文本数据上的基础模型。",
    "文本处理在人类使用 AI 之前就存在。古汉语没有现代标点和词间空格，古拉丁文也曾如此；人需要通过朗读来帮助断句。给文本加标点、加空格，与今天 tokenization 的朴素目标有相通之处。大语言模型把人类处理和使用文本的能力带到了前所未有的高度，但它仍只是基础模型世界的一部分。",
  ]},
  { time: "07:43–10:43", title: "科学论文不是科学数据本身", body: [
    "早在 AI 流行之前，地球科学家就提出了三个朴素需求：获取全部相关科学数据，获取相关研究论文，以及拥有共同基础设施。今天的人工智能很好地处理了论文文本和代码，却远没有满足第一个条件。",
    "大部分 AI4Science 仍主要阅读论文与代码。那意味着 AI 只是从人类已经写出的结论理解科学，还没有真正接触科学数据本身。地学中的大量信息不在文本里，而在光谱、声波、地震波、电势场、磁场和重力场中。一张图可以胜过千言万语，而一段光谱可能胜过千万张图。",
  ]},
  { time: "10:43–12:07", title: "021：把三种数据放进一个模型", body: [
    "之江实验室把建立在科学数据而非论文文本之上的模型称为“科学基础模型”，项目代号是 021。关键工作之一，是对科学数据进行 tokenization。",
    "最终，文本、代码和科学数据要进入同一个空间、同一个模型。这样的科学基础模型不是某个专业的“垂直模型”，而是一类拥有基础能力的独立模型。科学数据在其中不是插件，而是 first-class citizen。",
  ]},
  { time: "12:07–16:12", title: "GeoGPT：让石头“说话”", body: [
    "地球科学很大一部分是在研究石头，希望从中知道世界如何演进。化石同时带有时间和空间信息，但 Signor–Lipps effect 提醒我们：目前找到的最后一枚化石，不必然对应一个物种真正灭绝的时刻，化石形成与保存具有随机性。",
    "演讲介绍了与南京大学沈树忠院士团队合作的 GeoGPT。王坚称，团队参考约 10 万种生物与近 2 万个地层剖面数据，用模型将它们放到统一时间轴上；目标是把以百万年计的时间精度推进到万年尺度。这些数量为演讲中的项目进展陈述，目前未找到可独立复核的公开数据集。",
    "关于“入选联合国清单”的表述，联合国官方页面列名的是 Deep-Time Digital Earth（DDE）大科学计划；DDE 官方新闻确认其与之江实验室围绕 GeoGPT 合作。因此本稿不把它改写成“联合国单独认证 GeoGPT”。",
  ]},
  { time: "16:12–16:41", title: "结论：AI 将像数学一样成为基础能力", body: [
    "因为有了科学基础模型，人工智能走到了一个很不一样的转折点：它会变得像数学一样基础，不再只是一个独立领域。数学在人类科学史上所起的作用，也许正是未来五十年人工智能对科学研究所起作用的参照。",
  ]},
];

const evidence = [
  ["完整视频", "21 财经｜王坚 WAIC 2026 演讲视频", "16:42 连续现场视频；声音、讲台画面、幻灯片和演讲结构一致。", "https://m.21jingji.com/article/20260717/herald/4b37042befcb6508c4d8756203d9c711.html"],
  ["现场报道", "界面新闻｜让科学数据成为基础模型的“原住民”", "交叉核对 NEOWISE、021、GeoGPT、Signor–Lipps effect 与结论。", "https://www.jiemian.com/article/14786696.html"],
  ["现场报道", "搜狐财闻｜AI 将像数学一样", "核对主论坛、旧数据新问题与最终观点。", "https://www.sohu.com/a/1051623272_121157270"],
  ["现场报道", "新浪财经｜科学数据不等于论文文本", "核对地学非文本信息、光谱与 AI4Science 盲区。", "https://finance.sina.com.cn/hy/hyjz/2026-07-17/doc-iniiccvc8174326.shtml"],
  ["一手资料", "Caltech｜高中生利用 NEOWISE 数据探索太空", "核对 Matthew Paz、高中生、Caltech 实习与约 150 万潜在新天体候选。", "https://www.astro.caltech.edu/news/exploring-space-with-AI"],
  ["论文记录", "NASA/IPAC｜Matthew Paz 2024 AJ 论文", "核对单一作者、期刊、年份、题目与 DOI。", "https://irsa.ipac.caltech.edu/bibdata/2024/P/2024AJ....168..241P.html"],
  ["一手资料", "Stanford CRFM｜Foundation Models 报告", "核对 2021 年基础模型概念的系统提出与定义。", "https://crfm.stanford.edu/report.html"],
  ["项目资料", "之江实验室｜021 科学基础模型", "核对 021、GeoGPT 与原生科学数据的技术方向。", "https://www.zast.org.cn/art/2026/1/12/art_1229896516_58980161.html"],
  ["官方清单", "联合国科学十年｜Deep-Time Digital Earth", "核对联合国官方列名对象是 DDE 大科学计划。", "https://www.un-sciences-decade.org/en/deep-time-digital-earth"],
];

export default function SpeechAtlas() {
  const [view, setView] = useState<View>("highlights");
  const [activeStep, setActiveStep] = useState(0);
  const views: { key: View; label: string }[] = [
    { key: "highlights", label: "重点" }, { key: "map", label: "逻辑地图" },
    { key: "transcript", label: "演讲整理稿" }, { key: "evidence", label: "核验台" },
  ];

  return <main>
    <header className="site-header">
      <a className="brand" href="#top"><span className="brand-mark">WJ</span><span>WAIC · SPEECH ATLAS</span></a>
      <div className="header-meta"><span>上海 · 2026.07.17</span><span className="verified-dot">多源核验</span></div>
    </header>

    <section className="hero" id="top">
      <div
        className="hero-image"
        role="img"
        aria-label="王坚在 WAIC 2026 主论坛演讲"
        style={{ backgroundImage: 'linear-gradient(180deg,transparent 58%,rgba(5,27,30,.78)),url("./images/01-science-data-native.jpg")' }}
      ><div className="image-credit">视频帧 · WAIC 2026 主论坛</div></div>
      <div className="hero-copy">
        <p className="eyebrow">王坚 · 中国工程院院士</p>
        <h1>让科学数据成为<br />基础模型的<span>原住民</span></h1>
        <p className="hero-deck">《科学发现的革命》演讲整理与逻辑地图。依据完整现场视频转写，并以现场报道、论文记录和项目一手资料逐项交叉核验。</p>
        <div className="hero-stats"><div><strong>16:42</strong><span>完整视频</span></div><div><strong>9+</strong><span>公开来源</span></div><div><strong>7</strong><span>整理章节</span></div></div>
        <a className="primary-cta" href="#reader" onClick={() => setView("transcript")}>阅读演讲整理稿 <span>↘</span></a>
      </div>
    </section>

    <section className="fingerprint"><span className="fingerprint-label">视频身份指纹</span>{["Caltech", "约 150 万", "18 岁高中生", "NEOWISE / 小行星", "021", "GeoGPT"].map(x => <span className="fingerprint-chip" key={x}>✓ {x}</span>)}</section>

    <nav className="view-nav" id="reader">{views.map(item => <button key={item.key} className={view === item.key ? "active" : ""} onClick={() => setView(item.key)}>{item.label}</button>)}</nav>

    {view === "highlights" && <section className="panel">
      <Heading kicker="EXECUTIVE BRIEF" title="先读懂这场演讲的七个重点" desc="这不是逐句速记的堆叠，而是王坚论证链条的压缩版。" />
      <div className="highlight-grid">{[
        ["01", "数据，而不只是算力", "ImageNet 提醒我们：数据类型会塑造模型，也会重新定义整个行业的范式。"],
        ["02", "旧数据可以回答新问题", "NEOWISE 的历史数据被一名高中生用于筛选约 150 万潜在新天体候选。"],
        ["03", "LLM 只是文本基础模型", "大语言模型成就巨大，但它首先学习的是文本，不等于学习了自然界留下的全部数据。"],
        ["04", "科学数据需要原生进入", "论文和代码只是科学知识的表达；光谱、声波、地震波等才是许多学科的原始证据。"],
        ["05", "021 不是普通垂直模型", "目标是把文本、代码、科学数据置于同一模型空间，让科学数据成为 first-class citizen。"],
        ["06", "GeoGPT 是案例，不是终点", "地层与化石展示 AI 如何提升时间轴精度，也暴露数据公开性与全球治理的重要性。"],
        ["07", "最终判断：AI 如数学", "科学基础模型可能让 AI 从独立领域转为未来科学研究的通用基础能力。"],
      ].map(([n,t,b]) => <article className="highlight-card" key={n}><span className="card-no">{n}</span><h3>{t}</h3><p>{b}</p></article>)}</div>
      <aside className="verdict"><span>一句话结论</span><blockquote>下一轮 AI 范式变化，不只是把语言模型做得更大，而是让科学数据从“外接资料”变成模型诞生时就拥有的母语。</blockquote></aside>
    </section>}

    {view === "map" && <section className="panel">
      <Heading kicker="ARGUMENT MAP" title="从数据到范式：六步论证链" desc="点选节点，查看每一步怎样导向下一步。" />
      <div className="logic-layout">
        <div className="logic-rail">{logicSteps.map((s,i) => <button key={s.no} className={activeStep === i ? "active" : ""} onClick={() => setActiveStep(i)}><span>{s.no}</span><strong>{s.title}</strong><small>{s.time}</small></button>)}</div>
        <article className="logic-detail">
          <div className="logic-kicker"><span>STEP {logicSteps[activeStep].no}</span><span>{logicSteps[activeStep].time}</span></div>
          <h3>{logicSteps[activeStep].claim}</h3><p>{logicSteps[activeStep].detail}</p><div className="logic-link">{logicSteps[activeStep].link}</div>
          <div className="step-controls"><button disabled={!activeStep} onClick={() => setActiveStep(v => Math.max(0,v-1))}>← 上一步</button><span>{activeStep+1} / 6</span><button disabled={activeStep===5} onClick={() => setActiveStep(v => Math.min(5,v+1))}>下一步 →</button></div>
        </article>
      </div>
      <figure className="wide-figure"><img src="./images/02-kuhn-paradigm.jpg" alt="演讲中的库恩科学革命结构幻灯片" /><figcaption>05:00 左右的现场幻灯片：旧数据中的异常与新问题，是范式变化的入口。</figcaption></figure>
    </section>}

    {view === "transcript" && <section className="panel">
      <Heading kicker="CLEAN TRANSCRIPT" title="演讲整理稿" desc="依据 16:42 视频逐段整理；删去重复口语和无意义停顿，校正专名，不改变论证含义。这不是演讲者审定的官方逐字稿。" />
      <div className="transcript-layout">
        <aside className="transcript-toc"><span>章节导航</span>{transcriptSections.map((s,i) => <a href={`#section-${i+1}`} key={s.time}><small>{s.time}</small>{s.title}</a>)}<a className="download-link" href="./downloads/wang-jian-waic-2026-cleaned-transcript.md" download>↓ 下载 Markdown 稿</a></aside>
        <div className="transcript-body">
          <div className="editor-note"><strong>整理说明</strong><p>视频没有内嵌字幕轨。先用本地语音识别生成时间轴，再以画面、现场报道及一手资料校正 Caltech、NEOWISE、tokenization、Signor–Lipps、GeoGPT 等专名。</p></div>
          {transcriptSections.map((s,i) => <article id={`section-${i+1}`} className="transcript-section" key={s.time}><div className="section-time">{s.time}</div><h3>{s.title}</h3>{s.body.map(p => <p key={p}>{p}</p>)}
            {i===1 && <figure><img src="./images/02-neowise-case.jpg" alt="王坚讲述 NEOWISE 高中生研究案例" /><figcaption>演讲中的 NEOWISE 案例；身份信息由 Caltech 与论文记录交叉核对。</figcaption></figure>}
            {i===3 && <figure><img src="./images/03-spectrum-data.jpg" alt="幻灯片展示非文本地学数据" /><figcaption>幻灯片写“75% 以上”，口述及两篇现场报道记为“70% 以上”；本稿保留差异。</figcaption></figure>}
          </article>)}
        </div>
      </div>
    </section>}

    {view === "evidence" && <section className="panel">
      <Heading kicker="SOURCE DESK" title="核验台：什么被证实，什么仍需保留" desc="每个核心事实至少由视频与另一条独立来源互证；项目自述与外部证据分开标注。" />
      <div className="caution-grid">{[
        ["数字差异","70% 还是 75%？","视频口述约“70% 以上”，现场幻灯片明确写“75% 以上”。页面不把二者强行合并。"],
        ["措辞边界","“发现”还是“候选”？","演讲说“约 150 万未编目物体”；Caltech 的严谨表述是约 150 万个潜在新天体候选。"],
        ["官方口径","联合国列名的是谁？","联合国页面列名 DDE；DDE 与 GeoGPT 有正式合作。不能改写成“联合国单独认证 GeoGPT”。"],
        ["全文状态","这是官方逐字稿吗？","不是。未找到演讲者审定全文；这是完整视频基础上的人工整理稿，保留时间轴与校订说明。"],
      ].map(([k,t,b]) => <article key={t}><span>{k}</span><h3>{t}</h3><p>{b}</p></article>)}</div>
      <div className="evidence-list">{evidence.map(([tier,title,checks,href]) => <a href={href} target="_blank" rel="noreferrer" key={href}><span className="source-tier">{tier}</span><div><h3>{title}</h3><p>{checks}</p></div><span className="outbound">↗</span></a>)}</div>
      <div className="method"><h3>转写与校订方法</h3><ol><li>确认 21 财经 16:42 连续视频与 WAIC 主论坛现场、讲者和幻灯片一致。</li><li>检查媒体文件：含音视频轨，无字幕轨；界面新闻视频仅为结尾短片。</li><li>使用本地 MLX Whisper large-v3-turbo 生成带时间轴初稿，不上传音频。</li><li>逐段回听，并用现场报道、一手项目资料、论文书目和官方清单校订。</li><li>无法独立复核的项目数字明确标注为“演讲者陈述”，不扩写为既成事实。</li></ol></div>
    </section>}

    <footer><div><strong>WAIC 2026 · 王坚演讲资料页</strong><p>研究整理，不代表演讲者或大会官方版本。</p></div><a href="#top">返回顶部 ↑</a></footer>
  </main>;
}

function Heading({ kicker, title, desc }: { kicker: string; title: string; desc: string }) {
  return <div className="section-heading"><p className="eyebrow">{kicker}</p><h2>{title}</h2><p>{desc}</p></div>;
}
