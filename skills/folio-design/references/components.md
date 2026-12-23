# Components：共享组件、主题与媒体规范

## 1. 吸顶顶栏与双单按钮控件

- **顶栏结构**：`position: sticky; top: 0; z-index: 30;`，背景 `var(--header-bg)` + `backdrop-filter: blur(10px)` + `border-bottom: 1px solid var(--border)`，高度 `3.75rem`。
- **锚点保护**：为带 `id` 的区块统一设置 `section[id], h2[id], main[id] { scroll-margin-top: 5rem; }`，防止锚点跳转被顶栏遮挡。
- **右侧最多 2 个无框轻量单按钮**（`32×32px` 或紧凑幽灵按钮，hover 才显 `var(--hover-bg)`）：
  1. **语言单按钮**（多语站点启用）：中文态显示 `EN`，英文态显示 `中文`，单击切换并记住偏好；双路由站点切换时保留当前 `#hash`。
  2. **三态主题单按钮**：单击按 `system → light → dark → system` 循环，内联 SVG 图标随状态切换为 🖥 / ☀ / ☾，同步更新 `title` 与 `aria-label`（参考 [theme-boot.html](../assets/theme-boot.html) 与 [theme.js](../assets/theme.js)）。

## 2. Zero-FOUC 防闪白机制

- `<meta name="theme-color" content="#FFFFFF">` 必须写在 `<head>` 内联同步脚本**之前**。
- 同步脚本在任何 CSS 加载之前执行，读取 `localStorage`（默认 `system`），结合 `matchMedia('(prefers-color-scheme: dark)')` 立即写入：
  - `document.documentElement.dataset.theme`（`light` | `dark`）
  - `document.documentElement.dataset.themePreference`（`light` | `dark` | `system`）
  - `document.documentElement.style.colorScheme`
  - `meta[name="theme-color"]`（Light `#FFFFFF` / Dark `#0B0C0F`）

## 3. 按钮与徽章

- **主按钮（`.btn-primary`）**：背景 `var(--action-bg)`、文字 `var(--action-fg)`、悬停 `var(--action-hover)`。
- **次按钮（`.btn-secondary`）**：背景 `var(--surface)`、边框 `1px solid var(--border-strong)`、文字 `var(--text)`，悬停底色 `var(--bg-subtle)`。
- **图标**：一律使用 `16×16px` 内联线性 SVG（`stroke: currentColor; stroke-width: 1.6; fill: none`），不引入 FontAwesome 等外部图标字体库。
- **会议/重要徽章（`.paper-venue`）**：等宽 `0.875rem`、`font-weight: 600`、`color: var(--accent)`、`background: var(--accent-soft)`、`border: 1px solid var(--accent-border)`、胶囊圆角。
- **普通分类/技术栈标签**：等宽 `0.75rem`、`color: var(--text-secondary)`、`background: var(--bg-subtle)`、`border: 1px solid var(--border)`。

## 4. 白底科研图（`.figure-frame`）与 Lightbox

论文架构图、曲线图大多为 `#FFFFFF` 纯白底，必须遵守以下铁律：
- **Light 模式**：`.figure-frame` 背景**必须为 `#FFFFFF`**，与图片白底无缝融合；卡片内禁止双层套娃边框（卡片顶部用纯白图区 + 底部 `1px solid var(--border)` 分割线即可）。
- **Dark 模式**：`.figure-frame` 同样保持 `background-color: #FFFFFF; padding: 14px;`，并将 **`filter: brightness(0.92) contrast(1.02)` 施加在 `.figure-frame` 容器整体**（而非只加在 `img` 上），使内边距与图片白底完全同色、柔和不刺眼且不反转配色图例。
- **图片优化**：所有插图压缩为 `≤ 2000px` 宽的 `.webp`（单图目标 `100–300 KB`），首屏外加 `loading="lazy"`，并标注准确 `width` / `height` 防止 CLS 抖动；社交分享另备 1 张 `1200px` 宽的 JPEG/PNG（`< 150 KB`）供 `og:image` 使用。
- **点击放大（Lightbox）**：论文页所有 `.paper-figure img` 用原生 `<dialog>` 提供零依赖点击放大（`cursor: zoom-in`，支持 `Esc`、关闭按钮与点空白关闭，打开时锁定页面滚动并补偿滚动条宽度）。

## 5. 数据展示、BibTeX 与打印

- **时间线（个人主页）**：两列网格，左列固定等宽日期（`tabular-nums`，如 `2026.10`），右列精炼正文，不加 Emoji。
- **学术三线表（论文页 `.paper-table`）**：顶底 `1.5px solid var(--text)`、表头底 `1px solid var(--border-strong)`、`tabular-nums`，外包横向滚动容器。遵循「实验数据要么放完整对比三线表，要么不放孤立 KPI 卡片」原则。
- **BibTeX**：`--bg-subtle` 底 + `1px solid var(--border)` + 标准 **2 空格缩进** + neutral 状态一键 Copy 按钮。
- **打印样式（`@media print`）**：隐藏 `.site-header`、`.to-top`、`.copy-bibtex-btn`、`.skip-link`，保持白底黑字干净导出 PDF。
