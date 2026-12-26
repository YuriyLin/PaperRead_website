import { useState } from 'react';
import { Check, Copy, Maximize2, X } from 'lucide-react';
import { Lang, Translations } from '../i18n/translations';

interface CoreWorkflowProps {
  lang: Lang;
  t: Translations['workflow'];
  activeStepId: '01' | '02' | '03' | '04';
  onSelectStep: (id: '01' | '02' | '03' | '04') => void;
  onToast: (msg: string) => void;
}

const STAGE_FEATURE_DEMOS: Record<
  '01' | '02' | '03' | '04',
  Array<{
    src: string;
    srcEn?: string;
    captionZh: string;
    captionEn: string;
    altViews?: Array<{
      labelZh: string;
      labelEn: string;
      src: string;
      captionZh: string;
      captionEn: string;
      fit?: 'cover' | 'contain';
      darkBg?: boolean;
    }>;
  }>
> = {
  '01': [
    {
      src: `${import.meta.env.BASE_URL}paperread/papersearch.jpg`,
      srcEn: `${import.meta.env.BASE_URL}assets/aistudio/explorer_e7c22862.png`,
      captionZh: '研究探索：以 OpenAlex 搜尋主題、會議期刊（ICCV、ECCV、CVPR 等）與公開 PDF',
      captionEn: 'OpenAlex literature search across topics, venues, and open-access PDFs',
    },
    {
      src: `${import.meta.env.BASE_URL}paperread/researchspace.jpg`,
      srcEn: `${import.meta.env.BASE_URL}assets/aistudio/kanban_86ab3431.png`,
      captionZh: '閱讀看板：以待閱讀、閱讀中、待整理與已完成欄位追蹤閱讀進度（SQLite 儲存）',
      captionEn: 'Reading Kanban tracks candidate triage and completion percentages in SQLite',
    },
    {
      src: `${import.meta.env.BASE_URL}paperread/route.jpg`,
      srcEn: `${import.meta.env.BASE_URL}assets/aistudio/route_8a14f9c2.png`,
      captionZh: '漸進式閱讀路徑：串聯引用關係與建議閱讀順序，並附推薦理由',
      captionEn: 'Progressive reading path connects citation chains and recommended reading order',
    },
    {
      src: `${import.meta.env.BASE_URL}assets/aistudio/image_749208df.png`,
      captionZh:
        '必讀雷達、文末引用一鍵入庫與本地引用樹：自動找出被庫內多篇論文引用卻尚未收錄的文獻直接入庫，並整合 Crossref／arXiv／OpenAlex／Semantic Scholar 候選比對與落地頁 PDF 解析',
      captionEn:
        'Must-Read Radar, Citations drawer & one-click import: discover uncollected papers cited across your library and resolve DOI, arXiv & landing-page PDFs across four academic engines',
    },
  ],
  '02': [
    {
      src: `${import.meta.env.BASE_URL}assets/aistudio/image_96b440d9.png`,
      captionZh: 'Chrome 風格多分頁標籤列：自由切換多篇論文並保留各自閱讀進度，亦可拖曳成獨立視窗並排比較',
      captionEn: 'Chrome-style multi-tab bar: switch open papers seamlessly while preserving scroll progress or detach to compare',
    },
    {
      src: `${import.meta.env.BASE_URL}paperread/readingpage.jpg`,
      srcEn: `${import.meta.env.BASE_URL}assets/aistudio/readingpage_0e301299.png`,
      captionZh:
        '雙語左右並排、公式透視與原頁清晰放大：支援左右雙語排列與「重譯指定頁」；滑鼠懸停公式符號即顯示論文定義並標記全文，點選 Σ 可由 AI 拆解計算步驟',
      captionEn:
        'Side-by-side bilingual layout, Formula Inspector & crisp PDF zoom: hover any equation symbol for context-aware definitions, click Σ for AI step breakdowns, or retranslate specific pages',
    },
    {
      src: `${import.meta.env.BASE_URL}assets/aistudio/image_0bdf0301.png`,
      captionZh: '圖片自動裁切、側欄圖表與表格匯出：支援內文高解析圖表、右側側欄固定參考與圖片 PNG／表格 CSV 匯出',
      captionEn: 'Auto-cropped figures, unified Figures & Tables dock, plus PNG image and CSV table exports',
      altViews: [
        {
          labelZh: '內文顯示＋側欄開啟',
          labelEn: 'Inline Figure & Pin',
          src: `${import.meta.env.BASE_URL}assets/aistudio/image_0bdf0301.png`,
          captionZh:
            '圖片自動裁切並貼合閱讀欄寬，於內文處即可完整瀏覽，透過右鍵選單或放大鏡一鍵「在側欄開啟」與重新截取。',
          captionEn:
            'Auto-cropped figures fit the reading column cleanly; open any figure in the right side panel or recrop directly.',
        },
        {
          labelZh: '右側側欄固定參考',
          labelEn: 'Pinned Side Reference',
          src: `${import.meta.env.BASE_URL}assets/aistudio/image_ab00c228.png`,
          captionZh:
            '將關鍵架構圖固定於右側側欄作為參考，閱讀後續章節與公式時無須來回上下捲動，並可隨時定位正文或開啟原頁 PDF。',
          captionEn:
            'Pin key architecture diagrams to the right dock while reading formulas downstream—no back-and-forth scrolling needed.',
        },
        {
          labelZh: '圖表側欄與表格匯出',
          labelEn: 'Figures & CSV Export',
          src: `${import.meta.env.BASE_URL}assets/aistudio/image_52b284db.png`,
          captionZh:
            '側欄「圖表」分頁集中瀏覽所有圖表與數據表，右鍵即可複製表格、儲存 CSV 或將圖片存成 PNG，並支援一鍵定位正文與原頁 PDF。',
          captionEn:
            'Inspect all figures and tables in the dock with one-click jump to prose/PDF, PNG figure save, and CSV table export.',
        },
      ],
    },
    {
      src: `${import.meta.env.BASE_URL}assets/aistudio/handwrite_sticker_32fe6077.png`,
      srcEn: `${import.meta.env.BASE_URL}assets/aistudio/handwrite_sticker_32fe6077.png`,
      captionZh:
        '手寫、貼紙整合工具列與視覺標註：貼紙併入手寫工具列操作更直覺，支援多色畫筆手寫、螢光重點與側邊欄筆記',
      captionEn:
        'Unified handwriting & sticker toolbar with multi-color ink, built-in sticker packs, highlights, and margin notes',
    },
    {
      src: `${import.meta.env.BASE_URL}assets/aistudio/image_1e761dc0.png`,
      captionZh: '匯入論文與 Zotero 單向同步：支援資料夾／Zotero 遷移與本機資料夾單向 PDF 同步（保留既有筆記與進度）',
      captionEn: 'Paper import & Zotero one-way folder sync preserving existing notes and reading progress',
    },
  ],
  '03': [
    {
      src: `${import.meta.env.BASE_URL}paperread/keywordsearch.jpg`,
      captionZh:
        '全庫搜尋（Ctrl+K／Cmd+K）：搜尋所有論文、正文、劃線與筆記並直達段落，結果即時渲染 LaTeX 公式；可選載約 250MB 本機語意模型支援語意檢索',
      captionEn:
        'Library Search (Ctrl+K / Cmd+K): search papers, prose, highlights & notes with rendered LaTeX equations and an optional ~250MB local semantic model',
    },
    {
      src: `${import.meta.env.BASE_URL}assets/aistudio/image_9878a0d8.png`,
      captionZh:
        '深度剖析報告與文獻矩陣（無篇數上限）：AI 附原文依據自動填入空白格且不覆蓋手動修改，可產出綜述報告並匯出 CSV、Markdown 或 Obsidian',
      captionEn:
        'Deep Audit & unlimited Literature Matrix: AI fills blank cells with grounded citations while preserving manual edits, plus synthesis reports and CSV / Markdown / Obsidian export',
    },
    {
      src: `${import.meta.env.BASE_URL}assets/aistudio/image_ac7195c3.png`,
      srcEn: `${import.meta.env.BASE_URL}assets/aistudio/askAI_918778f6.png`,
      captionZh:
        '跨論文問 AI、自訂範本與附加文件：可選擇多篇論文作為參考範圍，支援圖表懸停預覽、自訂回答範本、附加檔案與閱讀位置一鍵返回',
      captionEn:
        'Cross-paper Ask AI with manual scope selection, hover previews on cited tables, custom prompt templates, and file attachments',
      altViews: [
        {
          labelZh: '參考範圍與返回',
          labelEn: 'Scope & Jump-Back',
          src: `${import.meta.env.BASE_URL}assets/aistudio/image_ac7195c3.png`,
          captionZh:
            '問 AI 支援指定「參考範圍」（當前論文或手動選擇多篇論文）並附引文依據與「返回剛才讀的地方」按鈕，同時支援附加檔案與公式輸入。',
          captionEn:
            'Select single or multi-paper Reference Scope in Ask AI with source links, attachment support, and one-click return to your last scroll spot.',
        },
        {
          labelZh: '引用懸停預覽',
          labelEn: 'Hover Preview',
          src: `${import.meta.env.BASE_URL}assets/aistudio/image_0bb465f8.png`,
          captionZh:
            '將游標移至 AI 回答中的表格、章節或公式交叉引用（如 表 4、第 5.4 節）即可即時懸停預覽內容，點擊直達原文核對。',
          captionEn:
            'Hover any figure, table, or equation reference inside AI replies for an instant preview card before clicking through.',
        },
        {
          labelZh: '範本管理',
          labelEn: 'Templates',
          src: `${import.meta.env.BASE_URL}assets/aistudio/image_89b85156.png`,
          captionZh:
            '內建標準回答、簡明回答與精讀範本，並可針對個別對話自由切換與管理個人常用回答範本。',
          captionEn:
            'Manage built-in Standard, Concise, and Deep Reading templates alongside your own custom conversation presets.',
        },
        {
          labelZh: '新增自訂範本',
          labelEn: 'Custom Prompt',
          src: `${import.meta.env.BASE_URL}assets/aistudio/image_0e6bf57a.png`,
          captionZh:
            '自由定義範本名稱與回答要求（例如條列核心結論、方法限制與實驗條件），並依翻譯目標語言自動調整輸出。',
          captionEn:
            'Create reusable answer instructions tailored to your research workflow with automatic target-language adaptation.',
        },
      ],
    },
  ],
  '04': [
    {
      src: `${import.meta.env.BASE_URL}assets/aistudio/image_d82a14bb.png`,
      captionZh: '論文筆記、Markmap 與多格式匯出：雙開預覽搭配心智圖展開收合，支援 Obsidian、XMind 與 SVG 匯出',
      captionEn: 'Split notes & Markmap workspace with expand/collapse controls and Obsidian, XMind & SVG export',
    },
    {
      src: `${import.meta.env.BASE_URL}assets/aistudio/image_b8a96e1b.png`,
      captionZh:
        'EPUB 3 電子書與離線 HTML 匯出：自動產生電子書封面、向量 SVG 數學公式與深淺色適配，相容 Apple Books、電子紙與 iOS 檔案 App',
      captionEn:
        'Export EPUB 3 e-books (auto-generated cover, vector SVG math & dark/light themes) and pre-compiled offline HTML for mobile and e-readers',
      altViews: [
        {
          labelZh: 'EPUB／離線匯出選單',
          labelEn: 'Export Menu',
          src: `${import.meta.env.BASE_URL}assets/aistudio/image_b8a96e1b.png`,
          captionZh:
            '於文獻詳情選單一鍵匯出 EPUB 3 電子書、完整離線 HTML 或輕量手機版，支援 Apple Books 觸控雙語切換與彈出式腳註。',
          captionEn:
            'Export EPUB 3 e-books, full offline HTML, or compact mobile packages directly from the library menu.',
        },
        {
          labelZh: 'EPUB 淺色閱讀',
          labelEn: 'EPUB Light',
          src: `${import.meta.env.BASE_URL}assets/aistudio/image_5c52f131.png`,
          captionZh:
            'EPUB 3 淺色模式實機效果：透過 ziamath 離線渲染向量 SVG 數學公式，完整保留多色螢光筆標註與行內附註。',
          captionEn:
            'EPUB 3 light theme: offline SVG math equations via ziamath with preserved multi-color highlights and popup footnotes.',
          fit: 'contain',
        },
        {
          labelZh: 'EPUB 深色閱讀',
          labelEn: 'EPUB Dark',
          src: `${import.meta.env.BASE_URL}assets/aistudio/image_6893920e.png`,
          captionZh:
            'EPUB 3 深色模式自動適配表格框線、數學公式與多色螢光筆對比，平板與夜間閱讀同樣清晰護眼。',
          captionEn:
            'EPUB 3 dark theme automatically adapts table borders, math symbols, and highlight contrast for comfortable night reading.',
          fit: 'contain',
          darkBg: true,
        },
      ],
    },
  ],
};

export function CoreWorkflow({
  lang,
  t,
  activeStepId,
  onSelectStep,
  onToast,
}: CoreWorkflowProps) {
  const [featureIndex, setFeatureIndex] = useState<number>(0);
  const [subViewIndex, setSubViewIndex] = useState<number>(0);
  const [stage04View, setStage04View] = useState<'screenshot' | 'markdown'>('screenshot');
  const [copiedMd, setCopiedMd] = useState(false);
  const [zoomSrc, setZoomSrc] = useState<{ src: string; caption: string } | null>(null);

  const activeStep = t.steps.find((s) => s.id === activeStepId) || t.steps[0];
  const demos = STAGE_FEATURE_DEMOS[activeStepId];
  const currentDemo = demos[featureIndex] || demos[0];
  const activeAltView = currentDemo.altViews?.[subViewIndex] || currentDemo.altViews?.[0];
  const currentDemoSrc = activeAltView
    ? activeAltView.src
    : lang === 'en' && currentDemo.srcEn
    ? currentDemo.srcEn
    : currentDemo.src;
  const currentDemoCaption = activeAltView
    ? lang === 'zh'
      ? activeAltView.captionZh
      : activeAltView.captionEn
    : lang === 'zh'
    ? currentDemo.captionZh
    : currentDemo.captionEn;
  const isContainFit = activeAltView?.fit === 'contain';
  const isDarkPreviewBg = Boolean(activeAltView?.darkBg);

  const handleStepSelect = (id: '01' | '02' | '03' | '04') => {
    onSelectStep(id);
    setFeatureIndex(0);
    setSubViewIndex(0);
  };

  const obsidianSnippet = `---
title: "Attention Is All You Need"
venue: "NeurIPS 2017"
tags: [paper, transformer, attention]
status: archived
---

# 核心方法與筆記
- 透過 [[Multi-Head Attention]] 取代循環架構，支援平行化計算
- 關聯文獻：[[Seq2Seq-2014]] · [[BERT-Pretraining]]

## 原頁註記 (@Page 4)
> Scaled Dot-Product Attention 透過除以 √dₖ 避免點積過大導致梯度消失`;

  const copyObsidian = async () => {
    try {
      await navigator.clipboard.writeText(obsidianSnippet);
      setCopiedMd(true);
      onToast(
        lang === 'zh' ? '已複製 Obsidian Markdown 匯出範例' : 'Copied Obsidian Markdown sample'
      );
      setTimeout(() => setCopiedMd(false), 1800);
    } catch {
      onToast(lang === 'zh' ? '無法存取剪貼簿' : 'Clipboard unavailable');
    }
  };

  return (
    <section
      id="workflow"
      className="border-y border-[var(--border-subtle)] bg-[var(--bg-surface-2)] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="mx-auto max-w-2xl text-center">
          <div className="font-code text-xs font-semibold tracking-[0.14em] text-[var(--accent-amber)]">
            {t.eyebrow}
          </div>
          <h2 className="text-balance mt-2.5 text-2xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-3xl">
            {t.title}
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-[var(--text-secondary)]">{t.desc}</p>
        </div>

        {/* 4-Stage Step Selector */}
        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4" role="tablist">
          {t.steps.map((step) => {
            const isActive = step.id === activeStepId;
            return (
              <button
                key={step.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleStepSelect(step.id)}
                className={`rounded-xl border p-4 text-left transition-all ${
                  isActive
                    ? 'border-[var(--accent-indigo)] bg-[var(--bg-surface)] shadow-sm ring-1 ring-[var(--accent-indigo)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/75 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]'
                }`}
              >
                <div className="font-code text-xs font-semibold text-[var(--accent-indigo)]">
                  {step.code}
                </div>
                <div className="mt-1 text-base font-bold text-[var(--text-primary)]">
                  {step.title}
                </div>
                <div className="mt-0.5 text-xs text-[var(--text-muted)]">{step.shortDesc}</div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Workspace Stage */}
        <div className="mt-6 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[0.95fr_1.15fr]">
            {/* Left: Clickable Feature Breakdown */}
            <div className="flex flex-col justify-center">
              <div className="font-code text-xs font-semibold text-[var(--accent-teal)]">
                {activeStep.code}
              </div>
              <h3 className="text-balance mt-2 text-xl font-extrabold text-[var(--text-primary)] sm:text-2xl">
                {activeStep.heading}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                {activeStep.lead}
              </p>

              <div className="mt-6 space-y-2.5">
                {activeStep.features.map((feat, idx) => {
                  const isSelected = featureIndex === idx;
                  return (
                    <button
                      key={feat.title}
                      type="button"
                      onClick={() => {
                        setFeatureIndex(idx);
                        setSubViewIndex(0);
                        if (activeStepId === '04') setStage04View('screenshot');
                      }}
                      className={`w-full rounded-xl border p-4 text-left transition-all ${
                        isSelected
                          ? 'border-[var(--accent-indigo)] bg-[var(--accent-indigo)]/8'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-page)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-bold text-[var(--text-primary)]">
                          {feat.title}
                        </span>
                        <span className="font-code text-[11px] text-[var(--accent-indigo)]">
                          {isSelected
                            ? lang === 'zh'
                              ? '檢視中'
                              : 'Viewing'
                            : lang === 'zh'
                            ? '切換畫面'
                            : 'Preview'}
                        </span>
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                        {feat.desc}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Real PaperRead Screenshot Viewer */}
            <div className="flex flex-col justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] p-4 sm:p-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="font-code text-[11px] font-semibold text-[var(--text-muted)]">
                  {lang === 'zh' ? '實際系統介面預覽' : 'Real Application Screenshot'}
                </span>

                <div className="flex flex-wrap items-center gap-2">
                  {currentDemo.altViews && (
                    <div className="flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-[11px]">
                      {currentDemo.altViews.map((view, idx) => (
                        <button
                          key={view.src}
                          type="button"
                          onClick={() => setSubViewIndex(idx)}
                          className={`rounded px-2.5 py-1 font-semibold transition-colors ${
                            subViewIndex === idx
                              ? 'bg-[var(--accent-indigo)] text-white'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          {lang === 'zh' ? view.labelZh : view.labelEn}
                        </button>
                      ))}
                    </div>
                  )}

                  {activeStepId === '04' && (
                    <div className="flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5 text-[11px]">
                      <button
                        type="button"
                        onClick={() => setStage04View('screenshot')}
                        className={`rounded px-2.5 py-1 font-semibold ${
                          stage04View === 'screenshot'
                            ? 'bg-[var(--accent-indigo)] text-white'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        {lang === 'zh' ? '介面截圖' : 'UI Demo'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setStage04View('markdown')}
                        className={`rounded px-2.5 py-1 font-semibold ${
                          stage04View === 'markdown'
                            ? 'bg-[var(--accent-indigo)] text-white'
                            : 'text-[var(--text-secondary)]'
                        }`}
                      >
                        Obsidian .md
                      </button>
                    </div>
                  )}

                  {!(activeStepId === '04' && stage04View === 'markdown') && (
                    <button
                      type="button"
                      onClick={() =>
                        setZoomSrc({
                          src: currentDemoSrc,
                          caption: currentDemoCaption,
                        })
                      }
                      className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 text-[11px] font-semibold text-[var(--text-secondary)] hover:border-[var(--accent-indigo)] hover:text-[var(--text-primary)]"
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span>{lang === 'zh' ? '放大' : 'Zoom'}</span>
                    </button>
                  )}
                </div>
              </div>

              {activeStepId === '04' && stage04View === 'markdown' ? (
                <div className="relative flex flex-1 flex-col justify-between overflow-hidden rounded-xl bg-[var(--bg-code)] p-4">
                  <button
                    type="button"
                    onClick={copyObsidian}
                    className="absolute top-3 right-3 inline-flex h-8 items-center gap-1.5 rounded-md bg-white/10 px-2.5 text-[11px] font-semibold text-slate-100 hover:bg-white/20"
                  >
                    {copiedMd ? (
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {copiedMd
                        ? lang === 'zh'
                          ? '已複製'
                          : 'Copied'
                        : lang === 'zh'
                        ? '複製範例'
                        : 'Copy'}
                    </span>
                  </button>
                  <pre className="font-code overflow-x-auto pr-20 text-xs leading-relaxed text-slate-200">
                    {obsidianSnippet}
                  </pre>
                  <div className="mt-4 border-t border-white/10 pt-2.5 text-[11px] text-slate-400">
                    {lang === 'zh'
                      ? '自動生成 YAML Frontmatter 與 [[WikiLinks]]，無縫匯入 Obsidian 知識圖譜。'
                      : 'Generates YAML frontmatter and [[WikiLinks]] ready for your Obsidian graph.'}
                  </div>
                </div>
              ) : (
                <>
                  {activeStepId === '02' && featureIndex === 0 && (
                    <div className="mb-3 rounded-xl border border-[var(--accent-amber)]/40 bg-[var(--bg-surface)] p-3">
                      <div className="relative aspect-[1280/54] w-full overflow-hidden rounded-lg border border-[var(--border-strong)] bg-[#f6f3ec] shadow-xs">
                        <img
                          src={`${import.meta.env.BASE_URL}assets/aistudio/image_96b440d9.png`}
                          alt={
                            lang === 'zh'
                              ? '擷取自閱讀頁的 Chrome 風格多分頁標籤列'
                              : 'Cropped Chrome-style multi-tab bar from PaperRead reader'
                          }
                          referrerPolicy="no-referrer"
                          className="block h-auto w-full object-cover object-top"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute top-[6%] right-[24%] bottom-[6%] left-[0.8%] rounded border-2 border-[var(--accent-amber)] bg-[var(--accent-amber)]/10"
                        />
                      </div>
                      <div className="mt-2 flex items-center gap-2 pl-3 sm:pl-6">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 36 28"
                          className="h-5 w-7 shrink-0 text-[var(--accent-amber)]"
                          fill="none"
                        >
                          <path
                            d="M28 24 C 14 23, 10 15, 10 4"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M5.5 9.5 L10 3.5 L14.5 9.5"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span className="font-code text-[11px] font-semibold text-[var(--accent-amber)]">
                          {lang === 'zh'
                            ? '擷取重點｜Chrome 風格標籤列 · 切換論文不遺失閱讀進度'
                            : 'Tab Bar Highlight · Chrome-style tabs keep each paper’s progress'}
                        </span>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setZoomSrc({
                        src: currentDemoSrc,
                        caption: currentDemoCaption,
                      })
                    }
                    className={`group block w-full overflow-hidden rounded-xl border border-[var(--border-subtle)] text-left ${
                      isDarkPreviewBg ? 'bg-[#171614]' : 'bg-[#f6f3ec]'
                    }`}
                  >
                    <img
                      src={currentDemoSrc}
                      alt={currentDemoCaption}
                      referrerPolicy="no-referrer"
                      className={`aspect-[16/10] w-full transition-transform duration-300 group-hover:scale-[1.01] ${
                        isContainFit ? 'object-contain object-center p-2' : 'object-cover object-top'
                      }`}
                    />
                  </button>
                  <p className="mt-3 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {currentDemoCaption}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* Version Mapping Footnote (Matching Portfolio Pages 3 & 5) */}
          <div className="mt-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-sage)] px-4 py-3 text-xs text-[var(--text-secondary)]">
            {activeStep.versionNote}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {zoomSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
          onClick={() => setZoomSrc(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="relative max-h-[92vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[var(--bg-surface)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border-subtle)] px-5 py-3">
              <div className="truncate text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                {zoomSrc.caption}
              </div>
              <button
                type="button"
                onClick={() => setZoomSrc(null)}
                aria-label="Close lightbox"
                className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-surface-2)] hover:text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="max-h-[82vh] overflow-auto bg-[#f6f3ec] p-2">
              <img
                src={zoomSrc.src}
                alt={zoomSrc.caption}
                referrerPolicy="no-referrer"
                className="mx-auto h-auto max-w-full rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
