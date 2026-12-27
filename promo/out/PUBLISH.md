# DSH 年度报告 · 宣传片发布包

## 文件

- 成片：[dsh-annual-report-promo-34s-1080p.mp4](dsh-annual-report-promo-34s-1080p.mp4)
- 封面：[dsh-annual-report-promo-34s-1080p-cover.png](dsh-annual-report-promo-34s-1080p-cover.png)
- 宣传语料：[宣传语料.md](宣传语料.md)
- 其他平台上传包：[platforms/README.md](platforms/README.md)（含逐平台文案、16:9 / 3:4 封面、清单和 ZIP）

## 规格

- 34.00 s · 1920×1080 · 30 fps · H.264 High / AAC 48 kHz stereo
- 静音可看；原创合成 BGM + 节点音效；无口播
- 音频：−14.7 LUFS；EBU R128 true peak −1.3 dBFS
- 画面：真实插件界面（空间界面默认；6 套主题按空间界面优先排列；终末地命名已修正）
- 封面主文案：**「你有一份2026年度 DSH报告待查收。」**
- 清理：头像章与鲸鱼 SVG 已从插件、素材、截图、视频、封面中彻底删除

## 标题备选

1. 你有一份2026年度 DSH报告待查收。
2. 把这一年，翻成 8 幕 · DSH 年度报告 2026
3. 你的 2026，不该只躺在会话列表里｜DSH 年度报告

## 简介

一年里的对话、交付和深夜，被本机整理成 8 幕可以翻阅、可以分享的年度报告。
空间界面默认，6 套视觉；进入报告后没有顶栏、翻页条或主题按钮。
本机计算，不上传。

**功能**：8 幕年度报告 · 年度数字 / 12 个月热力图与 7×24 消息矩阵 / 完成与年度之最 / 工具、人格与结语 · 6 套主题 · 长图 PNG / Markdown / 分享文案。
**安装（发布后生效）**：`dsh plugin --profile web add dsh-annual-report`
**版本**：0.1.2
**许可**：插件代码 MIT；Saira 字体 SIL OFL 1.1（`assets/fonts/Saira-OFL.txt`）。

画面数据来自虚构示例 profile：96 段对话 · 68 个活跃日 · 21,480 条消息 · 486 个文件 · 最晚 02:00 还在工作 · 最长连续对话 4 小时 12 分。

## 章节

- 0:00 一年在 DSH
- 0:03 打开首页年度档案台
- 0:06 年度数据
- 0:12 选风格 → 打开报告 → 纯沉浸
- 0:18 8 幕报告快翻
- 0:24 6 套视觉（空间界面默认 / 终末地等）
- 0:28 安装命令、落版与 2027

## 作者与声明

- **作者**：StarlitSky（the_starlit_sky@qq.com） · [GitHub 主页](https://github.com/Starlit-Sky-code)
- **代码许可**：MIT；Saira 字体 SIL OFL 1.1
- **虚构数据**：本片、封面、README 与 docs 截图均使用虚构的示例 profile，不使用本机真实 workspace、会话标题或统计。
- **二次元鱼娘形象借用声明**：借用自社区共创角色「大肥鱼 / 鲸鱼娘」，不是本项目原创，也不是 DeepSeek 官方素材。该角色概念早期源于 B 站 UP 主「上善无形」的「溟月」，DeepSeek 女仆版由 B 站 UP 主「ZipZipPipe」创作；社区资料通常标注 CC BY-NC-SA 4.0。本项目仅作非商业展示并署名致谢，角色与图像版权归原作者及权利人所有；如权利人提出异议，将替换或删除。完整来源见 [docs/CREDITS.md](../../docs/CREDITS.md)。
- **QQ 交流群**：1134419871
- **GitHub 主页**：<https://github.com/Starlit-Sky-code>
- **GitHub 仓库 / Release**：<https://github.com/Starlit-Sky-code/dsh-annual-report> · <https://github.com/Starlit-Sky-code/dsh-annual-report/releases/tag/v0.1.2>
- **其他市场索引**：<https://awesome-dsh-plugin.com/index.json> · <https://dshmarket.com/index.json> · <https://cdn.jsdelivr.net/npm/dsh-plugin-catalog/index.json>
- **发布状态**：npm `dsh-annual-report@0.1.2` 与 GitHub Release v0.1.2 均已发布；npm 安装与临时 profile 挂载已验证，GitHub Release 含 tarball 资产。

## 制作 / 验收

- MotionHarness Standard 工程：`promo/`；源：`promo/src`；音频：`promo/scripts/make_bgm.py`；虚构 profile：`promo/demo`；封面：`promo/cover/index.html`。
- 帧差检查（15 fps 代理，`tblend=difference`）：平均 1.91；任意 2 秒窗口最低 0.59；最长小于 0.35 的区间 0.73 秒。
- 文本与构图人工静帧检查；视频 / 音频文件机器检查；BGM 未做听感试听（仅做电平与结构检查）。
