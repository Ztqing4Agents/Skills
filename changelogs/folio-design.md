# Changelog · folio-design

本文件记录 `folio-design` 技能的所有重要变更。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本 2.0.0](https://semver.org/lang/zh-CN/)。

## [Unreleased]

## [1.1.1] - 2026-12-22

### Changed

- **全站防抖与等宽语言切换**：强制 `html { scrollbar-gutter: stable; }`，论文子页返回图标对齐主页 `1.75rem × 1.75rem` `.brand-mark` 槽位；双语切换收口为等宽 `中` ↔ `EN`（`min-width: 2.25rem` 居中）。
- **个人主页与组织主页卡片像素级同构**：横向论文卡片比例校准为 `36% / minmax(0, 1fr)`、内边距 `1.375rem 1.5rem`，`.paper-card__media` 整列承接 `#FFFFFF` 白底并在 Dark 下整体降亮（`brightness(0.92) contrast(1.02)`）；卡片标题定稿 `clamp(1.0625rem, 1.5vw, 1.125rem)` + `text-wrap: pretty`、单个作者 `white-space: nowrap`、论文子页 `<h1>` 定稿 `clamp(1.375rem, 2.3vw, 1.6875rem)` 保障桌面 2 行收口。
- **个人主页视觉微调**：Hero 头像尺寸校准为 `156×156px`，明确 News 中性正文色 + 句末克制外链图标规范，时间线列宽细分为默认 `5.5rem` 与区间型 `.timeline--range` `10.5rem`。

### Added

- **双语 `404.html`、平滑 `.to-top` 与静态资源缓存刷新规范**：补充双语 404 双入口按钮、`.to-top` `opacity`/`visibility` 平滑过渡，以及纯静态站 `?v=x.y.z` / 构建站确定性 SHA-256 `?v=<hash>` 缓存刷新策略。

## [1.1.0] - 2026-12-21

### Changed

- **统一跨站外框宽度与轴线**：将 `--layout-width` 与 `--page-width` 统一收口为 `960px`（论文子页正文保持 `840px` 单列），消除个人主页顶栏与正文左右错位及跨站跳转时的顶栏跳动。
- **确立按钮与徽标几何语义分离**：全站可点击按钮统一采用 `8px` 圆角矩形（`--radius-sm`），`999px` 全胶囊（`--radius-pill`）专属于不可点击的徽标与标签；全站徽标统一 `0.75rem` 等宽高度与基线（会议/期刊主徽标统一浅蓝、次级元信息标签统一中性灰）。
- **重构论文项目页 Hero 层级**：取消“大缩写 + 灰副标题”的割裂写法，改为完整单级平权标题；将会议徽标移至标题正上方（Eyebrow 眉标位），保护“标题—作者—单位”的学术阅读连续性。
- **升级组织主页论文卡片与双语模式**：组织主页采用与个人主页同构的横向图文卡片以适配多篇论文扩展；双语站点统一默认英文（`/`）+ 静态中文（`/zh/`），URL 即状态，移除会引发闪屏的自动语言重定向。
- **校准中英文排版与移动端细节**：补充 `html[lang="zh-CN"]` 大标题字距收敛、论文正文 `<= 600px` 切回左对齐、时间线 `<= 600px` 自动单列上下堆叠，以及 `<= 480px` 卡片按钮横向紧凑换行规则。

### Added

- **Lightbox 图注同步与静态站卫生规范**：要求论文图放大弹窗同步展示 `<figcaption>`；补齐首屏 `fetchpriority="high"`、`og:image`、自定义 `404.html`、行内链接富文本与可扩展链接校验指导。

## [1.0.0] - 2026-12-21

### Added

- **发布 `folio-design` 跨站极简设计规范**：面向个人主页（Researcher & Builder，`880px`）、组织/作品集合主页（`1080px`）与单篇论文项目页（`840px` 严格单列），确立克制用色、1px 细边代重影与去 Emoji 三条红线。
- **按需加载细则与可复用资产**：拆分 `references/tokens.md`、`references/components.md`、`references/pages.md`，并随包提供可直接复用的 `assets/tokens.css`、`assets/theme-boot.html`（Zero-FOUC 首帧 `theme-color` 同步）与 `assets/theme.js`（单按钮 `system → light → dark` 三态循环主题控制器）。
- **白底科研图与论文排版规范**：统一白底科研图在 Light 下的纯白无缝融底与 Dark 下的容器整体降亮策略，定义论文页 5 层居中 Hero、两端对齐加自动断词、`Figure N.` 编号、原生 `<dialog>` Lightbox 与标准 LaTeX 三线表样式。
