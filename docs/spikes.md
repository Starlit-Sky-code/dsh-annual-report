# 探针结论（T1–T6）

环境：`dsh --version` → **0.3.0-rc.5**；Node **v26.14.0**；profile `web`；插件以本地目录 link 安装
（`plugin_manager install_bundle` 返回 `application: applied`）。当前 Host 行 `annual-report`
（包名 `dsh-annual-report`）出现在 `--dump-config`，Client `main` 槽的 `annual-report` key
在运行中的页面里为 active occupant。

PRD 写于 0.2.x 的假设上；以下结论以运行中的 0.3.0-rc.5 API 为准。

| 编号 | 结论 | 落地方式 |
| :--- | :--- | :--- |
| T1 官方注入项 | 可从会话最新 surface 的 `system/message` 与 `user/message.source` 读出已存在的注入：`runtime-context`（sections：working-directory、sandbox、approval、subagent、harness、app 等）、`skill-catalog`、`time-context`、`agent-instructions`（AGENTS.md）、`system-prompt`。不能控制官方项，也不打算控制。 | 只读展示；由会话 surface 推导，不修改官方注入。 |
| T2 会话/消息/token | 方案 A 可用：`ctx.sessionQuery.listSessions()` / `readSession(id)`；`ctx.sessionPersistence.list()` 提供 `revision`，可做增量索引。`SessionLogSnapshot` 含 `header`、`inheritedEventCount`、`events`。 | `session-source.ts` 的增量索引；同 revision 复用缓存，坏会话跳过并计数。 |
| T3 对话结束/空闲钩子 | Host 事件 `turn/end`、`agent/status`、`agent/created` 均存在。自动收尾未在本里程碑接入；`/thread-summary` 命令与卡片属于下一阶段。 | 尚未落地。 |
| T4 侧栏 / 主面板 / 设置 / 输入框槽 | 可用：`sidebar.panellist`（图标 + 本地化 label）+ `main` keyed 槽 + `settings.section` + `settings.section.icon`。实测侧栏出现「DSH 年度报告」，主面板加载正常。`conversation.input.left`、`conversation.input.dock` 已确认存在，留给上下文面板与对话后卡片。 | `src/client/plugin.tsx`；`sidebar.panellist` / `main` / `settings.section`。 |
| T5 调用用户模型 | `ctx.llm.stream({ provider, model, messages, system, signal, maxTokens })` 可用，默认路由来自 `ctx.agentDefaultModel.currentSelection()`。 | 尚未落地（阶段复盘深度模式 / 年度 AI 评语）。 |
| T6 注入插件上下文块 | `agent/pre-step` 是 waterfall，返回 `{ kind: 'enter', messages }` 即可替换进入该 step 的用户消息；`agent.inject()` 也可写入 inbox（不唤醒）。 | 尚未落地（上下文方案）。 |

## 数据语义发现（影响统计口径）

- 真实会话的 `user/message` 包含大量**宿主合成消息**（`source.kind` 为 `runtime-context`、
  `skill-catalog`、`time-context`、`agent-instructions` 等）。把它们算作“用户消息”会让“对话数/活跃天数”
  失去意义。因此年度统计把 `source.kind === 'user'` 的消息计为用户消息，消息数 = 人类用户消息 +
  assistant 消息；合成注入既不算消息也不算活跃。
- 会话标题是 `session/title` 事件（取最新）；模型在 `assistant/message.message.source.model`；
  token 在 `assistant/message.usage`（`inputTokens` / `outputTokens` / `cacheReadTokens` / `cacheWriteTokens`）。
  `cacheReadTokens` 是逐请求累计值，实测远大于 input/output；界面只展示 input+output 总量，cache 只入库存档。
- fork 子会话的前缀由 `inheritedEventCount` 截断，只统计该会话自己的事件；子会话本身仍是独立会话。
- “交付的文件”来自成功的 `write` / `edit` / `apply_patch` 工具调用（失败的 `tool/result` 不计，
  待确认的调用在会话结束时丢弃）；“清空的待办”来自 `todo_write` 的 `status: completed`（按内容去重）
  与 `update_goal({ action: 'complete' })`。

## 其它运行事实

- 插件数据目录：`$DSH_HOME/plugin-data/dsh-annual-report/`（`DSH_HOME` 默认 `~/.dsh`）。
- 路由：`prefix /api/annual-report` + `auth: 'required'`（由 `webserver/authorize` 校验 DSH 会话）；
  写请求额外要求 `x-dsh-annual-report: 1` 与同源 `Origin`；读请求拒绝跨站 `Sec-Fetch-Site` 与不匹配的 `Origin`。
- 实际生成（65–66 个真实会话、约 85 MB 压缩日志）在本地实例上完成，8 屏、当时的 4 套主题、
  1080 × 7005 长图、Markdown 与分享文案均跑通；`pnpm verify` 29 个测试通过。
- `engines.dsh` 取 `^0.3.0-rc.5`（按运行版本写，不用 0.2.x 范围）。

## UI / UX 复核（真实浏览器截图 + 一次独立评审）

按 `dsh-doc` 的交付要求做了一次独立 UI/UX 评审，并对成立的问题做了修复：

- **主页生成进度不可见（阻断）**：主页进度面板与终端主题的扫描线都用了 `.tl-scan`，终端扫描线的
  `opacity: 0` 把进度面板也藏了。终端扫描线改名 `.tl-crt-scan`；重新实测生成时 `.tl-home .tl-scan`
  可见、`opacity: 1`、约 650 × 123 px。
- **导出后 Esc 失效**：点击导出后焦点落到 `<body>`，原本挂在报告根节点上的键盘处理收不到事件。
  改为在 `document` 捕获阶段监听（Esc、方向键、Home/End、空格、PageUp/Down、Tab），并阻止事件继续
  冒泡到宿主快捷键。真实浏览器里「导出 → Esc」可关闭，关闭后焦点回到主页「查看年度报告」。
- **模态可访问性**：打开时给背景兄弟节点加 `inert`，关闭时恢复；Tab 在报告内循环；关闭后还原
  焦点（原按钮被禁用或重挂载时回退到 `.tl-home .tl-btn.primary`）。Tab 循环由 jsdom 测试覆盖，
  未在真实浏览器逐键验证。
- 「跳过动画 / 播放动画」按钮改为动作语义，不再同时带 `aria-pressed`。
- 场景跳转点命中区从 9 px 扩大到 24 px，当前场景显示其标签；不依赖悬停才能读懂。
- 最长对话卡片改为「消息数」主标题 + 两行截断的会话标题；导出长图里年度之最改为 2×2，
  导出场景最小高度 960 → 860 px，长图 1080 × 7005。
- 英文文案修正（Start reading / Characters written / Month 11 / locale-aware colon）；
  zh「写下的字样」→「写下的文字」。
- 390 px 宽度下页头隐藏品牌，主题、动效与关闭按钮回到同一行（实测页头高 57 px）。

截图见 `docs/screenshots/`（胶片年鉴 8 屏、终端夜航、手机宽度、1080 × 7005 长图）。

## 第二轮：动效强化（内部迭代）

在年度报告上追加了一层“大量丰富动画 + 微动画”：

- 封面：年份逐位 3D 滚动 + 光晕呼吸、眉题与两行主句逐字升起（中文按字、英文按词）、线头生长与端点闪烁、
  18 个浮尘粒子、CTA 周期扫光 + 脉冲外环；线头端点用 `transform-box: fill-box` 做缩放闪烁。
- 数字：卡片周期扫光、悬停上浮、标签圆点呼吸；入场动画 fill 改为 `backwards`，从而悬停/倾斜不再被
  animation fill 覆盖。
- 月份：只在实际有活动的月份之间自动循环高亮（悬停/聚焦暂停），峰值脉冲、月份标签依次浮起；
  修复了首版循环会点亮空月份的问题。
- 成就 / 年度之最：光标聚光（`--tl-mx/--tl-my`）+ 3D 倾斜（`useTilt` 扩展）、图标弹跳、徽章虚线环 +
  呼吸光、清单行悬停平移；年度之最新增持续走动的秒针；这些卡片都做了自测（hover 时 transform 为 4×4 矩阵、
  聚光坐标写入成功）。
- 工具：甜甜圈外圈旋转光晕、条形末端辉光、行悬停、模型标签弹出。
- 人格：轨道粒子、光环脉冲、极光旋转、标题呼吸光、标签弹出。
- 结语：呼吸光晕、不同尺寸/速度的粒子、按钮扫光、重播图标旋转。
- 全局：场景标题上方的强调线、顶部进度条流光、当前场景点脉冲、主题切换光洗（`.tl-theme-wash`）、
  Toast 弹出、按钮按压缩放/悬停箭头位移。
- 首页：标题/卡片入场、圆点呼吸、年度卡片周期扫光、进度条流光、按钮图标响应；补上 `--tl-ease*`
  变量后首页动画才生效（之前变量定义在 `.tl-root` 上，首页拿不到，已修复）。
- 所有新增元素均以“基础可见 + animation backwards”实现，`prefers-reduced-motion`（实测 `data-skip=1`）
  与长图导出都不会留下隐藏/残留的中间态；导出样式显式隐藏装饰性伪元素。

真实浏览器复测：`tl-home-title` / `.tl-annual-card` 动画名为 `tl-home-in`；场景点 24×24 px；
月份自动高亮 `11 → 12`；成就卡片 hover 时 3D transform 与 --tl-mx/my 生效；封面 CTA hover 后
transform 从 `none` 变为 `matrix(1.012, …, -2)`；切换主题出现 `.tl-theme-wash`；减少动效模拟下
`data-skip=1`；无 console/page 错误。

## 第三轮：电影感（内部迭代）

- **整屏推镜转场**：翻页时保留上一屏作为 `.tl-stage-leaving`（退场：左移 / 后退 / 旋转 / 淡出，
  反向翻页镜像），新屏 `.tl-stage-entering` 从侧前方以透视、旋转与缩放推入；`.tl-cine-sweep`
  一束斜光扫过；`.tl-stage-leaving` 内的子动画全部冻结以避免旧屏重播入场。
  `TRANSITION_MS = 780`，转场期间翻页被锁定，节奏稳定；`skip` 时直接换屏。
- **年度之最翻牌**：外卡先以 `tl-record-rise` 落位，内层 `.tl-record-inner` 从 `rotateY(180deg)`
  翻到 `0`，正面（编号 + 图标 + 标题）翻到背面（数值 + 详情）；`backface-visibility: hidden`，
  结束后仍可悬停倾斜 + 聚光。
- **计数落定脉冲**：`Count` 在倒计时结束后给数字加 `tl-count-settled`（轻微放大 + 辉光一次），
  时间线/成就等所有用到的数字都生效。
- **指针视差**：根节点写入 `--tl-px/--tl-py`（rAF 节流，触屏与 skip 时停用），光球、大圆环、
  封面线头随指针轻微偏移（`translate` 独立属性，与已有 transform 动画叠加）。
- **胶片质感**：film 主题的颗粒叠加 `tl-grain-flicker`，封面线头加 `tl-gate-weave`（片门抖动）；
  封面年份滚动增加过冲回弹。
- **验证**：用 `document.getAnimations()` 手动 seek 验证（无头 Chrome 不自动推进未绘制的动画）：
  转场中 leaving `matrix3d(0.9936, …, -20.2px)`、entering `matrix3d(0.9966, …, 8.08px)`、
  sweep 存在；780ms 后只剩 1 个 `.tl-stage`；翻牌中间态 `matrix3d(0.951, …, -0.309)`；
  落定后 4 张卡片 transform 为 `none`；初始 `tl-stage-entering` 类在 780ms 后清除；
  grain 动画为 `tl-grain-shift, tl-grain-flicker`。无 console/page 错误。

## 第四轮：过渡名称与分方向转场（内部迭代，后由第六轮取代）

- 当时的显示名改为 **年度脉络**（英文 **Year in Review**）：侧栏、设置分节、输入框控件、插件标题、报告顶栏、
  结语署名与 `app.name`；品牌口号与 npm 包名 `dsh-annual-report` 不变。（后由第六轮改为 DSH 年度报告。）
- 转场按场景分方向（`SCENE_AXIS`）：封面/数字/工具从右，年度之最从左，月份/人格从下，成就从上，
  结语用缩放推进；反向翻页取相反方向（`OPPOSITE_AXIS`），退场层用入场方向的反向。
- 两层明显重叠：入场层 55% 时已完全可见，退场层 22% 前保持不透明，然后各自用 3D 位移/旋转/缩放与
  透明度交叠；扫光按方向切换为横向（右/左）、纵向（上/下）或径向（缩放）。
- 数据选择仍由场景类型决定，方向变化只影响 `data-enter` 与 CSS keyframes，skip / reduced-motion
  下不渲染转场层。`pnpm verify` 30 个测试通过（含输入框入口与设置入口测试）。
- 真实浏览器复测（当时）：输入框工具栏 `.tl-composer-chip` 文本为「年度脉络」、点击可切到主面板；
  侧栏存在同名按钮；翻到数字 / 月份 / 成就时，进入层动画名分别为 `tl-cine-in-right`（离开层
  `tl-cine-out-left`）、`tl-cine-in-bottom` / `tl-cine-out-top`、`tl-cine-in-top` / `tl-cine-out-bottom`，
  扫光的 `data-enter` 与进入方向一致；结语署名为当时的显示名（后改为 DSH 年度报告）；无 console/page 错误。

## 第五轮：只保留左侧栏入口（内部迭代）

按反馈移除了另外两个入口：输入框工具栏的 `conversation.input.left`（id `threadline/report`）与设置页的
「打开年度报告」按钮；`settings.section` 仅保留配置功能。现在唯一的入口是 `sidebar.panellist` 的
「年度脉络」（英文 Year in Review，后由第六轮改为 DSH 年度报告）。测试相应删掉输入框/设置入口用例，`pnpm verify` 30 个测试通过。

## 第六轮：最终 0.1.2（名称、首页档案台、安静卡片、点击展开、形象、重叠转场）

- 版本号定为 **0.1.2**（之后的版本变更需用户允许）。显示名改为 **DSH 年度报告**（英文
  DSH Annual Report）：侧栏、设置分节、插件标题、报告顶栏、结语署名、分享文案；首页标题改为
  「你有一份年度报告待查收。」，副标题、卡片说明与 4 个信息 chip 重写。输入框入口与设置页入口已移除。
- 首页重做：年度快照（8 项）、十二个月柱图、年度之最、工具 / 工作区 / 模型、完成清单、人格、
  最近会话、8 屏导览、口径说明与数据脚注；新增 `/sessions?limit=8` 读取，报告生成态从已有的
  `/annual/:year` 获取完整数据。真实浏览器 1440px 宽时 8 个面板全部渲染；`home-tall.png` 验证。
- 卡片降噪：用 CSS 末尾覆盖移除 metric / ach / record 的倾斜、聚光、扫光、翻牌、图标弹跳、
  时钟秒针、工具与工作区 hover 位移、模型 chip 弹出；`records` 标记移除 `tl-record-inner` 与
  `tilt-record`。浏览器验证 `recordInners = 0`、`tiltRecords = 0`，首页年度卡片
  `animation-name = none`。卡片保留简洁 `tl-record-rise` / `tl-card-in` 入场。
- 点击展开：首页卡片 `role=button`，整块可点；AnnualReview 接收 `expandFrom` 并调用
  `element.animate([{clipPath: inset(card rect round 20px)}, {clipPath: inset(0)}], 620ms,
  cubic-bezier(.16,.84,.28,1))`。浏览器在点击后抓到该 WAAPI 动画：
  `duration 620`，首帧 `inset(408px 40px 191.688px 320px round 20px)`，末帧 `inset(0px)`。
- 二次元形象：从用户附件处理为透明 WebP（`mascot-full` 520×924、`mascot-chibi` 445×460），
  esbuild `dataurl` 内联进 client.js。首页右上角立绘 + 一句台词；结语右下角 Q 版。浏览器验证两张图
  `complete=true` 且 `naturalWidth` 分别为 520 / 445；长图导出仍成功。
- 重叠转场：改为持久 layer 栈，退场层保留自己的 DOM 与内容动画，翻页不再锁 780ms；退场层 35% 前
  不透明、入场层 45% 完全淡入。浏览器逐屏验证：初始 `zoom`；数字 `right`、月份 `bottom`、
  成就 `top`、年度之最 `left`、工具 `ne`、人格 `sw`、结语 `zoom`，对应 `tl-cine-in-*`；退场层
  的 `data-enter` 与入场方向一致（push 语义）。页面切换瞬间存在 2 个 stage；退场层子元素仍有
  `tl-rise, tl-cta-sheen` 动画且 `playState = running`；约 780ms 后只剩 1 个 stage。
- 浏览器日志：无 pageerror / console error；`pnpm verify` 31 个测试通过。

## 第七轮：包名规范、沉浸模式、主题区分、大肥鱼气泡与微动效（仍为 0.1.2）

- **npm 包改名**：`dsh-threadline` → `dsh-annual-report`；客户端 ModuleLoader id、bundle 行 id
  `annual-report`、API 前缀 `/api/annual-report`、写请求头 `x-dsh-annual-report`、侧栏 / 主面板 /
  设置槽 id、导出文件名全部跟随。显示名规范为 **DSH 年度报告** / **DSH Annual Report**（去掉
  不规范的下划线写法），长图页脚里的 `Threadline` 也已改为新显示名。
- **数据迁移**：`DATA_DIR_NAME` 改为 `dsh-annual-report`，`migrateLegacyDataDir()` 在首次启动时把
  `plugin-data/dsh-threadline/` 递归复制到新目录，旧目录保留作备份。临时 profile 启动后确认
  `~/.dsh/plugin-data/dsh-annual-report/{settings.json,cache}` 已出现；真实 profile 重新安装新包后
  使用同一份数据。
- **沉浸模式**：`index > 0` 后 root 变为 `data-immersive="1"`；`chromeVisible` 初始隐藏，root
  `data-chrome="0"`，顶栏 / 场景点 / 底部翻页条 / 进度条淡出并禁用指针；第一次进入时显示 Toast
  「沉浸模式 · 移动鼠标或按 Tab 显示控件」；鼠标移动触发 `data-chrome="1"`，2.6 秒无操作后再隐藏；
  Tab 与顶栏内部焦点也会临时显示；回到封面时 `data-immersive="0"`、控件恢复。
- **主题区分**：新增胶片齿孔边、终端网格 / 扫描 / 命令提示符 / 闪烁光标、手账横线 / 装订边 /
  胶带 / 波浪下划线 / 虚线圆角卡、画廊白框 / 去粒子 / 300 字重标题。真实浏览器计算样式验证：
  film `Songti` / 10px 圆角 / 实线；terminal `JetBrains Mono` / 0px / 黑绿网格；journal `PingFang`
  / 22px / dashed / 下划线；gallery `Inter` / 字重 300 / 0px / 白底。四张主题截图见 `docs/screenshots/`。
- **大肥鱼气泡**：`mascotRoast()` 按数据规则选词（夜猫子、工具数、字数、文件数、连续活跃、对话数、
  低活动），署名 `DeepSeek 大肥鱼` / `DeepSeek Big Fish`。首页（有报告时）与结语共用同一句；
  真实浏览器（2026 演示数据）文案为「夜里 02:00 还在线，96 段对话也没能把本鱼聊困。」；首页气泡与
  结语气泡均渲染；手机宽度下结语气泡与 Q 版改为常规流排在页脚下方，不再遮挡脚注。
- **微动效**：立绘轻浮、光晕呼吸、气泡弹出 + 署名圆点、chip 圆点呼吸、提示箭头轻推、面板标题小线
  画出、品牌图标轻浮、主题色点发光、终端光标闪烁、手账胶带轻摇；这些都不作用于卡片 hover。
- **验证**：`pnpm verify` 33 个测试通过；真实浏览器无 pageerror / console error；`开始翻阅` 后
  `data-immersive=1 / data-chrome=0`、指针移动后 `data-chrome=1`、静止后回到 0；导出文件名
  `dsh-annual-report-2026.png`，尺寸仍为 1080 × 7005。真实 profile：`plugin_manager remove_bundle`
  移除 `dsh-threadline` 返回 applied；`install_bundle` 以 `link:/home/u/projects/dsh-annual-report` 安装
  `dsh-annual-report@0.1.2` 返回 applied；侧栏 occupant 已是 `annual-report` 且 active，旧的
  `dsh-threadline` 配置条目已消失，新数据目录已建立。

## 第八轮：卡片错峰入场、文字不重影、可滚动、终末地主题与数据可视化（仍为 0.1.2）

- **卡片入场**：新增 `src/client/components/annual/enter.ts`，按场景槽位给出 `left/right/up/down/zoom/tilt`
  循环；数字、成就、年度之最、工具、时间线侧栏、首页面板全部接 `data-card-enter` 与 `--i`，CSS 在 0.8s
  内错峰 85ms（+120ms 起始）。真实浏览器（成就）：6 张卡依次为 `left, up, zoom, right, down, tilt`，
  delay `0.12s … 0.545s`；记录卡片为 `left, down, right, up`；首页 10 个面板同样按方向轮换。
  卡片到达后仍然不提供 hover 倾斜 / 聚光 / 翻牌 / 扫光。
- **场景切换修正**：旧层 22% 时透明度归零，新层 20% 起淡入、62% 完全可见；两层位移/旋转仍同时运动，
  但不会出现两张完整的文字叠在一起。浏览器把动画 seek 到 40%（312ms）实测：leaving opacity 0，
  entering opacity 0.935。截图见 `docs/screenshots/`。
- **竖向滚动**：宿主主栏（`centerCol`）是 `overflow: hidden` 的 900px 容器，内容原来溢出 2321px 而无法滚动。
  `.tl-home` 改为 `height:100%; overflow-y:auto`（box-sizing: border-box）；`.tl-scene { flex: 0 0 auto; }`
  让报告屏内可滚动。浏览器实测首页 wheel 后 scrollTop=600；报告在 1263×758 的成就屏
  scrollHeight 725 / clientHeight 620，wheel 后 scrollTop=105 且场景序号不变。
- **主题收敛**：`THEMES = ['film','terminal','endfield']`；删除手账时光、极简画廊入口、设置的选项与
  相关截图；保存过 `journal` / `gallery` 的旧设置由 `readSettings` / `sanitizeSettingsPatch` 回退 /
  拒绝，测试覆盖 `theme: 'journal'` 被忽略。
- **终末地（Endfield）**：按 `endfield-ui-skill` 的双极混凝土/炭黑、信号黄、1:1:4 三色条、Saira、
  2px 锐角卡片、等高线与 45° 微斜纹重写主题；未复制其 PolyForm Noncommercial 代码/资产，只引入
  OFL 的 Saira 字体（`docs/Saira-OFL.txt`）；设计转译说明见 `docs/endfield-style-notes.md`。
  浏览器实测：底色 `rgb(242,242,242)`、顶栏 `rgb(23,23,23)`、数字字体 Saira 并 `status: loaded`、
  卡片圆角 2px、标题 700 字重；主题按钮只有 3 个（胶片年鉴 / 终端夜航 / 终末地）。
- **数据与图表**：服务端新增 `daily`、`weekday`、`weekdayHour`（7×24）、`messageHourly`、
  monthly.userMessages、`artifactTypes`、工具/工作区/模型种类数；年度缓存带 `version: 2`，
  旧缓存请求 `/annual` 时重算。首页新增：年度日历热力图、24 小时径向钟、一周柱图、消息构成条与
  活跃日均、堆叠月柱（你 / AI）、文件类型条、工具种类 meta；报告「十二个月」改为 365 格年度热力图
  + 168 格 7×24 消息矩阵（标注「消息发生的时间，不是工作时长」），侧栏保留活跃天数 / 最亮月 /
  连续天数 / 日期区间；数字场景加入图标和用户 / AI 消息数。真实浏览器验证月份屏 365 + 168 格，
  首页 10 个面板、1 个热力图、1 个时钟、7 个周柱、文件类型 5 行。
- **图标**：`icons.tsx` 新增 15 个自绘 24px 线框图标（消息、文本、tokens、柱图、活动、目标、鱼等），
  首页快照 8 项带图标；未新增依赖。
- **调研**：调研活动交回 `docs/research-data-visualization.md`（ActivityWatch、Wakapi、lowlighter/metrics、
  GitHub Profile Summary Cards、ListenBrainz、BookWyrm、GitStory；附来源、许可与“不要照搬”清单）。
  本轮采纳其中：全年日历热力图、7×24 星期×小时热力图、24 小时径向钟、周内分布、堆叠月柱、
  文件类型分布、效率均值卡片；未做往年同比、真实模型消息占比与发货时间线。
- **测试**：`pnpm verify` 33 个测试通过；浏览器无 pageerror / console error；导出文件名仍为
  `dsh-annual-report-2026.png`，长图 1080 × 7005。

## 第九轮：加入 ui-ux-pro-max 的四套主题（仍为 0.1.2）

> 后续第十轮按用户要求删除了 #05 3D 超写实；下面是当轮记录。

- **来源**：阅读 `nextlevelbuilder/ui-ux-pro-max-skill`（MIT）的 `styles.csv`（本地克隆提交
  `6ee57c6a2942`），采用其中 #04 Brutalism、#05 3D & Hyperrealism、#55 Spatial UI（VisionOS）、
  #18 Zero Interface 四条通用风格的 primary move / surface behavior / visual signature。参考规则，
  不复制代码/图片；说明见 `docs/ui-ux-pro-max-themes.md`。旧三套（胶片、终端、终末地）全部保留。
- **主题列表**：`THEMES` 现为 `film, terminal, endfield, brutalism, hyper3d, spatial, zero`。
  `ThemeId`、store 的 sanitize / readSettings 白名单、设置页、报告 `THEME_KEYS` 与导出底色都改为
  七套；旧的 `journal` / `gallery` 仍被拒绝并回退到 film。
- **选择器**：顶栏从 7 个带文字的按钮改为「当前主题名 + 7 个 23px 色点」；色点有 `aria-label` 与
  `title`，选中环高亮；设置页仍显示七个名称。`home.chip.themes` 改为「7 套视觉主题」。
- **四套新主题的辨识点**：
  - Brutalism：`#ffff00` 黄底、原色块与网格、4px 黑边 + 10px 硬投影、0 圆角、黑色顶栏、
    Arial Black 风格标题、红蓝位移年份；卡片阴影按 nth-child 轮换黑/蓝/红/绿；交互 transition 为 none。
  - 3D Hyperreal：深绿夜色 + 径向金色光源；CSS 自绘 3D 金球（球体渐变 + 多层内阴影）与倾斜玻璃板；
    深色反光卡片、金色数字、金色 CTA、月份侧栏独立玻璃面板；不引入 WebGL / Three.js。
  - Spatial UI：浅蓝空间场；两片 `backdrop-filter` 悬浮窗；28px 圆角浅色玻璃卡、顶栏玻璃胶囊；
    蓝色渐变年份（逐位 `.tl-digit-in` 应用 `background-clip:text`）、蓝色 CTA。
  - Zero Interface：米白 + 鼠尾草绿氛围；大圆环、呼吸光点；幽灵描边年份（`-webkit-text-stroke` + 浅填充）；
    卡片接近无边框、顶栏透明、控件退到背景；保留现有沉浸模式作为渐进披露。
- **浏览器验证 1440×900**：7 个主题色点与当前名均显示；逐一切换并截取 cover + numbers + months +
  achievements。计算样式：brutalism 卡片 `4px solid rgb(0,0,0)` / radius 0 / shadow `10px 10px 0`；
  hyper3d radius 24px / 多层阴影；spatial radius 28px / 玻璃阴影 / 年份每位已有渐变；zero radius 32px /
  浅玻璃；endfield 当前主题色在深色顶栏为 `rgb(245,245,245)`。空间界面年份首版因把 `background-clip:text`
  加在 flex 容器上导致数字不可见，改为每个 `.tl-digit-in` 单独裁切后修复。
- **窄屏与移动端**：1263×758 下四套新主题 + 终末地均未出现装饰遮挡内容；brutalism 的色块与白方块、
  hyper3d 的金球（上移并给月份侧栏玻璃面板）已避开主要文字；390×844 下粗野主义 / 空间界面封面
  顶栏七个色点与图标可排下，无水平溢出（topbar scrollWidth=clientWidth=390）。
- **测试**：`pnpm verify` 33 个测试通过；客户端测试覆盖切换到「空间界面」，HTTP 测试覆盖接受
  `theme: 'spatial'` 且继续拒绝 `journal`；构建成功。主题截图与总览：`docs/screenshots/annual-themes.jpg`。

## 第十轮：删除 3D 主题、风格前置、控件退场、电影开场与更丰富的数据呈现（仍为 0.1.2）

> 第十一轮再次按用户反馈移除了报告内全部控件；下文的「控件退场 / 指针唤回」已被完全隐藏取代。

- **主题收敛为 6 套**：`THEMES` = `film, terminal, endfield, brutalism, spatial, zero`；#05
  `hyper3d` 已从常量、类型、store 白名单、字符串、设置页、`THEME_KEYS`、导出底色、CSS、文档、
  截图与测试中删除。旧设置里的 `hyper3d` 会和 `journal` / `gallery` 一样回退到 film。首页色点
  从 7 个变为 6 个，chip 文本为「6 套视觉主题」。
- **风格选择前移到首页**：报告顶栏的 `.tl-themes` 全部移除；首页在年度报告卡片上方新增
  「报告风格」条，含 6 个带名称与色点的按钮。点击走现有 `PUT /settings`，`initialTheme` 用
  settings 里的值。浏览器验证：首页选中「空间界面」后打开，`data-theme=spatial`，报告内
  `.tl-themes` 数量为 0。
- **控件向四周退场**：报告打开后 1.6s 开始，顶栏（上移）、右侧场景点（右移）、底栏（下移）与
  进度条错峰 0.08/0.16/0.22s 淡出移出视口；`data-chrome` 不再以 `data-immersive` 为前提。
  鼠标移动、触摸或 Tab 会重新出现控件并维持 2.6s。浏览器在封面实测：2.4s 后
  `data-chrome=0`（仍未离开封面），移动鼠标后为 `1`；「跳过动画」按钮修正为 108×40，不再被
  `width:40px` 的图标规则挤成竖排字。
- **展开动画**：620ms → 1120ms，缓动 `cubic-bezier(.16, 1, .3, 1)`，WAAPI 的 `fill: both`；
  另加 `.tl-open-veil` 暗角光幕 1.75s 淡出。浏览器读取根元素动画：duration=1120，
  easing=cubic-bezier(0.16, 1, 0.3, 1)；单测断言一并更新。
- **更多电影感 / 微动效**：`.tl-ambient-motes` 14 个缓慢上浮的光尘（按主题 accent 着色）；
  `.tl-pointer-glow` 跟随已有 `--tl-px/--tl-py` 平移的柔光；`.tl-counter-pop` 场景序号回弹；
  Logo / 品牌图标放大并加柔光漂浮；首页主题色点选中呼吸、Token 条逐条长出、色点 hover 旋转；
  brutalism 下关闭光尘 / 指针光 / 开场暗角以保持硬派。全部受既有 `data-skip` / `data-reduced` 控制。
- **字号与图标放大**：首页标题 clamp 上限 52→58px、正文 15→16px、chip/主题标签/面板标题增大；
  报告的标题、数字、指标标签、记录、成就、工具、图表注释、周/时/热力图标签和按钮字号整体上调
  一档；`.tl-icon-btn` 34→40px，箭头 15→18px，首页 logo 16→22px，报告 brand 18→24px，成就图标
  容器 30→36px。1263×758 成就屏实测 scrollHeight 757 / clientHeight 624，滚轮后
  scrollTop=133；390×844 首页实测 home scrollWidth=clientWidth=390。
- **修复首页移动端布局**：此前 1522 行的 `.tl-home-head` 单列 / 隐藏立绘媒体查询被 1602 行的
  同名 base 规则覆盖，导致 390px 下标题被压成单字换行。现在在文件末尾追加同断点媒体查询，
  390px 实测标题宽 354px、两行显示，首页无横向溢出。
- **借鉴「上下文洞察」（dsh-context，Apache-2.0）**：首页新增 **Token 构成**（136px 输入/输出
  环形图、两条比例条、缓存读写 41.5 亿 / 占全部 99.0%、明确写出「缓存多数不计入 Token 用量」）
  与 **最近会话卡片**（56px 你 / AI 组成环、中心消息数、工作区、日期、消息与 tokens 统计）。
  只借鉴信息结构（KPI / 环图 / 数值图例 / 会话卡片 / 紧凑排布），没有复制代码或数据；数据来自
  现有 `/annual` 与 `/sessions` 接口。上方另有「报告风格」条，首页仪表盘现在为 11 个 panel。
- **验证**：`pnpm verify` 33 个测试通过（含首页先选空间界面再打开、报告内无 `.tl-themes`、
  chrome 自动退场 / 按需显示、展开动画 1120ms + 新 easing、Token 构成与 session card 存在）。
  浏览器：6 个主题逐一渲染，封面顶栏退场后截图；无 pageerror / console error；导出
  `dsh-annual-report-2026.png` 为 1080×7043；文档截图全部按当前实现重拍。


## 第十一轮：纯沉浸、空间界面默认、二次元随行（仍为 0.1.2）

- **彻底移除报告周边控件**：删除 AnnualReview 中的 topbar（品牌、跳过动画、关闭）、
  `.tl-nav`、`.tl-bottombar`、`.tl-progress` 与相关状态（`chromeVisible`、计时器、
  `motionSkipped` 手动切换、指针/Tab 唤回）。报告中不再存在任何可显示的主题切换、关闭按钮、
  场景点或下一页按钮；移动鼠标、触摸、Tab 都不会唤回控件。保留的交互：
  - Esc 关闭；
  - 触屏双指下滑关闭（新增两指手势；单指滑动仍用于翻页；触屏场景内滚动优先）；
  - 方向键 / Home / End / 滚轮 / 单指滑动翻页；
  - 设置里的「减少动效」与系统 prefers-reduced-motion 控制动画。
  首页「报告风格」条的提示同步写明「打开前选好；进入后全部控件隐藏 · Esc 退出（移动端双指下滑）」。
- **空间界面成为默认主题**：`DEFAULT_THEME = 'spatial'`；首页主题回退、
  `initialTheme` 回退、settings 默认与世界状态都改为 spatial；旧 `journal` / `gallery` /
  `hyper3d` 值回退到 spatial。当前用户数据目录的 `settings.json` 已写为 `theme: "spatial"`。
  单测里的设置 fixture 与 HTTP 默认设置断言同步改为 spatial，首页默认测试断言
  「空间界面」按钮已选中，再切到胶片并验证打开的报告为 film。
- **更多二次元形象**：
  - 新资产：`mascot-face.webp`（从 Q 版裁剪的头像，320×320）、
    `mascot-bust.webp`（从完整立绘裁剪的半身像，384×500）。
  - 首页：完整立绘旁新增 Q 版坐姿小人、手绘 DeepSeek 大肥鱼鲸鱼 SVG；气泡新增 26px 头像。
  - 空间界面报告：新增 `.tl-spatial-friends` 图层，包含半身像、Q 版、头像圆章与鲸鱼四只随行角色，
    位于玻璃卡片之后（z-index 1 < stage 2，pointer-events: none），封面最完整、内页像壁纸一样若隐若现；
    结语中半身像/Q 版降低到 0.28 透明度以免与既有 Q 版和气泡重复。
  - 报告根新增 `data-scene`，供随行角色的场景微调；`mascot-full` 仍用于首页，报告用半身像以适配构图。
  - 首页 + 空间界面主题下共可见 7+ 个二次元图像实例；头像/半身像均来源于已有本地立绘，鲸鱼为自写 SVG。
- **双指手势 bug**：最初用「第一根手指的起点 → 最后一根手指的终点」判断，横向张开的两指会被误判为横滑，导致双指下滑关闭失败。改为按 `touch.identifier` 记录两指起点，同一根手指起止比较；Chrome 触屏调试验证：单指上滑从 cover 到 numbers，双指下滑关闭成功。
- **验证**：
  - `pnpm verify` 33 个测试通过；测试断言报告打开后 `.tl-topbar` / `.tl-bottombar` / `.tl-nav` /
    `.tl-progress` / `.tl-themes` / `.tl-motion-btn` 全部为 null；首页默认选中空间界面。
  - 1440×900 浏览器：首页选中「空间界面」，气泡头像 26px，Q 版/鲸鱼存在；打开报告
    `theme=spatial, scene=cover`，六项周边控件全部为 0，四只随行角色均有尺寸（161–435px）；
    鼠标移动后六项仍为 0；Esc 可关闭。切换主题仍走首页按钮。
  - 390×844 首页仍无横向溢出；含随行角色图层的空间界面报告在封面可见 Q 版（移动端按媒体查询隐藏
    其余大幅角色，避免挡住文字）。
  - 控制台无 pageerror / console error。

## 第十二轮：首页去掉两个视觉元素（仍为 0.1.2）

- 用户反馈「左上角的 logo 图片不需要，同时右下角的 SVG 减图也删掉」。按实际元素与位置处理为：
  - 首页标题上方 eyebrow 里的 `ThreadlineGlyph` 品牌 logo（SVG）移除；侧栏 / 设置里的插件图标仍保留。
  - 首页立绘旁新增的鲸鱼 SVG（`BigFish`）移除，`.tl-home-bigfish` 样式一并删除。
  - 报告空间界面里的半身像 / Q 版 / 头像 / 鲸鱼随行层保持不变（鲸鱼仍在报告的玻璃后，非本次首页位置）。
- 文档与索引：首页描述从「完整立绘 + Q 版 + 鲸鱼 + 头像」改为「完整立绘 + Q 版 + 头像」；报告仍为四只随行角色。首页 1440 / 1920 / 390 截图重抓。
- 验证：`pnpm verify` 33 个测试通过；首页 `.tl-home-eyebrow` 不再含 SVG，首页无 `.tl-home-bigfish`；报告随行层不变。版本仍为 0.1.2。

## 第十三轮：彻底删除头像章与鲸鱼、主题顺序与命名（仍为 0.1.2）

- 用户明确要求彻底删除 **头像章**（`mascot-face`，气泡头像、空间界面左上圆章，以及宣传片里的同款）与 **鲸鱼 SVG**（`BigFish`，空间界面玻璃后的鲸鱼和首页鲸鱼）。
  - 删除 `src/client/assets/mascot-face.webp`、`src/client/components/BigFish.tsx`、`promo/assets/mascots/mascot-face.png` 及相关 CSS；`MascotSpeech` 恢复为纯文字；`AnnualReview` 的空间界面随行层只保留半身像与 Q 版。
  - 重新抓取首页、空间界面报告 8 屏、六套主题封面、长图导出和宣传片 1920 素材；删除所有旧版宣传片；最终成片与封面不再包含这两个图像。
- 首页主题条与设置页现在按 **空间界面（首位、默认）→ 胶片年鉴 → 终端夜航 → 终末地 → 粗野主义 → 零界面** 排列。`THEMES`、设置页列表同步调整；测试增加首两个按钮的顺序断言。
- Endfield 风格的中文名从「异版」修正为 **终末地**（`theme.endfield`，设置、首页、文档、截图、宣传片同步）；英文保持 `Endfield`。ID 仍为 `endfield`，旧设置不需要迁移。
- 验证：`pnpm verify` 33 个测试通过；Chrome 实测首页 `styleOrder = ["空间界面","胶片年鉴","终端夜航","终末地","粗野主义","零界面"]`，选中空间界面；首页气泡无 `<img>`，报告随行层只有 bust / chibi；截图与视频重新生成。主题 ID 与版本 0.1.2 不变。

## 第十四轮：年度速览、关于项目、检查更新与虚构宣传数据

- 年度数据新增 `records.longestConversation` 与 `longestSession.durationMs`（按会话 createdAt → updatedAt 的时间跨度）；`ANNUAL_CACHE_VERSION` 升到 3。报告「值得记住的瞬间」把「最长的一段对话」改为显示时长；设置页新增「年度速览」四卡（最晚还在工作 / 最长连续对话 / 最长连续活跃 / 最长一天）。
- 设置页新增「关于项目」：作者 StarlitSky、邮箱、版本、MIT / Saira 许可、作者与素材声明、GitHub 主页、QQ 交流群 1134419871、其他市场索引（awesome-dsh-plugin / DSHMarket / dsh-plugin-catalog）。用户主动点击时才请求 `GET /api/annual-report/update`，访问 npm registry 检查版本；其他统计仍在本地。
- 作者/借用声明落盘到 `docs/CREDITS.md`：鱼娘是社区共创「大肥鱼 / 鲸鱼娘」，非 DeepSeek 官方素材，来源为「溟月」（上善无形）与 DeepSeek 女仆版（ZipZipPipe）；本项目仅作非商业展示并署名。公开素材/来源链接已列出。
- 宣传物料全部改用虚构 `promo/demo/` profile：96 段对话 / 68 活跃日 / 21,480 消息 / 486 文件 / 02:00 / 4 小时 12 分；重抓首页、报告 8 屏、6 套主题、长图与设置截图，删除本机工作区名、会话标题与真实数字。Promo 封面改为「你有一份2026年度 DSH报告待查收。」并加作者 / 借用声明页脚，片尾加署名。
- 验证：`pnpm verify` 37 个测试通过；浏览器确认设置页「年度速览」、关于项目、QQ 群与市场索引渲染，检查更新返回「已是最新版本」；报告记录卡显示 4 小时 12 分；宣传片最终帧有作者与借用声明。

## 第十五轮：适配 DSH 0.4.0-rc.2（0.1.3）

- 运行环境升级到 **DSH 0.4.0-rc.2**（npm 最新版）。插件的 `engines.dsh` 仍为 `^0.3.0-rc.5`，DSH 0.4 会按不兼容跳过 bundle / 禁用行；本次改为 `^0.4.0-rc.2`，并同步版本与安装要求到 0.1.3 / DSH 0.4。
- 逐项核对 0.4.0-rc.2 的宿主声明与升级指南：`sessionQuery.listSessions()` / `readSession()`、`sessionPersistence.list()`、`webServer.register()`（`WebRoute` 仍为 `kind: 'prefix'` + `auth`）、`sidebar.panellist`、`main`、`settings.section`、`settings.section.icon` 均存在且形状不变；0.3.0-rc.4 → 0.4.0-rc.2 的升级指南不涉及这些接口。
- 在全新临时 profile 中用 tarball 安装并挂载，检查 `--dump-config` 行、启动、`/api/annual-report/version` 与年度报告页；37 个测试与类型检查通过。
- 发布：npm `dsh-annual-report@0.1.3`、GitHub Release `v0.1.3`。
