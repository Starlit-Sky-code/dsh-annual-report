// Design tokens, copy and asset URLs for the DSH Annual Report promo.
// Everything visual references the real plugin captures in ../assets.

export const W = 1920;
export const H = 1080;

export const COLORS = {
  ink: '#0d2347',
  inkSoft: '#39537f',
  muted: '#62789e',
  blue: '#2f7cff',
  blueDeep: '#1d5fe8',
  sky: '#8dc6ff',
  field: '#eef6ff',
  field2: '#d9eaff',
  white: '#ffffff',
  navy: '#071b3a',
  mint: '#e7f6ee',
  pink: '#ffdce8',
  yellow: '#ffe58f',
};

export const SANS = '"Noto Sans CJK SC", "Noto Sans SC", "HarmonyOS Sans SC", "PingFang SC", sans-serif';
export const DISPLAY = '"Saira", "Noto Sans CJK SC", "Noto Sans SC", sans-serif';
export const MONO = '"JetBrains Maple Mono", "SFMono-Regular", Menlo, Consolas, monospace';

export const FONT_URL = new URL('../assets/fonts/Saira-var.woff2', import.meta.url).href;

export const ASSETS = {
  sairaFont: FONT_URL,
  homeMain: new URL('../assets/ui/home-main-1920.png', import.meta.url).href,
  cover: new URL('../assets/ui/cover-1920.png', import.meta.url).href,
  numbers: new URL('../assets/ui/numbers-1920.png', import.meta.url).href,
  months: new URL('../assets/ui/months-1920.png', import.meta.url).href,
  achievements: new URL('../assets/ui/achievements-1920.png', import.meta.url).href,
  records: new URL('../assets/ui/records-1920.png', import.meta.url).href,
  tools: new URL('../assets/ui/tools-1920.png', import.meta.url).href,
  persona: new URL('../assets/ui/persona-1920.png', import.meta.url).href,
  closing: new URL('../assets/ui/closing-1920.png', import.meta.url).href,
  full: new URL('../assets/mascots/mascot-full.png', import.meta.url).href,
  chibi: new URL('../assets/mascots/mascot-chibi.png', import.meta.url).href,
  bust: new URL('../assets/mascots/mascot-bust.png', import.meta.url).href,
  themeCovers: {
    spatial: new URL('../assets/themes-1920/cover-spatial-1920.png', import.meta.url).href,
    film: new URL('../assets/themes-1920/cover-film-1920.png', import.meta.url).href,
    terminal: new URL('../assets/themes-1920/cover-terminal-1920.png', import.meta.url).href,
    endfield: new URL('../assets/themes-1920/cover-endfield-1920.png', import.meta.url).href,
    brutalism: new URL('../assets/themes-1920/cover-brutalism-1920.png', import.meta.url).href,
    zero: new URL('../assets/themes-1920/cover-zero-1920.png', import.meta.url).href,
  },
};

export const TIMELINE = {
  hook: [0, 3.0],
  desk: [3.0, 18.0],
  tour: [18.0, 24.0],
  themes: [24.0, 28.0],
  landing: [28.0, 34.0],
  fade: 0.0,
};

export const FACTS = {
  year: 2026,
  conversations: 96,
  activeDays: 68,
  messages: 21480,
  files: 486,
  toolCalls: 18760,
  todos: 212,
  outputChars: 742600,
};

export const STATS = [
  { value: FACTS.conversations, label: '段对话' },
  { value: FACTS.activeDays, label: '个活跃日' },
  { value: FACTS.messages, label: '条消息' },
  { value: FACTS.files, label: '个文件' },
];

export const CHAPTERS = [
  { label: '封面', num: '01' },
  { label: '数字', num: '02' },
  { label: '月份', num: '03' },
  { label: '完成', num: '04' },
  { label: '之最', num: '05' },
  { label: '工具', num: '06' },
  { label: '人格', num: '07' },
  { label: '结语', num: '08' },
];

/**
 * The eight report scenes, in the order the real report shows them.
 * Timings are absolute film seconds. 18.0–24.0 is the montage.
 */
export const SHOTS = [
  { id: 'cover', label: '封面', src: 'cover', start: 18.0, end: 18.7 },
  { id: 'numbers', label: '数字', src: 'numbers', start: 18.7, end: 19.7 },
  { id: 'months', label: '月份', src: 'months', start: 19.7, end: 20.6 },
  { id: 'achievements', label: '完成', src: 'achievements', start: 20.6, end: 21.4 },
  { id: 'records', label: '之最', src: 'records', start: 21.4, end: 21.9 },
  { id: 'tools', label: '工具', src: 'tools', start: 21.9, end: 22.4 },
  { id: 'persona', label: '人格', src: 'persona', start: 22.4, end: 22.9 },
  { id: 'closing', label: '结语', src: 'closing', start: 22.9, end: 24.0 },
];

export const THEME_CARDS = [
  { id: 'spatial', label: '空间界面', note: '默认', src: 'themeCovers.spatial' },
  { id: 'film', label: '胶片年鉴', src: 'themeCovers.film' },
  { id: 'terminal', label: '终端夜航', src: 'themeCovers.terminal' },
  { id: 'endfield', label: '终末地', src: 'themeCovers.endfield' },
  { id: 'brutalism', label: '粗野主义', src: 'themeCovers.brutalism' },
  { id: 'zero', label: '零界面', src: 'themeCovers.zero' },
];

export const COPY = {
  hookKicker: 'A YEAR IN DSH',
  hookTitle: ['你在 DSH 里', '忙了一整年。'],
  hookSub: '它值得一份报告。',
  deskA: '你的 DSH，已经替你收好了。',
  deskASub: '对话、交付、深夜，都会被折成 8 幕。',
  deskB: ['不是印象。', '是真实数据。'],
  deskC: '先选风格。再打开。',
  deskCSub: '空间界面 · 默认 · 进入后全部控件隐藏',
  sample: '示例 profile · 虚构数据',
  themesTitle: '6 套视觉。',
  themesSub: '空间界面，默认。',
  themesFoot: '本地计算，不上传。',
  landingKicker: 'DSH ANNUAL REPORT · 2026',
  landingTitle: 'DSH 年度报告',
  landingTagline: '把这一年，翻成 8 幕。',
  landingSub: '本机计算 · 6 套视觉 · PNG / Markdown 可分享',
  landingFinal: '2027，再续一条线。',
  installLabel: '安装到 DSH',
  landingCredit1: '作者：StarlitSky　·　本片数据为虚构示例',
  landingCredit2: '二次元鱼娘形象借用自社区共创「大肥鱼 / 鲸鱼娘」（非 DeepSeek 官方），版权归原作者',
  install: 'dsh plugin --profile web add dsh-annual-report',
};

export const INSTALL_TEXT = COPY.install;
