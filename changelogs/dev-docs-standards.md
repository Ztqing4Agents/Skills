# Changelog · dev-docs-standards

本文件记录 `dev-docs-standards` 技能的所有重要变更。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本 2.0.0](https://semver.org/lang/zh-CN/)。

## [Unreleased]

## [1.4.0] - 2026-12-26

### Added

- **新增文档体系重构协议**：`references/workflow/refactor.md` 定义五条量化重构触发器（契约体量或份数超线、压行绕门禁、墓碑与编年史、大版本或核心架构重构节点、旧编号与多套门禁锁死），命中两条及以上时应主动提议重构；并给出四步流水线：清墓碑 → 删镜像 → 合并碎片 → 换语义锚点，另附完成后验证与回归检查清单。
- **补齐内核原则「机器真源优先（Machine-Readable Truth First）」**：`SKILL.md` 的「内核原则」与 `references/docs/spec.md`、`references/docs/reference.md` 同步补入——凡已有 TS 类型、JSON 基线、CSS Token、代码常量表或自动化测试守卫的事实，文档只写指针与设计意图 / 不变量，严禁手抄枚举或用例清单。
- **门禁新增字节上限与反压行告警（G10 / G11）**：`LIMITS` 新增 UTF-8 字节默认上限（`AGENTS.md` 6 KB、契约 15 KB、规范 20 KB、参考 30 KB）与单行长度阈值 `maxLineLength` 400 字符，均可在 `.docs-standards.json` 的 `limits` 中覆盖；剥离围栏代码块、HTML 注释与纯 URL 后按 Unicode 码点逐行计长，超长单行记 `warn` 提示疑似压行绕门禁。
- **腐化清单增补两条信号**：`references/workflow/doc-rot.md` 新增第 11 条「代码/测试镜像膨胀」（逐函数抄 `file-map`、逐条抄自动化测试用例清单 → 删枚举，只留模块边界与测试命令）与第 12 条「压行变形绕门禁」（行数合规但单行超长、字节密度畸高 → 触发 `refactor.md` 重构）。
- **补充拆分后的正 / 负向自测**：新增字节上限（含 `limits` 覆盖与非法值回退）、单行超长告警（围栏 / 纯 URL 不误报、可配置）、G4 松绑形态（领域分节通过、缺范围说明红、缺验收 / 验证入口红、`真源:` 可执行验证通过、三节兼容）等用例；`check-docs.selftest.mjs` 仅留在 Skill 源仓用于开发自测与门禁自身校验，`<skill-dir>/scripts/check-docs.mjs --selftest` 仍保持命令兼容。

### Changed

- **`references/docs/spec.md` 松绑契约章节形态并重排引用口径**：契约的 `##` 可按领域自由划分，不再强制全部内容挤进单一 `## 条款` 大桶，只需范围说明（`## 范围` 或导语）与验收 / 验证入口（`## 验收` 或 `真源:` 指向可执行验证），既有三节契约保持向后兼容；跨文件引用默认推荐标准 Markdown 相对链接，裸 `§x.y` 降为可选而非默认首选；类型表同步更新。
- **`references/workflow/gates.md` 同步 G4 判据并补充接入守则**：G4 按松绑后的范围说明 / 验收或验证入口判定；明示禁止双轨文档门禁并存（接入时应替代项目旧自研文档脚本）、禁止把 Skill 自身规范文档复制到业务仓 `docs/standards/`；G7 / G10 / G11 / G13 说明同步到新口径。业务仓接入 CI **只复制 `check-docs.mjs` 一个文件**到 `scripts/`，不复制自测文件。
- **把 `scripts/check-docs.mjs` 的自测拆出以给运行时脚本瘦身**：原末尾约 1,240 行 `--selftest` 夹具与用例移至同目录 `scripts/check-docs.selftest.mjs`，`check-docs.mjs --selftest` 动态加载运行；`check-docs.selftest.mjs` 仅留在 Skill 源仓用于开发自测与门禁本身，业务仓接入 CI 时只复制 `check-docs.mjs` 一个文件。`references/workflow/layout.md` 的唯一常量表扩为行数 / 字节 / 反压行三列，并给出 `limits` 可覆盖键名。
- **`SKILL.md` 任务路由挂入重构协议**：新增「重构膨胀 / 腐化的文档体系 → `references/workflow/refactor.md`」入口，并将机器真源优先并入内核原则，同时补入门禁脚本「临时检查直接运行 / 接入 CI 只复制 `check-docs.mjs` 一个文件」与接入守则提示。
- **文档去冗与口径统一**：`SKILL.md`、`references/workflow/gates.md`、`references/docs/spec.md`、`references/workflow/refactor.md` 删除同一规则的重复解释与过程性段落，每个核心规则只在一处真源展开、其余留指针；契约章节统一以「按领域分 `##` 章节 + 范围说明 + 验收 / 验证入口」为主推形态，既有三节契约仅作向后兼容说明；`references/docs/reference.md`、`readme.md`、`board-wip.md`、`memory.md`、`doc-rot.md` 与 `assets/spec.template.md` 同步对齐这一口径，README 长度改指 `layout.md` 默认上限（120 行，可由 `limits.readme` 覆盖），示例锚点改为通用的代码常量。

### Fixed

- **修复 `references/docs/spec.md` 的失效引用**：把指向 `SKILL.md`「七条铁律」第 7 条的断链改为指向现行「执行协议与优先级」。
- **明确两条文档反模式**：`references/docs/spec.md` 写死禁止按版本 / 迭代追加 `附录 A/B/C`、`附录 A…Z` 或 `Round N` 等编年史章节，并把 `~~...~~` 删除线条文与编年史列为反模式；被取代的旧决策直接删除，历史归 `git log`。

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

[Unreleased]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.4.0...HEAD
[1.4.0]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.3.1...dev-docs-standards/v1.4.0
[1.3.1]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.3.0...dev-docs-standards/v1.3.1
[1.3.0]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.5...dev-docs-standards/v1.3.0
[1.2.5]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.4...dev-docs-standards/v1.2.5
[1.2.4]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.3...dev-docs-standards/v1.2.4
[1.2.3]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.2...dev-docs-standards/v1.2.3
[1.2.2]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.1...dev-docs-standards/v1.2.2
[1.2.1]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.0...dev-docs-standards/v1.2.1
[1.2.0]: https://github.com/Ztqing4Agents/Skills/releases/tag/dev-docs-standards/v1.2.0
