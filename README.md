# dsh-aurabot-wx

一个**独立开源研究项目 / 骨架**：把 QQ 侧（`dsh-aurabot-qq`）的对话能力映射到微信侧（`wechat-clawbot`）的参考实现骨架与能力对照文档。

> **状态声明**
> - 这是独立开源项目，**不是 DSH 插件市场条目**；未注册、未启用、不接管任何消息、不替换 `wechat-clawbot`。
> - 当前只有声明、文档与空实现（skeleton-only），**不能直接运行**；任何安装、接线、启用或接管消息都需要本人另行明确授权。
> - 未包含任何真实凭证、账号、群号、Key、聊天原文、课程题库、帧图、识别文本、诊断日志或个人绝对路径。
> - License 尚未选定，`LICENSE` 仅为占位，详见 `LICENSE`。

## 为什么有这个项目

在只读分析中，两端在消息来源归属上的约束不同：

- QQ 侧 `dsh-aurabot-qq` 的消息通过固定的 `source.kind = 'aurabot'` 进入 DSH 会话；
- 微信侧 `wechat-clawbot` 按 v4 要求使用 producer-owned 的 `source.kind = 'plugin:wechat-clawbot'`，`messageOrigin` 依赖该 kind 判断来源。

本仓库把“如果要把 QQ 侧能力映射到微信侧，需要哪些能力/动作/边界”整理成可审阅的文档与声明，作为后续独立实现的起点；不修改两端任何现有代码。

## 仓库结构

| 路径 | 说明 |
|---|---|
| `README.md` | 项目定位、状态声明、目录说明 |
| `LICENSE` | 许可证占位符（待项目所有者选定 MIT / Apache-2.0 等） |
| `.gitignore` | 排除凭证、聊天、题库/帧图/识别文本、日志、记忆、备份、依赖等 |
| `package.json` | 最小包声明（无依赖、无脚本联网） |
| `src/index.mjs` | 入口骨架：只读状态、动作声明查询、空实现占位 |
| `src/actions.mjs` | 动作/能力声明表（handler 全为 null） |
| `docs/capability-map.md` | QQ 侧 → 微信侧能力映射表（只读观察，不代表已实现） |
| `docs/policy.md` | 项目边界与安全策略 |

## 明确不做的事

- 不注册插件市场条目、不改 DSH 的 bundle/插件启用态、不改 `restart-watch-config.json`。
- 不修改 `bridge.js`、`inbound.js`、`inbound-media.js`、消息流、v4 的 `source.kind` 与 `messageOrigin` 归属判定，不动现有桥接进程。
- 不包含/不外发用户视频、图片、笔记、识别文本、题目集、诊断日志或聊天原文。
- 不内置任何凭证、账号、群号或私人绝对路径；不联网、不常驻、不起服务、不抢端口。
- 不点“发表”、不写说说/动态文案、不做公域发布。

## 当前阶段

骨架阶段（0.0.0-skeleton）：`src/` 仅声明动作与能力缺口，所有 handler 为 `null`；`package.json` 无依赖；本地只做 `node --check` 与状态打印。真实实现、接线、测试和发布均待项目所有者在后续单独授权。
