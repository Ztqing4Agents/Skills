# Components：共享组件、主题与媒体规范

共享资产位于 `assets/css/` 与 `assets/js/`：`tokens.css`、`base.css`、`card-row.css`、`card-grid.css`、`paper.css` 与 `theme-boot.js`、`theme.js`、`to-top.js`、`language.js`、`lightbox.js`。CSS 按 `tokens → base → card-row / card-grid → paper` 保序加载；`theme-boot.js` 在 `<head>` 样式前同步执行，其余脚本 `defer`。

## 1. 吸顶顶栏与双单按钮控件

- **顶栏结构**：`position: sticky; top: 0; z-index: 30;`，背景 `var(--header-bg)` + `backdrop-filter: blur(10px)` + `border-bottom: 1px solid var(--border)`，高度 `3.5rem`，容器宽度统一 `var(--layout-width)`（`960px`）。`base.css` 同时支持两种左栏写法：`.header-left` 内组合 `.brand` + `.primary-nav`（单页站内锚点，`<= 960px` 隐藏）或 `.header-left` 内组合 `.brand` + `.header-links`（轻量外链，`<= 640px` 隐藏）；右侧 `.header-tools` 统一容纳语言与主题控件。`.section-head`（标题 + `::after` 尾线，或真实 `.section-rule` + `.section-more`，后者由 `:has(.section-rule)` 抑制 `::after` 以防双尾线）与 `.page-intro`（标题 / 副标题 / 底部细线）均已上收到共享 `base.css`。
- **品牌印章（`.brand-mark`）**：全站左上角统一为 GitHub / Vercel 式反色实心 `8px` 圆角印章，固定 `1.75rem × 1.75rem`（`<= 600px` 为 `1.625rem`）；`background-color` 与 `border` 均为 `var(--action-bg)`、文字为 `var(--action-fg)`，hover 时底色与边框切到 `var(--action-hover)`——Light 下 `#18181B` 底白字（hover `#27272A`），Dark 下 `#F4F4F5` 底 `#0B0C0F` 字（hover `#D4D4D8`），已移除旧的 `--surface` 浅底 + 灰框样式。印内几何 `Z.` 以内联 SVG 渲染（`.brand-mark__svg { width: 100%; height: 100%; display: block; }`），圆点 `.brand-mark__dot` 在 Light 为 `#A1A1AA`、Dark 为 `#71717A`；该 `Z.` 造型与浏览器自适应 SVG Favicon（在 SVG 内用 `@media (prefers-color-scheme: dark)` 切换配色）同源。
- **论文子页面包屑**：论文子页顶栏左侧固定保留实心 `.brand-mark` 印章（链接回组织主页），后接组织名与 `/ <ShortName>` 面包屑：分隔符 `.brand-sep`（`--text-muted`、`0.875rem`、`user-select: none`、`flex: none`）与当前论文简称 `.brand-page`（`--text-secondary`、`0.875rem` / `500`、`max-width: 14rem` 单行省略）；`<= 600px` 隐藏 `.brand-sep, .brand-page`，保证移动端顶栏不换行不拥挤。`.brand-back`（旧版返回箭头图标样式）仅作兼容保留，不再是论文子页的默认方案。
- **防跨页抖动与锚点保护**：全局设置 `html { scrollbar-gutter: stable; }` 消除有/无滚动条页面切换时的水平偏移；主页与论文子页共用同一 `1.75rem × 1.75rem` 实心 `.brand-mark` 印章槽位，跨页跳转时顶栏不跳动；为带 `id` 的区块统一设置 `section[id], h2[id], main[id] { scroll-margin-top: 5rem; }`。
- **右侧最多 2 个无框轻量单按钮**（`32×32px` 或紧凑幽灵按钮，hover 才显 `var(--hover-bg)`）：
  1. **语言切换链接**（多语站点启用）：默认英文在 `/`，中文在 `/zh/`；英文页显示 **`中`** 链向 `/zh/`，中文页显示 **`EN`** 链向 `/`，按钮固定 `min-width: 2.25rem` 居中对齐以实现视觉等宽。纯链接即可工作；`language.js` 作为渐进增强保留当前 `#hash`（`[data-lang-toggle]` + `data-target-base`，监听 `hashchange` / `pageshow`，不拦截点击、不写语言偏好；仅无 `#hash` 时用 `sessionStorage['folio.langScroll']` 做一次性滚动位置还原，见第 6 节）。**URL 即状态，不做自动语言重定向，杜绝首帧闪屏或链接劫持。**
  2. **三态主题单按钮**：单击按 `system → light → dark → system` 循环，内联 SVG 图标随状态切换为显示器 / 太阳 / 月亮；`[data-theme-toggle], .theme-toggle` 上的所有按钮共享同一偏好并同步更新（支持多按钮页面，如带侧栏或论文内嵌控件的场景）。实现见 [theme-boot.js](../assets/js/theme-boot.js) 与 [theme.js](../assets/js/theme.js)。

## 2. Zero-FOUC 防闪白与主题脚本契约

- `<meta name="theme-color" content="#FFFFFF">` 必须写在 `<head>` 内联同步脚本**之前**。
- **主题存储键统一为 `folio.theme`**（`light` | `dark` | `system`，默认 `system`），`theme-boot.js` 与 `theme.js` 只读写这一个 key，解析规则一致。
- 同步脚本 `theme-boot.js` 内联在任何 CSS 加载之前执行，读取 `localStorage['folio.theme']`，结合 `matchMedia('(prefers-color-scheme: dark)')` 立即写入：
  - `document.documentElement.dataset.theme`（`light` | `dark`）
  - `document.documentElement.dataset.themePreference`（`light` | `dark` | `system`）
  - `document.documentElement.style.colorScheme`
  - `meta[name="theme-color"]`（Light `#FFFFFF` / Dark `#0B0C0F`）
- **`theme.js` 行为契约**：
  - 选择器 `[data-theme-toggle], .theme-toggle`，支持页面上任意数量的主题按钮一起循环。
  - 按钮文案由各自的 `data-label-system` / `data-label-light` / `data-label-dark` 属性提供，并写回 `title` 与 `aria-label`；图标按 `[data-theme-icon]` 的 `system` / `light` / `dark` 切换 `hidden` 属性。**脚本不得硬编码任何站点名称或界面文案**（缺失对应标签时保留页面原有属性）。
  - 每次渲染（含首次同步）在 `<html>` 上派发 `CustomEvent('folio:themechange', { detail: { preference, resolved } })`，供观测方响应。
  - 系统模式下监听 `matchMedia` 变化实时跟随；监听 `storage` 事件实现跨标签同步（不二次写回）；所有 `localStorage` 读写都带异常保护，存储不可用时仍可在当前会话切换。
  - 暴露通用只读 / 刷新接口 `window.FolioTheme`：`getPreference()`、`getResolvedTheme()`、`refresh()`（并保留 `refreshLabels()` 兼容别名）。
  - **用户点击时的门控视图过渡**：仅当显式点击主题按钮、`document.startViewTransition` 可用、解析后的配色实际变化（`nextResolved !== prevResolved`）且未开启 `prefers-reduced-motion: reduce` 时，才用 `document.startViewTransition(function () { renderTheme(preference); })` 包裹同步渲染；先持久化偏好再启动过渡。`try/catch` 捕获 API 抛错并回退直接渲染，`transition.finished.catch(function () {})` 吞掉连点中止的 `AbortError`。首屏初始化、系统主题变化、`storage` 跨标签同步与 `FolioTheme.refresh()` / `refreshLabels()` 均保持瞬时渲染。

## 3. 按钮与徽章（几何语义分离）

- **按钮一律 `8px` 圆角矩形（`--radius-sm`）**：
  - **主按钮（`.btn-primary`）**：背景 `var(--action-bg)`、文字 `var(--action-fg)`、悬停 `var(--action-hover)`。
  - **次按钮（`.btn-secondary`）**：背景 `var(--surface)`、边框 `1px solid var(--border-strong)`、文字 `var(--text)`，悬停底色 `var(--bg-subtle)`。
  - **移动端行为**：卡片内的短操作按钮（如 `Project / Paper / Code`）在 `<= 480px` 保持 `flex-wrap: wrap` 横向紧凑排列，**不强行拉成 100% 满宽竖排堆叠**。
  - **图标**：一律使用 `16×16px` 内联线性 SVG（`stroke: currentColor; stroke-width: 1.6; fill: none`），不引入外部图标字体库。
- **徽章与标签一律 `999px` 全胶囊（`--radius-pill`）且同尺寸齐平**（均定义在 `base.css`）：
  - 统一几何基线：`font-family: var(--font-mono)`、`font-size: 0.75rem`（论文子页眉标位可用 `0.8125rem`）、`line-height: 1.4`、`padding: 0.2rem 0.6rem`、`white-space: nowrap`。
  - **主徽标（Venue Badge，`.paper-venue`，如 `ICASSP 2026`）**：`font-weight: 600`、`color: var(--accent)`、`background: var(--accent-soft)`、`border: 1px solid var(--accent-border)`。在组织页、个人页、论文子页三端样式一致。
  - **次级元信息标签（`.venue-tag` / `.tag`，如 `CCF-B`、`Tool`、`Python`）**：`font-weight: 500–600`、`color: var(--text-secondary)`、`background: var(--bg-subtle)`、`border: 1px solid var(--border)`。与主徽标并排时上下边缘完全对齐。

## 4. 白底科研图（`.figure-frame`）与带图注 Lightbox

论文架构图、曲线图大多为 `#FFFFFF` 纯白底，必须遵守以下铁律：
- **Light 模式**：`.figure-frame` 背景**必须为 `#FFFFFF`**，与图片白底无缝融合；卡片内禁止双层套娃边框（图区与正文间只用 `1px solid var(--border)` 分割线）。
- **Dark 模式**：独立论文图 `.figure-frame` 保持 `background-color: #FFFFFF; padding: 14px;`，横向论文卡片左栏由 `.paper-card__media` 整列承接 `background-color: #FFFFFF`（内部 `.figure-frame` 透明），并将 **`filter: brightness(0.92) contrast(1.02)` 施加在承接白底的外层容器整体**（而非只加在 `img` 上），使整块白底柔和降亮、四周不露灰边且不反转配色图例。
- **横向图文卡片（`card-row.css`）**：`.paper-list` 纵向堆叠；纯 `.paper-card` 默认单列外壳，带 `.paper-card--row` **或** 含直接子元素 `.paper-card__media` 时通过 `.paper-card--row, .paper-card:has(> .paper-card__media)` 升为 `36% minmax(0, 1fr)` 双列，兼容个人站与组织站两种写法；`<= 640px` 切为上下堆叠，`.paper-card__media` 底边改 `border-bottom`。`.paper-card__title` 定稿 `clamp(1.0625rem, 1.5vw, 1.125rem)` + `text-wrap: pretty`；作者行兼容 `.author strong` 与直接 `strong` 高亮，`.author` 设 `white-space: nowrap`。打印时去掉 Dark 滤镜、保持白底并把整卡 `break-inside: avoid`。
- **2 列项目 / Skill 网格（`card-grid.css`）**：`.projects-grid` 两列等宽（`<= 640px` 单列）；`.project-card` 含 `__head` / `__title` / `__summary` / `.project-tags` / `__actions` 与 `.tag--kind`，卡片悬停仅变边框；打印时避免断页并恢复白底黑字。
- **图片优化与加载优先级**：
  - 插图压缩为 `≤ 2000px` 宽的 `.webp`（单图目标 `100–300 KB`），标注准确 `width` / `height` 防止 CLS；
  - 首屏核心图（Hero 头像、组织页第一张论文图）设置 `fetchpriority="high"`，首屏下方图片设置 `loading="lazy"`；
  - 每个独立站点都必须配置 `og:image` 与 `twitter:image`（`1200px` 宽 JPEG/PNG，`< 150 KB`），且组织首页避免永久硬编码绑定某单一论文图。
- **点击放大（`lightbox.js` + `paper.css`）**：论文页所有 `.paper-figure img` 用原生 `<dialog>` 提供零依赖点击放大（`cursor: zoom-in`，支持 `click` / `Enter` / `Space` 打开），遮罩使用 `--overlay-scrim`、图注使用 `--overlay-text` / `--overlay-text-strong`。打开时锁定页面滚动并补偿滚动条宽度，**把所在 `<figure>` 的 `<figcaption>` HTML 镜像到放大图下方**（保留 `<strong>Figure N.</strong>` 字重）；用 `ResizeObserver` 量测图注高度写入 `--lightbox-caption-height` 预留空间。关闭路径包含关闭按钮、点击放大框与关闭按钮之外的背景区域（含面板侧带与 dialog 内边距，图注本身不关闭）与 `Escape`；关闭按钮获得焦点，关闭后焦点回归触发图片。打开态 `.lightbox[open]` 通过 `@starting-style` 做 `150ms ease-out` 的纯 `opacity` 0 → 1 淡入，`prefers-reduced-motion: reduce` 下 `opacity: 1; transition: none;` 直接可见。

## 5. 时间线、三线表、BibTeX、返回顶部、打印与 404

- **响应式时间线（个人主页专属，留在下游页面样式）**：桌面端两列网格（左列固定等宽日期 `tabular-nums`，右列正文，无 Emoji）；**`@media (max-width: 600px)` 必须切为单列上下堆叠**（`grid-template-columns: 1fr; row-gap: 0.15rem;`），日期在上方小号显示、正文占满全宽。折叠 News 的展开按钮定稿为对称悬浮：`margin-left: calc(var(--timeline-date-width) + 1rem - 0.625rem)`、`padding: 0.375rem 0.625rem`，`<= 600px` 改为 `margin-left: -0.625rem`，使 hover 背景相对文字对称且与 News 文字列对齐。`.hero` / `.news-toggle` / `.timeline*` 属于页面专属布局，不写进共享 `base.css`。
- **学术三线表（论文页 `.paper-table`）**：顶底 `1.5px solid var(--text)`、表头底 `1px solid var(--border-strong)`、`tabular-nums`，外包横向滚动容器。遵循「实验数据要么放完整对比三线表，要么不放孤立 KPI 卡片」原则。
- **BibTeX**：`--bg-subtle` 底 + `1px solid var(--border)` + 标准 **2 空格缩进** + neutral 状态一键 Copy 按钮。
- **返回顶部（`.to-top`，已上收 `base.css`）**：定稿样式常驻共享 `base.css`，适配 `[data-to-top]` 与 `#to-top` 两种挂载点（后者可能是链接，[to-top.js](../assets/js/to-top.js) 会取消链接默认行为，滚动不改写 URL / hash / 历史）。位置使用 `max(1.5rem, env(safe-area-inset-right/bottom, 0px))`，`<= 600px` 偏移为 `max(1rem, env(...))`；显隐通过 `opacity` + `visibility` + `pointer-events` 与 `is-visible` 类平滑过渡（`--motion-fast`），`prefers-reduced-motion` 下关闭过渡并改为即时跳转。滚动阈值 `320px`，用 `requestAnimationFrame` 合并滚动更新。
- **打印样式（`@media print`）**：`base.css` 提供基础打印（隐藏 `.site-header`、`.theme-toggle`、`.lang-toggle`、`.to-top`、`.skip-link`，恢复白底黑字与无滤镜图框）；`card-row.css` / `card-grid.css` / `paper.css` 各自补充卡片不断页、白底图与表格 / BibTeX 展开等页面级规则。
- **双语自定义 `404.html`**：静态站应附带同设计语言的极简 `404.html`（`noindex`、不列入 `sitemap.xml`、根绝对路径加载静态资源）；`.not-found-page` / `.not-found` / `__code` / `__title` / `__title-zh` / `__message` / `__actions` 已内置于共享 `base.css`，双语站点提供 `English Home` 与 `中文主页` 双入口按钮。
- **静态资源缓存刷新（`?v=`）**：所有 CSS/JS 引用必须携带版本查询参数——纯静态站全站统一 `?v=x.y.z` 并在改动样式/脚本时同步递增，构建型站点使用基于文件内容的确定性 SHA-256 前 8 位 `?v=<hash>`，杜绝浏览器缓存旧样式与新 HTML 错配。

## 6. 原生视图过渡、动效降级与保守型预取

- **跨文档 View Transitions（`base.css`）**：顶层声明 `@view-transition { navigation: auto; }`，支持的原生浏览器在同源跨页导航时自动做视图过渡，不支持的环境保持即时切换。`.site-header` 声明 `view-transition-name: site-header;`、`.to-top` 声明 `view-transition-name: to-top;`，让跨页切换时顶栏稳钉不动、悬浮按钮不拖影（全站只应各有一个 `.site-header` 与 `.to-top`）。`::view-transition-old(root)` / `::view-transition-new(root)` 与 `site-header`、`to-top` 对应的 old/new 伪元素统一 `animation-duration: 160ms; animation-timing-function: ease-out;`；**不给 old/new 写 `transform` / `translate` / `scale`**，保留浏览器默认 cross-fade 的纯淡化、无位移缩放。`@media (prefers-reduced-motion: reduce)` 中对 `::view-transition-group(*)`、`::view-transition-old(*)`、`::view-transition-new(*)` 追加 `animation: none !important;`。
- **主题切换柔和淡化（`theme.js`）**：仅在用户主动点击 `[data-theme-toggle], .theme-toggle` 且同时满足三个条件时走 `document.startViewTransition(function () { renderTheme(preference); })`：① `typeof document.startViewTransition === 'function'`；② 解析后的配色实际变化（`nextResolved !== prevResolved`，避免 `system(light) → light` 这类无视觉变化时锁帧）；③ 未开启 `prefers-reduced-motion: reduce`。点击时先确定 next preference / resolved 与 prev resolved，更新偏好并持久化 `folio.theme`，同步的 `renderTheme(preference)` 在过渡回调中执行；`try/catch` 处理 API 抛错并回退直接渲染，`transition.finished` 存在时追加 `.catch(function () {})` 吞掉高频连点中止产生的 `AbortError`，避免未捕获 Promise rejection。首屏初始化、系统主题变化、跨标签 `storage` 同步、`window.FolioTheme.refresh()` / `refreshLabels()` 均保持瞬时渲染，不触发视图过渡。
- **切语言一次性滚动位置还原（`language.js`）**：仍严格遵守「URL 即语言状态」，不存储语言偏好、不做自动语言重定向。逐个为 `[data-lang-toggle]` 绑定 `click`（不拦截默认跳转、不阻止导航）：仅当 `!location.hash` 且 `Math.round(window.scrollY) > 0` 时，把 `String(Math.round(window.scrollY))` 写入 `sessionStorage['folio.langScroll']`；有 `#hash` 或滚动为 0 时不写入，也不覆盖已存的恢复值。页面初始化时仅当 `!location.hash` 才读取该键并**无条件立即 `removeItem`**（即使值非法也清除，避免污染后续导航）；只有严格匹配 `/^\d+$/` 且 `> 0` 的正整数才调用 `window.scrollTo({ top: y, left: 0, behavior: 'instant' })`，异常时回退 `window.scrollTo(0, y)`。`sessionStorage` 读写全部包在 `try/catch` 中，不可用时不影响导航与 load / `hashchange` / `pageshow` 的 `href`（保留 `#hash`）更新。
- **Lightbox 淡入（`paper.css`）**：`.lightbox[open]` 设 `opacity: 1; transition: opacity 150ms ease-out;`，紧随其后用 `@starting-style { .lightbox[open] { opacity: 0; } }` 让原生 `<dialog>` 首次由 `display: none` 打开时产生 0 → 1 的纯 `opacity` 淡入；不加 `transform` / `scale` / 位移。`@media (prefers-reduced-motion: reduce)` 中重置 `.lightbox[open] { opacity: 1; transition: none; }`，无动画时直接可见；原有打印规则继续隐藏 `dialog.lightbox`，Lightbox 的 JS 增强与浏览器支持探测不变。
- **下游 `<head>` 推荐的保守型 `<script type="speculationrules">` 预取**：可与 View Transitions 搭配，放在 `<head>` 中；只预取同源链接，采用保守的 `eagerness: "conservative"`（也可按站点实测改为 `"moderate"`），不采用未经验证的激进规则。可直接参考：

```html
<script type="speculationrules">
{
  "prefetch": [
    {
      "source": "document",
      "where": { "href_matches": "/*" },
      "eagerness": "conservative"
    }
  ]
}
</script>
```

  上述相对 URL 模式只匹配本站同源路径；若站点包含大体积静态资源或下载链接，应先用 `where` 规则排除再启用。预取属于渐进增强，启用前需在目标站点实测网络行为，不支持 `speculationrules` 的浏览器会安全忽略。
