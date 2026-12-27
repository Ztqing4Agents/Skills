---
name: dev-docs-standards
description: 规定开发项目的文档体系：README / Release / CHANGELOG / AGENTS / 契约 / 参考 / 看板与 WIP / MEMORY 的容器归属、开源体例与防腐化门禁。支持新建项目按规模分层启用，也支持存量项目保留既有风格渐进接入；用于整理 docs、写 README / Release / CHANGELOG / AGENTS、配置可按闸开关的文档门禁、全仓体检审计与体系重构，或解耦膨胀的 agent 记忆。
slug: dev-docs-standards
displayName: Dev文档规范
summary: 兼顾开源规范与存量项目兼容的可执行文档体系——内核原则与默认约定分层，支持多 Agent 目录与按闸开关门禁，附可填模板与可执行门禁脚本。
version: "1.4.1"
author: Ztqing
license: MIT
homepage: https://github.com/Ztqing4Agents/Skills
tags: [documentation, agents, standards, lint, changelog, release]
---

# 开发者文档体系（给开发者与编码 Agent）

> **同一信息只留一个真源容器。** 对外 `README.md`、`docs/releases/`；溯源 `CHANGELOG.md`；对内 入口/契约/参考。

## 执行协议与优先级

1. **先探测**：查文档与工具链（`README`、`CHANGELOG`、`AGENTS.md`/`CLAUDE.md`、`.docs-standards.json`），按模式定范围。
2. **三种模式**：
   - **写 / 改单文档**：最小改动，只开对应 1 份 `references/docs/`，只改任务所及。
   - **体检 / 复盘（Audit）**：强制全局视野，打开 [audit-and-refactor.md](references/workflow/audit-and-refactor.md) 跑完四步取证，门禁全绿不等于无问题。
   - **体系重构（Refactor）**：先出前后结构对照与迁移清单，获确认后再删改（协议同上）。
3. **冲突仲裁**：`用户明确指令 > 仓库既有约定（配置/风格） > 内核原则 > 默认约定`。内核原则：单一真源、机器真源优先（只写指针与不变量，不抄枚举）、过程不入库、读者明确、链接可达、零行号引用、不写无主体将来时承诺；默认约定：目录名、语种、五行头注、Release/CHANGELOG 章节名、看板目录。
4. **人工红线**：删文档、重排目录、改体例或白名单前先给方案确认。
5. **按需加载与联动**：只开 1–2 份 `references/` 细则；发版按 `CHANGELOG.md` → `docs/releases/` → `README.md` 及多语言版。
6. **不适用**：一次性个人脚本、纯代码注释/API 文档、技术博客或临时调研报告。

## 按规模分层启用

| 档位 | 适用场景 | 推荐配置 |
|---|---|---|
| **Lite** | 个人工具、小仓库 | 仅 `README.md` + `AGENTS.md`（或 `CLAUDE.md`） |
| **Standard** | 常规开源/团队 | 补 `CHANGELOG.md`、`docs/releases/`、`spec.md`；门禁先开 G1/G6/G8/G9/G14，余 `disabledGates` |
| **Full** | 长期多会话工程 | 契约/参考头注（G2–G5）、看板/WIP（G12，`workDir` 定目录） |

## 核心文档（`references/docs/`）

| 任务 | 细则 | 模板（`assets/`） |
|---|---|---|
| 写 README 及多语言版 | [readme.md](references/docs/readme.md) | [readme.template.md](assets/readme.template.md) |
| 写分类 Release Notes | [release.md](references/docs/release.md) | [release.template.md](assets/release.template.md) |
| 写 `CHANGELOG.md` 与分层 | [changelog.md](references/docs/changelog.md) | [changelog.template.md](assets/changelog.template.md) |
| 写 Agent 入口、多工具 | [agents.md](references/docs/agents.md) | [agents.template.md](assets/agents.template.md) |
| 写契约（事实、头注） | [spec.md](references/docs/spec.md) | [spec.template.md](assets/spec.template.md) |
| 写参考（外部接口） | [reference.md](references/docs/reference.md) | [reference.template.md](assets/reference.template.md) |

## 体系、门禁与可选模块（`references/workflow/`）

| 任务 | 打开 |
|---|---|
| 查目录与体量 | [layout.md](references/workflow/layout.md) |
| 体检 / 复盘、体系重构（四步取证审计、清墓碑、删镜像、换锚点） | [audit-and-refactor.md](references/workflow/audit-and-refactor.md) |
| 跑门禁 G1–G14 与接入 | [gates.md](references/workflow/gates.md) + [scripts/check-docs.mjs](scripts/check-docs.mjs) |
| 看板、WIP、记忆（可选） | [board-wip.md](references/workflow/board-wip.md) + [board.template.md](assets/board.template.md)、[wip.template.md](assets/wip.template.md)、[memory.md](references/workflow/memory.md) |

> 临时检查：`node <skill-dir>/scripts/check-docs.mjs --root <repo>`。
> 纳入 CI 时**只复制 `scripts/check-docs.mjs` 一个文件**到 `scripts/`，不复制 `check-docs.selftest.mjs`（仅留源仓自测）；替代旧自研脚本不双轨，不把规范复制到 `docs/standards/`（见 [gates.md](references/workflow/gates.md)）。

## 内容归位表

| 信息类型 | 唯一容器 | 生命周期 |
|---|---|---|
| 产品介绍、发版摘要 | `README.md`（含多语言版）、`docs/releases/vX.Y.Z.md`（按需） | 随正式版同步；冻结，链回 CHANGELOG |
| 变更档案 | `CHANGELOG.md`；多包仓 `changelogs/<name>.md` 入 `changelogFiles` | 只追加，不改历史 |
| 现行事实 | `spec.md`（1 份）或 `docs/contracts/`（多份） | 改代码同批改，失效即删 |
| 决策与放弃 | commit message；产品级「不做」→ 契约决策 | 交 `git log` |
| 外部系统 | `reference.md`（1 份）或 `docs/reference/`（多份） | 外部升级后重采 |
| 开工地图与硬约束 | `AGENTS.md`（或 `CLAUDE.md`） | 超档位拆进契约 |
| 待办、草稿（可选） | `<workDir>/BOARD.md`、`wip/`、`scratch/`（不入 git） | 蒸馏删 WIP，草稿随时清 |

## 交付前自检

- [ ] 尊重既有风格与目录；删文件、改体例或白名单已获确认
- [ ] 无多头真源、过程草稿、易变计数；无墓碑与编年史
- [ ] 机器真源只写指针与不变量，不抄枚举或用例清单
- [ ] 看板/WIP 完成项蒸馏删 WIP、挂起项「下一步」可执行
- [ ] 已跑门禁无新增红线；体检 / 复盘按 [audit-and-refactor.md](references/workflow/audit-and-refactor.md) 四步取证
