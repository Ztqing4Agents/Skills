# Skills 集合契约

> 类型：契约
> 读者：在本仓库新增或修改技能的人与 agent
> 真源：本仓库目录结构、`.docs-standards.json`、各 bundle 的 `SKILL.md` frontmatter
> 更新触发：改集合目录布局、bundle 形态、软链方式、发布流程或门禁配置
> 规模上限：300

## 范围

管多技能集合级约定与 bundle 的外部形态：目录如何隔离、软链怎么命名、bundle 允许出现什么、各技能如何独立维护变更日志与发版。

不管单个 bundle 内部写什么——那是技能自己的产品内容，位于 `skills/<name>/`。

## 条款

### 1 目录与软链

- 仓库根只放集合级文档（`README.md`、`AGENTS.md`、`spec.md`、`LICENSE`、`.docs-standards.json`），不放单技能的 `CHANGELOG.md`。
- 所有技能统一放在 `skills/<name>/`，目录名 kebab-case，与该目录 `SKILL.md` 的 `name` 相同。
- 非打包附属资产按技能名隔离：`changelogs/<name>.md` 存放各技能独立变更日志，`brand/<name>/` 存放图标资产，按需在 `releases/<name>/vX.Y.Z.md` 归档 Release 正文。
- DSH 通过软链发现技能：`~/.dsh/skills/<name>` → `~/Documents/Agents/Skills/skills/<name>`。扫描深度 1，只认 `<root>/<name>/SKILL.md`。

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
- 本仓库不打裸 `vX.Y.Z`：Monorepo 里裸版本号是全局命名空间，第二个技能发同一版本即撞名。发布视图不单独打 tag——视图头本身即该版本的快照，版本真源是 bundle 的 `SKILL.md`；若某个视图真的拆成独立仓库，才在那个仓库里打 `vX.Y.Z`。
- 发布走 CLI：先 `skillhub publish skills/<name> --dry-run` 过本地预检，再带 `--changelog` 正式发布。

### 5 发布视图

- `skill/<name>` 分支由 `git subtree split -P skills/<name> -b skill/<name>` 生成，树根即技能内容，可直接推成独立仓库。
- 该分支**只读**：不在其上直接提交；要改回 `main` 改、再重跑 split。

## 验收

| 条款 | 怎么验 |
|---|---|
| 1 目录与软链 | `ls -l ~/.dsh/skills/<name>` 指向 `skills/<name>`；`changelogs/<name>.md` 与 `brand/<name>/` 存在 |
| 2 bundle 内容 | 仓库根跑 `node skills/dev-docs-standards/scripts/check-docs.mjs --root .`；核对 `skills/<name>/` 无禁止文件或无扩展名文件 |
| 3 frontmatter | `skillhub publish skills/<name> --dry-run` 通过 |
| 4 版本与发布 | `git tag --list '<name>/*'` 与 `changelogs/<name>.md` 版本一致；`git tag --list 'v*'` 为空 |
| 5 发布视图 | `git subtree split -P skills/<name> -b skill/<name>` 后 `git ls-tree --name-only skill/<name>` 只列出技能内容 |
