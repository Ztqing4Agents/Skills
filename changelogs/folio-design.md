# Changelog · folio-design

本文件记录 `folio-design` 技能的所有重要变更。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本 2.0.0](https://semver.org/lang/zh-CN/)。

## [Unreleased]

## [1.0.0] - 2026-12-21

### Added

- **发布 `folio-design` 跨站极简设计规范**：面向个人主页（Researcher & Builder，`880px`）、组织/作品集合主页（`1080px`）与单篇论文项目页（`840px` 严格单列），确立克制用色、1px 细边代重影与去 Emoji 三条红线。
- **按需加载细则与可复用资产**：拆分 `references/tokens.md`、`references/components.md`、`references/pages.md`，并随包提供可直接复用的 `assets/tokens.css`、`assets/theme-boot.html`（Zero-FOUC 首帧 `theme-color` 同步）与 `assets/theme.js`（单按钮 `system → light → dark` 三态循环主题控制器）。
- **白底科研图与论文排版规范**：统一白底科研图在 Light 下的纯白无缝融底与 Dark 下的容器整体降亮策略，定义论文页 5 层居中 Hero、两端对齐加自动断词、`Figure N.` 编号、原生 `<dialog>` Lightbox 与标准 LaTeX 三线表样式。
