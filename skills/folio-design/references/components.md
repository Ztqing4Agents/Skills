# Components：共享组件、主题与媒体规范

共享资产位于 `assets/css/` 与 `assets/js/`：`tokens.css`、`base.css`、`card-row.css`、`card-grid.css`、`paper.css` 与 `theme-boot.js`、`theme.js`、`nav.js`、`to-top.js`、`language.js`、`lightbox.js`。CSS 按 `tokens → base → card-row / card-grid → paper` 保序加载；`theme-boot.js` 在 `<head>` 样式前同步执行，其余脚本 `defer`。

## 1. 吸顶顶栏与双单按钮控件

- **顶栏结构**：`position: sticky; top: 0; z-index: 30;`，背景 `var(--header-bg)` + `backdrop-filter: blur(10px)` + `border-bottom: 1px solid var(--border)`，高度 `3.5rem`，容器宽度统一 `var(--layout-width)`（`960px`）。`base.css` 同时支持两种左栏写法：`.header-left` 内组合 `.brand` + `.primary-nav`（单页站内锚点，`<= 760px` 隐藏并由 `.nav-toggle` + `.mobile-nav` 接管，见下）或 `.header-left` 内组合 `.brand` + `.header-links`（轻量外链，`<= 640px` 隐藏）；右侧 `.header-tools` 统一容纳语言、主题与移动端菜单按钮。顶栏文字统一 `0.875rem`（`.brand`、`.brand-sep`、`.brand-page`、`.primary-nav a`、`.header-links a`、`.lang-toggle` 均 `0.875rem`，保持 `500/600` 与 `line-height: 1.2`；`.brand-mark` 仍是印章图标，`.mobile-nav__inner a` 仍为 `0.9375rem` 不属于顶栏行）。品牌比例：`.brand` gap 桌面 `0.625rem`（10px）、`.brand-mark` `1.5rem × 1.5rem`（24px）/ `6px` 圆角；`<= 600px` 时 `.brand` gap 收紧为 `0.5rem`（8px）、`.brand-mark` `1.375rem × 1.375rem`（22px）/ `border-radius: 5px`，`.lang-toggle` 仍保持 `0.875rem`（14px）/ `line-height: 1.2`。`.section-head`（标题 + `::after` 尾线，或真实 `.section-rule` + `.section-more`，后者由 `:has(.section-rule)` 抑制 `::after` 以防双尾线）与 `.page-intro`（标题 / 副标题 / 底部细线）均已上收到共享 `base.css`。
- **品牌印章（`.brand-mark`）**：全站左上角统一为 GitHub / Vercel 式反色实心 `6px` 圆角印章，固定 `1.5rem × 1.5rem`（24px；`<= 600px` 为 `1.375rem × 1.375rem` / 22px，并显式 `border-radius: 5px`）；`background-color` 与 `border` 均为 `var(--action-bg)`、文字为 `var(--action-fg)`，hover 时底色与边框切到 `var(--action-hover)`——Light 下 `#18181B` 底白字（hover `#27272A`），Dark 下 `#F4F4F5` 底 `#0B0C0F` 字（hover `#D4D4D8`），已移除旧的 `--surface` 浅底 + 灰框样式。印内几何 `Z.` 以内联 SVG 渲染（`.brand-mark__svg { width: 100%; height: 100%; display: block; }`），圆点 `.brand-mark__dot` 在 Light 为 `#A1A1AA`、Dark 为 `#71717A`；该 `Z.` 造型与浏览器自适应 SVG Favicon（在 SVG 内用 `@media (prefers-color-scheme: dark)` 切换配色）同源。
- **论文子页面包屑**：论文子页顶栏左侧固定保留实心 `.brand-mark` 印章（链接回组织主页），后接组织名与 `/ <ShortName>` 面包屑：分隔符 `.brand-sep`（`--text-muted`、`width: 0.75rem`、`text-align: center`、`font-size: 0.875rem`、`line-height: 1.2`、`user-select: none`、`flex: none`）与当前论文简称 `.brand-page`（`color: var(--text)`、`font-size: 0.875rem`、`font-weight: 600`、`line-height: 1.2`、`max-width: 14rem` 单行省略）。GitHub 式权重：父级组织名 `.brand` 在 `:has(.brand-page)` 子页降权为 `font-weight: 500; color: var(--text-secondary);`，hover 恢复 `color: var(--text)`；主页无 `.brand-page` 时 `.brand` 保持 `600` / `--text`。横向：桌面论文页 `.brand` 内 `0.625rem` gap + `.brand-sep` 宽 `0.75rem` + `0.625rem` gap = `2rem (32px)`（从品牌名右缘到 `.brand-page` 起点），斜杠居中；主页 `.header-links a` 文字起点相对品牌名右缘为 `0.5rem` `.header-left` gap + `0.75rem` `.header-links` margin-left + `0.5rem` 链接左内边距 = `1.75rem (28px)`；两者相差 `4px`，不再绝对相等，且因父级 `.brand` 在子页为 `500`、主页为 `600`，同名品牌文本宽度还可能带来约 1px 级额外差异；纵向：`.brand-sep` / `.brand-page` 与 `.brand` 同为 `0.875rem` / `1.2`，`.primary-nav a` / `.header-links a` 同为 `0.875rem` / `500` / `line-height: 1.2`。`<= 600px` 隐藏 `.brand-sep, .brand-page`，此时父级 `.brand` 经 `@media (max-width: 600px)` 内的 `.header-left:has(.brand-page) .brand` 恢复 `font-weight: 600; color: var(--text);`（hover 仍为 `--text`），保证移动端顶栏不换行不拥挤。`.brand-back`（旧版返回箭头图标样式）仅作兼容保留，不再是论文子页的默认方案。
- **防跨页抖动与锚点保护**：全局设置 `html { scrollbar-gutter: stable; }` 消除有/无滚动条页面切换时的水平偏移；主页与论文子页共用同一 `1.5rem × 1.5rem`（`<= 600px` 为 `1.375rem × 1.375rem`）实心 `.brand-mark` 印章槽位，跨页跳转时顶栏不跳动；为带 `id` 的区块统一设置 `section[id], h2[id], main[id] { scroll-margin-top: 5rem; }`。
- **右侧最多 2 个无框轻量单按钮**（`32×32px` 或紧凑幽灵按钮，hover 才显 `var(--hover-bg)`）：
  1. **语言切换链接**（多语站点启用）：默认英文在 `/`，中文在 `/zh/`；英文页显示 **`中`** 链向 `/zh/`，中文页显示 **`EN`** 链向 `/`，按钮固定 `min-width: 2.25rem` 居中对齐以实现视觉等宽。纯链接即可工作；`language.js` 作为渐进增强保留当前 `#hash`（`[data-lang-toggle]` + `data-target-base`，监听 `hashchange` / `pageshow`，不拦截点击、不写语言偏好；仅无 `#hash` 时用 `sessionStorage['folio.langScroll']` 做一次性滚动位置还原，见第 6 节）。**URL 即状态，不做自动语言重定向，杜绝首帧闪屏或链接劫持。**
  2. **三态主题单按钮**：单击按 `system → light → dark → system` 循环，内联 SVG 图标随状态切换为显示器 / 太阳 / 月亮；`[data-theme-toggle], .theme-toggle` 上的所有按钮共享同一偏好并同步更新（支持多按钮页面，如带侧栏或论文内嵌控件的场景）。实现见 [theme-boot.js](../assets/js/theme-boot.js) 与 [theme.js](../assets/js/theme.js)。

### 1.1 移动端 `☰` 下拉菜单（`<= 760px`）

- **断点与按钮**：`<= 760px` 隐藏 `.primary-nav`，`.nav-toggle` 由桌面默认的 `display: none` 切换为 `display: inline-flex; align-items: center; justify-content: center;`。按钮外观与 `.theme-toggle` 完全一致：`2rem × 2rem`、`border-radius: var(--radius-sm)`、无边框透明底、`color: var(--text-secondary)`，hover 切 `var(--text)` + `var(--hover-bg)`，图标 `1.125rem`，transition 仅 `color` / `background-color`（`--motion-fast`）。按钮放在 `.header-tools` 内，标记需带 `data-nav-toggle`、`aria-controls="<panel id>"`、`aria-expanded`、`data-label-open` / `data-label-close` 与 `[data-nav-icon="open"]` / `[data-nav-icon="close"]` 两个图标（关闭态显示 open `☰`，打开态显示 close 图标）。
- **面板**：`.mobile-nav` 默认 `display: none`；`<= 760px` 且未带 `hidden` 时（`.mobile-nav:not([hidden])`）以 `position: absolute; top: 100%; left: 0; right: 0;` 紧贴 `.site-header`（`position: sticky` 即其定位祖先）下沿展开，`background-color: var(--bg)` + `border-bottom: 1px solid var(--border)`，`padding: 0.5rem 0 0.75rem`；绝对定位不参与顶栏高度计算，展开不撑开 `.site-header`。内部 `.mobile-nav__inner` 为 `display: flex; flex-direction: column;` 竖排，宽度与页面容器同轴（`min(100% - 3rem, var(--layout-width))`，`<= 600px` 为 `calc(100% - 2rem)`）；链接 `height: 2.5rem`、`padding: 0 0.5rem`、`margin-inline: -0.5rem`（负边距抵消左右内边距：`760px` 下 `.mobile-nav__inner` 左边距 24px、链接盒左移 8px 后文字起点 24px，与 24px `.brand-mark` 左缘同轴；`<= 600px` 为 16px 与 22px `.brand-mark` 左缘同轴）、`border-radius: var(--radius-sm)`、`font-size: 0.9375rem`、`font-weight: 500`、`color: var(--text-secondary)`、`line-height: 1`、无下划线，hover 切 `var(--text)` + `var(--hover-bg)`。面板与链接之间不引入分隔线。打印时 `.nav-toggle`、`.mobile-nav` 与顶栏控件一并 `display: none !important`。
- **`nav.js` 交互契约**（零依赖 IIFE，`defer` 加载）：绑定所有 `[data-nav-toggle]`，按按钮各自的 `aria-controls` 查找面板；页面无按钮时静默退出，`aria-controls` 缺失或面板不存在时安全跳过该按钮，已绑定的按钮不会被重复绑定。初始化时面板 `hidden`、`aria-expanded="false"`、open 图标显示 / close 图标隐藏、`title` 与 `aria-label` 取 `data-label-open`。点击按钮切换开合：以 `hidden` 属性切换面板，以 `[data-nav-icon="open"]` / `[data-nav-icon="close"]` 的 `hidden` 属性切换图标（`removeAttribute('hidden')` / `setAttribute('hidden', '')`），`aria-expanded` 同步为 `true` / `false`，`title` 与 `aria-label` 只读按钮自身的 `data-label-close`（打开）或 `data-label-open`（关闭）并写回；属性缺失或为空时保留原值，脚本不硬编码任何界面文案。关闭路径：点击面板内任意 `a` 后自动关闭（不拦截链接默认导航）；点击按钮与面板之外的区域自动关闭（按钮自身的点击由按钮处理器切换，外部监听识别到 target 在按钮内后跳过，不会重复误关）；打开时按 `Escape` 关闭并将焦点归还按钮（`button.focus()`）；`matchMedia('(min-width: 761px)')` 变为匹配（窗口拉宽超过 `760px`）时自动关闭且不归焦（兼容 `addEventListener('change')` 与旧版 `addListener` 回退）。多个按钮同时存在时最多只展开一个面板。
- **标记示例**（`data-label-*` 文案与 `aria-label` 由站点按自身语言提供，示例中以 `…` 占位；图标为 16px 线性 SVG，`stroke: currentColor`）：

```html
<header class="site-header">
  <div class="header-inner container">
    <div class="header-left">
      <a class="brand" href="/">…</a>
      <nav class="primary-nav" aria-label="…">…</nav>
    </div>
    <div class="header-tools">
      <button class="nav-toggle" type="button" data-nav-toggle
              aria-controls="mobile-nav" aria-expanded="false"
              aria-label="…" data-label-open="…" data-label-close="…">
        <svg class="icon" data-nav-icon="open" aria-hidden="true" viewBox="0 0 24 24">…</svg>
        <svg class="icon" data-nav-icon="close" aria-hidden="true" hidden viewBox="0 0 24 24">…</svg>
      </button>
      <!-- 语言切换与主题按钮 … -->
    </div>
  </div>
  <nav class="mobile-nav" id="mobile-nav" aria-label="…" hidden>
    <div class="mobile-nav__inner">
      <a href="#about">…</a>
      <a href="#publications">…</a>
    </div>
  </nav>
</header>
```

  面板必须是 `.site-header` 的直接子元素（与 `.header-inner` 同级）才能相对顶栏绝对定位；`hidden` 属性由 `nav.js` 与 `aria-expanded` 同步维护，静态标记里预先写上可避免脚本执行前的闪现。下游引入 `nav.js` 时同样使用 `defer` 并随版本号刷新 `?v=`。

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
- **2 列项目 / Skill 网格（`card-grid.css`）**：`.projects-grid` 两列等宽（`<= 640px` 单列）；`.project-card` 保留 `__head` / `__title` / `__summary` / `.project-tags` / `__actions` 与 `.tag--kind`，卡片悬停仅变边框；可选的 `.project-card__meta` 提供两端对齐的元信息行，`gap: 0.75rem`、下距 `0.625rem`，右置 `.project-card__stat` 使用等宽字体、等宽微数值和中性文字色，hover 加深。`.project-card__title a` 与论文卡片一致：默认透明 1px 下划线，hover 用 `currentColor`，过渡细线出现与颜色变化。可选的 `.project-card__install` 是 `--radius-md` 圆角、`1px solid var(--border)`、`var(--surface-alt)` 底的紧凑单行安装条（旧令牌集回退到 `--bg-subtle`）；`<code>` 或 `.project-card__command` 为等宽单行文本，长命令在条内横向滚动，不撑宽页面；右侧 `<button type="button">` 放 16px 线性 `.icon`，需有可读 `aria-label`，复制动作属于可选行为。三条新增功能均可单独使用，互不依赖；打印时安装条恢复白底黑字、隐藏复制按钮，整卡不断页。
- **双主题图片（`base.css`）**：可选 `.theme-img--light` / `.theme-img--dark` 配对，不改变普通 `<img>` 的默认显示。只以根节点 `[data-theme="dark"]` 选图：浅色主题显示浅色文件（`display: block`），暗色主题隐藏浅色、显示暗色文件；系统偏好变化只有在主题脚本将其解析到 `data-theme` 后才影响显示，不另用 `prefers-color-scheme`。
- **图片优化与加载优先级**：
  - 插图压缩为 `≤ 2000px` 宽的 `.webp`（单图目标 `100–300 KB`），标注准确 `width` / `height` 防止 CLS；
  - 首屏核心图（Hero 头像、组织页第一张论文图）设置 `fetchpriority="high"`，首屏下方图片设置 `loading="lazy"`；
  - 每个独立站点都必须配置 `og:image` 与 `twitter:image`（`1200px` 宽 JPEG/PNG，`< 150 KB`），且组织首页避免永久硬编码绑定某单一论文图。
- **点击放大（`lightbox.js` + `paper.css`）**：论文页所有 `.paper-figure img` 用原生 `<dialog>` 提供零依赖点击放大（`cursor: zoom-in`，支持 `click` / `Enter` / `Space` 打开），遮罩使用 `--overlay-scrim`、图注使用 `--overlay-text` / `--overlay-text-strong`。打开时锁定页面滚动并补偿滚动条宽度，**把所在 `<figure>` 的 `<figcaption>` HTML 镜像到放大图下方**（保留 `<strong>Figure N.</strong>` 字重）；用 `ResizeObserver` 量测图注高度写入 `--lightbox-caption-height` 预留空间。关闭路径包含关闭按钮、点击放大框与关闭按钮之外的背景区域（含面板侧带与 dialog 内边距，图注本身不关闭）与 `Escape`；关闭按钮获得焦点，关闭后焦点回归触发图片。打开态 `.lightbox[open]` 通过 `@starting-style` 做 `150ms ease-out` 的纯 `opacity` 0 → 1 淡入，`prefers-reduced-motion: reduce` 下 `opacity: 1; transition: none;` 直接可见。
- **主题图灯箱**：在主题图片（典型为透明底深色 SVG）的触发 `<img>` 上加 `data-lightbox-surface="theme"`，让 `lightbox.js` 在每次打开时给 `.lightbox__frame` 设置或移除 `.lightbox__frame--theme`，而非按主题名自动猜测。带类时白底与暗色降亮滤镜均关闭：浅色下背景取 `--surface`（白），暗色下取深色 `--surface` 且保持 `filter: none`；其他或不带该属性的图保持原白底与降亮规则。普通白底科研图不要加此属性。

## 5. 时间线、三线表、BibTeX、返回顶部、打印与 404

- **响应式时间线（个人主页专属，留在下游页面样式）**：桌面端两列网格（左列固定等宽日期 `tabular-nums`，右列正文，无 Emoji）；**`@media (max-width: 600px)` 必须切为单列上下堆叠**（`grid-template-columns: 1fr; row-gap: 0.15rem;`），日期在上方小号显示、正文占满全宽。折叠 News 的展开按钮定稿为对称悬浮：`margin-left: calc(var(--timeline-date-width) + 1rem - 0.625rem)`、`padding: 0.375rem 0.625rem`，`<= 600px` 改为 `margin-left: -0.625rem`，使 hover 背景相对文字对称且与 News 文字列对齐。`.hero` / `.news-toggle` / `.timeline*` 属于页面专属布局，不写进共享 `base.css`。
- **学术三线表（论文页 `.paper-table`）**：顶底 `1.5px solid var(--text)`、表头底 `1px solid var(--border-strong)`、`tabular-nums`，外包横向滚动容器。遵循「实验数据要么放完整对比三线表，要么不放孤立 KPI 卡片」原则。
- **BibTeX**：`--bg-subtle` 底 + `1px solid var(--border)` + 标准 **2 空格缩进** + neutral 状态一键 Copy 按钮。
- **返回顶部（`.to-top`，已上收 `base.css`）**：定稿样式常驻共享 `base.css`，适配 `[data-to-top]` 与 `#to-top` 两种挂载点（后者可能是链接，[to-top.js](../assets/js/to-top.js) 会取消链接默认行为，滚动不改写 URL / hash / 历史）。右侧偏移使用 `max(1.5rem, env(safe-area-inset-right, 0px))`（`<= 600px` 为 `max(1rem, env(...))`）；底部偏移为 `bottom: calc(max(1.5rem, env(safe-area-inset-bottom, 0px)) + var(--to-top-lift, 0px));`（`<= 600px` 基础值 `1rem`），`bottom` **不参与** `transition`（transition 仅 `opacity` / `visibility` / `color` / `background-color` / `border-color`），滚动托起时不产生拖滞感。显隐通过 `opacity` + `visibility` + `pointer-events` 与 `is-visible` 类平滑过渡（`--motion-fast`），`prefers-reduced-motion` 下关闭过渡并改为即时跳转。滚动阈值 `320px`，用 `requestAnimationFrame` 合并滚动更新。
- **`.to-top` 遇页脚自动停靠（`to-top.js`）**：`base.css` 已删除 `@media (max-width: 1088px)` 对 `.site-footer` 追加 `padding-bottom` 的硬撑规则，页脚全尺寸保持对称紧凑的 `padding: 1.75rem 0;`。`to-top.js` 每次 `sync()` 只查询一次 `.site-footer`，按 `Math.ceil(Math.max(0, window.innerHeight - footer.getBoundingClientRect().top))` 计算页脚已露出视口的高度（页脚未进入视口时为 `0`），并给每个 control 写入行内自定义属性 `--to-top-lift: <lift>px`（包括 `0px`）；`scroll`、`resize`（`{ passive: true }`，兼容手机地址栏伸缩）与 `pageshow` 都经 `schedule()` 合并到 `requestAnimationFrame`。效果是页脚进入视口时按钮随露出高度上移，滚到底时停在页脚上边缘上方（保留基础偏移）而不再被页脚遮挡，页脚也无需为按钮预留空白。
- **打印样式（`@media print`）**：`base.css` 提供基础打印（隐藏 `.site-header`、`.theme-toggle`、`.lang-toggle`、`.nav-toggle`、`.mobile-nav`、`.to-top`、`.skip-link`，恢复白底黑字与无滤镜图框）；`card-row.css` / `card-grid.css` / `paper.css` 各自补充卡片不断页、白底图与表格 / BibTeX 展开等页面级规则。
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
