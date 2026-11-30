# Changelog · dev-docs-standards

本文件记录 `dev-docs-standards` 技能的所有重要变更。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本 2.0.0](https://semver.org/lang/zh-CN/)。

## [Unreleased]

## [1.3.1] - 2026-11-28

### Added

- **门禁 G6 支持多份变更日志**：`.docs-standards.json` 新增 `changelogFiles`（默认 `["CHANGELOG.md", "changelogs/*.md"]`，支持 glob），多包仓库可改为 `packages/*/CHANGELOG.md` 这类形态；G6 对命中的每份日志逐条校验 `## [Unreleased]`、版本标题与官方六类 `###`，全部未命中时记 `skip`。
- **G2 同步豁免变更日志**：被 `changelogFiles` 命中的文件与根 `CHANGELOG.md` 同等对待，不再要求贴内部类型头注——否则每加一份子包日志都要补五键头。

### Changed

- **CHANGELOG 细则改写「存放位置」一条**：单包在根放 `CHANGELOG.md`，多包按子包独立维护 `changelogs/<name>.md` 或 `<pkg>/CHANGELOG.md`，不把不同子包的版本混进同一文件，并把这些文件登记进 `changelogFiles`。
- **自测补齐多包场景的三类断言**：多包合规同时通过 G2 与 G6、多份并存时只报不合规的那份、全部未命中记 `skip` 而非判红——避免该闸变成恒绿或恒红。

## [1.3.0] - 2026-11-28

### Added

- **新增开源 Release 文档规范与模板**：提供分类式 GitHub Release Notes 编写规范与模板，明确篇幅红线、发版视角及底部 Compare / `CHANGELOG.md` 两行链接格式。
- **门禁支持按闸开关与多 Agent 适配**：`.docs-standards.json` 新增 `disabledGates`（按闸跳过，便于存量项目渐进接入）、`agentFile`（自定义 Agent 入口文件，默认 `AGENTS.md`，同步作用于 G2 / G7 / G10 / G12）与 `workDir`（自定义本地工作目录或设为 `null` 关闭 G12）；`descriptionSource` 支持设为 `null` 关闭跨语种描述比对。
- **门禁原生兼容开源发布与多语言文档**：G2–G4 自动豁免 `docs/releases/**`、`releases/**`、`changelogs/**` 与 `README.<lang>.md`，同时保留 G8 / G9 / G14 校验。

### Changed

- **确立「存量风格优先」与三档分层启用**：将规范拆为通用「内核原则」与可替换「默认约定」，按 Lite / Standard / Full 分层启用，不再强制存量项目推倒重写既有文档风格；在 `SKILL.md` 明确进场探测、冲突优先级、人工确认红线与发版联动顺序。
- **解除对单一 Agent 工具链的硬绑定**：`MEMORY` 解耦与本地看板/WIP 调整为可选模块，支持保留仓库既有的 `CLAUDE.md` / `GEMINI.md` 等为主真源。
- **重组技能内部目录并精简篇幅**：细则按 `references/docs/` 与 `references/workflow/` 分层，模板统一小写命名，合并重复的 CLI 用法文档，压缩 `SKILL.md`、`gates.md` 与 `board-wip.md` 冗余内容。
- **升级 CHANGELOG 与 README 编写规范**：细化 `Changed` 分类边界与 `【不兼容 · 环境要求】` 分层标注，补齐 CHANGELOG 模板文末对比链接；README 规范纳入双语同构、顶部导航栏与去易腐数字原则。

### Fixed

- **修复 G13 误判 README 顶部导航栏与徽标行**：首段简介提取现自动跳过竖线分隔的语言/导航行与徽标行。
- **修正工作目录忽略规则说明**：移除「已被 `.agents/*` 覆盖」的错误断言，明确要求在 `.gitignore` 中显式忽略工作目录。

## [1.2.5] - 2026-11-11

### Changed

- **更新技能图标**：通过 SkillHub 更新展示图标，包内内容不变。

## [1.2.4] - 2026-11-11

### Changed

- **更新技能展示名**：展示名调整为 **Dev文档规范**，`slug` 保持不变，不影响已安装环境。

## [1.2.3] - 2026-11-11

### Added

- **门禁支持 `exclude` 配置**：命中的路径不参与任何门禁检查，用于隔离仓库内夹带的产品内容；`whitelist` 继续专司文档白名单校验。

## [1.2.2] - 2026-11-11

### Fixed

- **修复 SkillHub 打包拒收无扩展名许可证**：bundle 内许可证更名为 `LICENSE.md`，解决打包报错 400 的问题（仓库根 `LICENSE` 不变）。

## [1.2.1] - 2026-11-11

### Added

- **补齐 SkillHub 发布元数据**：补充 `slug`、`displayName`、`summary`、`homepage`、`tags` 字段，并在 bundle 内附带独立许可证副本。

## [1.2.0] - 2026-11-11

### Added

- **首个完整版本**：提供分文档编写细则、可填模板及零依赖 G1–G14 文档门禁脚本 `check-docs.mjs`。

[Unreleased]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.3.1...HEAD
[1.3.1]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.3.0...dev-docs-standards/v1.3.1
[1.3.0]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.5...dev-docs-standards/v1.3.0
[1.2.5]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.4...dev-docs-standards/v1.2.5
[1.2.4]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.3...dev-docs-standards/v1.2.4
[1.2.3]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.2...dev-docs-standards/v1.2.3
[1.2.2]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.1...dev-docs-standards/v1.2.2
[1.2.1]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.0...dev-docs-standards/v1.2.1
[1.2.0]: https://github.com/Ztqing4Agents/Skills/releases/tag/dev-docs-standards/v1.2.0
