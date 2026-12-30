---
name: dev-docs-standards
description: 规定开发项目的文档体系：README / Release / CHANGELOG / AGENTS / 契约 / 参考 / 看板与 WIP / MEMORY 的容器归属、开源体例与防腐化门禁。支持新建项目分层启用与存量项目渐进接入；用于整理 docs、写 README / Release / CHANGELOG / AGENTS、配置按闸开关的文档门禁、全仓体检审计与体系重构，或解耦膨胀的 agent 记忆。
slug: dev-docs-standards
displayName: Dev文档规范
summary: 兼顾开源规范与存量项目兼容的可执行文档体系——内核原则与默认约定分层，支持多 Agent 目录与按闸开关门禁，附模板与门禁脚本。
version: "1.4.1"
author: Ztqing
license: MIT
compatibility: "Node.js 18+ (zero dependencies) for scripts/check-docs.mjs; git recommended."
homepage: https://github.com/Ztqing4Agents/Skills
tags: [documentation, agents, standards, lint, changelog, release]
---

# 开发者文档体系

> **同一信息只留一个真源容器。** 对外 `README.md`、`docs/releases/`；溯源 `CHANGELOG.md`；对内 入口/契约/参考。

## 执行协议与优先级

1. **先探测**：查 README、CHANGELOG、`AGENTS.md`/`CLAUDE.md`、`.docs-standards.json`，按模式定范围。
2. **三种模式**：
   - **写 / 改单文档**：只开对应 1 份细则。
   - **体检 / 复盘（Audit）**：全局视野，按 [audit-and-refactor.md](references/audit-and-refactor.md) 四步取证，门禁全绿不等于无问题。
   - **体系重构（Refactor）**：先出迁移清单，获确认再删改。
3. **冲突仲裁**：`用户明确指令 > 仓库既有约定 > 内核原则 > 默认约定`。内核原则：单一真源、机器真源优先、过程不入库、读者明确、链接可达、零行号、不写无主体将来时；默认约定：目录名、语种、五行头注、看板目录。
4. **人工红线**：删文档、重排目录、改体例、改白名单前先确认。
5. **按需加载与发版联动**：只开 1–2 份细则；发版按 `CHANGELOG.md` → `docs/releases/` → `README.md`。
6. **不适用**：个人脚本、代码注释 / API 文档、博客与临时调研。本规范及门禁正则面向**中文工程文档**（支持双语 `README.<lang>.md`）；纯英文项目仅借鉴原则，不强套中文头注与 G14 中文词表。

## 按规模分层启用（与 SemVer 发版节奏解耦）

复杂度决定容器与门禁范围，SemVer 发版决定变更档案；连续部署/站点仓用一等字段关闭对应检查，不建空 `CHANGELOG.md` / `docs/releases/`，少用 `disabledGates`：

| 档位 | 适用场景 | 推荐配置 |
|---|---|---|
| **Lite** | 个人工具、小仓 | `README.md` + `AGENTS.md`，外部直跑 |
| **Standard** | 常规开源/团队 | 补 `CHANGELOG.md`、`docs/releases/`、`spec.md` |
| **Full** | 长期多会话工程 | 契约/参考头注（G2–G5）、看板/WIP（G12，`workDir` 定目录） |
| 形态字段 | 关掉的检查 | 配置写法 |
|---|---|---|
| 无 SemVer 发版 | 变更档案与 Release | `changelogFiles: []`（G6 跳过） |
| 无本地看板 / WIP | 工作现场一致性 | `workDir: null`（G12 跳过） |
| 清单无 `description` | 首段字面比对 | `descriptionSource: null`（G13 保留行数） |

## 核心文档

| 任务 | 细则 | 模板（`assets/`） |
|---|---|---|
| README（含多语言） | [readme.md](references/readme.md) | [readme.template.md](assets/readme.template.md) |
| 分类 Release Notes | [release.md](references/release.md) | [release.template.md](assets/release.template.md) |
| `CHANGELOG.md` 与分层 | [changelog.md](references/changelog.md) | [changelog.template.md](assets/changelog.template.md) |
| Agent 入口、多工具 | [agents.md](references/agents.md) | [agents.template.md](assets/agents.template.md) |
| 契约（事实、头注） | [spec.md](references/spec.md) | [spec.template.md](assets/spec.template.md) |
| 参考（外部接口） | [reference.md](references/reference.md) | [reference.template.md](assets/reference.template.md) |

## 体系、门禁与可选模块

| 任务 | 打开 |
|---|---|
| 查目录与体量 | [layout.md](references/layout.md) |
| 体检 / 复盘、体系重构 | [audit-and-refactor.md](references/audit-and-refactor.md) |
| 跑门禁 G1–G14 与接入 | [gates.md](references/gates.md) + [scripts/check-docs.mjs](scripts/check-docs.mjs) |
| 看板、WIP、记忆（可选） | [board-wip.md](references/board-wip.md)、[memory.md](references/memory.md) |

> 轻量/单人仓外部直跑 `node <skill-dir>/scripts/check-docs.mjs --root .`；多人/CI 强门禁仓才复制脚本（自测不随包分发）；不双轨、不复制规范进 `docs/standards/`（见 [gates.md](references/gates.md)）。

## 内容归位表

| 信息类型 | 唯一容器 | 生命周期 |
|---|---|---|
| 产品介绍、发版摘要 | `README.md`（含多语言）、`docs/releases/vX.Y.Z.md` | 随正式版同步；冻结 |
| 变更档案 | `CHANGELOG.md`；多包 `changelogs/<name>.md` 入 `changelogFiles` | 只追加 |
| 现行事实 | `spec.md` / `docs/spec.md`（1 份），`docs/contracts/`（≥ 2） | 改代码同批改，失效即删 |
| 决策与放弃 | commit message；产品级「不做」入契约 | 交 `git log` |
| 外部系统 | `reference.md` / `docs/reference.md`（1 份），`docs/reference/`（≥ 2） | 外部升级后重采 |
| 开工地图与硬约束 | `AGENTS.md`（或 `CLAUDE.md`） | 超档入契约 |
| 待办、草稿（可选） | `<workDir>/BOARD.md`、`wip/`、`scratch/`（不入 git） | 蒸馏删 WIP |

## 交付前自检

- [ ] 尊重既有风格；删文件、改体例、白名单已获确认
- [ ] 无多头真源、过程草稿、易变计数；无墓碑与编年史
- [ ] 机器真源只写指针与不变量，不抄枚举
- [ ] 若启用看板/WIP：完成项已蒸馏删 WIP、挂起项「下一步」可执行
- [ ] 已跑门禁无新增红线；体检 / 复盘已按四步取证
