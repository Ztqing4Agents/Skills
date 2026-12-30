## 发布与托管

- 本仓库的发布规则见 `docs/spec.md` 条款 4–5；SkillHub、DSH、git 的实际行为见 `docs/reference.md`，此处不复述，避免同一事实两处维护。
- 本机工具限制见「本机工具约束」一节。

## 当前状态

- 待办、挂起与已完成状态只在 `.agents/work/BOARD.md`，记忆里不复述。

## 用户偏好

- 开源文档（README / Release / CHANGELOG）追求精炼可扫读，拒绝复读与过度口语化；Release 采用分类式结构与底部两行链接（`**完整变更记录**` + `**详细变更日志**`）。
- 规范与门禁坚持「存量风格优先」和配置驱动（`agentFile` / `workDir` / `disabledGates`），不硬编码特定厂商文件名或强推非必要模块。
- 多技能仓库采用独立外置变更日志（`changelogs/<name>.md`，不进技能 bundle），根 `README.md` 保持集合级通用表述并以 SkillHub 安装为主路径。

## 本机工具约束

- CC Safety Net 拦 agent 的 `git tag -d`（规则 `git.tag-delete`）与 `git push origin --delete`（`git.push-delete`）：清 tag、删远程 ref 只能交给用户手动执行，不要换别的命令绕。
- 本机 ~/.gitignore_global 的 `MEMORY.md` 规则在 macOS 大小写不敏感匹配下会连小写 `memory.md` 一起忽略：新增或移动未跟踪的 memory.md 后 `git add` 会静默漏掉，必须 `git add -f`，提交前核对暂存集是否齐全（v1.4.1 结构收口时 references/memory.md 曾差点从 bundle 提交中丢失）。

## 项目约定

- 让 Gemini 重写 `skills/dev-docs-standards/scripts/check-docs.mjs` 时它按旧基底整文件覆盖，会连带把 `SKILL.md` 的 `version` 回退到上一版；每次合并它的产出后，要复查 frontmatter 版本与 `changelogs/dev-docs-standards.md` 最新版本标题是否一致。

## 门禁与工具

- 门禁 G8 按表格**每一格**抽取裸 `.md` token 并按仓库根路径校验，`AGENTS.md` 文档地图的说明列里提到其它目录下的文件名（如 bundle 里的许可证副本）要写成 `skills/<name>/LICENSE.md` 这类占位形态，否则会被判「路径不存在」。

## 发布流程
- folio-design 通过 origin/main 推送发布提交后，创建附注标签 folio-design/vX.Y.Z（消息 release(folio-design): vX.Y.Z）并推送该标签以触发 folio-sync-dispatch 工作流；用 git ls-remote 核对标签剥离引用指向同一发布提交。
- skillhub publish 成功后 `/api/v1/skills/<slug>` 的 latestVersion 与 versions/<v>/signature 索引会滞后约 10 分钟才翻新；期间用 `GET /api/v1/download?slug=<slug>&version=<v>` 已能拿到 ZIP 即可确认落库，不要据 latestVersion 未更新而重发。
