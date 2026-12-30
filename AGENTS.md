# AGENTS

在这个仓库干活的 agent：开工前读 [docs/spec.md](docs/spec.md) 的条款，需要查平台或 git 的行为再看 [docs/reference.md](docs/reference.md)，然后动文件。

## 项目概览

- 这里是**多技能集合（Monorepo）**：`skills/<name>/` 为自包含 Agent Skills bundle，`changelogs/<name>.md` 为各技能独立变更日志，`brand/<name>.svg` 为各技能图标源文件（只保留 SVG；改图标后需在 SkillHub 网页端重新上传）。
- **产品内容与集合文档分离**：`skills/**` 是商品本身，已在 [.docs-standards.json](.docs-standards.json) 的 `exclude` 中排除，新增技能无需再改门禁配置，也不要给 bundle 内文档加集合级类型头注。
- **规则条文只有一份真源**：目录布局、bundle 形态、版本与发布写在 [docs/spec.md](docs/spec.md)；SkillHub、DSH、git 与 GitHub Actions 的外部行为写在 [docs/reference.md](docs/reference.md)。本文件只放开工要用的命令与操作纪律，不复述条文。

## 命令

| 要做的事 | 命令 |
|---|---|
| 把技能挂进 DSH（开发调试） | `ln -s "$(pwd)/skills/<name>" ~/.dsh/skills/<name>` |
| 跑文档门禁 | `node skills/dev-docs-standards/scripts/check-docs.mjs --root .` |
| 门禁自测 | `node tests/dev-docs-standards/check-docs.selftest.mjs` |
| 发布前本地预检 | `skillhub publish skills/<name> --dry-run` |
| 发布到 SkillHub | `skillhub publish skills/<name> --changelog "<这版改了什么>"` |
| 刷新发布视图 | `git subtree split -P skills/<name> -b skill/<name>`（路径迁移后首次要 `git update-ref` 再强推，见参考） |
| 发版打 tag | 只在主线打 `<name>/vX.Y.Z`，打在发版提交上；视图不另打裸 tag |
| 核对版本一致 | `diff <(grep -m1 '^version:' skills/<name>/SKILL.md \| sed 's/.*"\(.*\)"/\1/') <(grep -m1 '^## \[[0-9]' changelogs/<name>.md \| sed 's/## \[\([^]]*\)\].*/\1/')` |

## 硬约束（操作纪律）

1. **改完就跑门禁**：任何文档或技能改动，交付前跑一遍门禁命令，红了不放过——绕过一次就永久失效。
2. **新增技能按 [docs/spec.md](docs/spec.md) 条款 1 的三件套同批补齐**：清单、变更日志、图标缺一不算上线，补齐后再跑 `publish --dry-run`。
3. **不在 `skill/<name>` 分支上直接改**：那是 `git subtree split` 生成的只读发布视图，要改回 `main` 改、再重跑 split。
4. **清 tag、删分支、改远程 ref 一律交人执行**：本机 CC Safety Net 会拦 agent 的 `git tag -d` 与 `git push --delete`，别试图绕。
5. **看板只记状态，不记方案**：`BOARD.md` 放两张表、`wip/` 放单个任务的现场（完成即删）、`scratch/` 不入 git；结论进 `docs/spec.md` 条款或 commit message。

## 文档地图

| 文件 | 回答什么 |
|---|---|
| [README.md](README.md) | 对外：这是什么、怎么装、有哪些技能及各自变更日志入口 |
| [AGENTS.md](AGENTS.md) | 本文件：开工命令、操作纪律与文档地图 |
| [docs/spec.md](docs/spec.md) | 必须成立的事实：目录布局、bundle 形态、版本与发布规则 |
| [docs/reference.md](docs/reference.md) | 外部系统行为：SkillHub 平台、DSH 发现规则、git 发布视图、GitHub Actions 派发 |
| `changelogs/<name>.md` | 各技能独立的版本变更日志（如 [dev-docs-standards](changelogs/dev-docs-standards.md)） |
| `.agents/MEMORY.md` | agent 的长期记忆：跨会话复用的约定与踩坑，不记状态 |
| `.agents/work/BOARD.md` | 待办与已完成；挂起任务的现场在同目录的 `wip/` |
| [LICENSE](LICENSE) | MIT 协议全文；各 bundle 内的 `skills/<name>/LICENSE.md` 与它逐字一致 |
