# DSH 年度报告宣传视频

状态：**成片已完成**（2026-12-27，v13）。

- 成片：[out/dsh-annual-report-promo-34s-1080p.mp4](out/dsh-annual-report-promo-34s-1080p.mp4)
- 封面：[out/dsh-annual-report-promo-34s-1080p-cover.png](out/dsh-annual-report-promo-34s-1080p-cover.png)
- 发布文案：[out/PUBLISH.md](out/PUBLISH.md)
- 宣传语料库：[out/宣传语料.md](out/宣传语料.md)
- 其他平台上传包：[out/platforms/README.md](out/platforms/README.md)
- npm：[dsh-annual-report@0.1.3](https://www.npmjs.com/package/dsh-annual-report/v/0.1.3) · GitHub Release：[v0.1.3](https://github.com/Starlit-Sky-code/dsh-annual-report/releases/tag/v0.1.3)（含 tarball 资产）
- 策划与成片记录：[PLAN.md](PLAN.md)
- 源工程：[src/](src/)；素材：[assets/](assets/)；虚构 profile：[demo/](demo/)；封面 HTML：[cover/index.html](cover/index.html)

规格：34.00 秒 · 1920×1080 · 30 fps · H.264 High / AAC 48 kHz 立体声。  
音频：−14.7 LUFS，EBU R128 true peak −1.3 dBFS。  
BGM：本项目原创合成氛围电子，含节点 click / riser / impact；无口播、无外部音乐素材。

封面主文案：**「你有一份2026年度 DSH报告待查收。」**  
片尾与封面已加入作者：StarlitSky · 本片数据为虚构示例 · 二次元鱼娘形象借用声明。

**数据**：视频、封面、README、docs/screenshots 使用 `promo/demo/` 的虚构示例 profile（96 段对话 / 68 个活跃日 / 21,480 条消息 / 486 个文件 / 最晚 02:00 / 最长连续对话 4 小时 12 分）。没有使用本机真实 workspace、会话标题或统计。

**素材**：空间界面为默认主题；6 套主题顺序为空间界面 → 胶片年鉴 → 终端夜航 → 终末地 → 粗野主义 → 零界面。头像章与鲸鱼 SVG 已删除；鱼娘形象借用声明见 [docs/CREDITS.md](../docs/CREDITS.md)。最终视频与封面不含头像章和鲸鱼。

重新出片：

```bash
cd promo
mh render out/dsh-annual-report-promo-34s-1080p.mp4
```

（项目已有同名成片时需选新路径，MotionHarness 不覆盖。）
