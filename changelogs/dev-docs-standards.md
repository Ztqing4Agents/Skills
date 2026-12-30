# Changelog · dev-docs-standards

本文件记录 `dev-docs-standards` 技能的所有重要变更。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本 2.0.0](https://semver.org/lang/zh-CN/)。

## [Unreleased]

## [1.5.0] - 2026-12-30

### Added

- **G8 同仓 Markdown 标题锚点校验**：对指向本仓 `.md` 的相对链接与同文件 `#heading` 链接，在文件存在后继续按 GitHub 通用 slug 规则校验标题命中（兼容严格连续连字符 slug），并同步覆盖 G12 看板 `依据` 列的 `#heading` 校验；占位符与外部 URL 跳过，未命中判红。
- **G13 多语言 README 行数上限**：根级 `README.<lang>.md` 与主 `README.md` 同按 `limits.readme` 检查行数（告警，不查字节与反压行），跨语种描述比对逻辑保持不变。
- **脚本破坏用例补齐**：`tests/dev-docs-standards/check-docs.selftest.mjs` 新增 9 组正/负向用例，覆盖配置解析判红、嵌套围栏与行内/跨行注释、行内代码豁免、SemVer 2.0.0 预发布与日历合法性、看板 ID 词边界、已完成表倒序、英文首句截断与同 ID 重复 WIP。
- **G0 配置解析失败判红**：`.docs-standards.json` 语法损坏或顶层非对象时直接记 `G0 red` 并返回非零退出码，消除「仅 G1 skip、exit 0」的漏判；无 git 降级仍记 `G0 skip`。

### Changed

- **门禁解析可靠性收口**：`maskFences` 按开围栏字符与长度匹配规范闭合行；`blankHtmlComments` 逐行剥离行内与跨行注释并保持 1:1 行号；G7 与 G8 第一趟剥离行内代码（地图与正文路径保留反引号内容）；G6 兼容 SemVer 2.0.0 预发布/构建标签并校验日历；G14 按 `idPrefixes` 词边界识别看板 ID；G12 补已完成表倒序与同 ID 重复 WIP 校验；G13 首句识别兼容英文句点且不误切词内小数点；`isEntrypoint` 异常兜底返回 `false`。
- **G4 可执行验证词表扩充**：`真源:` 认可 `go`、`cargo`、`make`、`just`、`python`、`python3`、`uv`、`bash`、`sh` 等主流工具链命令，保留既有命令。
- **入口与细则体系重构**：`SKILL.md` 压至 6 KB 内，按规模分层启用与 SemVer 发版节奏解耦，通过 `changelogFiles: []`、`workDir: null`、`descriptionSource: null` 等一等配置字段按需关闭检查；明确单份契约/参考支持「根平铺」或「`docs/` 平铺」二选一并在 `AGENTS.md` 文档地图登记，拉齐 `.agents/MEMORY.md` 入库与看板口径，声明规范面向中文工程文档（支持双语 README）。
- **参考与审计规则去重**：`reference.md` 改为外部探测示例并禁止 `grep` 本仓业务代码充当外部验证；`audit-and-refactor.md` 按真源分裂、镜像膨胀、历史残留、容器错位四个正交维度精简腐化信号，补入容器错位与代码注释影子文档；`gates.md`、`readme.md` 与四份模板同步对齐门禁口径与语义锚点示例。
- **Skill 文档狗粮自检收口**：去除脚本字节硬编码与重复行数常量，拆分高密度长行；`SKILL.md` Standard 档位与 SemVer 发版解耦；布局双形态、`disabledGates` 一等字段优先、配置存放位置、G0 与 G8/G6 门禁口径及带锚点自指全部对齐实现；`changelog.template.md` 填写提示改 HTML 注释。
- **审计与参考分界口径收口**：「代码撞文档」明确正向查代码/工作流/`git log` 漏项与待办未销项、反向查受管文档旧表述是否仍成立；「容器错位」与 `references/reference.md` 统一「改本仓代码/配置/工作流即可变归契约、外部平台或上游工具变更才变归参考」的判断标准。

## [1.4.1] - 2026-12-27

### Added

- **四步取证审计法与合并协议**：合并原 `doc-rot.md` 与 `refactor.md` 为 `references/audit-and-refactor.md`，固化「全局鸟瞰 → 代码撞文档 → 换位读 README → 量化体检表与分级方案」四步审计法，并补齐手抄 CSS/路由表/跳号墓碑、跨契约重叠与 85% 容量告急判据。
- **G13 双语 README 跨语种比对**：`scripts/check-docs.mjs` 在英文 `description` 遇中文 `README.md` 时，存在 `README.en.md` 则自动改校英文版首段，否则跳过字面比对（行数校验保留），并补充对应正反自测用例。
- **`compatibility` 环境声明**：`SKILL.md` frontmatter 按 `agentskills.io` 规范新增 Node.js 18+ 零依赖与 git 运行环境声明。

### Changed

- **`SKILL.md` 显式区分三种模式**：执行协议拆出「写/改单文档」「体检/复盘（Audit）」「体系重构（Refactor）」，解除局部修改约束对全仓复盘的束缚。
- **`references/` 拍平为单层目录**：移除 `docs/` 与 `workflow/` 子目录，11 份细则平铺于 `references/` 根并同步全部相对链接，符合 `agentskills.io` 单层引用规范。
- **开发期自测移出发布包**：`check-docs.selftest.mjs` 迁至仓库根 `tests/dev-docs-standards/`，发布包 `scripts/` 仅保留运行时 `check-docs.mjs`（较 `v1.4.0` 减重约 35%），`--selftest` 兼容新旧路径；同步更新根 `spec.md`、`AGENTS.md` 与 `references/gates.md`。
- **`readme.md` 补强读者视角红线**：明确禁止中文 README 首段硬贴英文描述、禁止将易变 UI 布局形态写死进产品定位与图注，底层边界建议折叠或链回契约。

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

[Unreleased]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.5.0...HEAD
[1.5.0]: https://github.com/Ztqing4Agents/Skills/compare/dev-docs-standards/v1.4.1...dev-docs-standards/v1.5.0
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
