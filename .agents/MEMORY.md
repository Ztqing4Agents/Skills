## 发布与托管

- Skills 仓库远程为 `github.com/Ztqing4Agents/Skills`（public，默认分支 `main`）；单技能发布视图在 `skill/<name>` 分支，由 `git subtree split -P skills/<name> -b skill/<name>` 幂等生成，发版时在 `main` 与发布视图各打 tag（`<name>/vX.Y.Z` 与 `vX.Y.Z`）。
- `dev-docs-standards` 在 SkillHub 的主页为 `https://skillhub.cn/skills/indiv-ztqing/dev-docs-standards`（slug `dev-docs-standards`，skillId `317433`）；发布命令与规则见 `AGENTS.md` 与 `spec.md`，此处不重复。
- 本机 `~/.dsh/skills/dev-docs-standards` 是 SkillHub 技能面板装的实体副本（带 `_meta.json` / `_meta.upstream.json`），不是指向仓库的软链——升级本地已装版本要在面板里原地更新或重装，别按 AGENTS 的 `ln -s` 命令直接覆盖。
- SkillHub 发布后 latest 指针与搜索索引约延迟 5–6 分钟才切到新版本（期间 `publish` 已回 200、按 version 下载已能取到新包、`/api/v1/open/.../versions/<v>/signature` 已签发），别据「列表还是旧版本」判失败并重发；判定发布是否生效看签名接口与不带 version 的下载内容。

## 当前状态

- `dev-docs-standards` `1.3.0`（含多技能 Monorepo 布局迁移）已提交（`6c4a040`）、推到 `origin/main`，并于 2026-11-28 发布到 SkillHub，线上 latest 与搜索索引均已指向 1.3.0。
- 剩余三件：SkillHub 网页端重传技能图标（CLI 不支持）、本机技能面板把已装 1.2.4 更新到 1.3.0、按 `<name>/vX.Y.Z` 与发布视图补 tag 并刷新 `skill/<name>` 分支。
- 后续计划在 `skills/` 下继续扩展其他技能（如生成技能的 skill）。

## 用户偏好

- 开源文档（README / Release / CHANGELOG）追求精炼可扫读，拒绝复读与过度口语化；Release 采用分类式结构与底部两行链接（`**完整变更记录**` + `**详细变更日志**`）。
- 规范与门禁坚持「存量风格优先」和配置驱动（`agentFile` / `workDir` / `disabledGates`），不硬编码特定厂商文件名或强推非必要模块。
- 多技能仓库采用独立外置变更日志（`changelogs/<name>.md`，不进技能 bundle），根 `README.md` 保持集合级通用表述并以 SkillHub 安装为主路径。