# 终末地主题：Endfield 风格转译说明

参考项目：[hhikr/endfield-ui-skill](https://github.com/hhikr/endfield-ui-skill)
（《明日方舟：终末地》瑞士工业精密设计系统）。

本插件只把它作为**设计语言参考**，没有复制其代码、CSS、规则文档或游戏素材。原因：

- 该仓库代码、Token 与规范文档采用 **PolyForm Noncommercial 1.0.0**；
- 本插件采用 **MIT**，两者不兼容；
- 唯一直接引入的文件是 `Saira-var.woff2`（**SIL Open Font License 1.1**，许可证见
  `docs/Saira-OFL.txt`），字体文件由 `endfield-ui-skill` 的 `assets/fonts/` 提供。

## 采用的规则（自行重写）

| 参考规则 | 终末地主题中的落地 |
| :--- | :--- |
| 双极混凝土 / 炭黑 | 报告底色 `#f2f2f2` 混凝土灰；顶栏 `#171717` 炭黑 + 45° 微斜纹 |
| 信号黄行动点 | `#f2e200` 用于 CTA、选中主题、进度条、导航当前项、徽章；墨色 `#6e5600` 用于浅底文字 |
| 双模态几何 | 卡片 2px 锐角；底部关闭 / 行动按钮使用 9999px 胶囊；关闭键保持纯圆 |
| Saira 可变宽体 | 年份、指标数字、标题使用 Saira，`font-stretch: 112%`（眉标 125%） |
| 1:1:4 三色标记 | 顶栏下沿 `#ff00f0` / `#fffa00` / `#00ffa2`，比例为 1:1:4 |
| 等高线 | 自绘 `src/client/assets/contours.svg`（不来自参考仓库）作为背景 |
| 锐利卡片与环境影 | 白卡 2px 圆角、`#cfcfcf` 1px 边框、柔和环境影 |
| 阻尼机械动效 | CTA 左侧竖条悬停变形为三角；其余沿用本项目的 card-enter 与主题光洗 |

## 没有照搬的部分

- 没有引入其组件库、演示页、`endfield.css`、`endfield-motion.js` 或预生成等高线 SVG；
- 没有使用任何游戏商标、角色或专有字体；
- 没有复制其 `SKILL.md` / `references/` 的文本。

如果未来要把本插件改为非商业许可，才考虑直接采用该仓库的完整组件资产。
