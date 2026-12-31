# DSH 年度报告

**你有一份年度报告待查收。**

把这一年真正做完的事、走过的深夜和改过的文件，认真看一遍。本地优先的 DSH 年度报告插件。
显示名统一为 **DSH 年度报告** / **DSH Annual Report**，npm 包名为 **`dsh-annual-report`**，
当前版本 **0.1.3**。

> 当前里程碑：**年度报告**已完整可用（本地统计、8 屏、6 套主题、默认空间界面、PNG / Markdown 导出、首页年度档案台）。
> 上下文方案、阶段复盘与对话后提炼已设计，尚未实现，见「已知限制」。

![首页：年度报告台](docs/screenshots/annual-home.jpg)

![年度报告封面](docs/screenshots/annual-cover.jpg)

![六套视觉主题：空间界面（默认）、胶片年鉴、终端夜航、终末地、粗野主义、零界面](docs/screenshots/annual-themes.jpg)

> 截图使用**虚构的示例 profile**（96 段对话 / 68 个活跃日 / 21,480 条消息 / 486 个文件），不包含本机的工作区、会话标题或真实数据。

| 设置页 · 年度速览 | 关于项目 · 更新与社区 |
| :--- | :--- |
| ![设置页年度速览](docs/screenshots/annual-settings.jpg) | ![关于项目](docs/screenshots/annual-about.jpg) |

| 完成与成就 | 年度之最 |
| :--- | :--- |
| ![完成与成就](docs/screenshots/annual-achievements.jpg) | ![年度之最](docs/screenshots/annual-records.jpg) |

| 工具与工位 | 结语与「DeepSeek 大肥鱼」气泡 |
| :--- | :--- |
| ![工具与工位](docs/screenshots/annual-tools.jpg) | ![结语](docs/screenshots/annual-closing.jpg) |

| 手机宽度 | 长图样例 |
| :--- | :--- |
| ![手机宽度](docs/screenshots/annual-mobile.jpg) | [打开 1080 × 7043 长图](docs/screenshots/annual-long.png) |

## 现在能做什么

- **年度统计**：对话数、消息数、用户消息数、活跃天数、活跃时段、常用工具 / 工作区 / 模型、
  token 用量、写下的字数。全部本地计算，按 Asia/Shanghai 日历划分年份，缺失指标不估算。
- **完成的事情与成就**：交付的文件（成功的 `write` / `edit` / `apply_patch` 调用，按文件聚合改动次数）、
  清空的待办（`todo_write` 中 `completed` 的内容，按内容去重）、回应字数、走过的对话、主战场、主力工具。
- **年度之最**：最长的一天、最长连续活跃、夜最深的一次、最长的一段对话（按会话时间跨度显示时长）。
- **年度人格**：按「活跃时段 + 主力工具 + 活跃天数」的固定规则生成，界面与 Markdown 都标注「由规则生成」。
- **8 屏场景**：封面 → 数字 → 十二个月 → 完成与成就 → 年度之最 → 工具与工位 → 年度人格 → 结语。
- **6 套主题，区分明显**（在首页报告卡片上方按下列顺序排列，**空间界面默认且排在第一位**；进入报告后不显示任何主题或导航控件）：
  - **空间界面**（默认）：浅蓝空间场、毛玻璃悬浮面板、深模糊、蓝色激活态，并带一组随行二次元形象。
  - **胶片年鉴**：暖棕底色、衬线字、颗粒与片门抖动、两侧齿孔胶片边。
  - **终端夜航**：黑绿网格、扫描线、等宽字、方形 HUD 面板、命令行提示符与闪烁光标。
  - **终末地**：取自 `endfield-ui-skill` 的瑞士工业精密语言——混凝土灰底 + 炭黑字色、信号黄行动点、
    1:1:4 三色标记、Saira 可变宽体数字、锐利 2px 卡片、山体等高线与 45° 微斜纹。
  - **粗野主义**（UI UX Pro Max #04 Brutalism）：纯黄底 + 原色块、可见网格、黑色粗边、硬偏移投影、
    零圆角；交互过渡是硬切，不做平滑动画。
  - **零界面**（#18 Zero Interface）：米白与鼠尾草绿、幽灵描边年份、退隐的控件与氛围渐变。
- **首页年度档案台**：报告风格选择器（6 套主题，打开报告前生效）、年度快照（8 项指标，带图标）、
  消息构成（你 / AI 拆分）与活跃日均、
  十二个月堆叠柱图（你 / AI）、**年度日历热力图**、**一天里的你（24 小时径向钟）+ 一周里的你**、
  **Token 构成**（输入 / 输出环形图 + 缓存读写占比）、年度之最、工具 / 工作区 / 模型（含种类计数）、
  完成清单与**文件类型分布**、年度人格、**带环形图的最近会话卡片**、8 屏导览，
  以及「怎么算的」与数据 / 版本脚注。Token 构成与最近会话卡片借鉴了
  [dsh-context](https://github.com/bowenliang123/dsh-context) 的用量环形图 / 会话卡片思路，
  数据仍全部来自本插件已有的本地年度索引。
- **报告里的数据可视化**：「十二个月」场景改为 **全年日历热力图 + 一周 × 一天的 7×24 消息矩阵**
  （标注「消息发生的时间，不是工作时长」），侧栏保留活跃天数、最亮月份、最长连续与日期区间。
  数字场景加入图标、用户 / AI 消息数；数据字段新增 `daily`、`weekday`、`weekdayHour`、
  `messageHourly`、文件类型分布、工具 / 工作区 / 模型种类数，并按缓存版本自动重算。
- **二次元形象与「DeepSeek 大肥鱼」气泡**：首页右上角是完整立绘和旁边的 Q 版坐姿小人；
  气泡署名「DeepSeek 大肥鱼」，按真实数字写可爱吐槽
  （夜猫子、工具调用、交付文件、连续活跃、话痨……；低数据量时换成「潜水」版）。
  进入报告后，空间界面主题还在玻璃后面放了半身像与 Q 版两只随行角色，
  在封面 / 结束页尤其明显；它们只做氛围，不拦截点击。台词由本地规则生成，不调用模型、不联网。
  头像章与鲸鱼 SVG 已按用户要求彻底删除，不在任何界面、素材或视频中保留。
- **沉浸模式**：报告打开后从第一帧起就**没有任何周边控件**——没有顶栏、主题切换、跳过动画、
  关闭按钮、场景点、翻页条或进度条，只剩报告画面。移动鼠标、触摸或按 Tab 不会唤回控件。
  Esc 关闭；触屏用双指下滑关闭；方向键 / Home / End / 滚轮 / 单指滑动翻页。主题在首页预先选好。
- **动效与电影感**：
  - 场景切换时两层同时运动但**文字不重影**：旧屏在 22% 前淡出，新屏从 20% 开始淡入、
    62% 完全可见；翻页可以连续触发，最多叠两层退场。
  - 每屏入场方向：封面 / 结语缩放推进，数字从右，月份从下，成就从上，年度之最从左，工具从右上，
    人格从左下；反向翻页镜像，退场层朝相反方向离开。
  - 数字 count-up 落定脉冲、封面年份过冲回弹、指针视差（背景光球 / 大圆环 / 封面线头）、
    胶片颗粒闪烁 + 片门抖动、场景强调线、主题入场光洗、结语粒子、
    全场景氛围浮尘（14 个缓慢明灭的光点）、跟随指针的柔光。
  - **每张卡片的入场方向不同**：数字、成就、年度之最、工具、时间线、首页面板按槽位轮换
    左 / 右 / 上 / 下 / 缩放 / 斜向翻转，错峰 85ms；相邻卡片方向不同，不再统一淡入上浮。
    卡片到达后保持安静：没有悬停 3D 倾斜、光标聚光、翻牌、周期扫光或图标弹跳。
  - **点击卡片展开**：首页报告卡片整块可点（含「查看年度报告」按钮），打开时用 clip-path 从卡片
    矩形扩展为全屏报告，时长 **1120ms**、缓动 `cubic-bezier(.16, 1, .3, 1)`，并叠一层淡出的
    暗角光幕；减少动效时直接打开。
  - **更多微动效**（都不落在卡片悬停上）：立绘轻微浮动与光晕呼吸、气泡弹出且署名圆点呼吸、
    首页信息 chip 圆点依次呼吸、卡片「点击展开」箭头轻推、面板标题前的小线逐条画出、
    首页报告风格色点呼吸、终端主题光标闪烁、数据图表逐格浮现。
    新增：首页主题色点选中时呼吸、Token 条逐条长出，
    图标按钮与场景数字字号整体放大一档。
  - 所有动效都尊重 `prefers-reduced-motion` 与设置里的「减少动效」；长图导出会自动去掉装饰性伪元素。
- **导出**：1080 宽长图 PNG、随界面语言生成的 Markdown、三行分享文案。
- **操作与滚动**：首页由自己接管竖向滚动（宿主主栏是裁剪而不是滚动，所以此前长页滑不动）；
  报告每屏内容长于视口时可在屏内竖向滚动，滚轮在可滚动时不会误翻页。报告内没有翻页/关闭组件：
  方向键 / Home / End / 滚轮 / 单指滑动翻页，Esc 关闭，触屏双指下滑关闭。

## 设计参考与许可

- 粗野主义 / 空间界面 / 零界面三套主题来自
  [`ui-ux-pro-max-skill`](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)（MIT）的
  `styles.csv` 风格规则：`brutalism`（#04）、`spatial-ui-visionos`（#55）、
  `zero-interface`（#18）。我们只参考规则并用本项目的 CSS 与组件重新实现，没有复制其代码或图片；
  明细与对应关系见 [`docs/ui-ux-pro-max-themes.md`](docs/ui-ux-pro-max-themes.md)。
  原 #05 3D & Hyperrealism 主题在样式评审后按你的要求删除，代码与设置里都不再保留。
- Token 构成 / 会话卡片 / 热力图等数据布局参考了
  [`dsh-context`](https://github.com/bowenliang123/dsh-context)（Apache-2.0）的「上下文洞察」页面：
  环形用量图、数值图例、按会话聚合的卡片和紧凑的 KPI 排布。只借鉴了信息结构和视觉语法，
  没有复制其代码或数据。
- 终末地主题的设计语言来自 [`endfield-ui-skill`](https://github.com/hhikr/endfield-ui-skill)
  （瑞士工业精密主义）：双极混凝土 / 炭黑、信号黄、Saira 宽体、锐利卡片、等高线与 1:1:4 色标。
  该仓库代码/规范采用 PolyForm Noncommercial 许可，与本项目的 MIT 许可不兼容，因此**主题 CSS、
  等高线 SVG 与相关组件都是重写的**，没有复制其代码或资产；只引入了其中采用 SIL OFL 1.1 的
  Saira 字体（许可证见 `docs/Saira-OFL.txt`）。设计笔记见 `docs/endfield-style-notes.md`。
- 数据维度与可视化参考了开放源码的 year-in-review / 个人分析项目（ActivityWatch、Wakapi、
  lowlighter/metrics、GitHub Profile Summary Cards、ListenBrainz、BookWyrm、GitStory 等），
  调研笔记与来源链接见 [`docs/research-data-visualization.md`](docs/research-data-visualization.md)。
- 图标为本项目手绘的 24px 线框 SVG（见 `src/client/components/icons.tsx`），没有新增第三方图标依赖。
- Q 版 / 半身像由已有本地立绘裁剪而来。
- 动效按 `motion-web` 的原则重排：错峰与方向变化代替统一 fade-up，终态优先、减少动效可用。

## 安装

要求 DSH **0.4.0-rc.2** 或兼容的 0.4.x。

```bash
dsh plugin --profile web add dsh-annual-report
```

本地目录（未发布时）：

```bash
dsh plugin --profile web add /path/to/dsh-annual-report
```

或在 DSH 的 **插件 → 添加插件** 中选择本目录。安装后重启 DSH，左侧栏会出现「DSH 年度报告」。

## 使用

入口只有左侧栏的「DSH 年度报告」；如果它被收进侧栏的「更多」，在「更多」菜单里点图钉固定到左侧栏。

1. 点「生成 2026 年度报告」。第一次会扫描本机会话，页面显示已扫描 / 总会话数；之后只读取有变化的会话。
2. 在首页年度报告卡片上方的「报告风格」里选好主题（6 套），再点 **「查看年度报告」** 打开。
   报告里什么控件都没有；用方向键 / 滚轮 / 单指滑动翻阅，Esc 或触屏双指下滑退出。
3. 最后一屏导出长图 PNG / Markdown，或复制分享文案。
4. 设置 → DSH 年度报告 也可改语言、默认主题、减少动效、AI 开关、上下文预算与保留天数；设置页还提供「年度速览」（最晚还在工作、最长连续对话、最长连续活跃、最长一天）、检查更新、作者与素材声明、QQ 交流群、GitHub 主页和其他市场索引。

## 统计口径

- **对话数**：该年度内至少有 1 条**人类**用户消息的会话数；**消息数** = 人类用户消息 + assistant 消息。
  DSH 会把运行上下文、技能目录等写成 `user/message`（`source.kind` 为 `runtime-context` / `skill-catalog` 等），
  这些合成注入不计为对话，也不计入活跃天数。
- **活跃天数 / 月度分布**：有任意计数消息的自然日数。**活跃时段**按人类用户消息的小时分布取 Top。
- **Token**：累加 assistant 消息的 `usage.inputTokens` / `outputTokens`；界面的 token 总量为二者之和。
  `cacheReadTokens` 逐请求累计，只存入本地缓存，不参与展示。
- **交付文件**：成功完成的 `write` / `edit` / `apply_patch` 调用提取出的路径；失败结果不计。
  `apply_patch` 解析 `*** Add File:` / `*** Update File:` / `*** Move to:`。
- **清空的待办**：`todo_write` 中 `status: completed` 的内容（同会话内按内容去重）与
  `update_goal({ action: 'complete' })`。
- **年份边界**：`[YYYY-01-01 00:00:00+08:00, (YYYY+1)-01-01 00:00:00+08:00)`；fork 子会话只统计
  `inheritedEventCount` 之后属于它自己的事件。
- **年度人格规则**（`src/host/stats-engine.ts`）：活跃时段（22–03 夜猫子 / 05–08 晨光 / 其他白昼；
  活跃天数 ≥ 200 改为常驻）× 主力工具（bash 且占比 > 40% 工程师 / read 类研究员 / write 类建筑师 / 其他探索者）。
  例：夜猫子工程师、白昼建筑师。

## 数据与隐私

- 所有数据读写在本机 `$DSH_HOME/plugin-data/dsh-annual-report/`（默认 `~/.dsh/plugin-data/dsh-annual-report/`）。
  从旧包名升级时会一次性把 `plugin-data/dsh-threadline/` 复制过来，旧目录保留作备份。
- 插件不内置统计埋点。统计与报告全程在本机计算；唯一的联网动作是你主动点击设置页的「检查更新」时访问 npm registry。
- 会话索引是可重建缓存（`cache/session-index.json`），年度结果缓存在 `cache/annual-<year>.json`。
- 想清空全部数据：删除上述目录即可（后续版本会提供设置页的一键删除）。
- 所有写入均为临时文件 + rename 的原子写。

## 已知限制

- 本里程碑只有年度报告。**上下文方案、阶段复盘、对话后总结提炼**尚未实现；设置里的 AI 开关与
  token 预算暂时没有可见效果。
- 只支持当前自然年，不能切换往年。
- 年度报告目前只有规则人格，没有 AI 评语。报告里的「十二个月」现在是日历热力图 + 7×24 消息矩阵；
  首页十二个月是堆叠柱图（按消息数，区分你 / AI），tooltip 里同时给出活跃天数。
- 保留天数设置已保存，但自动清理尚未执行。
- 长图导出依赖浏览器端 html-to-image；失败时请改用 Markdown。

## 开发

```bash
pnpm install
pnpm verify        # build + typecheck + tests
pnpm typecheck
pnpm test          # 37 tests: stats, indexing, auth, HTTP integration, real client bundle
pnpm build         # dist/index.js (host ESM) + client.js (ModuleLoader bundle)
```

`pnpm-workspace.yaml` 允许 esbuild 的安装脚本，并把 `html-to-image@2.3.10` 从 pnpm 的
`minimumReleaseAge` 策略中豁免——它发布于 PRD 锁版当天（2026-12-26）。

目录结构：

```
src/shared/     类型、时间（Asia/Shanghai）、token 估算与脱敏、常量
src/host/       索引器、统计引擎、年度服务、任务队列、JSON 存储、HTTP 路由与同源栅栏
src/client/     页面、年度报告 8 屏、6 套主题 CSS、导出、设置、i18n
tests/          单元测试 + jsdom 真实 client bundle 测试 + HTTP 集成测试
docs/           spikes.md（探针结论）、DETAIL*.md、screenshots/
```

探针结论、DSH 0.3.0-rc.5 的 API 适配与 DSH 0.4.0-rc.2 的兼容核对见 [docs/spikes.md](docs/spikes.md)。

## 作者与素材声明

- **作者**：StarlitSky（the_starlit_sky@qq.com）· [GitHub 主页](https://github.com/Starlit-Sky-code)。
- **二次元鱼娘形象借用声明**：本项目的「DeepSeek 大肥鱼 / 鲸鱼娘」立绘与 Q 版形象借用自社区共创角色，**不是本项目原创，也不是 DeepSeek 官方素材**。据公开社区资料，该角色概念早期源于 B 站 UP 主「上善无形」的「溟月」，DeepSeek 女仆版由 B 站 UP 主「ZipZipPipe」创作；社区仓库通常以 CC BY-NC-SA 4.0 共享。本项目仅作非商业展示并署名致谢，角色与图像版权归原作者及权利人所有；如权利人提出异议，将替换或删除。素材与来源链接见 [docs/CREDITS.md](docs/CREDITS.md)。
- **社区**：[GitHub 主页](https://github.com/Starlit-Sky-code) · [GitHub 仓库](https://github.com/Starlit-Sky-code/dsh-annual-report) · [Releases](https://github.com/Starlit-Sky-code/dsh-annual-report/releases) · QQ 交流群 1134419871 · 市场索引源：<https://awesome-dsh-plugin.com/index.json>、<https://dshmarket.com/index.json>、<https://cdn.jsdelivr.net/npm/dsh-plugin-catalog/index.json>。
- **字体 / 代码**：Saira 字体为 SIL OFL 1.1；插件代码为 MIT。
- **数据**：README、docs/screenshots 和 promo 使用虚构示例数据，未使用本机真实 profile 数据。

## License

MIT
