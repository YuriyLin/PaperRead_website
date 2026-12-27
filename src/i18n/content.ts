export type Lang = 'zh' | 'en';
export type Platform = 'windows' | 'macos' | 'linux' | 'docker';

export const REPO = 'https://github.com/YuriyLin/PaperRead';
export const RELEASES = `${REPO}/releases`;
/** Shown until the latest release has loaded from GitHub, or when GitHub cannot be reached. */
export const FALLBACK_VERSION = '1.5.6';

export interface Slide {
  id: string;
  name: string;
  title: string;
  text: string;
  points: string[];
  /** Label and image name of each screenshot; the label is empty when there is only one. */
  views: { label: string; image: string }[];
}

export interface Chapter {
  name: string;
  /** Caption start times are measured from the start of the chapter, in seconds. */
  captions: [number, string][];
}

export interface Content {
  nav: {
    label: string;
    links: { href: string; label: string }[];
    download: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
    toDark: string;
    toLight: string;
    otherLang: string;
    otherLangLabel: string;
  };
  hero: { title: string; text: string; other: string };
  downloadFor: Record<Exclude<Platform, 'docker'> | 'any', string>;
  demo: { label: string; play: string; pause: string; replay: string; video: string; chapters: Chapter[] };
  features: {
    title: string;
    lead: string;
    leadKeys: string;
    deck: string;
    prev: string;
    next: string;
    groups: { name: string; count: number }[];
    slides: Slide[];
  };
  compare: { title: string; usual: string; here: string; rows: { name: string; usual: string; here: string }[] };
  ai: {
    title: string;
    lead: string;
    ways: { name: string; text: string; note: string }[];
    mineru: { title: string; text: string[]; alt: string };
  };
  data: { title: string; tree: string; items: { name: string; text: string }[] };
  install: {
    title: string;
    lead: string;
    tabs: string;
    platforms: Record<Platform, { name: string; text: string; code?: string; action: string; note: string }>;
    copied: string;
    copyFailed: string;
  };
  faq: { title: string; items: { q: string; a: string }[] };
  more: { title: string; text: string; link: string; href: string }[];
  close: { title: string; github: string };
  footer: { credits: string; links: { href: string; label: string }[] };
}

/** Chapter lengths of public/paperread/demo/*.mp4, in seconds. */
export const CHAPTER_SECONDS = [14, 10, 16, 18, 10, 14];

const LINUX_CODE = `chmod +x PaperRead-*.AppImage
./PaperRead-*.AppImage`;
const dockerCode = (version: string) => `docker pull ghcr.io/yuriylin/paperread:v${version}
docker run -d --name paperread --restart unless-stopped \\
  -p 8765:8765 -v paperread-data:/data/PaperRead \\
  ghcr.io/yuriylin/paperread:v${version}`;

const view = (image: string, label = '') => ({ image, label });

const zh = (version: string): Content => ({
  nav: {
    label: '主選單',
    links: [
      { href: '#demo', label: '示範影片' },
      { href: '#features', label: '功能' },
      { href: '#ai', label: 'AI 模型' },
      { href: '#data', label: '資料與隱私' },
      { href: '#faq', label: '常見問題' },
    ],
    download: '下載',
    menu: '選單',
    openMenu: '開啟選單',
    closeMenu: '關閉選單',
    toDark: '深色',
    toLight: '淺色',
    otherLang: 'EN',
    otherLangLabel: 'Switch to English',
  },
  hero: {
    title: '找到論文、讀懂它，\n再寫成自己的筆記',
    text: 'PaperRead 是開源的本機研究工作區。搜尋、雙語閱讀、跨論文比較和筆記匯出都在同一個地方，檔案留在你的電腦。',
    other: '其他系統與 Docker',
  },
  downloadFor: { windows: '下載 Windows 版', macos: '下載 macOS 版', linux: '下載 Linux 版', any: '下載桌面版' },
  demo: {
    label: 'PaperRead 操作示範',
    play: '播放',
    pause: '暫停',
    replay: '從頭播放',
    video: 'PaperRead 實際操作錄影，沒有聲音。各段說明顯示在影片下方。',
    chapters: [
      {
        name: '找論文',
        captions: [
          [0, '輸入主題或標題，從 OpenAlex 找論文'],
          [4.2, '想讀的，先加入候選清單'],
          [7.7, '決定要讀，就加入閱讀看板'],
          [10.3, '有公開 PDF 會自動抓回來，直接開啟閱讀'],
        ],
      },
      {
        name: '雙語閱讀',
        captions: [
          [0, '譯文和原文逐段對照'],
          [5.6, '開啟 PDF 原頁，同一句會跟著標出來'],
        ],
      },
      {
        name: '畫重點、寫筆記',
        captions: [
          [0, '選取句子，畫重點'],
          [4, '圈出公式，把想法寫在旁邊'],
          [10.8, '挑一張貼紙，讓重點一眼就找得到'],
        ],
      },
      {
        name: '問 AI',
        captions: [
          [0, '看不懂的圖或段落，直接問 AI'],
          [3.9, '回答會帶上你正在讀的內容'],
          [8.4, '好的回答，放到頁邊留著'],
          [11.4, '公式看不懂，按 Σ 一步步拆解'],
          [15.2, '每個符號代表什麼，也一起列出來'],
        ],
      },
      {
        name: '比較論文',
        captions: [
          [0, '把論文排成一張表，比問題、方法和限制'],
          [5.2, '每一格都附頁碼，點開就是原文'],
        ],
      },
      {
        name: '下一篇讀什麼',
        captions: [
          [0, '必讀雷達：你讀的論文常引用，但你還沒收的那幾篇'],
          [6.6, '閱讀路徑：讀完這篇，接著讀哪一篇'],
          [11.4, '加入候選，下一輪從這裡開始'],
        ],
      },
    ],
  },
  features: {
    title: '十四項功能，一張一頁',
    lead: '從找論文到匯出，一頁看一項。',
    leadKeys: '按左右鍵翻頁，或點下方縮圖跳到想看的功能。',
    deck: '功能介紹',
    prev: '上一張',
    next: '下一張',
    groups: [
      { name: '找論文與排進度', count: 4 },
      { name: '閱讀與註記', count: 5 },
      { name: '分析與比較', count: 3 },
      { name: '匯出', count: 2 },
    ],
    slides: [
      {
        id: 'search',
        name: '研究探索',
        title: '輸入主題，\n找到能讀的論文',
        text: '從 OpenAlex 搜尋主題、會議與期刊，也能只看有公開 PDF 的結果。',
        points: ['限定 ICCV、ECCV、CVPR 等出版來源', '手上已有論文，貼上 arXiv 編號、DOI 或拖入 PDF 就能匯入'],
        views: [view('search', '搜尋'), view('import', '匯入論文')],
      },
      {
        id: 'board',
        name: '閱讀看板',
        title: '每篇讀到哪裡，\n一眼看完',
        text: '待閱讀、閱讀中、待整理、已完成，每張卡片都有閱讀百分比。',
        points: ['候選清單先收著，決定要讀再排入', '翻譯與分析進度集中在一處追蹤'],
        views: [view('board')],
      },
      {
        id: 'route',
        name: '閱讀路徑',
        title: '知道下一篇該讀什麼',
        text: '從一個主題或一篇核心論文出發，排出從入門到前沿的閱讀順序。',
        points: ['每一步都寫明推薦理由', '可切換成引用關係圖'],
        views: [view('route')],
      },
      {
        id: 'radar',
        name: '必讀雷達',
        title: '找出還沒收的重要論文',
        text: '文獻庫裡多篇論文都引用、你卻還沒收錄的文獻，會自動列出來。',
        points: ['依共引篇數與年份篩選', '一鍵入庫，或先加入候選'],
        views: [view('radar', '必讀雷達'), view('cites', '文末引用')],
      },
      {
        id: 'tabs',
        name: '多分頁',
        title: '幾篇論文同時開著讀',
        text: '像瀏覽器一樣切換分頁，每篇各自記住讀到的位置。',
        points: ['分頁可以拖成獨立視窗', '兩篇論文並排比較'],
        views: [view('tabs')],
      },
      {
        id: 'read',
        name: '雙語公式',
        title: '停在符號上，\n就看到定義',
        text: '譯文與原文左右並排，公式符號會顯示它在論文裡的定義，並標出全文出現的位置。',
        points: ['按 Σ 由 AI 逐步拆解計算', '原頁放大後公式依然清晰'],
        views: [view('read', '雙語與公式'), view('sigma', 'Σ 拆解'), view('pdf', 'PDF 原頁')],
      },
      {
        id: 'fig',
        name: '圖表側欄',
        title: '往下讀，\n圖還留在旁邊',
        text: '圖片自動裁切放進內文，也能固定在右側側欄對照。',
        points: ['圖片存成 PNG', '表格匯出 CSV'],
        views: [view('fig', '內文圖片'), view('figdock', '固定在側欄'), view('figlist', '圖表清單')],
      },
      {
        id: 'ink',
        name: '手寫貼紙',
        title: '直接寫在論文上',
        text: '用滑鼠或觸控手寫、畫重點、貼貼紙，註記就留在原文旁邊。',
        points: ['筆寬與顏色隨時切換', '用套索一次搬動多個註記'],
        views: [view('ink')],
      },
      {
        id: 'notes',
        name: '筆記匯入',
        title: '筆記旁邊就是心智圖',
        text: '全螢幕筆記可以左右或上下雙開，內容自動儲存。',
        points: ['筆記能引用原文段落', 'Zotero 資料夾單向同步，保留既有筆記'],
        views: [view('notes', '全螢幕筆記'), view('zotero', '匯入與 Zotero')],
      },
      {
        id: 'find',
        name: '全庫搜尋',
        title: '按 Ctrl+K，\n搜尋整個文獻庫',
        text: '論文、正文、劃線和筆記一次搜完，點結果直接跳到那一段。',
        points: ['結果裡的公式正常顯示', '可選裝約 250 MB 的本機語意模型'],
        views: [view('find')],
      },
      {
        id: 'matrix',
        name: '文獻矩陣',
        title: '把多篇論文排成一張表',
        text: 'AI 依原文填入研究問題、方法與限制，每一格都附頁碼。',
        points: ['不會覆蓋你手動改過的內容', '可產生綜述報告，匯出 CSV 或 Markdown'],
        views: [view('matrix', '文獻矩陣'), view('deep', '深度剖析')],
      },
      {
        id: 'ask',
        name: '問 AI',
        title: '一次問好幾篇論文',
        text: '選好參考範圍再提問，回答附引文編號，點一下就回到原文。',
        points: ['可附加 PDF、TXT、MD', '自訂常用的回答範本'],
        views: [view('ask', '參考範圍'), view('hover', '引用預覽'), view('tpl', '範本'), view('tplnew', '自訂範本')],
      },
      {
        id: 'exp',
        name: '筆記匯出',
        title: '筆記帶得走',
        text: '匯出成 Obsidian Markdown、CSV、XMind 或 SVG，換工具也能繼續用。',
        points: ['自動加上 YAML 與 WikiLinks', '心智圖可以存成向量圖'],
        views: [view('exp')],
      },
      {
        id: 'epub',
        name: '電子書',
        title: '帶到平板上繼續讀',
        text: '匯出 EPUB 3 電子書，公式、螢光筆標註與腳註都會保留。',
        points: ['書裡可以切換中英文', '也能匯出離線 HTML'],
        views: [view('epub', '淺色閱讀'), view('epubdark', '深色閱讀'), view('epubmenu', '匯出選單')],
      },
    ],
  },
  compare: {
    title: '少開幾個視窗，讀完也留得住',
    usual: '平常的做法',
    here: '在 PaperRead',
    rows: [
      { name: '找論文', usual: '瀏覽器開滿搜尋分頁，PDF 堆在資料夾裡，忘了哪篇讀過。', here: '搜尋結果直接進候選清單與看板，每篇讀到哪裡都有紀錄。' },
      { name: '核對原文', usual: '只看 AI 摘要，容易漏掉實驗條件，公式和圖表也會走樣。', here: '譯文旁邊就是 PDF 原頁，筆記和 AI 回答都附上原文段落。' },
      { name: '保存資料', usual: '筆記綁在雲端帳號，離線打不開，想換工具也搬不走。', here: '以 JSON、Markdown、SQLite 存在本機，可用 Git 備份。' },
    ],
  },
  ai: {
    title: 'AI 由你決定，不用也可以',
    lead: '只有翻譯、問 AI 和深度剖析需要模型。想用哪一種，在設定裡隨時切換。',
    ways: [
      { name: '不用 AI', text: '文獻管理、PDF 閱讀、手寫註記和匯出都能離線使用。', note: '不需要任何金鑰' },
      { name: '本機 CLI 工具', text: '沿用已經登入的命令列工具，不必另外申請金鑰。', note: 'Claude Code、Codex CLI、Antigravity CLI' },
      { name: '雲端 API', text: '填入自己的金鑰，用在高品質翻譯和長論文剖析。', note: 'OpenAI、Claude、Gemini、DeepSeek、Qwen' },
      { name: '本機模型', text: '推論全程留在你的電腦或內網，適合機密手稿。', note: 'Ollama、LM Studio' },
    ],
    mineru: {
      title: '公式和表格多的論文，可以加裝 MinerU',
      text: [
        '先由 MinerU 辨識公式、跨欄表格與圖片位置，再把文字交給模型翻譯，速度更快，Token 也用得更少。',
        '可以裝在自己的電腦上，也可以用 mineru.net 雲端解析。連不上時會自動改用內建流程。',
      ],
      alt: 'PaperRead 的 MinerU 設定畫面',
    },
  },
  data: {
    title: '資料就在你的資料夾裡',
    tree: '資料夾結構',
    items: [
      { name: '打得開的格式', text: '書目、手寫座標、貼紙位置和筆記，都是可以直接讀的 JSON、Markdown 與 SQLite。' },
      { name: '照自己的方式備份', text: '整個資料夾可以用 Git 管理，或放進 iCloud、Dropbox、Syncthing 同步。' },
      { name: '什麼時候會連網', text: '只有在你搜尋文獻、使用雲端模型或雲端 MinerU 解析時，才會送出需要的內容。' },
    ],
  },
  install: {
    title: '安裝 PaperRead',
    lead: `目前版本是 v${version}。桌面版會自動檢查更新。`,
    tabs: '選擇系統',
    platforms: {
      windows: {
        name: 'Windows',
        text: '從 GitHub Releases 下載安裝程式，照著精靈完成安裝，桌面會出現捷徑。',
        action: '下載 Windows 版',
        note: `PaperRead-Setup-${version}.exe`,
      },
      macos: {
        name: 'macOS',
        text: '適用 Apple Silicon。開啟 DMG 後，把 PaperRead 拖進「應用程式」資料夾。',
        action: '下載 macOS 版',
        note: `PaperRead-${version}-arm64.dmg`,
      },
      linux: {
        name: 'Linux',
        text: '下載 AppImage，給它執行權限後直接啟動。',
        code: LINUX_CODE,
        action: '下載 AppImage',
        note: 'x64',
      },
      docker: {
        name: 'Docker',
        text: '架在 NAS 或實驗室伺服器上，用瀏覽器開啟 http://localhost:8765。',
        code: dockerCode(version),
        action: '複製指令',
        note: '也可以使用 docker-compose.yml',
      },
    },
    copied: '已複製指令',
    copyFailed: '無法自動複製，請手動選取指令',
  },
  faq: {
    title: '常見問題',
    items: [
      { q: '使用 PaperRead 要付費嗎？', a: '不用。PaperRead 以 MIT 授權開源，可以免費使用。如果選擇雲端 AI 模型，費用由模型供應商向你收取。' },
      { q: '沒有 AI 模型也能用嗎？', a: '可以。文獻管理、PDF 閱讀、手寫註記、筆記整理與匯出都不需要模型。' },
      { q: '我的論文會被上傳嗎？', a: '檔案存在你的電腦裡。只有在你搜尋文獻、使用雲端模型或雲端 MinerU 解析時，才會送出需要的內容。' },
      { q: '能從 Zotero 搬過來嗎？', a: '可以。能匯入 Zotero 文獻庫，也能單向同步 Zotero 資料夾裡的 PDF，並保留既有的筆記與進度。' },
      { q: '支援哪些系統？', a: 'Windows（x64）、macOS（Apple Silicon）和 Linux（x64）都有桌面版，也能用 Docker 架在自己的伺服器上，從瀏覽器開啟。' },
      { q: '和 EasyRead 有什麼關係？', a: 'PaperRead 建立在 EasyRead 之上，沿用原文對照、基本註記與 AI 對話，再加上文獻探索、閱讀看板、文獻矩陣與匯出。' },
    ],
  },
  more: [
    { title: '從 EasyRead 開始', text: 'PaperRead 沿用 EasyRead 的 AI 論文閱讀基礎，感謝原專案與所有貢獻者。以 MIT 授權釋出。', link: '查看原始碼', href: REPO },
    { title: '最近更新', text: 'v1.5.6　全庫搜尋、文獻矩陣、必讀雷達\nv1.5.5　電子書匯出、跨論文問 AI\nv1.5.4　圖片自動裁切、MinerU 解析', link: '完整更新紀錄', href: `${REPO}/blob/main/CHANGELOG.md` },
    { title: '一起改進', text: '遇到問題或想要新功能，都歡迎開 Issue。想動手改，先看貢獻說明。', link: '回報問題', href: `${REPO}/issues` },
  ],
  close: { title: '從下一篇論文開始', github: '在 GitHub 查看' },
  footer: {
    credits: '貼紙素材：Lucide (ISC)、Feather (MIT)、Mega Doodles Pack (CC BY-SA 4.0)',
    links: [
      { href: `${REPO}#readme`, label: '使用手冊' },
      { href: `${REPO}/tree/main/docs`, label: '資料格式' },
      { href: `${REPO}/blob/main/CHANGELOG.md`, label: '更新紀錄' },
      { href: `${REPO}/blob/main/CONTRIBUTING.md`, label: '參與貢獻' },
    ],
  },
});

const en = (version: string): Content => ({
  nav: {
    label: 'Main menu',
    links: [
      { href: '#demo', label: 'Demo' },
      { href: '#features', label: 'Features' },
      { href: '#ai', label: 'AI models' },
      { href: '#data', label: 'Data and privacy' },
      { href: '#faq', label: 'FAQ' },
    ],
    download: 'Download',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toDark: 'Dark',
    toLight: 'Light',
    otherLang: '繁中',
    otherLangLabel: '切換為繁體中文',
  },
  hero: {
    title: 'Find the paper, understand it, make notes you keep',
    text: 'PaperRead is an open-source research workspace on your own computer. Search, bilingual reading, paper comparison and note export live in one place, and your files stay with you.',
    other: 'Other systems',
  },
  downloadFor: { windows: 'Download for Windows', macos: 'Download for macOS', linux: 'Download for Linux', any: 'Download the desktop app' },
  demo: {
    label: 'PaperRead demo',
    play: 'Play',
    pause: 'Pause',
    replay: 'Start over',
    video: 'Screen recording of PaperRead with its Traditional Chinese interface. No sound. Captions appear below the video.',
    chapters: [
      {
        name: 'Find papers',
        captions: [
          [0, 'Type a topic or a title to search OpenAlex'],
          [4.2, 'Save anything interesting as a candidate'],
          [7.7, 'Ready to read it? Add it to the reading board'],
          [10.3, 'Public PDFs are fetched for you, so you can start reading'],
        ],
      },
      {
        name: 'Read bilingually',
        captions: [
          [0, 'Translation and original, paragraph by paragraph'],
          [5.6, 'Open the PDF page and the same sentence is marked there'],
        ],
      },
      {
        name: 'Mark and note',
        captions: [
          [0, 'Select a sentence and highlight it'],
          [4, 'Circle an equation and write your thought beside it'],
          [10.8, 'Add a sticker so you can find the spot again'],
        ],
      },
      {
        name: 'Ask AI',
        captions: [
          [0, 'Stuck on a figure or a paragraph? Ask AI'],
          [3.9, 'Answers use the part you are reading'],
          [8.4, 'Keep a good answer in the margin'],
          [11.4, 'Press Σ to take an equation apart step by step'],
          [15.2, 'Every symbol is explained as well'],
        ],
      },
      {
        name: 'Compare papers',
        captions: [
          [0, 'Line papers up by question, method and limits'],
          [5.2, 'Every cell cites a page. Click it to see the source'],
        ],
      },
      {
        name: 'What to read next',
        captions: [
          [0, 'Must-Read Radar: papers yours keep citing that you don’t have yet'],
          [6.6, 'Reading Path: which paper comes after this one'],
          [11.4, 'Add it as a candidate and start the next round'],
        ],
      },
    ],
  },
  features: {
    title: 'Fourteen features, one page each',
    lead: 'From finding papers to exporting notes, one at a time.',
    leadKeys: ' Use the arrow keys, or pick a thumbnail below.',
    deck: 'Feature tour',
    prev: 'Previous slide',
    next: 'Next slide',
    groups: [
      { name: 'Find and plan', count: 4 },
      { name: 'Read and annotate', count: 5 },
      { name: 'Analyze and compare', count: 3 },
      { name: 'Export', count: 2 },
    ],
    slides: [
      {
        id: 'search',
        name: 'Search',
        title: 'Search a topic, find papers you can read',
        text: 'Search topics, conferences and journals through OpenAlex, or show only results with a public PDF.',
        points: ['Limit results to venues such as ICCV, ECCV and CVPR', 'Already have a paper? Paste its arXiv ID or DOI, or drop in the PDF'],
        views: [view('search', 'Search'), view('import', 'Import')],
      },
      {
        id: 'board',
        name: 'Board',
        title: 'See where you are in every paper',
        text: 'To read, reading, to organize and done. Each card shows how far you have read.',
        points: ['Hold papers as candidates until you decide', 'Follow translation and analysis jobs in one place'],
        views: [view('board')],
      },
      {
        id: 'route',
        name: 'Reading Path',
        title: 'Know which paper comes next',
        text: 'Start from a topic or a key paper and get a reading order from the basics to the latest work.',
        points: ['Every step says why it is there', 'Switch to a citation map'],
        views: [view('route')],
      },
      {
        id: 'radar',
        name: 'Must-Read Radar',
        title: 'Spot the important papers you missed',
        text: 'Papers that several of yours cite, but you have not collected, are listed for you.',
        points: ['Filter by citation count and year', 'Import in one click, or save as a candidate'],
        views: [view('radar', 'Must-Read Radar'), view('cites', 'References')],
      },
      {
        id: 'tabs',
        name: 'Tabs',
        title: 'Keep several papers open',
        text: 'Switch between tabs as in a browser. Each paper remembers where you stopped.',
        points: ['Drag a tab out into its own window', 'Put two papers side by side'],
        views: [view('tabs')],
      },
      {
        id: 'read',
        name: 'Equations',
        title: 'Hover a symbol, see what it means',
        text: 'Translation and original sit side by side. Symbols show how the paper defines them and where else they appear.',
        points: ['Press Σ and AI walks through the calculation', 'Original pages stay sharp when you zoom in'],
        views: [view('read', 'Bilingual'), view('sigma', 'Σ steps'), view('pdf', 'PDF page')],
      },
      {
        id: 'fig',
        name: 'Figures',
        title: 'Read on while the figure stays put',
        text: 'Figures are cropped into the text automatically, and can be pinned in the side panel.',
        points: ['Save figures as PNG', 'Export tables as CSV'],
        views: [view('fig', 'In the text'), view('figdock', 'Pinned'), view('figlist', 'Figure list')],
      },
      {
        id: 'ink',
        name: 'Handwriting',
        title: 'Write directly on the paper',
        text: 'Write, highlight and place stickers with a mouse or a pen. Your marks stay next to the text.',
        points: ['Change pen width and color at any time', 'Move several marks together with the lasso'],
        views: [view('ink')],
      },
      {
        id: 'notes',
        name: 'Notes',
        title: 'Notes on one side, mind map on the other',
        text: 'Full-screen notes can be split left and right or top and bottom, and save as you type.',
        points: ['Quote passages from the paper', 'One-way Zotero folder sync that keeps your existing notes'],
        views: [view('notes', 'Full-screen notes'), view('zotero', 'Import and Zotero')],
      },
      {
        id: 'find',
        name: 'Library search',
        title: 'Press Ctrl+K to search everything',
        text: 'Search papers, full text, highlights and notes together, then jump straight to the passage.',
        points: ['Equations display properly in results', 'Optional local semantic model, about 250 MB'],
        views: [view('find')],
      },
      {
        id: 'matrix',
        name: 'Literature Matrix',
        title: 'Put your papers in one table',
        text: 'AI fills in the question, method and limits from the text, with page numbers in every cell.',
        points: ['Never overwrites what you edited yourself', 'Generate a review, or export CSV and Markdown'],
        views: [view('matrix', 'Matrix'), view('deep', 'Deep analysis')],
      },
      {
        id: 'ask',
        name: 'Ask AI',
        title: 'Ask several papers at once',
        text: 'Choose which papers to use, then ask. Answers carry numbered citations that lead back to the text.',
        points: ['Attach PDF, TXT or MD files', 'Save the answer templates you use often'],
        views: [view('ask', 'Scope'), view('hover', 'Citation preview'), view('tpl', 'Templates'), view('tplnew', 'New template')],
      },
      {
        id: 'exp',
        name: 'Note export',
        title: 'Take your notes with you',
        text: 'Export to Obsidian Markdown, CSV, XMind or SVG and keep working in other tools.',
        points: ['YAML and WikiLinks are added for you', 'Mind maps can be saved as vector images'],
        views: [view('exp')],
      },
      {
        id: 'epub',
        name: 'E-books',
        title: 'Keep reading on your tablet',
        text: 'Export an EPUB 3 e-book with equations, highlights and footnotes intact.',
        points: ['Switch languages inside the book', 'Offline HTML export is available too'],
        views: [view('epub', 'Light'), view('epubdark', 'Dark'), view('epubmenu', 'Export menu')],
      },
    ],
  },
  compare: {
    title: 'Fewer windows, and what you read stays with you',
    usual: 'The usual way',
    here: 'In PaperRead',
    rows: [
      { name: 'Finding papers', usual: 'A browser full of search tabs, a folder full of PDFs, and no idea which ones you have read.', here: 'Results go straight to your candidates and board, with progress kept for every paper.' },
      { name: 'Checking the source', usual: 'AI summaries skip experimental conditions and distort equations and figures.', here: 'The PDF page sits next to the translation. Notes and AI answers point to the original passage.' },
      { name: 'Keeping your work', usual: 'Notes are tied to a cloud account, closed when you are offline and hard to move.', here: 'Stored on your computer as JSON, Markdown and SQLite, ready for Git.' },
    ],
  },
  ai: {
    title: 'AI is your choice, including none',
    lead: 'Only translation, Ask AI and deep analysis need a model. Switch between these in the settings at any time.',
    ways: [
      { name: 'No AI', text: 'Library, PDF reading, handwriting and export all work offline.', note: 'No keys needed' },
      { name: 'Local CLI tools', text: 'Use a command-line tool you are already signed in to. No extra key to apply for.', note: 'Claude Code, Codex CLI, Antigravity CLI' },
      { name: 'Cloud API', text: 'Add your own key for high-quality translation and long papers.', note: 'OpenAI, Claude, Gemini, DeepSeek, Qwen' },
      { name: 'Local models', text: 'Everything runs on your computer or network, which suits confidential drafts.', note: 'Ollama, LM Studio' },
    ],
    mineru: {
      title: 'Add MinerU for papers heavy on equations and tables',
      text: [
        'MinerU first locates equations, spanning tables and figures, then only the text goes to the model. Translation is faster and uses fewer tokens.',
        'Run it on your own computer or through mineru.net. If it cannot be reached, PaperRead falls back to its built-in process.',
      ],
      alt: 'MinerU settings in PaperRead',
    },
  },
  data: {
    title: 'Your data sits in your own folder',
    tree: 'Folder structure',
    items: [
      { name: 'Formats you can open', text: 'References, pen strokes, sticker positions and notes are plain JSON, Markdown and SQLite.' },
      { name: 'Back up your way', text: 'Track the folder with Git, or sync it with iCloud, Dropbox or Syncthing.' },
      { name: 'When it goes online', text: 'Content is sent only when you search for papers, use a cloud model or use cloud MinerU.' },
    ],
  },
  install: {
    title: 'Install PaperRead',
    lead: `The current version is v${version}. The desktop app checks for updates.`,
    tabs: 'Choose a system',
    platforms: {
      windows: {
        name: 'Windows',
        text: 'Download the installer from GitHub Releases and follow the steps. A shortcut appears on your desktop.',
        action: 'Download for Windows',
        note: `PaperRead-Setup-${version}.exe`,
      },
      macos: {
        name: 'macOS',
        text: 'For Apple Silicon. Open the DMG and drag PaperRead into Applications.',
        action: 'Download for macOS',
        note: `PaperRead-${version}-arm64.dmg`,
      },
      linux: {
        name: 'Linux',
        text: 'Download the AppImage, make it executable and run it.',
        code: LINUX_CODE,
        action: 'Download AppImage',
        note: 'x64',
      },
      docker: {
        name: 'Docker',
        text: 'Run it on a NAS or lab server and open http://localhost:8765 in a browser.',
        code: dockerCode(version),
        action: 'Copy commands',
        note: 'A docker-compose.yml is also available',
      },
    },
    copied: 'Commands copied',
    copyFailed: 'Could not copy. Please select the commands yourself',
  },
  faq: {
    title: 'Common questions',
    items: [
      { q: 'Do I have to pay for PaperRead?', a: 'No. PaperRead is open source under the MIT license and free to use. If you choose a cloud AI model, its provider bills you directly.' },
      { q: 'Does it work without an AI model?', a: 'Yes. Library management, PDF reading, handwriting, notes and export need no model.' },
      { q: 'Are my papers uploaded?', a: 'Files are stored on your computer. Content is sent only when you search for papers, use a cloud model or use cloud MinerU.' },
      { q: 'Can I move over from Zotero?', a: 'Yes. Import your Zotero library, or sync PDFs one way from a Zotero folder while keeping your existing notes and progress.' },
      { q: 'Which systems are supported?', a: 'Desktop apps are available for Windows (x64), macOS (Apple Silicon) and Linux (x64). You can also host it with Docker and use a browser.' },
      { q: 'How does it relate to EasyRead?', a: 'PaperRead is built on EasyRead. It keeps the original-text view, basic annotations and AI chat, and adds paper search, the reading board, the Literature Matrix and export.' },
    ],
  },
  more: [
    { title: 'It started with EasyRead', text: 'PaperRead builds on EasyRead’s AI paper reading. Thank you to the original project and everyone who contributed. Released under the MIT license.', link: 'View the source', href: REPO },
    { title: 'Recent updates', text: 'v1.5.6: Library search, Literature Matrix, Must-Read Radar\nv1.5.5: E-book export, asking across papers\nv1.5.4: Automatic figure cropping, MinerU', link: 'Full changelog', href: `${REPO}/blob/main/CHANGELOG.md` },
    { title: 'Help improve it', text: 'Open an issue for a problem or an idea. If you want to change the code, start with the contributing guide.', link: 'Report an issue', href: `${REPO}/issues` },
  ],
  close: { title: 'Start with your next paper', github: 'View on GitHub' },
  footer: {
    credits: 'Stickers: Lucide (ISC), Feather (MIT), Mega Doodles Pack (CC BY-SA 4.0)',
    links: [
      { href: `${REPO}#readme`, label: 'User guide' },
      { href: `${REPO}/tree/main/docs`, label: 'Data format' },
      { href: `${REPO}/blob/main/CHANGELOG.md`, label: 'Changelog' },
      { href: `${REPO}/blob/main/CONTRIBUTING.md`, label: 'Contributing' },
    ],
  },
});

export const getContent = (lang: Lang, version: string): Content => (lang === 'zh' ? zh : en)(version);
