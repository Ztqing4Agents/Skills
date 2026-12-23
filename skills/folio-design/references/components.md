# Components：共享组件、主题与媒体规范

## 1. 吸顶顶栏与双单按钮控件

- **顶栏结构**：`position: sticky; top: 0; z-index: 30;`，背景 `var(--header-bg)` + `backdrop-filter: blur(10px)` + `border-bottom: 1px solid var(--border)`，高度 `3.5rem`，容器宽度统一 `var(--layout-width)`（`960px`）。
- **防跨页抖动与锚点保护**：全局设置 `html { scrollbar-gutter: stable; }` 消除有/无滚动条页面切换时的水平偏移；论文子页左侧返回图标（`.brand-back`）采用与主页 `.brand-mark` 等宽等高（`1.75rem × 1.75rem`）的边框槽位，消除主页 ↔ 论文页顶栏微跳；为带 `id` 的区块统一设置 `section[id], h2[id], main[id] { scroll-margin-top: 5rem; }`。
- **右侧最多 2 个无框轻量单按钮**（`32×32px` 或紧凑幽灵按钮，hover 才显 `var(--hover-bg)`）：
  1. **语言切换链接**（多语站点启用）：默认英文在 `/`，中文在 `/zh/`；英文页显示 **`中`** 链向 `/zh/`，中文页显示 **`EN`** 链向 `/`，按钮固定 `min-width: 2.25rem` 居中对齐以实现视觉等宽，带 JS 时同步保留当前 `#hash`。**URL 即状态，不做自动语言重定向，杜绝首帧闪屏或链接劫持。**
  2. **三态主题单按钮**：单击按 `system → light → dark → system` 循环，内联 SVG 图标随状态切换为 🖥 / ☀ / ☾，同步更新 `title` 与 `aria-label`（参考 [theme-boot.html](../assets/theme-boot.html) 与 [theme.js](../assets/theme.js)）。

## 2. Zero-FOUC 防闪白机制

- `<meta name="theme-color" content="#FFFFFF">` 必须写在 `<head>` 内联同步脚本**之前**。
- 同步脚本在任何 CSS 加载之前执行，读取 `localStorage`（默认 `system`），结合 `matchMedia('(prefers-color-scheme: dark)')` 立即写入：
  - `document.documentElement.dataset.theme`（`light` | `dark`）
  - `document.documentElement.dataset.themePreference`（`light` | `dark` | `system`）
  - `document.documentElement.style.colorScheme`
  - `meta[name="theme-color"]`（Light `#FFFFFF` / Dark `#0B0C0F`）

## 3. 按钮与徽章（几何语义分离）

- **按钮一律 `8px` 圆角矩形（`--radius-sm`）**：
  - **主按钮（`.btn-primary`）**：背景 `var(--action-bg)`、文字 `var(--action-fg)`、悬停 `var(--action-hover)`。
  - **次按钮（`.btn-secondary`）**：背景 `var(--surface)`、边框 `1px solid var(--border-strong)`、文字 `var(--text)`，悬停底色 `var(--bg-subtle)`。
  - **移动端行为**：卡片内的短操作按钮（如 `Project / Paper / Code`）在 `<= 480px` 保持 `flex-wrap: wrap` 横向紧凑排列，**不强行拉成 100% 满宽竖排堆叠**。
  - **图标**：一律使用 `16×16px` 内联线性 SVG（`stroke: currentColor; stroke-width: 1.6; fill: none`），不引入外部图标字体库。
- **徽章与标签一律 `999px` 全胶囊（`--radius-pill`）且同尺寸齐平**：
  - 统一几何基线：`font-family: var(--font-mono)`、`font-size: 0.75rem`（论文子页眉标位可用 `0.8125rem`）、`line-height: 1.4`、`padding: 0.2rem 0.6rem`、`white-space: nowrap`。
  - **主徽标（Venue Badge，如 `ICASSP 2026`）**：`font-weight: 600`、`color: var(--accent)`、`background: var(--accent-soft)`、`border: 1px solid var(--accent-border)`。在组织页、个人页、论文子页三端样式一致。
  - **次级元信息标签（Meta Tag，如 `CCF-B`、`Tool`、`Python`）**：`font-weight: 500–600`、`color: var(--text-secondary)`、`background: var(--bg-subtle)`、`border: 1px solid var(--border)`。与主徽标并排时上下边缘完全对齐。

## 4. 白底科研图（`.figure-frame`）与带图注 Lightbox

论文架构图、曲线图大多为 `#FFFFFF` 纯白底，必须遵守以下铁律：
- **Light 模式**：`.figure-frame` 背景**必须为 `#FFFFFF`**，与图片白底无缝融合；卡片内禁止双层套娃边框（图区与正文间只用 `1px solid var(--border)` 分割线）。
- **Dark 模式**：独立论文图 `.figure-frame` 保持 `background-color: #FFFFFF; padding: 14px;`，横向论文卡片左栏由 `.paper-card__media` 整列承接 `background-color: #FFFFFF`（内部 `.figure-frame` 透明），并将 **`filter: brightness(0.92) contrast(1.02)` 施加在承接白底的外层容器整体**（而非只加在 `img` 上），使整块白底柔和降亮、四周不露灰边且不反转配色图例。
- **图片优化与加载优先级**：
  - 插图压缩为 `≤ 2000px` 宽的 `.webp`（单图目标 `100–300 KB`），标注准确 `width` / `height` 防止 CLS；
  - 首屏核心图（Hero 头像、组织页第一张论文图）设置 `fetchpriority="high"`，首屏下方图片设置 `loading="lazy"`；
  - 每个独立站点都必须配置 `og:image` 与 `twitter:image`（`1200px` 宽 JPEG/PNG，`< 150 KB`），且组织首页避免永久硬编码绑定某单一论文图。
- **点击放大（Lightbox）**：论文页所有 `.paper-figure img` 用原生 `<dialog>` 提供零依赖点击放大（`cursor: zoom-in`，支持 `Esc`、关闭按钮与点空白关闭，锁定滚动并补偿滚动条宽度），并**同步提取所在 `<figure>` 的 `<figcaption>` 内容展示在放大图下方**，方便对照阅读。

## 5. 时间线、三线表、BibTeX、打印与 404

- **响应式时间线（个人主页）**：桌面端两列网格（左列固定等宽日期 `tabular-nums`，右列正文，无 Emoji）；**`@media (max-width: 600px)` 必须切为单列上下堆叠**（`grid-template-columns: 1fr; row-gap: 0.15rem;`），日期在上方小号显示、正文占满全宽，防止窄屏下正文被挤成窄条。
- **学术三线表（论文页 `.paper-table`）**：顶底 `1.5px solid var(--text)`、表头底 `1px solid var(--border-strong)`、`tabular-nums`，外包横向滚动容器。遵循「实验数据要么放完整对比三线表，要么不放孤立 KPI 卡片」原则。
- **BibTeX**：`--bg-subtle` 底 + `1px solid var(--border)` + 标准 **2 空格缩进** + neutral 状态一键 Copy 按钮。
- **返回顶部（`.to-top`）**：长页面（论文子页、移动端隐藏顶栏导航的个人主页）提供右下角 `8px` 圆角（`--radius-sm`）轻量 `.to-top` 按钮，显隐使用平滑 `opacity` + `visibility` 过渡（避免生硬 `display` 闪烁）。
- **打印样式（`@media print`）**：隐藏 `.site-header`、`.to-top`、`.copy-bibtex-btn`、`.skip-link`，保持白底黑字干净导出 PDF。
- **双语自定义 `404.html`**：静态站应附带同设计语言的极简 `404.html`（`noindex`、不列入 `sitemap.xml`、根绝对路径加载静态资源）；双语站点提供 `English Home` 与 `中文主页` 双入口按钮。
- **静态资源缓存刷新（`?v=`）**：所有 CSS/JS 引用必须携带版本查询参数——纯静态站全站统一 `?v=x.y.z` 并在改动样式/脚本时同步递增，构建型站点使用基于文件内容的确定性 SHA-256 前 8 位 `?v=<hash>`，杜绝浏览器缓存旧样式与新 HTML 错配。
