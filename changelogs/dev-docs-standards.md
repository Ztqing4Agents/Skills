# Changelog · dev-docs-standards

本文件记录 `dev-docs-standards` 技能的所有重要变更。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本 2.0.0](https://semver.org/lang/zh-CN/)。

## [Unreleased]

## [1.4.1] - 2026-12-27

### Added

- **四步取证审计法与合并后的审计 / 重构协议**：新增 `references/audit-and-refactor.md`，合并原 `doc-rot.md`（腐化诊断）与 `refactor.md`（重构触发与流水线）并删除这两个文件；文件顶部固化「四步取证审计法（Audit Playbook）」——先取证再下结论、门禁 0 red 绝不等于无文档问题，四步依次为全局鸟瞰（全仓 `wc -lc` 算余量并标出容量告急、全部契约的 `##` 标题树扫跨契约语义重叠、`docs/assets/**` 零引用死资产），代码撞文档（依赖式新鲜度由可选升为审计必做，逐项核验文档点名的源文件在文档最后修改后是否被改过、对照近期 `git log` 与核心源码逐项核验契约与参考），换位读 README（首屏底层实现词、为过门禁硬凑的怪句、滞后截图与图注、堆在首页的低频边界），输出量化体检表（体量 / 余量 / 漂移 / 重叠 / 死资产）加轻修与彻底重构两档方案（含前后文件数与字节估算），获批后再动手。
- **重构触发器扩为多条并补入口容量告急**：在原有触发器（契约膨胀、压行绕门禁、墓碑与编年史、架构节点、编号与门禁锁死）之外新增「跨契约语义重叠」（同目录契约未超上限，只要同一流程 / 规则在多份契约反复出现即触发合并评估，取证用全局鸟瞰的 `##` 标题树与关键词 / 主题对照）与「入口文档容量余量告急（≥85%）」（`AGENTS.md` / `SKILL.md` / README 等带上限的入口文档，行数与字节分别按当前值 ÷ 上限 ≥ 85% 判定，任一维度命中即触发「先重构、再新增」评估）；触发条件同步表述为「命中两条及以上即主动提议重构」。重构流水线的清墓碑、删镜像两步并入退役跳号、章节缺号与手抄样式 / 全表、重复刻度的处理。
- **腐化信号补强**：既有信号（含第 11 条「代码/测试镜像膨胀」与第 12 条「压行变形绕门禁」）的原文判据与「哪几条能交给门禁」口径保留，补齐高频真实坏味道——手抄 CSS 块与像素速查表（指向 CSS Token / 样式真源，只留设计意图与不变量）、手抄路由表与错误码全表（指向路由表 / 错误码类型或生成源）、JSON 基线与 Markdown 重复刻度、历史退役跳号墓碑、参考文档章节跳号（顺号或改用语义标题）；旧文件的两个旧名在正文中不再作为链接出现。
- **G13 跨语种比对行为与自测用例**：`scripts/check-docs.mjs` 的 G13 在 `description` 为纯 ASCII 英文而 `README.md` 首段含 CJK 汉字时，不再拿中文首段直接比对——同级存在 `README.en.md` 且能取到首段则改校验其首段描述（行数仍只查 `README.md`），不存在或取不到首段则跳过字面比对并记 `skip`（提示可配 `descriptionSource: null`）；显式 `null` 仍跳过；英文 README（含带弯引号 / 破折号等非 ASCII 标点）与中文 description 等其他情况行为不变。`tests/dev-docs-standards/check-docs.selftest.mjs`（不随包发布）补充正向与负向用例：双语仓缺英文版时跳过且不误报、有英文版时一致则通过、英文首段不一致仍对 `README.en.md` 判告警、英文 README 不一致不误跳过、含非 ASCII 标点的英文 README 仍严格比对、跨语种时行数告警照报、非跨语种（中文 description + 中文首段）仍严格比对。

### Changed

- **`SKILL.md` 区分三种模式并升版至 1.4.1**：执行协议显式拆出「写 / 改单文档」（最小改动，只开对应一份细则，只改任务所及）、「体检 / 复盘（Audit）」（强制全局视野，打开 `audit-and-refactor.md` 跑完四步取证，不以门禁全绿作结论）、「体系重构（Refactor）」（先出前后结构对照与迁移清单，获确认后再删改），解除「只改任务所及」对全仓复盘的束缚；工作流路由中体检 / 复盘与体系重构合并指向 `audit-and-refactor.md`，布局 / 体量保留指向 `layout.md`，门禁保留指向 `gates.md`；`description` 补入全仓体检审计与体系重构用途；内核原则、分层表、内容归位表、交付前自检与单文件接入说明保留，全文压至 5.6 KB 内。
- **`readme.md` 增加读者视角与跨语种红线**：明确中文 `README.md` 严禁为凑 G13 在首段硬贴英文 `package.json` 的 `description`，跨语种仓由 `README.en.md` 对齐或设 `descriptionSource: null`，并写明 G13 现对英文 `description` + 中文首段自动改校英文版或跳过；首屏核心价值面向用户收益，不塞换行符 / BOM / 像素刻度等底层实现词，低频底层边界收进 `<details>` 折叠块或链回契约。
- **相对链接与指代同步**：`references/spec.md`、`references/reference.md`、`references/gates.md`、`references/layout.md` 中指向原两个旧文件的链接统一改为 `audit-and-refactor.md` 并更新章节指代；`gates.md` 的运行时机、已知边界与接入守则改指新文件，G13 行与 `descriptionSource` 配置行写明跨语种比对行为与边界。
- **`references/` 拍平为单层目录**：`docs/` 与 `workflow/` 子目录删除，11 份细则移至 `references/` 根；`SKILL.md` 与各细则的相对链接（互指改同目录、模板改 `../assets/`、SKILL.md 改 `../SKILL.md`）与行内路径指代同步重排，旧路径 grep 零命中。
- **开发期自测移出发布包**：`check-docs.selftest.mjs` 移至仓库根 `tests/dev-docs-standards/`，发布包 `scripts/` 只留运行时 `check-docs.mjs`，整包 275.8 KB → 约 179 KB（减重约 35%）；`--selftest` 优先探测 `../../../tests/dev-docs-standards/check-docs.selftest.mjs`、兼容同目录旧布局，两处皆无时提示并退出 1；`node tests/dev-docs-standards/check-docs.selftest.mjs` 与 `--selftest` 两种跑法等价（自测全绿）；根 `spec.md` 聚合目录补 `tests/`（存放不打包的技能自测脚本），`AGENTS.md` 门禁自测命令与 `gates.md` 自测说明同步。
- **`compatibility` 声明与文档瘦身**：`SKILL.md` frontmatter 按 agentskills.io 补 `compatibility: "Node.js 18+ (zero dependencies) for scripts/check-docs.mjs; git recommended."`，执行协议、CI 提示与交付前自检去叠句，压至 5.6 KB 内（原 6,138 字节）；`audit-and-refactor.md` 删除四节间换词复述与触发器 7 的 SKILL.md 自指条款，压至约 9.3 KB（原 15,582 字节），四步审计法、全部腐化信号与重构触发器、四步流水线与完成后验证信息量保留。
- **`readme.md` 补布局形态红线**：不把当下易变的 UI 布局形态（如「双栏工作区」「左侧侧栏」）写死进产品定位、章节标题与图注——布局交给截图展示，文字只写长期不变的产品承诺。

### Fixed

- **G13 双语仓跨语种误导**：英文 `description` 配中文 `README.md` 首段时不再逼中文首段硬贴英文描述或误报告警，改为校验同级 `README.en.md` 首段或跳过并记 `skip`；显式 `descriptionSource: null` 的跳过语义保持不变。

## [1.4.0] - 2026-12-26

### Added

- **文档体系重构协议与腐化信号增补**：新增 `references/workflow/refactor.md`，以五条量化重构触发器（契约总字节数超过核心业务源码的 30% 或同目录契约超过 8 份、压行绕门禁（平均行长 > 120 字节或多处 > 400 字符单行）、墓碑与编年史、大版本 `x.0.0` 或核心架构大重构节点、被旧自增编号锁死或多套文档门禁 / 规范副本并存）判定何时应主动提议重构（命中两条及以上），给出「清墓碑 → 删镜像 → 合并碎片 → 换语义锚点」四步流水线及完成后验证与回归清单；`SKILL.md` 任务路由挂入该协议，`references/workflow/doc-rot.md` 同步增补第 11 条「代码/测试镜像膨胀」（逐函数 `file-map`、逐条测试用例清单 → 删枚举，只留模块边界与测试命令）与第 12 条「压行变形绕门禁」（行数合规但单行超长、字节密度畸高 → 转 `refactor.md` 重构而非继续压缩）。
- **「机器真源优先（Machine-Readable Truth First）」原则**：在 `SKILL.md`「内核原则」与 `references/docs/spec.md`、`references/docs/reference.md` 补入，凡已有 TS 类型、JSON 基线、CSS Token、代码常量表或自动化测试守卫的事实，文档只写指针、设计意图与不变量，严禁手抄枚举、常量值表或用例清单；`reference.md` 仅保留外部参考特有部分（OpenAPI / JSON Schema / `.d.ts` / 外部基线只写指针、不变量与重跑验证命令，不手抄字段与错误码枚举），通用原则链回 `spec.md`。
- **G10 / G11 双重体量度量、反压行告警与 G4 松绑**：`LIMITS` 新增 UTF-8 字节默认上限（`AGENTS.md` 6 KB、契约 15 KB、规范 20 KB、参考 30 KB）与单行长度阈值 `maxLineLength` 400 字符，均可在 `.docs-standards.json` 的 `limits` 中覆盖；剥离围栏代码块、HTML 注释与纯 URL 后按 Unicode 码点逐行计长，超长单行记 `warn` 提示疑似压行绕门禁；`references/workflow/layout.md` 的唯一常量表扩为行数 / 字节 / 反压行三列并标明可覆盖键名，README 仍只受 G13 行数约束，不做字节与反压行检查；G4 不再强制 `## 条款`，改为校验范围说明（`## 范围` 或以「范围」开头的二级标题，或标题后、首个 `##` 前的非空导语）与验收 / 验证入口（`## 验收`、`## 验证` 等对应前缀的二级标题，或 `真源:` 头注指向可重跑命令 / 校验脚本 / 测试文件，词表见脚本 `ENUMS`），既有三节契约向后兼容，规范仍要求含「验收」的 `##`；`scripts/check-docs.selftest.mjs` 同步补充字节上限（含 `limits` 覆盖边界与非法值回退默认）、单行超长告警（围栏 / 纯 URL 不误报、可配置）与 G4 松绑正 / 反例（领域分节通过，缺范围说明、缺验收 / 验证入口各自判红，`真源:` 可执行验证通过，三节兼容）等用例。

### Changed

- **契约章节松绑与引用 / 反模式口径统一**：`references/docs/spec.md` 将「按领域分 `##` 章节」定为主推形态，契约只需范围说明（`## 范围` 或导语）与验收 / 验证入口（`## 验收`，或 `真源:` 指向可执行验证），既有三节契约仅保留向后兼容说明；跨文件引用默认改为标准 Markdown 相对链接，裸 `§x.y` / `附录 X.n` 降为可选，类型表与 `assets/spec.template.md` 同步为现代领域分节模板，示例锚点换成通用代码常量；同时写死两条反模式——禁止按版本 / 迭代追加 `附录 A/B/C`、`附录 A…Z`、`Round N`、`v1.x 新增条款` 等编年史章节，禁止用 `~~...~~` 删除线或「已废止 / 已由 X 取代」留墓碑，被取代的旧决策直接删除、历史归 `git log`。
- **门禁规则、接入守则与自测拆分瘦身**：`references/workflow/gates.md` 同步 G4 新判据与 G7 / G10 / G11 / G13 口径，并补充接入守则：禁止双轨文档门禁并存（接入时以本门禁替代业务仓旧自研文档脚本及其 hook / CI 调用）、禁止把 Skill 自身规范文档复制到业务仓 `docs/standards/`；`scripts/check-docs.mjs` 末尾约 1,240 行 `--selftest` 夹具与用例拆至同目录 `scripts/check-docs.selftest.mjs`，运行时只留门禁实现，`check-docs.mjs --selftest` 仍兼容并动态加载自测，业务仓接入 CI **只复制 `check-docs.mjs` 一个文件**到 `scripts/`，不复制自测文件（`check-docs.selftest.mjs` 仅留 Skill 源仓用于开发自测），`SKILL.md` 同步补入门禁脚本执行提示与接入守则指引。
- **规范文档去冗与口径对齐**：`SKILL.md`、`gates.md`、`spec.md`、`refactor.md` 删除同一规则的重复解释与版本增量式过程段落，每个核心规则只在一处真源展开、其余留指针；`references/docs/reference.md`、`readme.md`、`references/workflow/board-wip.md`、`memory.md`、`doc-rot.md` 同步对齐——README 篇幅改指 `layout.md` 默认 120 行并说明可由 `limits.readme` 覆盖，`board-wip.md` 三问蒸馏改指契约对应领域章节、`依据` 示例优先相对路径 / 语义锚点并把裸编号降为次选，`memory.md` 解耦路由表改「契约对应章节」，`doc-rot.md` 修正 `refactor.md` 的冗余 `../workflow/` 路径为同目录引用。

### Fixed

- **修复 `references/docs/spec.md` 的失效引用**：把指向 `SKILL.md`「七条铁律」第 7 条的断链改为指向现行「执行协议与优先级」，读者不再被引到不存在的章节。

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

[Unreleased]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.4.1...HEAD
[1.4.1]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.4.0...dev-docs-standards/v1.4.1
[1.4.0]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.3.1...dev-docs-standards/v1.4.0
[1.3.1]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.3.0...dev-docs-standards/v1.3.1
[1.3.0]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.5...dev-docs-standards/v1.3.0
[1.2.5]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.4...dev-docs-standards/v1.2.5
[1.2.4]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.3...dev-docs-standards/v1.2.4
[1.2.3]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.2...dev-docs-standards/v1.2.3
[1.2.2]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.1...dev-docs-standards/v1.2.2
[1.2.1]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.2.0...dev-docs-standards/v1.2.1
[1.2.0]: https://github.com/Ztqing4Agents/Skills/releases/tag/dev-docs-standards/v1.2.0
