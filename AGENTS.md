# AGENTS

在这个仓库干活的 agent：开工前读 [spec.md](spec.md) 的硬规则，再动文件。

## 项目概览

- 这里是**多技能集合（Monorepo）**：`skills/<name>/` 为自包含 Agent Skills bundle，`changelogs/<name>.md` 为各技能独立变更日志，`brand/<name>/` 为各技能图标资产（改图标后需在 SkillHub 网页端重新上传）。
- **产品内容与集合文档分离**：`skills/**` 是商品本身，已在 [.docs-standards.json](.docs-standards.json) 的 `exclude` 中排除，新增技能无需再改门禁配置，也不要给 bundle 内文档加集合级类型头注。

## 命令

| 要做的事 | 命令 |
|---|---|
| 把技能挂进 DSH | `ln -s ~/Documents/Agents/Skills/skills/<name> ~/.dsh/skills/<name>` |
| 跑文档门禁 | `node skills/dev-docs-standards/scripts/check-docs.mjs --root .` |
| 门禁自测 | `node skills/dev-docs-standards/scripts/check-docs.mjs --selftest` |
| 发布前本地预检 | `skillhub publish skills/<name> --dry-run` |
| 发布到 SkillHub | `skillhub publish skills/<name> --changelog "<这版改了什么>"` |
| 刷新发布视图 | `git subtree split -P skills/<name> -b skill/<name>` |
| 发版打 tag | 只在主线打 `<name>/vX.Y.Z`（打在发版提交上；视图不另打裸 tag） |

## 硬约束

1. **bundle 里只放技能内容**：`skills/<name>/` 下不放 `README.md`、`CHANGELOG.md`、`.git`、`.DS_Store`——集合级 README 在仓库根，各技能变更日志在 `changelogs/<name>.md`。
2. **bundle 里不放无扩展名文件**：SkillHub 打包直接 400（`LICENSE` 因此改名为 `LICENSE.md`）。
3. **`slug` 全网唯一且不随版本变，`version` 只增**：改 slug 等于发新技能；版本倒退会被平台拒。
4. **新增技能必须同批补齐三处**：[README.md](README.md) 的技能清单、`changelogs/<name>.md` 变更日志、`brand/<name>/` 图标目录。
5. **不在 `skill/<name>` 分支上直接改**：那是 `git subtree split` 生成的只读发布视图，要改回 `main` 改、再重跑 split。

## 文档地图

| 文件 | 回答什么 |
|---|---|
| [README.md](README.md) | 对外：这是什么、怎么装、有哪些技能及各自变更日志入口 |
| [AGENTS.md](AGENTS.md) | 集合级维护指南：命令、硬约束与文档地图 |
| [spec.md](spec.md) | 必须成立的事实：多技能目录布局、bundle 形态、版本与发布规则 |
| `changelogs/<name>.md` | 各技能独立的版本变更日志（如 [dev-docs-standards](changelogs/dev-docs-standards.md)） |
