# 门禁（G0、G1–G14）

14 道命名检查与 G0 环境判定；结构缺失、矛盾、越界判红，体量时效只告警。常量见 [layout.md](layout.md)。闸号稳定。

## 门禁清单（G0、G1–G14）

| 号 | 检查项 | 判据 | 失败级别 |
|---|---|---|---|
| G0 | 环境与不可判定 | 配置解析失败或文件读不到 → red；无 git 降级目录遍历 → skip（skip 不计入 red/warn） | 缺→红 / 无 git→skip |
| G1 | 文件白名单 | 仓库 `*.md`（含未跟踪，减 `exclude`）⊆ `whitelist`；缺失即红 | 红 |
| G2 | 头注完备 | 带 `类型:` 须含五键（类型/读者/真源/更新触发/规模上限），参考类加 `采集日期:`/`来源版本:`；豁免见下 | 红 |
| G3 | 头注取值 | `规模上限:` 等于对应类型档位（见 [layout.md](layout.md)） | 红 |
| G4 | 必填章节 | 契约按领域分 `##`，须有范围说明与验收/验证入口；规范须有含「验收」的 `##`，其余不强制；既有三节契约兼容，细节见下 | 红 |
| G5 | 参考类时效 | `采集日期:` 为 `YYYY-MM-DD`；超期告警 | 缺→红 / 超期→告警 |
| G6 | CHANGELOG 结构 | `changelogFiles` 命中的日志（默认 CHANGELOG.md、`changelogs/*.md`）：含 `## [Unreleased]`、合法版本标题与官方六类 `###` | 红 |
| G7 | 指路坐标存活 | 契约内 `§x.y`/`附录 X.n` 命中标题编号；`AGENTS.md 硬约束 N` 命中 `^N. **`。裸编号非首选，写出的须能命中 | 红 |
| G8 | 引用可达 | Markdown 相对链接、文档地图、正文 `docs/…`/`.agents/…` 文件存在（同目标去重），同仓锚点须命中标题 slug，细节见下 | 红 |
| G9 | 零行号 | 正文不得出现 `file.ext:123` 或「第 N 行」（剥代码块与行内代码后匹配） | 红 |
| G10 | AGENTS 体量 | `AGENTS.md` 行数或字节超档（见 [layout.md](layout.md) `agents`/`agentsBytes`），或有超长单行（反压行） | 告警 |
| G11 | 文档体量 | 带 `规模上限:` 的文档行数或字节超档（字节线按 `类型:` 取 [layout.md](layout.md)），或有超长单行（反压行） | 告警 |
| G12 | 工作现场一致性 | `<workDir>` 下看板、WIP 的表头、枚举、ID 唯一、依据坐标、commit 与双向绑定，细节见下 | 红（无目录或 `workDir: null` 跳过） |
| G13 | README 体量与描述 | 根 `README.md` 与 `README.<lang>.md` 均按 `limits.readme` 查行数（不查字节与反压行）；首段与 `descriptionSource` 不一致 | 告警 |
| G14 | 计数与承诺词 | 手写易变计数（`共 N 条`/`N 条<名词>`/`N 个文件`）；裸写 `后续版本`/`以后会`/`即将` 无看板 ID | 计数→告警 / 承诺词→红 |

长判据拆解（与上表同义，供阅读）：

- **G2 豁免**：README(.lang).md、AGENTS/CHANGELOG.md、`docs/releases/**`、`archive/` 不要求内部头注。
- **G4 范围说明**：`## 范围`，或标题后、首个 `##` 前的导语。
- **G4 验收入口**：`## 验收`/`## 验证` 前缀标题，或 `真源:` 可执行验证（词表见脚本 `ENUMS`）；规范须有含「验收」的 `##`，既有三节契约兼容。
- **G8 锚点**：同仓 `.md` 相对链接与同文件 `#heading` 须命中目标标题 slug（兼容 GitHub 严格连续连字符 slug，占位符与外部 URL 跳过）。
- **G12 判据**：`<workDir>` 下 BOARD.md/BOARD-archive.md/wip/ 的表头、枚举、ID 唯一、依据坐标（含 `文件.md#heading` 锚点）、commit 与双向绑定。
- **G13 跨语种**：英文纯 ASCII `description` + 含 CJK 汉字的 `README.md` 首段时，改校同级 `README.en.md` 首段；
  无该文件或取不到其首段则跳过字面比对并记 `skip`（可显式配 `descriptionSource: null`）。

## 脚本用法与配置

`check-docs.mjs` 零依赖（Node 18+）、ESM，运行时仅此文件。

**轻量/单人仓默认外部直跑**：`node <skill-dir>/scripts/check-docs.mjs --root .`，不复制脚本；
**多人/CI 强门禁仓**才复制到业务仓 `scripts/`，且**只复制 `check-docs.mjs`**、不放 selftest。

自测在源仓 `tests/dev-docs-standards/check-docs.selftest.mjs`，不随技能包发布。

```bash
node <skill-dir>/scripts/check-docs.mjs --root <repo>   # 检查仓库
node <skill-dir>/scripts/check-docs.mjs --json          # {red,warn,skip}
node <skill-dir>/scripts/check-docs.mjs --selftest      # 动态加载源仓自测（tests/）
node <skill-dir>/scripts/check-docs.mjs --help          # 用法与闸
node tests/dev-docs-standards/check-docs.selftest.mjs   # 源仓自测入口（等价）
```

输出契约：每行 `路径:行号 G<n> <red|warn> <原因>`（skip 为 `- G<n> skip <原因>`），末行 `docs-standards: N red, M warn, K skip`；有 red 则 exit 1，参数错 exit 2。

根目录 `.docs-standards.json`（字段全可选）：

```json
{
  "whitelist": ["README.md","AGENTS.md","CHANGELOG.md","spec.md","docs/**"],
  "exclude": [], "disabledGates": [], "agentFile": "AGENTS.md", "workDir": ".agents/work",
  "changelogFiles": ["CHANGELOG.md","changelogs/*.md"], "idPrefixes": ["U","M","V","D"],
  "limits": {}, "descriptionSource": "package.json"
}
```

| 字段 | 缺省 | 说明 |
|---|---|---|
| `whitelist` | 无 | 显式配置才判 G1，否则 skip；支持 `*`、`**`、`?` |
| `exclude` | `[]` | 命中路径不参与任何闸（隔离产品/依赖） |
| `disabledGates` | `[]` | 按闸关闭（如 `["G2","G3","G4"]`）记 skip，供渐进接入或过渡期关冲突闸 |
| `agentFile` | `AGENTS.md` | 入口名（如 `CLAUDE.md`、`GEMINI.md`），豁免 G2 并纳入 G10 |
| `changelogFiles` | `["CHANGELOG.md","changelogs/*.md"]` | 日志路径或 glob（可配 `packages/*/CHANGELOG.md`），豁免 G2、受 G6 校验；无 SemVer 发版设 `[]` 关 G6 |
| `workDir` | `.agents/work` | 看板/WIP 目录（可改 `.claude/work`）；`null` 关 G12，无本地看板时不必建空目录 |
| `idPrefixes` | `U/M/V/D` | 看板 ID 前缀词表（G12、G14） |
| `limits` | 脚本 `LIMITS` | 阈值覆盖；子键与默认值见 [layout.md](layout.md) 与下文 |
| `descriptionSource` | `package.json` | G13 取 description 的清单路径；`null` 关闭字面比对（保留所有 README 的行数校验），跨语种见 G13 |

- `disabledGates` 优先原则：能用 `changelogFiles: []`、`workDir: null`、`descriptionSource: null` 等一等形态字段关闭的检查，不要用 `disabledGates` 代替。
- `limits` 子键明细：行数 `agents`/`readme`/`boardTodo`/`boardTotal`/`boardDoneWindow`；字节 `agentsBytes`/`contractBytes`/`specBytes`/`referenceBytes`（AGENTS/契约/规范/参考）；反压行 `maxLineLength`（AGENTS.md 与带 `规模上限:` 文档）。

| 运行时机 | 建议范围 |
|---|---|
| pre-commit | G1 白名单、G9 零行号、G14 承诺词 |
| CI | 按仓库配置全量运行 |
| 发版/收尾前 | 按 [audit-and-refactor.md](audit-and-refactor.md) 做四步取证人工审计 |

## 关键实现口径与已知边界

### 扫描范围

`git ls-files` + 未跟踪 `*.md`，剔除 `exclude`、`.agents/**`、`<workDir>/**`、`.gitignore`；无 git 时目录遍历记 `G0 skip`。

### G8 去重与路径解析

- 按「链接 > 地图 > 正文路径」三趟扫描，同文件同目标只报一条；含 `<`、`{`、`*`、`…` 的占位跳过。
- 正文路径（`repoPathTokens`）校验 `docs/` 与 `.agents/` 下的所有非目录文件（不止 `.md`），目录交地图；
  第一趟链接剥离行内代码，第二、三趟保留反引号内容。
- 文件存在且为可读 `.md` 文件后，同仓 `.md` 相对链接与同文件 `#heading` 继续校验标题 slug：
  先 `decodeURIComponent`，去行内代码/加粗/链接语法、`.trim()`、转小写、保留 Unicode 字母数字/下划线/连字符/空格→`-`、去标点。
- 兼容 GitHub 严格连续连字符 slug 与压缩单连字符变体，同名标题 `-1`/`-2` 递增；外部 URL、非 `.md` 文件与目录跳过锚点校验。

### G12 与 G9/G14

- **G12 skip 边界**：仅 `<workDir>` 不存在（或为 null）才跳过；目录在而缺 BOARD.md 必判红。
  强校验分隔行与 `\|` 转义，滤非文件条目（防 `EISDIR`），并校验已完成表与归档区倒序、活跃区衔接、
  同 ID 重复 WIP；看板 `依据` 列的 `文件.md#heading` 同步校验标题锚点。
- **G9/G14 豁免**：先剥围栏代码块与行内代码；G14 另抹掉「第 N 条」与 `§x.y` 编号引用，并按 `idPrefixes` 词边界识别看板 ID。

### 已知边界

G7/G8 只证明坐标、文件与标题锚点存在，挡不住「代码改值而文档未更新」，也不校验 HTML `<a id>`
或非 GitHub 渲染器的 slug 差异——门禁 0 red 不等于无问题，靠 [audit-and-refactor.md](audit-and-refactor.md) 审计；
`*.template.md` 不豁免；G13 只约束 README 行数与描述，不做字节与反压行检查。

## 修改与协作纪律

- 改或新增闸须补 `--selftest` 负向破坏用例（不是恒绿），主脚本与自测同批改、同批提交；删文档、改白名单须经确认，失败不得用 `--no-verify` 绕过。

## 接入守则（业务仓）

- **禁止双轨并存**：接入即替代旧自研文档脚本及其 git hook/CI 步骤，旧脚本与调用点一并删停；
  两套并存判据打架（[audit-and-refactor.md](audit-and-refactor.md) 触发器 5）。过渡期用 `disabledGates` 关冲突闸。
- **禁止把 Skill 规范复制到业务仓 `docs/standards/`**：`references/` 与 `assets/` 是 Skill 说明与模板，
  非业务仓文档；复制多出过期副本，还被门禁查。业务仓只放自己的契约、参考与模板；规范查 Skill，模板新建。
- **接入留痕**：业务仓根的 `.docs-standards.json` 与 `scripts/check-docs.mjs` 成对维护（`scripts/` 不放 selftest）；升级后同步替换并重跑门禁。
