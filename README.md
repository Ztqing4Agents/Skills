# Skills

[![license](https://img.shields.io/github/license/Ztqing4Agents/Skills)](LICENSE)

个人长期维护的开源 Agent Skills 集合（Monorepo），每个技能位于 `skills/<name>/` 下，独立版本管理并可按需安装。

## 技能清单

| 技能 | 简介 | SkillHub | 变更日志 |
|---|---|---|---|
| **Dev文档规范**<br>`dev-docs-standards` | 兼顾开源规范与存量项目兼容的可执行文档体系，覆盖 README / Release / CHANGELOG / AGENTS / 契约 / 参考与门禁脚本 | [安装页](https://skillhub.cn/skills/indiv-ztqing/dev-docs-standards) | [changelog](changelogs/dev-docs-standards.md) |
| **Folio 设计规范**<br>`folio-design` | 面向个人主页、组织主页与论文项目页的跨站极简设计系统，也是个人与多个组织站点共享的单一设计底座源仓 | [安装页](https://skillhub.cn/skills/indiv-ztqing/folio-design) | [changelog](changelogs/folio-design.md) |

各技能的版本号、作者与详细说明以对应 `skills/<name>/SKILL.md` 为准。

## 安装

### 方式一：通过 SkillHub 安装（推荐）

- **网页 / CLI**：在上方「技能清单」中点击对应技能的 SkillHub 链接，按页面指引安装。
- **DSH 技能面板**：若已安装 [dsh-skill-panel](https://github.com/Ztqing4Agents/dsh-skill-panel)，直接在「技能市场」搜索对应技能名即可一键安装与原地更新。

### 方式二：从源码本地挂载（适合开发调试）

克隆本仓库后，按需将目标技能目录软链至 Agent 的技能目录（以 DSH 为例）：

```bash
git clone https://github.com/Ztqing4Agents/Skills.git
ln -s "$(pwd)/Skills/skills/<skill-name>" ~/.dsh/skills/<skill-name>
```

安装或修改任意技能的 `SKILL.md` 后，新建会话即可自动加载最新版本，无需重启。

## 使用方式

- 安装完成后，在新建会话中直接描述对应任务需求，Agent 会根据各技能的 `description` 自动按需加载。
- 单个技能的具体触发条件、细则与附带脚本用法，请查阅对应目录的 `skills/<skill-name>/SKILL.md`。

## 本地开发与维护

新增技能与集合布局见 [AGENTS.md](AGENTS.md) 与 [docs/spec.md](docs/spec.md)；外部平台、DSH 与发布联动行为见 [docs/reference.md](docs/reference.md)。

## 开源协议

本项目基于 [MIT](LICENSE) 协议开源。
