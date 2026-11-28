# 门禁（G1–G14）

14 道自动化文档检查的判据、配置与脚本用法。目录与体量常量见 [layout.md](layout.md)。

## 门禁清单（G1–G14）

闸号稳定，报错输出与看板依据均引用此编号，不得重排。

| 号 | 检查项 | 判据 | 失败级别 |
|---|---|---|---|
| G1 | 文件白名单 | 仓库 `*.md`（含未跟踪，减去 `exclude`）⊆ `whitelist`；具体文件缺失即红 | 红 |
| G2 | 头注完备 | 带 `类型:` 的文件须含五键（`类型 / 读者 / 真源 / 更新触发 / 规模上限`），参考类加 `采集日期 / 来源版本`；`README.md` / `README.<lang>.md` / `AGENTS.md` / `CHANGELOG.md`、`docs/releases/**`、`archive/` 豁免 | 红 |
| G3 | 头注取值 | `规模上限:` 等于对应类型档位（见 [layout.md](layout.md)） | 红 |
| G4 | 必填章节 | 契约→`## 范围` / `## 条款` / `## 验收`；规范→含「验收」的 `##`；其余不强制 | 红 |
| G5 | 参考类时效 | `采集日期:` 须为 `YYYY-MM-DD`；超期告警 | 缺→红 / 超期→告警 |
| G6 | CHANGELOG 结构 | 覆盖 `changelogFiles` 命中的全部变更日志（默认 `CHANGELOG.md` 与 `changelogs/*.md`）：含 `## [Unreleased]`、合法版本标题与官方六类 `###` | 红 |
| G7 | 指路坐标存活 | 契约内 `§x.y` / `附录 X.n` 能命中标题编号；`AGENTS.md 硬约束 N` 命中 `^N. **` | 红 |
| G8 | 引用可达 | md 相对链接、`AGENTS.md` 文档地图路径、正文 `docs/…` / `.agents/…` 文件均存在（同目标去重） | 红 |
| G9 | 零行号 | 禁止正文出现 `file.ext:123` 或「第 N 行」（剥离代码块与行内代码后匹配） | 红 |
| G10 | AGENTS 体量 | 超 `AGENTS.md` 档位 | 告警 |
| G11 | 文档体量 | 超头注声明档位 | 告警 |
| G12 | 工作现场一致性 | `<workDir>` 下 `BOARD.md` / `BOARD-archive.md` / `wip/` 表头、枚举、ID 唯一、依据坐标、commit 存在性与双向绑定 | 红（目录不存在或 `workDir: null` 则跳过） |
| G13 | README 体量与描述 | 超体量线；首段简介（自动跳过顶部导航栏与徽标行）与 `descriptionSource` 不一致 | 告警 |
| G14 | 计数与承诺词 | 手写易变计数（`共 N 条` / `N 条<名词>` / `N 个文件`）；裸写 `后续版本` / `以后会` / `即将` 未带看板 ID | 计数→告警 / 承诺词→红 |

**判红 vs 告警**：结构缺失、矛盾、越界判红（有唯一正确答案）；体量与时效只告警（防止为压行数而删掉关键边缘条件）。

## 脚本用法与配置

`scripts/check-docs.mjs` 零依赖（Node 18+ 内置模块）、ESM 单文件；临时检查可直接指向本 Skill 目录运行，纳入 CI 时再复制到项目 `scripts/`：

```bash
node <skill-dir>/scripts/check-docs.mjs --root <repo>   # 检查指定仓库
node <skill-dir>/scripts/check-docs.mjs --json          # 输出 {red, warn, skip}
node <skill-dir>/scripts/check-docs.mjs --selftest      # 运行内置自测（临时夹具）
node <skill-dir>/scripts/check-docs.mjs --help          # 用法与闸清单
```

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
| `limits` | 脚本 `LIMITS` | 行数阈值覆盖（`agents` / `readme` / `boardTodo` / `boardTotal` / `boardDoneWindow`） |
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

## 门禁修改与协作纪律

- 每新增或改动一道闸，必须补充对应的 `--selftest` 负向破坏用例（证明它会红，不是恒绿）。
- **删除文档、变更白名单须经人确认**；失败时不得通过 `--no-verify` 或注释检查绕过。
