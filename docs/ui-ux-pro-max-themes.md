# ui-ux-pro-max 风格落地说明

参考项目：[nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill)
（MIT）。本次阅读的是仓库 `styles.csv`（本地克隆提交 `6ee57c6a2942`）中的三条通用风格规则（#05 曾被采用后删除），
并按这些规则的 **primary move / surface behavior / visual signature** 自行实现主题 CSS 与装饰：

| 报告主题 | 风格 ID（UI UX Pro Max） | 编号 | 本项目的落地 |
| :--- | :--- | :--- | :--- |
| 粗野主义 Brutalism | `brutalism` | 04 | 纯黄底；绿 / 蓝 / 红色块与可见网格；4px 黑边 + 10px 硬偏移阴影；0 圆角；Arial Black 级别的标题；交互过渡为硬切；封面年份用红 / 蓝位移投影 |
| 空间界面 Spatial UI | `spatial-ui-visionos` | 55 | 浅蓝空间场；两片毛玻璃悬浮窗；卡片 `backdrop-filter` 深模糊 + 白色高光；28px 圆角；蓝色渐变年份、蓝色胶囊 CTA；悬浮导航 |
| 零界面 Zero Interface | `zero-interface` | 18 | 米白 / 鼠尾草绿氛围场；幽灵描边年份；透光极低的卡片；悬停 / 渐进入场保持安静；界面元素尽量退后；全页面只有鼠尾草绿作为反馈色 |

## 对应到现有实现

- 主题 ID 定义在 `src/shared/constants.ts` 的 `THEMES`；新主题分别为 `brutalism`、
  `spatial`、`zero`。
- 原 #05 3D & Hyperrealism 主题已按要求在评审后删除（`THEMES`、设置白名单、样式与文档均不再保留；
  旧设置中的 `hyper3d` 会回退到当前默认主题 spatial）。
- 视觉样式位于 `src/client/styles.ts` 末尾的三个注释块中；没有引入该仓库的组件、CSS、图片或规则全文。
- 主题在**首页报告卡片上方**用 6 个带名称的色点按钮选择；**空间界面是默认主题**；打开报告后不显示任何主题或导航控件。
- 旧主题「胶片年鉴 / 终端夜航 / 终末地」全部保留；首页主题条按「空间界面（默认，排第一）/ 胶片年鉴 / 终端夜航 / 终末地 / 粗野主义 / 零界面」排列；选择通过设置接口持久化，并在下一次打开报告时生效。

## 未照搬的部分

- 该 skill 是设计知识库，不少风格规则涉及 WebGL、语音识别、手势预测等；
  本项目是**本地离线的年度报告**，因此：
  - （原 3D 风格已删除；相关 WebGL / Three.js 从未引入。）
  - Zero Interface 没有引入语音 / 手势 / AI 预测，只保留「渐进披露 + 控件退隐 + 氛围色」的原则，
    结合本项目已有的沉浸模式。
- 没有复制其 `styles.csv` 文本、风格卡图片或任何代码；只参考了公开的 MIT 规则并重写。

## 许可

- `ui-ux-pro-max-skill`：MIT License，Copyright (c) 2024 Next Level Builder。
- 本项目：MIT；引入的 Saira 字体为 SIL OFL 1.1（`docs/Saira-OFL.txt`）。
