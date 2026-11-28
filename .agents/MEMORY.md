## 发布与托管

- 本仓库的发布规则见 `spec.md` 条款 4–5；SkillHub、DSH、git 的实际行为见 `reference.md`，此处不复述，避免同一事实两处维护。
- 本机工具限制见「本机工具约束」一节。

## 当前状态

- 待办与挂起任务在 `.agents/work/BOARD.md`，记忆里不再另记状态；1.3.0 与 1.3.1 的发布、tag 与视图收口都已进该表「已完成」。

## 用户偏好

- 开源文档（README / Release / CHANGELOG）追求精炼可扫读，拒绝复读与过度口语化；Release 采用分类式结构与底部两行链接（`**完整变更记录**` + `**详细变更日志**`）。
- 规范与门禁坚持「存量风格优先」和配置驱动（`agentFile` / `workDir` / `disabledGates`），不硬编码特定厂商文件名或强推非必要模块。
- 多技能仓库采用独立外置变更日志（`changelogs/<name>.md`，不进技能 bundle），根 `README.md` 保持集合级通用表述并以 SkillHub 安装为主路径。

## 本机工具约束

- CC Safety Net 拦 agent 的 `git tag -d`（规则 `git.tag-delete`）与 `git push origin --delete`（`git.push-delete`）：清 tag、删远程 ref 只能交给用户手动执行，不要换别的命令绕。

## 项目约定
- 让 Gemini 重写 `skills/dev-docs-standards/scripts/check-docs.mjs` 时它按旧基底整文件覆盖，会连带把 `SKILL.md` 的 `version` 回退到上一版；每次合并它的产出后，要复查 frontmatter 版本与 `changelogs/dev-docs-standards.md` 最新版本标题是否一致。