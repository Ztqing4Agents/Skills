---
name: dev-docs-standards
description: 规定开发项目的文档体系：README / Release / CHANGELOG / AGENTS / 契约 / 参考 / 看板与 WIP / MEMORY 的容器归属、开源体例与防腐化门禁。支持新建项目按规模分层启用，也支持存量项目保留既有风格渐进接入；用于整理 docs、写 README / Release / CHANGELOG / AGENTS、配置可按闸开关的文档门禁，或解耦膨胀的 agent 记忆。
slug: dev-docs-standards
displayName: Dev文档规范
summary: 兼顾开源规范与存量项目兼容的可执行文档体系——内核原则与默认约定分层，支持多 Agent 目录与按闸开关门禁，附可填模板与可执行门禁脚本。
version: "1.4.0"
author: Ztqing
license: MIT
homepage: https://github.com/Ztqing4Agents/Skills
tags: [documentation, agents, standards, lint, changelog, release]
---

# 开发者文档体系（给开发者与编码 Agent）

> **同一种信息只留一个真源容器。** 读者边界：`README.md` 与 `docs/releases/` 对外（使用者与升级者）；`CHANGELOG.md` 兼顾外部升级与版本溯源；Agent 入口、契约、参考对内。

## 执行协议与优先级（Agent 进场先读）

1. **先探测，再动手**：先检查仓库已有文档与工具链（`README`、`CHANGELOG`、`AGENTS.md` / `CLAUDE.md`、`.docs-standards.json`、Changesets 等），仅改当前任务涉及的文件，不为套模板而推倒重写。
2. **冲突仲裁顺序**：`用户本轮明确指令 > 仓库既有成文约定（配置 / 已有风格） > 本规范内核原则 > 本规范默认约定`。
   - **内核原则（通用）**：单一真源、机器真源优先（已有 TS 类型 / JSON 基线 / CSS Token / 代码常量表 / 自动化测试守卫的事实，文档只写指针与设计意图、不变量，不手抄枚举与用例清单）、过程不入库、读者明确、链接可达、零行号引用、不写无主体将来时承诺。
   - **默认约定（可被存量风格替代）**：目录名、语种、契约五行头注、Release/CHANGELOG 章节名、本地看板与工作目录名。
3. **人工确认红线**：涉及**删除已有文档、重排目录结构、改写仓库既有文档体例、修改 `.docs-standards.json` 白名单**时，先给方案并征求用户确认。
4. **按需加载细则**：根据当前子任务只打开对应的 **1–2 份** `references/` 细则与模板，**不要一次通读全部细则**。
5. **发版联动顺序**：发版文档一律按 `CHANGELOG.md`（先确立真源）→ `docs/releases/vX.Y.Z.md`（若启用）→ 核对 `README.md`（及多语言版）的顺序同步。
6. **不适用场景**：一次性个人脚本、纯代码注释 / API 文档、技术博客或临时调研报告。

## 按项目规模分层启用

| 档位 | 适用场景 | 推荐配置 |
|---|---|---|
| **Lite** | 个人工具、小型仓库 | 仅 `README.md` + Agent 入口（`AGENTS.md` 或既有 `CLAUDE.md` 等） |
| **Standard** | 常规开源 / 团队项目 | 补 `CHANGELOG.md`、按需 `docs/releases/`、`spec.md`；门禁可先只开 G1 / G6 / G8 / G9 / G14（其余进 `disabledGates`） |
| **Full** | 长期多会话复杂工程 | 启用契约/参考头注（G2–G5）与本地看板/WIP（G12，目录通过 `workDir` 配置） |

## 按任务开文件（按需加载）

### 核心文档（`references/docs/`）

| 任务 | 细则 | 模板（`assets/`） |
|---|---|---|
| 写 / 改 `README.md` 及多语言 README | [readme.md](references/docs/readme.md) | [readme.template.md](assets/readme.template.md) |
| 写开源分类式 Release Notes（`docs/releases/`） | [release.md](references/docs/release.md) | [release.template.md](assets/release.template.md) |
| 写 `CHANGELOG.md`（多包仓库为 `changelogs/<name>.md`）、判断分类与破坏性分层 | [changelog.md](references/docs/changelog.md) | [changelog.template.md](assets/changelog.template.md) |
| 写 / 改 Agent 入口（`AGENTS.md` 及多工具兼容） | [agents.md](references/docs/agents.md) | [agents.template.md](assets/agents.template.md) |
| 写契约（现在必须成立的事实与头注） | [spec.md](references/docs/spec.md) | [spec.template.md](assets/spec.template.md) |
| 写参考（外部系统结构与接口） | [reference.md](references/docs/reference.md) | [reference.template.md](assets/reference.template.md) |

### 机器真源优先与重构

**凡已有机器可读真源的事实，文档只写指针、设计意图与不变量。**
TS 类型、JSON 基线、CSS Token、代码常量表、自动化测试都是真源，不再手抄一份会过期的枚举、常量值表或用例清单。

跨文件引用默认用标准 Markdown 相对链接；被取代的旧决策直接删除，禁止删除线墓碑，禁止按版本 / 迭代追加 `附录 A/B/C`、`Round N` 编年史。
细则见 [spec.md](references/docs/spec.md) 与 [reference.md](references/docs/reference.md) 的「机器真源优先」，治理流程见 [refactor.md](references/workflow/refactor.md)。

### 体系、门禁与可选模块（`references/workflow/`）

| 任务 | 打开 |
|---|---|
| 目录建构与各类文档体量上限 | [layout.md](references/workflow/layout.md) |
| 门禁规则（G1–G14）、按闸开关、接入守则与 CLI 用法 | [gates.md](references/workflow/gates.md) + [scripts/check-docs.mjs](scripts/check-docs.mjs) |
| 收尾审计：排查文档腐化信号 | [doc-rot.md](references/workflow/doc-rot.md) |
| 重构膨胀 / 腐化的文档体系（清墓碑、删镜像、合并碎片、换语义锚点） | [refactor.md](references/workflow/refactor.md) |
| （可选）本地看板与跨会话 WIP | [board-wip.md](references/workflow/board-wip.md) + [board.template.md](assets/board.template.md) / [wip.template.md](assets/wip.template.md) |
| （可选）Agent 持久化记忆（`MEMORY.md`）解耦 | [memory.md](references/workflow/memory.md) |

> **体量门禁是双重度量**：行数 + 字节任一超线都告警，另有反压行阈值拦住「压行做得低行数、单行却超长」的变形；行数线、字节上限与反压行阈值的默认值统一见 [layout.md](references/workflow/layout.md) 的常量表。门禁报超线时先删镜像、清墓碑，再按 [refactor.md](references/workflow/refactor.md) 重构。
>
> **门禁脚本路径**：临时检查直接运行 `node <skill-dir>/scripts/check-docs.mjs --root <repo>`；
> 决定纳入项目 CI 时再把 `check-docs.mjs` 与自测文件 `check-docs.selftest.mjs` 一起复制到目标仓库的 `scripts/` 目录。
> 接入时替代旧的自研文档脚本，不双轨并存；不要把本 Skill 的规范文档复制到业务仓 `docs/standards/`（接入守则见 [gates.md](references/workflow/gates.md)）。

## 内容归位表

| 信息类型 | 唯一容器 | 生命周期 |
|---|---|---|
| 产品介绍、安装与用法 | `README.md`（及同构 `README.<lang>.md`） | 随最新正式版同步 |
| 单次发版精炼摘要（10 秒扫读） | `docs/releases/vX.Y.Z.md`（按需） | 发布后冻结，链回 CHANGELOG |
| 全生命周期版本变更档案 | `CHANGELOG.md`（单一真源）；多包仓库按子包拆到 `changelogs/<name>.md` 并登记进 `changelogFiles` | 只追加，不改历史 |
| 现在必须成立的事实 | `spec.md`（1 份）/ `docs/contracts/`（≥ 2 份） | 改代码同批改，失效即删 |
| 决策理由与放弃的方案 | commit message；产品级「不做」→ 契约决策登记 | 交 `git log` |
| 外部系统结构与接口 | `reference.md`（1 份）/ `docs/reference/`（≥ 2 份） | 外部升级后整份重采 |
| 编码 Agent 开工地图与硬约束 | `AGENTS.md`（或既有 `CLAUDE.md` 等主入口） | 超档位拆进契约 |
| （可选）待办与跨会话现场 | `<workDir>/BOARD.md` 与 `<workDir>/wip/` | 完成换表 / 蒸馏后删 WIP |
| 临时草稿 / 方案 / 分析报告 | `<workDir>/scratch/`（不入 git） | 随时清空 |

## 交付前自检

- [ ] 尊重了仓库既有风格与目录约定；涉及删文件或改体例已获用户确认
- [ ] 无多头重复真源；未把过程草稿、易变手写计数或无主体将来时写进正文
- [ ] 已有机器真源的事实只写指针与不变量，没有手抄的枚举、常量值表或用例清单；没有被取代的墓碑条文，也没有按版本 / 轮次追加的编年史章节
- [ ] 发版改动已按 `CHANGELOG.md` → `docs/releases/` → `README` 联动核对
- [ ] 若启用了本地看板/WIP：挂起任务「下一步」可执行，完成任务已蒸馏并删 WIP
- [ ] 已运行门禁脚本（或项目既有检查）确认无新增红线错误（审计项见 [doc-rot.md](references/workflow/doc-rot.md)）
