> 类型：契约
> 读者：在本仓库新增或修改技能的人与 agent
> 真源：本仓库目录结构、`.docs-standards.json`、各 bundle 的 `SKILL.md` frontmatter
> 更新触发：改集合目录布局、bundle 形态、软链方式、发布流程或门禁配置
> 规模上限：300

# Skills 集合契约

## 范围

管多技能集合级约定与 bundle 的外部形态：目录如何隔离、软链与安装怎么命名、bundle 允许出现什么、各技能如何独立维护变更日志与发版。

不管单个 bundle 内部写什么——那是技能自己的产品内容，位于 `skills/<name>/`。也不管外部平台与 git 的行为——那些写在 [reference.md](reference.md)。

## 条款

### 1 目录与软链

- 仓库根放每次开工都会用到的门面与入口：`README.md`、`AGENTS.md`、`LICENSE`、`.docs-standards.json`，以及 `changelogs/`、`brand/`、`skills/`、`.agents/`、`tests/`；`tests/` 存放不打包的技能自测脚本，不放单技能的 `CHANGELOG.md`。集合级契约与参考各一份，按 `docs/` 平铺（本文件与 [reference.md](reference.md)），由 `AGENTS.md` 文档地图登记。
- 所有技能统一放在 `skills/<name>/`，目录名 kebab-case，与该目录 `SKILL.md` 的 `name` 相同。
- 非打包附属资产按技能名隔离：`changelogs/<name>.md` 存变更日志、`brand/<name>.svg` 存图标。图标只保留 SVG 矢量源文件，不纳入 PNG 等导出产物。新增技能必须同批补齐这两处与根 `README.md` 的技能清单，缺一不算上线。
- 本地工作现场在 `.agents/work/`：`BOARD.md` 与 `wip/` 随分支入库、参与 review；草稿目录 `scratch/` 由 `.gitignore` 显式忽略，不入库。
- DSH 通过 `~/.dsh/skills/<name>` 发现技能，指向 `skills/<name>`（开发调试）或面板装的同名副本。扫描深度与安装形态见参考。

### 2 bundle 里允许出现什么

- 允许：`SKILL.md`、`references/`、`assets/`、`scripts/`、`LICENSE.md`。
- 禁止：`README.md`、`CHANGELOG.md`、`.git`、`.DS_Store`、无扩展名文件（SkillHub 打包只收带扩展名的文件，裸 `LICENSE` 会被 400 拒收）。
- 每个 bundle 一律自带一份 `LICENSE.md`，与仓库根的 `LICENSE` 内容一致。

### 3 `SKILL.md` 的 frontmatter

- 本地加载必需：`name`（kebab-case，等于目录名）、`description`（做什么 + 何时用，第三人称）。
- 发布到 SkillHub 还必需：`slug`、`displayName`、`version`（SemVer）、`license`；可选 `summary`、`author`、`homepage`、`tags`。
- 版本、作者、许可证只写在这里，仓库其它地方不重复。

### 4 版本与发布

- 各技能独立演进、版本只增：发布过的版本号不得重复或倒退。
- `slug` 全网唯一，发布后不再改动。
- 每个发布版本只在 `main` 上打一个 tag `<name>/vX.Y.Z`（打在发版提交上），同步更新对应 `changelogs/<name>.md`。
- 本仓库不写 Release Notes：一版的发布说明只进 `changelogs/<name>.md` 与 SkillHub 的版本 changelog，不另建归档目录，免得同一版说明两处各写一份。
- 本仓库不打裸 `vX.Y.Z`：Monorepo 里裸版本号是全局命名空间，第二个技能发同一版本即撞名。发布视图不单独打 tag——视图头本身即该版本的快照，版本真源是 bundle 的 `SKILL.md`；若某个视图真的拆成独立仓库，才在那个仓库里打 `vX.Y.Z`。
- 发布走 CLI：先 `skillhub publish skills/<name> --dry-run` 过本地预检，再带 `--changelog` 正式发布。
- `folio-design/v*` tag 推送触发 `.github/workflows/folio-sync-dispatch.yml`（亦支持 `workflow_dispatch` 传 `tag`）：按 `skills/folio-design/sync-targets.json` 的 `targets` 数组，用 `secrets.FOLIO_DISPATCH_TOKEN` 向每个 `owner/repo` 派发 `folio-sync` 事件（`client_payload.tag` 为版本号），任一失败即整体失败。

### 5 发布视图

- `skill/<name>` 分支由 `git subtree split -P skills/<name> -b skill/<name>` 生成，树根即技能内容，可直接推成独立仓库。
- 该分支**只读**：不在其上直接提交；要改回 `main` 改、再重跑 split。

## 与默认约定的偏离

文档规范默认建议 `docs/releases/` 归档，本仓库不启用，理由如下。

- **不启用 Release 归档目录**：本仓库的发布说明只有两个读者向落点——`changelogs/<name>.md` 与 SkillHub 页面，再加一份就是同一版本三处维护。

## 验收

| 条款 | 怎么验 |
|---|---|
| 1 目录与软链 | `ls -l ~/.dsh/skills/<name>` 指向 `skills/<name>` 或面板副本；`changelogs/<name>.md` 与 `brand/<name>.svg` 存在；`git ls-files .agents/work` 含 `BOARD.md` |
| 2 bundle 内容 | 仓库根跑 `node skills/dev-docs-standards/scripts/check-docs.mjs --root .`；核对 `skills/<name>/` 无禁止文件或无扩展名文件 |
| 3 frontmatter | `skillhub publish skills/<name> --dry-run` 通过 |
| 4 版本与发布 | `git tag --list '<name>/*'` 与 `changelogs/<name>.md` 版本一致；`git tag --list 'v*'` 为空 |
| 4 同步派发 | 核对 `.github/workflows/folio-sync-dispatch.yml` 的 `folio-design/v*` 触发器、`skills/folio-design/sync-targets.json` 与 `FOLIO_DISPATCH_TOKEN` 一致 |
| 5 发布视图 | `git subtree split -P skills/<name> -b skill/<name>` 后 `git ls-tree --name-only skill/<name>` 只列出技能内容 |
| 偏离约定 | 仓库根不存在 Release 归档目录 |
