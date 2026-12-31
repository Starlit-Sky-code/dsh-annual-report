# 其他平台上传包 · DSH 年度报告 0.1.3

已准备好除抖音外的 7 个矩媒平台内容。**尚未上传**：这些账号目前都没有登录。

- 视频：`video-16x9.mp4`（34s / 1920×1080 / 30fps / 16:9）
- 封面：[`cover-16x9.png`](cover-16x9.png)（Bilibili / 百家号 / 头条 / 番茄）
- 封面：[`cover-3x4.png`](cover-3x4.png)（小红书 / 快手 / 视频号；`1080×1440`）
- 机器可读清单：[`platforms.json`](platforms.json)（含标题、简介、标签、封面、账号、登录状态）
- 逐平台文案：`blbl.md`、`xhs.md`、`ks.md`、`sph.md`、`bjh.md`、`tt.md`、`fqsp.md`

## 账号状态（2026-12-27 矩媒检测）

| 平台 | 账号 | 状态 |
| :--- | :--- | :--- |
| 哔哩哔哩 | StarMist-星空对影 | 需要登录（无登录 cookie） |
| 小红书 | StarMist-red | 需要重新登录（cookie 已过期） |
| 快手 | StarMist-Kwai | 需要登录 |
| 视频号 | StarMist-WeChat | 需要登录 |
| 番茄视频 | StarMist-fan | 需要登录 |
| 百家号 | — | 矩媒尚未添加账号 |
| 今日头条 | — | 矩媒尚未添加账号 |

抖音已完成：`StarMist-tiktok`，2026-12-27 公开发布成功。

## 上传前

1. 在矩媒「媒体平台管理」中登录/添加以上账号。
2. 每个平台复制对应 `.md` 的标题、简介、标签，选择对应封面；`platforms.json` 里有同样的字段。
3. 视频统一用 `video-16x9.mp4`；小红书/快手/视频号用 3:4 封面。若平台强制 9:16 竖版视频，需要另行重剪，当前上传文件是 16:9。
4. 视频内容含社区共创 AI 辅助插画；视频号已预填创作声明「含AI生成内容」，其他平台如要求 AI 声明请按平台规则勾选。

## 统一声明

作者：StarlitSky。示例 profile 为虚构数据（96 段对话 / 68 个活跃日 / 21,480 条消息 / 486 个文件；最晚 02:00 / 最长连续对话 4 小时 12 分），不是任何真实用户数据。

二次元鱼娘形象借用自社区共创「大肥鱼 / 鲸鱼娘」，非 DeepSeek 官方素材；角色概念源于 B 站 UP 主「上善无形」的「溟月」，DeepSeek 女仆版由 B 站 UP 主「ZipZipPipe」创作；版权归原作者，本项目仅作非商业展示并署名。详见仓库 `docs/CREDITS.md`。

GitHub：<https://github.com/Starlit-Sky-code/dsh-annual-report> · npm：<https://www.npmjs.com/package/dsh-annual-report/v/0.1.3> · QQ 交流群：1134419871
