# Changelog · folio-design

本文件记录 `folio-design` 技能的所有重要变更。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/)，版本号遵循 [语义化版本 2.0.0](https://semver.org/lang/zh-CN/)。

## [Unreleased]

## [1.2.10] - 2026-12-25

### Changed

- **工程卡片内部节奏与按钮间距对齐**：`card-grid.css` 将 `.project-card` 的 `padding: 1.5rem` 调整为 `padding: 1.375rem 1.5rem`（上下 `22px`、左右 `24px`），`<= 640px` 保持 `padding: 1.25rem` 不变；`.project-card__meta` 的 `margin-bottom` 由 `0.625rem` 调为 `0.75rem`（`10px → 12px`，对齐 `.paper-card__title` 的 `margin-top: 0.75rem`）；`.project-card__summary` 的 `margin` 由 `0.75rem 0 0` 调为 `0.5rem 0 0`（上距 `12px → 8px`，对齐 `.paper-card__title` 的 `margin-bottom: 0.5rem`）；`.project-card__actions` 的 `gap` 由 `0.5rem` 调为 `0.625rem`（`8px → 10px`，对齐 `.paper-card__actions` 的 `gap: 0.625rem`）。
- **同步范围**：两套卡片现在共享相同的内边距、标题前后留白和按钮间距比例；本版只编辑 `card-grid.css`、`SKILL.md` 与变更日志，不修改 `card-row.css`，`ztqing4sci.github.io` 消费的共享样式保持原样。

## [1.2.9] - 2026-12-25

### Added

- **工程卡片品牌图标**：`card-grid.css` 新增可选的 `.project-card__icon`，以及 `.project-card__title--with-icon` / `.project-card__title a:has(> .project-card__icon)` 的 `inline-flex` 对齐规则。图标作为标题链接文字左侧的直接子元素，与文字垂直居中、间距 `0.5rem`；图标不收缩，`22×22px`、圆角 `6px`、`1px solid var(--border)` 细描边并 `object-fit: cover`，避免暗底图标在暗色主题中融底。普通卡片与既有标题下划线样式保持不变。

### Changed

- **按钮主次语义**：`SKILL.md` 明确列表中仅指向自有专题页（Project / 论文页）的卡片按钮使用 `.btn-primary`（实心），所有跳往 GitHub、npm、SkillHub、Springer、IEEE 等第三方外部平台的按钮统一使用 `.btn-secondary`（描边）；专题页 Hero 顶部可保留 1 个 `.btn-primary` 主行动按钮。
- **规范同步**：`SKILL.md` 升至 `1.2.9`，补充卡片品牌图标须统一使用同源托管 SVG、`22×22px` 尺寸与 `1px var(--border)` 细描边的约定及对应 HTML 示例，并纳入交付前自检。

## [1.2.8] - 2026-12-25

### Added

- **工程卡片元信息与安装条**：`card-grid.css` 新增可选的 `.project-card__meta` / `.project-card__stat`，提供两端对齐的微指标行与 hover 高亮；`.project-card__title a` 与论文卡片标题一致，hover 显示 1px 细下划线并过渡颜色和下划线；新增 `.project-card__install` 单行安装条，支持等宽命令、条内横向滚动和右侧复制图标按钮，能在浅/暗主题与打印模式下恢复清晰的白底黑字。保留既有 `.project-card__head` 及卡片悬停边框行为。
- **双主题图片开关**：`base.css` 新增 `.theme-img--light` / `.theme-img--dark`，严格由 `[data-theme="dark"]` 控制成对图片的显隐，不额外响应 `prefers-color-scheme`。
- **暗底灯箱**：`lightbox.js` 在打开时根据触发图像的 `data-lightbox-surface="theme"` 添加或移除 `.lightbox__frame--theme`；`paper.css` 在浅/暗主题下都为主题图框使用 `var(--surface)` 并清除白底降亮滤镜，普通科研图保持原样式。

### Changed

- **规范同步**：`SKILL.md` 升至 `1.2.8`，`references/components.md` 与 `references/pages.md` 补充上述类名、标记约定与使用边界；本版未修改 `sync-targets.json`。

## [1.2.7] - 2026-12-24

### Changed

- **桌面端品牌印章与间距比例**：`base.css` 的 `.brand` `gap` 由 `0.5rem` 放宽为 `0.625rem`（10px）；`.brand-mark` 由 `1.75rem × 1.75rem`（28px）/ `var(--radius-sm)`（8px）调整为 `1.5rem × 1.5rem`（24px）/ `border-radius: 6px`。`.lang-toggle` 的 `line-height: 1.2`（与 `font-size: 0.875rem`）在 v1.2.6 已就位，本版核对确认 computed 行高 `1.2`，无需重复添加。
- **移动端下拉菜单左轴对齐**：`@media (max-width: 760px)` 内 `.mobile-nav__inner a` 增加 `margin-inline: -0.5rem;`，与 `padding: 0 0.5rem` 形成负边距补偿，使菜单文字左缘与 `.brand-mark` 左缘严格同轴（760px 下同轴于 24px，`<= 600px` 同轴于 16px）；`height: 2.5rem`、`font-size: 0.9375rem`、`line-height: 1` 等保持不变。
- **`<= 600px` 移动端细节收口**：`.brand` `gap` 由 `0.4rem` 改为 `0.5rem`（8px），保留 `font-size: 0.875rem`；`.brand-mark` 由 `1.625rem` 改为 `1.375rem`（22px）并显式 `border-radius: 5px`（保留 `font-size: 0.75rem`）；`.lang-toggle` 保持 `font-size: 0.875rem`（14px）与 `padding: 0 0.4375rem`（无 `0.75rem` 残留）；新增 `.header-left:has(.brand-page) .brand { font-weight: 600; color: var(--text); }`，在隐藏 `.brand-sep, .brand-page` 时让论文页左上角组织名恢复完整主品牌字重与颜色（hover 仍为 `--text`，主页不受影响）。
- **规范与参考同步**：`SKILL.md` 升至 `1.2.7` 并补充品牌比例、`<= 600px` 恢复与移动菜单同轴自检；`references/components.md` 同步 `.brand-mark` 尺寸/圆角、`.brand` gap、桌面论文页 `32px` 与主页 `28px` 的横向起点差异（不再绝对相等，另有约 1px 字重文本宽度差异）、`<= 600px` 父级 `.brand` 恢复 `600` / `--text` 及 `.mobile-nav__inner a` 的 `margin-inline: -0.5rem` 同轴说明。

## [1.2.6] - 2026-12-24

### Changed

- **全顶栏文字统一 14px**：`base.css` 将 `.brand`、`.brand-sep`、`.brand-page`、`.primary-nav a`、`.header-links a` 的 `font-size` 统一为 `0.875rem`；`.lang-toggle` 在自身规则显式覆盖为 `font-size: 0.875rem; line-height: 1.2`（`<= 600px` 的移动端 `font-size` 覆盖同步为 `0.875rem`，保留 padding 覆盖），`.theme-toggle` 仅图标不受影响；`font-weight` 保持 `500/600`、`line-height` 保持 `1.2`，`.brand-mark` 与 `.mobile-nav__inner a`（`0.9375rem` / `line-height: 1`）不变。
- **GitHub 式面包屑权重**：`.brand-page` 升为 `font-weight: 600`、`color: var(--text)`；新增 `.header-left:has(.brand-page) .brand { font-weight: 500; color: var(--text-secondary); }` 与 hover 恢复 `color: var(--text)` 的父级降权规则（仅存在 `.brand-page` 的论文子页生效，主页 `.brand` 保持 `600` / `--text`）；横向对齐公式仍为 `0.5rem + 0.75rem + 0.5rem = 1.75rem (28px)`，`.brand-page` 文字起点与主页 `.header-links a` 文字起点对齐。
- **移动端导航断点 720px → 760px**：`base.css` 的 `@media (max-width: 720px)` 改为 `@media (max-width: 760px)`（相关注释 720/721 → 760/761）；`nav.js` 的 `DESKTOP_QUERY` 由 `(min-width: 721px)` 同步为 `(min-width: 761px)` 并更新注释；`.header-links` 640px、面包屑 600px、`.brand--home` 340px 等其它断点不变。
- **规范与参考同步**：`SKILL.md` 升至 `1.2.6`，自检更新顶栏 14px、面包屑权重与 760px/761px 断点；`references/components.md` 与 `references/pages.md` 同步字号、权重与断点表述。

### Removed

- 旧 `720px` 顶栏收起断点与 `nav.js` 的 `min-width: 721px` 匹配条件已由 `760px` / `min-width: 761px` 替换。

## [1.2.5] - 2026-12-24

### Changed

- **顶栏面包屑与导航对齐微调**：`base.css` 的 `.brand-sep` 增加 `width: 0.75rem; text-align: center;`，字号与行高改为 `0.9375rem` / `1.2`（`0.5rem + 0.75rem + 0.5rem = 1.75rem`，斜杠居中，论文页 `.brand-page` 起点与主页 `.header-links a` 起点精确对齐）；`.brand-page` 字号由 `0.875rem` 改为 `0.9375rem`，与 `.brand`、`.brand-sep` 同字号同行高；`.primary-nav a` 与 `.header-links a` 字号保持 `0.8125rem`，仅 `line-height` 由 `1` 改为 `1.2` 修正垂直视觉微下沉。不改 HTML 模板、`.brand`、`.header-left`、导航外边距、`.brand-mark` 与响应式规则。

## [1.2.4] - 2026-12-24

### Added

- **移动端 `☰` 下拉导航**：新增零依赖 `assets/js/nav.js`，绑定 `[data-nav-toggle]` 与 `aria-controls` 指向的 `.mobile-nav` 面板；文案只读按钮自身的 `data-label-open` / `data-label-close` 并写回 `title` / `aria-label`（缺失或为空保留原值），通过 `hidden` 属性切换 `[data-nav-icon="open|close"]` 图标并同步 `aria-expanded`。点击面板内链接、点击按钮与面板外部、打开时按 `Escape`（焦点归还按钮）以及 `matchMedia('(min-width: 721px)')` 匹配（拉宽超过 `720px`）都会自动关闭；无按钮静默退出，`aria-controls` 缺失或面板不存在安全跳过，不拦截链接导航，不硬编码界面文案。

### Changed

- **顶栏断点收紧与移动菜单样式**：`base.css` 将 `.primary-nav { display: none; }` 的断点由 `960px` 收紧为 `720px`；新增 `.nav-toggle`（桌面默认 `display: none`，`<= 720px` 为 `inline-flex` 居中，`2rem × 2rem`、`--radius-sm`、无边框透明底、`--text-secondary`，hover 切 `--text` + `--hover-bg`，图标 `1.125rem`，与 `.theme-toggle` 同款幽灵按钮）与 `.mobile-nav`（默认 `display: none`；`<= 720px` 且未带 `hidden` 时以 `position: absolute; top: 100%; left: 0; right: 0` 紧贴 sticky 顶栏下方展开，`background-color: var(--bg)` + `border-bottom: 1px solid var(--border)`，`padding: 0.5rem 0 0.75rem`，不撑开 `.site-header` 高度），内部 `.mobile-nav__inner` 竖排链接（`2.5rem` 高、`0 0.5rem` 内边距、`--radius-sm`、`0.9375rem` / `500`、`--text-secondary`，hover 切 `--text` + `--hover-bg`，无下划线）；`@media print` 隐藏 `.nav-toggle` 与 `.mobile-nav`。不改动 1.2.2 / 1.2.3 的视图过渡、品牌印章、顶栏留白与 `.header-links` / 面包屑响应式规则。
- **`.to-top` 遇页脚自动停靠**：`base.css` 的 `.to-top` 底部偏移改为 `bottom: calc(max(1.5rem, env(safe-area-inset-bottom, 0px)) + var(--to-top-lift, 0px));`（`<= 600px` 基础值同步改为 `1rem`，保留 `bottom: 1.5rem;` / `bottom: 1rem;` 回退），`bottom` 不加入 `transition`（仍仅 opacity / visibility / color / background-color / border-color）。`to-top.js` 在 `sync()` 中按 `Math.ceil(Math.max(0, window.innerHeight - footer.getBoundingClientRect().top))` 计算 `.site-footer` 露出视口的高度并写入每个 control 的 `--to-top-lift`（无页脚或未露出时为 `0px`），新增 `resize`（`{ passive: true }`）监听经 `schedule()` 合并到 rAF，保留既有 `is-visible` 显隐、平滑滚动、减少动态、hash 不变与 `pageshow` 行为。
- **规范与参考同步**：`SKILL.md` 升至 `1.2.4`，资产表补 `js/nav.js`，加载顺序与交付前自检补充移动端菜单与 `.to-top` 停靠要点；`references/components.md` 新增「移动端 `☰` 下拉菜单」契约与 HTML 标记示例，并更新顶栏断点、返回顶部与打印隐藏说明。

### Removed

- **页脚窄屏硬撑底边距**：删除 `base.css` 中 `@media (max-width: 1088px) { .site-footer { padding-bottom: calc(1.75rem + 2.5rem + 1.5rem); } }` 整段规则，`.site-footer` 全尺寸保持 `padding: 1.75rem 0;`，窄屏不再被撑到 `92px` 的 `padding-bottom`。

## [1.2.3] - 2026-12-24

### Changed

- **顶栏纯留白间距微调**：`base.css` 将 `.header-left` 的 `gap` 由 `0.75rem` 调为 `0.5rem`，让论文子页 `[Z.] Org / ShortName` 面包屑保持紧凑一体；为 `.primary-nav` 与 `.header-links` 各增加 `margin-left: 0.75rem`，使主页品牌与导航链接组的视觉净间距提升至 `1.25rem` 加上首项内边距。仅用纯留白拉开间距，不加竖线 / 边框 / 伪元素分隔符，不改内部 `a` 规则；移动端隐藏导航时自动无影响。

## [1.2.2] - 2026-12-24

### Added

- **原生跨文档视图过渡**：`base.css` 顶层声明 `@view-transition { navigation: auto; }`，`.site-header` 具名 `site-header`、`.to-top` 具名 `to-top`；`root` / `site-header` / `to-top` 的 `::view-transition-old/new` 统一 `160ms ease-out` 纯 cross-fade（不写 `transform` / `translate` / `scale`），`prefers-reduced-motion: reduce` 下对 `::view-transition-group/old/new(*)` 设置 `animation: none !important`。
- **Lightbox 纯透明度淡入**：`paper.css` 为 `.lightbox[open]` 增加 `opacity: 1; transition: opacity 150ms ease-out;` 与相邻 `@starting-style { .lightbox[open] { opacity: 0; } }`，首次打开从 0 → 1 淡入、无位移缩放；`prefers-reduced-motion: reduce` 下 `opacity: 1; transition: none;` 直接可见，既有打印隐藏与关闭行为不变。
- **切语言一次性滚动位置恢复**：`language.js` 在保留 `#hash` 同步（load / `hashchange` / `pageshow`）的基础上，点击 `[data-lang-toggle]` 且 `!location.hash && Math.round(window.scrollY) > 0` 时写入 `sessionStorage['folio.langScroll']`（`String(Math.round(scrollY))`）；无 `#hash` 初始化时读取并立即 `removeItem`，仅对 `/^\d+$/` 且 `> 0` 的合法正整数以 `window.scrollTo({ top: y, left: 0, behavior: 'instant' })` 恢复（异常回退 `window.scrollTo(0, y)`）；不存储语言偏好、不做自动重定向，`sessionStorage` 访问全部带 `try/catch`。

### Changed

- **主题切换门控视图过渡**：`theme.js` 仅在用户主动点击主题按钮、`document.startViewTransition` 可用、实际解析配色发生变化（`nextResolved !== prevResolved`）且未开启 `prefers-reduced-motion: reduce` 时，用 `document.startViewTransition(function () { renderTheme(preference); })` 包裹同步 `renderTheme(preference)`；先持久化 `folio.theme`，`try/catch` 捕获 API 异常并回退直接渲染，`transition.finished.catch(function () {})` 吞掉高频连点中止产生的 `AbortError`。首屏初始化、系统主题变化、跨标签 `storage` 同步与 `FolioTheme.refresh()` / `refreshLabels()` 保持瞬时渲染；既有 API、`folio:themechange` 事件、选择器与 `data-label-*` 文案契约不变。
- **规范与参考同步**：`references/components.md` 补充跨文档 View Transitions、主题门控过渡、切语言一次性滚动还原、Lightbox `@starting-style` 淡入，以及下游 `<head>` 可直接参考的保守型 `speculationrules` 预取 JSON 示例；`SKILL.md` 升至 `1.2.2` 并同步 summary 与交付前自检项。

## [1.2.1] - 2026-12-23

### Added

- **品牌印章内联 SVG 样式**：`base.css` 补充 `.brand-mark__svg`（`width: 100%; height: 100%; display: block;`）与 `.brand-mark__dot` 圆点配色——Light `#A1A1AA`、Dark `#71717A`，承载几何 `Z.` 内联 SVG 印章。
- **论文子页面包屑**：`base.css` 新增 `.brand-sep` 与 `.brand-page`（`--text-muted` 分隔符、`--text-secondary` 单行省略简称，`max-width: 14rem`），用于论文页顶栏 `[Z.] OrgName / <ShortName>` 面包屑；`<= 600px` 隐藏 `.brand-sep, .brand-page`，移动端顶栏保持单行不拥挤。

### Changed

- **统一反色实心品牌印章**：`.brand-mark` 由旧的 `--surface` 浅底 + `--border-strong` 灰框改为 GitHub / Vercel 式反色实心印章——`background-color` 与 `border` 取 `var(--action-bg)`、文字取 `var(--action-fg)`（Light `#18181B` 底白字 / Dark `#F4F4F5` 底 `#0B0C0F` 字），`.brand:hover .brand-mark` 的底色与边框切到 `var(--action-hover)`（Light `#27272A` / Dark `#D4D4D8`）。该 `Z.` 造型与站点自适应 SVG Favicon（`@media (prefers-color-scheme: dark)`）保持同源。
- **论文子页顶栏默认方案更新**：论文子页顶栏左侧固定保留实心 `.brand-mark` 印章 + `/ <ShortName>` 面包屑，替代旧版返回图标框；`.brand-back` 仅作为旧标记的兼容规则保留并在注释中说明。`references/components.md`、`references/pages.md` 与 `SKILL.md` 同步新印章、面包屑与移动端隐藏规则，移除“返回图标对齐 `.brand-mark` 槽位”的旧表述，`SKILL.md` 版本升至 `1.2.1`。

## [1.2.0] - 2026-12-23

### Added

- **共享资产分层目录**：`skills/folio-design/assets/` 重整为 `css/`（`tokens.css`、`base.css`、`card-row.css`、`card-grid.css`、`paper.css`）与 `js/`（`theme-boot.js`、`theme.js`、`to-top.js`、`language.js`、`lightbox.js`），两仓最新定稿的共享设计资产统一收口到单一真源。
- **多站点自动同步**：新增 `skills/folio-design/sync-targets.json` 目标清单与 `.github/workflows/folio-sync-dispatch.yml`——推送 tag `folio-design/v*` 或 `workflow_dispatch`（必填 `tag` 输入）时读取目标列表，用 `FOLIO_DISPATCH_TOKEN` 逐目标调用 `repository_dispatch`（`event_type: folio-sync`、`client_payload.tag` 为 tag），校验 tag / token / 目标列表，任一请求失败打印响应并以非零退出。
- **共享卡片与页面资产**：新增 `card-row.css`（36% / minmax(0, 1fr) 横向论文卡片，兼容 `.paper-card--row` 与 `.paper-card:has(> .paper-card__media)` 两种写法、Dark 整列降亮、打印不断页）、`card-grid.css`（2 列开源项目 / Skill 网格卡片）、`to-top.js`、`language.js`、`lightbox.js`（原生 dialog、图注 HTML 镜像、ResizeObserver 预留高度、滚动锁与滚动条补偿、焦点回归）。

### Changed

- **Tokens 取两仓超集**：`tokens.css` 补齐 `--overlay-scrim`、`--overlay-text`、`--overlay-text-strong` 与完整四档圆角，保留 `--layout-width: 960px`、`--page-width: 960px`、`--paper-width: 840px` 以及两仓共同的全部颜色、字体与动效令牌（浅色 / 深色完整）。
- **基础层合并**：`base.css` 统一合并两仓公共基础层（Reset、`scrollbar-gutter: stable`、`.container`、`.skip-link`、支持 `.primary-nav` 与 `.header-links` 的 `.site-header`、`.brand` / `.brand-mark` / `.brand-back`、`.lang-toggle` / `.theme-toggle`、`.btn`、`.paper-venue` / `.venue-tag` / `.tag`、`.section-head` / `.section-title` / `.section-rule` / `.section-more`、`.page-intro`、`.figure-frame`、`.to-top`、双语 404、`.site-footer`、响应式、CJK 字距收敛、`prefers-reduced-motion` 与基础打印）；`.section-head::after` 尾线在个人站真实 `.section-rule` 写法下由 `:has(.section-rule)` 抑制，避免双尾线。
- **主题脚本统一契约**：`theme-boot.js` 与 `theme.js` 合并为单一 `folio.theme` 存储键、`[data-theme-toggle], .theme-toggle` 多按钮选择器与 `folio:themechange` 自定义事件（在 `<html>` 上派发 `{ preference, resolved }`）；按钮文案只读 `data-label-system|light|dark`，不硬编码任何站点名或界面文案；保留图标切换、meta theme-color、系统主题监听、跨标签 storage 同步、异常存储保护与只读 / 刷新接口 `window.FolioTheme`。
- **论文样式与 `.to-top` 职责收口**：`paper.css` 迁移论文页定稿并移除已上收到 `base.css` 的重复 `.to-top` 规则，`.to-top` 采用个人站最新定稿（`max(..., env(safe-area-inset-*))`、`<= 600px` 偏移、`is-visible` 过渡与 reduced-motion 兼容）；顶栏、区块标题、`.page-intro` 与 `404` 样式由共享 `base.css` 提供，Hero / Timeline / News 等站点专属布局留在下游。
- **文档与参考同步**：`SKILL.md` 升到 `1.2.0`，资产表改为新的 `css/` 与 `js/` 路径，新增「多站点共享底座与 `vendor/` 同步协议」章节；`references/tokens.md`、`components.md`、`pages.md` 同步 overlay 令牌、论文 / 卡片标题字号、`.hero` 去底线、`.news-toggle` 对称悬浮定稿与统一主题契约；根 `README.md` 更新 `folio-design` 简介。

### Removed

- **旧根目录资产**：删除 `assets/tokens.css`、`assets/theme.js`、`assets/theme-boot.html`，避免与 `assets/css/`、`assets/js/` 分层目录并存造成重复副本。
- **重复 `.to-top` 规则**：`paper.css` 中重复的 `.to-top`、`.to-top.is-visible`、`.to-top:hover`、`.to-top .icon` 及移动端 `.to-top` 偏移规则全部移除，统一由 `base.css` 承接。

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
