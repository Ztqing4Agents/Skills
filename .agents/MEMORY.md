## 发布与托管

- Skills 仓库远程为 `github.com/Ztqing4Agents/Skills`（public，默认分支 `main`）；单技能发布视图在 `skill/<name>` 分支，由 `git subtree split -P skills/<name> -b skill/<name>` 生成。发版只在主线打一个 tag `<name>/vX.Y.Z`（打在发版提交上）；本仓库不打裸 `vX.Y.Z`——Monorepo 里裸版本号是全局命名空间，第二个技能发同一版本即撞名，视图也不另打 tag（视图头即该版本快照，版本真源是 bundle 的 `SKILL.md`）。
- `dev-docs-standards` 在 SkillHub 的主页为 `https://skillhub.cn/skills/indiv-ztqing/dev-docs-standards`（slug `dev-docs-standards`，skillId `317433`）；发布命令与规则见 `AGENTS.md` 与 `spec.md`，此处不重复。
- 本机 `~/.dsh/skills/dev-docs-standards` 是 SkillHub 技能面板装的实体副本（带 `_meta.json` / `_meta.upstream.json`），不是指向仓库的软链——升级本地已装版本要在面板里原地更新或重装，别按 AGENTS 的 `ln -s` 命令直接覆盖。
- SkillHub 发布后 latest 指针与搜索索引约延迟 5–6 分钟才切到新版本（期间 `publish` 已回 200、按 version 下载已能取到新包、`/api/v1/open/.../versions/<v>/signature` 已签发），别据「列表还是旧版本」判失败并重发；判定发布是否生效看签名接口与不带 version 的下载内容。
- 技能目录迁进 `skills/<name>/` 后，`git subtree split -P skills/<name> -b skill/<name>` 会产出与旧发布视图**无共同祖先**的新根提交，并因「不是祖先」直接拒绝更新已有分支；处理办法是 `git update-ref` 把 `skill/<name>` 指到新根提交后再 `git push --force-with-lease`，此后该分支恢复线性、以后发版可正常快进。旧视图提交本身不可达也无妨——其内容仍在主线 `dev-docs-standards/` 路径的历史里。
- agent 无法删 tag：本机 CC Safety Net 拦 `git tag -d`（规则 `git.tag-delete`）与 `git push --delete`（`git.push-delete`），会要求用户手动执行；清 tag 只能交给用户跑命令。

## 当前状态

- `dev-docs-standards` `1.3.0`（含多技能 Monorepo 布局迁移）已全流程发完：`main` 推至 `origin/main`、SkillHub 线上 latest 为 1.3.0、主线 tag `dev-docs-standards/v1.3.0`、`skill/dev-docs-standards` 已刷新到新视图，本机已装版本也已升到 1.3.0。
- 裸 tag `v1.2.0` / `v1.2.1` / `v1.2.2` / `v1.2.4` / `v1.3.0` 按新规则应清除，但 agent 被 Safety Net 拦住删不了，等用户手动 `git tag -d` + `git push origin --delete`；规则的措辞已在 `spec.md` 条款 4 与 `AGENTS.md` 命令表改掉。
- 发布收尾只剩一项：在 SkillHub 网页端重传技能图标（CLI 不支持传图标）。
- 后续计划在 `skills/` 下继续扩展其他技能（如生成技能的 skill）。

## 用户偏好

- 开源文档（README / Release / CHANGELOG）追求精炼可扫读，拒绝复读与过度口语化；Release 采用分类式结构与底部两行链接（`**完整变更记录**` + `**详细变更日志**`）。
- 规范与门禁坚持「存量风格优先」和配置驱动（`agentFile` / `workDir` / `disabledGates`），不硬编码特定厂商文件名或强推非必要模块。
- 多技能仓库采用独立外置变更日志（`changelogs/<name>.md`，不进技能 bundle），根 `README.md` 保持集合级通用表述并以 SkillHub 安装为主路径。