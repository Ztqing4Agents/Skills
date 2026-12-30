> 类型：参考
> 读者：改发版流程、排查平台返回异常、换机器重装技能时读
> 真源：SkillHub 社区平台、DSH 桌面端、git 自带行为
> 更新触发：SkillHub 改接口或版本语义、DSH 改技能发现规则、git 改 subtree 行为
> 规模上限：600
> 采集日期：2026-11-28
> 来源版本：SkillHub API v1（发布 1.3.0 时实测）、DSH 0.2.3-alpha.2、GitHub Actions（folio-sync-dispatch.yml）

# 外部系统行为

本文件只记「别人手里的事实」：接口长什么样、平台怎么算版本、git 对同一命令的反应。我们自己的约定见 [spec.md](spec.md)。

## SkillHub 平台

| 项 | 值 | 验证方式 |
|---|---|---|
| 本仓库的对外主页 | `https://skillhub.cn/skills/indiv-ztqing/dev-docs-standards`（slug `dev-docs-standards`，skillId `317433`） | `skillhub search dev-docs-standards --json` |
| 发布接口 | `POST /api/v1/community/skills/publish`，multipart：`payload` 为 JSON 元数据，`files` 的每个 part 用文件名携带包内相对路径 | `grep -n 'community/skills/publish' ~/.skillhub/skills_store_cli.py` |
| 版本号覆盖 | `publish --version X.Y.Z` 优先于 `SKILL.md` 里的 `version`，且不改写包内文件——平台版本记录与包内 `SKILL.md` 可以不一致（1.2.5 即如此） | `skillhub publish --help` 看 `--version` 说明 |
| 详情接口 | `GET /api/v1/skills/<slug>`，`latestVersion.version` 是当前对外版本 | `curl -s https://api.skillhub.cn/api/v1/skills/dev-docs-standards` |
| 版本列表 | `GET /api/v1/skills/<slug>/versions`，新版本排首位；未过审或未生效的版本不出现在列表里 | 同上地址追加 `/versions` |
| 内容签名 | `GET /api/v1/open/skills/<slug>/versions/<v>/signature`，返回 `content_hash`、`file_count`、`issued_at` | `curl -s https://api.skillhub.cn/api/v1/open/skills/dev-docs-standards/versions/1.3.0/signature` |
| 下载 | `GET /api/v1/download?slug=&namespace=&version=`，302 跳到对象存储；不带 `version` 取最新 | `curl -sIL 'https://api.skillhub.cn/api/v1/download?slug=dev-docs-standards'` |
| 生效延迟 | 发布返回成功后，`latest` 指针与搜索索引要等几分钟到十几分钟才切换（实测 1.3.0 约 6 分钟、1.3.1 约 10 分钟）；其间按版本号下载可能已能取到包，但签名接口仍报 `version not found`、版本列表也不含它 | 发布后轮询详情接口的 `latestVersion.version` |
| 包内元数据 | 平台在打包/安装时注入 `_meta.json`，它不计入签名的 `file_count`（签名只覆盖技能内容文件） | 解开下载包，对比文件数与 `file_count` |

## DSH 技能发现与安装

| 项 | 值 | 验证方式 |
|---|---|---|
| 发现规则 | 扫描深度为 1，只认 `<root>/<name>/SKILL.md`，`<root>` 默认 `~/.dsh/skills` | `ls -l ~/.dsh/skills` |
| 已装形态 | 技能面板与 `skillhub install` 装的是实体副本（不是指向仓库的软链），副本内多一份 `_meta.json`（`source` / `ownerId` / `slug` / `version` / `installedAt`） | `cat ~/.dsh/skills/dev-docs-standards/_meta.json` |
| 升级路径 | 面板原地更新或重装；改仓库里的 `skills/<name>/` 不会影响已装副本 | 比对 `_meta.json` 的 `version` 与仓库 `SKILL.md` |
| 装载时机 | 技能在会话开始时编入目录，改完文件要新开会话才读到新内容 | 新会话里看技能描述是否已变 |

## git 发布视图

| 项 | 值 | 验证方式 |
|---|---|---|
| 视图生成 | `git subtree split -P <path> -b <branch>` 把该路径的历史重放到独立分支，分支树根即技能内容 | `git ls-tree --name-only skill/dev-docs-standards` |
| 更新既有分支的条件 | 新算出的提交必须是该分支头的后代，否则报 `not an ancestor` 并拒绝更新 | `git merge-base skill/dev-docs-standards main`（无输出即无共同祖先） |
| 路径迁移之后 | 前缀变了等于换了历史树，split 产出的提交没有共同祖先，需 `git update-ref` 指过去再 `--force-with-lease` 强推一次，此后恢复快进 | `git rev-list --max-parents=0 skill/dev-docs-standards` |
| 旧视图残留 | 旧分支提交失去引用后会被回收，其内容仍可从主线里该路径的历史取回 | `git log --oneline -- dev-docs-standards` |

## GitHub Actions 同步派发

| 项 | 值 | 验证方式 |
|---|---|---|
| 触发条件 | 推送 `folio-design/v*` tag 时运行；也支持 `workflow_dispatch` 手工传入 `tag` | 读 `.github/workflows/folio-sync-dispatch.yml` |
| 目标清单 | `skills/folio-design/sync-targets.json` 的 `targets` 数组，逐项为 `owner/repo` 字符串 | 同目录 `jq -r '.targets[]' skills/folio-design/sync-targets.json` |
| 凭据 | `secrets.FOLIO_DISPATCH_TOKEN`，缺失即失败退出 | 仓库 Settings → Secrets and variables → Actions |
| 派发动作 | 对每个目标仓 `POST /repos/<owner>/<repo>/dispatches`，事件类型 `folio-sync`，`client_payload.tag` 为对应版本号；任一目标失败则整体退出非零 | 同工作流脚本 |
