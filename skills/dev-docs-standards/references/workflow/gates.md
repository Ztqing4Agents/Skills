# 门禁（G1–G14）

14 道自动化文档检查的判据、配置与脚本用法。目录与体量常量（行数 + 字节双重度量、反压行阈值）见 [layout.md](layout.md)。

## 门禁清单（G1–G14）

闸号稳定，报错输出与看板依据均引用此编号，不得重排。

| 号 | 检查项 | 判据 | 失败级别 |
|---|---|---|---|
| G1 | 文件白名单 | 仓库 `*.md`（含未跟踪，减去 `exclude`）⊆ `whitelist`；具体文件缺失即红 | 红 |
| G2 | 头注完备 | 带 `类型:` 的文件须含五键（`类型 / 读者 / 真源 / 更新触发 / 规模上限`），参考类加 `采集日期 / 来源版本`；`README.md` / `README.<lang>.md` / `AGENTS.md` / `CHANGELOG.md`、`docs/releases/**`、`archive/` 豁免 | 红 |
| G3 | 头注取值 | `规模上限:` 等于对应类型档位（见 [layout.md](layout.md)） | 红 |
| G4 | 必填章节 | 契约：`##` 可按领域自由划分，须有范围说明（`## 范围` 或 `#` 标题后的导语）与验收 / 验证入口（`## 验收`，或 `真源:` 头注指向可执行验证）；规范：含「验收」的 `##`；其余不强制。既有三节契约（`## 范围` + `## 条款` + `## 验收`）兼容 | 红 |
| G5 | 参考类时效 | `采集日期:` 须为 `YYYY-MM-DD`；超期告警 | 缺→红 / 超期→告警 |
| G6 | CHANGELOG 结构 | 覆盖 `changelogFiles` 命中的全部变更日志（默认 `CHANGELOG.md` 与 `changelogs/*.md`）：含 `## [Unreleased]`、合法版本标题与官方六类 `###` | 红 |
| G7 | 指路坐标存活 | 契约内 `§x.y` / `附录 X.n` 能命中标题编号；`AGENTS.md 硬约束 N` 命中 `^N. **`。裸编号已不是默认首选（跨文件引用默认用相对链接，由 G8 校验），但仍写的必须能命中 | 红 |
| G8 | 引用可达 | md 相对链接、`AGENTS.md` 文档地图路径、正文 `docs/…` / `.agents/…` 文件均存在（同目标去重） | 红 |
| G9 | 零行号 | 禁止正文出现 `file.ext:123` 或「第 N 行」（剥离代码块与行内代码后匹配） | 红 |
| G10 | AGENTS 体量 | `AGENTS.md` 行数或字节超档（阈值见 [layout.md](layout.md) 常量表的 `agents` / `agentsBytes`），或出现超长单行（反压行） | 告警 |
| G11 | 文档体量 | 带 `规模上限:` 头注的文档行数或字节超声明档位（字节线按 `类型:` 取 [layout.md](layout.md) 常量表对应项），或出现超长单行（反压行） | 告警 |
| G12 | 工作现场一致性 | `<workDir>` 下 `BOARD.md` / `BOARD-archive.md` / `wip/` 表头、枚举、ID 唯一、依据坐标、commit 存在性与双向绑定 | 红（目录不存在或 `workDir: null` 则跳过） |
| G13 | README 体量与描述 | 超体量线（行数）；首段简介（自动跳过顶部导航栏与徽标行）与 `descriptionSource` 不一致。不做字节上限与反压行检查 | 告警 |
| G14 | 计数与承诺词 | 手写易变计数（`共 N 条` / `N 条<名词>` / `N 个文件`）；裸写 `后续版本` / `以后会` / `即将` 未带看板 ID | 计数→告警 / 承诺词→红 |

**判红 vs 告警**：结构缺失、矛盾、越界判红（有唯一正确答案）；体量与时效只告警（防止为压行数而删掉关键边缘条件）。

**双重体量度量与反压行**：G10 / G11 对同一份文档同时看行数与 UTF-8 字节数，任一越线都记告警。
`AGENTS.md` 与带 `规模上限:` 头注的文档，单行长度另受反压行上限约束（`maxLineLength`，数值见 [layout.md](layout.md) 常量表），超长单行同样告警。
只靠压行让行数合规、单行却超长或字节畸高，并不能让门禁变绿——这类告警指向 [refactor.md](refactor.md) 的重构，而不是继续压缩。

## 脚本用法与配置

`scripts/check-docs.mjs` 零依赖（Node 18+ 内置模块）、ESM；门禁实现与自测已拆成两个文件——`check-docs.mjs` 只留常量、解析、各闸、报告与 CLI，自测用例与夹具在 `check-docs.selftest.mjs`。
临时检查可直接指向本 Skill 目录运行；纳入 CI 时把两个脚本一起复制到项目 `scripts/` 并保持同目录，`--selftest` 才能找到用例：

```bash
node <skill-dir>/scripts/check-docs.mjs --root <repo>   # 检查指定仓库
node <skill-dir>/scripts/check-docs.mjs --json          # 输出 {red, warn, skip}
node <skill-dir>/scripts/check-docs.mjs --selftest      # 运行自测（临时夹具），仍兼容
node <skill-dir>/scripts/check-docs.selftest.mjs        # 直接运行自测文件（等价入口）
node <skill-dir>/scripts/check-docs.mjs --help          # 用法与闸清单
```

`check-docs.mjs` 瘦身的边界：自测代码与夹具不进入日常执行路径，主脚本只按需加载自测模块；门禁判据、闸号与报错格式不变。
改门禁时主脚本与自测文件同批改、同批提交，两者缺一都算门禁未完成。

自测新增的覆盖：

- 字节上限：`agentsBytes` / `contractBytes` / `specBytes` / `referenceBytes` 越线告警，`limits` 覆盖生效；
- 单行超长：`maxLineLength` 反压行告警（剥围栏与纯 URL 后按码点计）；
- G4 松绑的正反例：按领域分节通过、缺范围说明判红、缺验收 / 验证入口判红、`真源:` 指向可执行验证通过、既有三节兼容。

条目名与覆盖以 `scripts/check-docs.selftest.mjs` 的用例为准，此处只列覆盖面；用例增删时同步这段说明。

自测同时覆盖两类用例：会让坏文档判红 / 告警的负向用例（证明闸不是恒绿），以及合规文档判绿的正向用例（按领域分节的契约、覆盖后的阈值、既有三节契约兼容等）。

输出契约：每行 `路径:行号 G<n> <red|warn> <原因>`（`skip` 为 `- G<n> skip <原因>`），末行 `docs-standards: N red, M warn, K skip`；有 `red` 则 `exit 1`，参数错 `exit 2`。

仓库根 `.docs-standards.json`（字段全可选）：

```json
{
  "whitelist": ["README.md", "AGENTS.md", "CHANGELOG.md", "spec.md", "docs/**"],
  "exclude": [],
  "disabledGates": [],
  "agentFile": "AGENTS.md",
  "workDir": ".agents/work",
  "changelogFiles": ["CHANGELOG.md", "changelogs/*.md"],
  "idPrefixes": ["U", "M", "V", "D"],
  "limits": {},
  "descriptionSource": "package.json"
}
```

| 字段 | 缺省 | 说明 |
|---|---|---|
| `whitelist` | 无 | 显式配置后才判 G1；缺省时 G1 记 `skip`。支持 `*`、`**`、`?` |
| `exclude` | `[]` | 命中路径不参与任何闸（适合隔离产品内容或 vendored 文档） |
| `disabledGates` | `[]` | 按闸关闭指定检查（如 `["G2", "G3", "G4"]`），被关闭的闸记 `skip`，便于存量项目渐进接入 |
| `agentFile` | `AGENTS.md` | Agent 入口文件名（如 `CLAUDE.md`、`GEMINI.md` 等），自动豁免 G2 头注并纳入 G10 体量检查 |
| `changelogFiles` | `["CHANGELOG.md", "changelogs/*.md"]` | 变更日志路径或 glob（如 Monorepo 可配 `packages/*/CHANGELOG.md`），自动豁免 G2 并由 G6 校验 |
| `workDir` | `.agents/work` | 本地看板与 WIP 目录（可改为 `.claude/work` / `.cursor/work`）；设为 `null` 关闭 G12 |
| `idPrefixes` | `U/M/V/D` | 看板 ID 前缀词表（G12） |
| `limits` | 脚本 `LIMITS` | 阈值覆盖（可只写要改的键）。行数：`agents` / `readme` / `boardTodo` / `boardTotal` / `boardDoneWindow`；字节：`agentsBytes`（`AGENTS.md`）/ `contractBytes`（契约）/ `specBytes`（规范）/ `referenceBytes`（参考）；单行反压行：`maxLineLength`（`AGENTS.md` 与带 `规模上限:` 的文档）。各项默认值见 [layout.md](layout.md) 常量表 |
| `descriptionSource` | `package.json` | G13 取 `description` 的清单路径；设为 `null` 关闭跨语种描述比对 |

| 运行时机 | 建议范围 |
|---|---|
| pre-commit | G1 白名单、G9 零行号、G14 承诺词 |
| CI | 按仓库配置全量运行 |
| 发版 / 收尾前 | 结合 [doc-rot.md](doc-rot.md) 做人工内容审计 |

## 关键实现口径与已知边界

- **扫描范围**：`git ls-files` + 未跟踪 `*.md`，剔除 `exclude`、`.agents/**`、`<workDir>/**` 与 `.gitignore`；无 git 环境降级为目录遍历并记 `G0 skip`。
- **G8 去重与解析**：按「链接 > 文档地图 > 正文路径」三趟扫描，同文件同目标只报一条；含 `<`、`{`、`*`、`…` 的占位示例跳过；正文路径仅校 `.md` 文件，目录交由文档地图校。
- **G12 skip 边界与防静默洞**：仅当 `<workDir>` 整个不存在（或配置为 `null`）才 skip；目录存在而 `BOARD.md` 缺失必判红。解析器强制校验表格分隔行、支持 `\|` 转义、过滤非文件条目（防 `.md` 目录抛 `EISDIR`），并校验归档区时间倒序与活跃区衔接。
- **G9 / G14 豁免**：先剥围栏代码块与行内代码，G14 额外抹掉 `第 N 条` / `§x.y` 编号引用。
- **已知边界**：G7/G8 只能证明坐标与文件存在，挡不住「代码改值而文档未更新」（靠 [doc-rot.md](doc-rot.md) 与 review）；`*.template.md` 不豁免，勿直接留在业务仓。
- **G4 松绑口径**：契约的 `##` 不再限定为三节，领域章节（如 `## 存储模型`、`## 失效与重试`）同样合法。
  只校验两个锚点：
  - 范围说明：以「范围」开头的二级标题（`## 范围` 等），或 `#` 标题之后、首个 `##` 之前的非空导语；
  - 验收 / 验证入口：以「验收」或「验证」开头的二级标题，或 `真源:` 头注指向可执行验证——以可重跑命令开头，或给出可识别的校验脚本文件名（命令名与脚本关键词的词表在 `scripts/check-docs.mjs` 的 `ENUMS`，此处不复述）。
  三节齐全的旧契约继续判绿，不要求迁移。
- **反压行与字节上限的度量口径**：字节按 UTF-8 统计整份文件；单行长度按 Unicode 码点计，先剥掉围栏代码块、HTML 注释与纯 URL 行再量。
  告警只落在 G10（`AGENTS.md`）与 G11（带 `规模上限:` 的文档）；G13 只管 README 行数与描述比对，不做字节与反压行检查。
  它盯的是长表格行与长段落这类压行痕迹。

## 门禁修改与协作纪律

- 每新增或改动一道闸，必须补充对应的 `--selftest` 负向破坏用例（证明它会红，不是恒绿）。
- **删除文档、变更白名单须经人确认**；失败时不得通过 `--no-verify` 或注释检查绕过。

## 接入守则（给要接入的业务仓）

- **禁止双轨文档门禁并存**：接入本门禁时应替代项目旧的自研文档脚本（如自写的 README 校验、docs lint）及其 git hook / CI 步骤，旧脚本连同调用点一起删除或停用。
  两套门禁同时存在会给出互相打架的判据，也会让文档为同时取悦两边而变形（见 [refactor.md](refactor.md) 触发器 5）。
  过渡期可先用 `disabledGates` 按闸关闭本门禁中与存量冲突的检查，而不是保留旧脚本并行。
- **禁止把 Skill 自身的规范文档复制到业务仓 `docs/standards/`**：`references/` 与 `assets/` 是 Skill 的说明与模板，不是业务仓的文档。
  复制进去会多出一份会过期的规范副本，还会被门禁当业务文档检查。
  业务仓只放自己的契约、参考与必要模板；需要查规范时通过 Skill 加载，需要模板时按模板新建自己的文档，不整份搬运。
- **接入了什么要留痕**：项目 `scripts/` 里只放真正执行的 `check-docs.mjs` 与 `check-docs.selftest.mjs`（以及 `.docs-standards.json`）；升级 Skill 后同步替换脚本，再跑一次 `--selftest` 与全量门禁。
