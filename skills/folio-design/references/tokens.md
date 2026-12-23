# Tokens：色彩、字体与空间尺度

所有页面必须消费语义化 CSS 变量（见 [tokens.css](../assets/tokens.css)），禁止在业务样式中硬编码颜色。

## 1. 语义化色板（Light / Dark）

| 语义层级 | 变量名 | Light（默认） | Dark（`[data-theme="dark"]`） | 用途 |
|---|---|---|---|---|
| 页面背景 | `--bg` | `#FFFFFF` | `#0B0C0F` | 主画布（Dark 用深炭灰，不用纯黑） |
| 次级背景 | `--bg-subtle` | `#F8F9FA` | `#121419` | 代码块、页脚、轻量标签底 |
| 卡片表面 | `--surface` | `#FFFFFF` | `#16181F` | 卡片、浮层、次按钮表面 |
| 吸顶顶栏 | `--header-bg` | `rgba(255, 255, 255, 0.82)` | `rgba(11, 12, 15, 0.80)` | 配合 `backdrop-filter: blur(10px)` |
| 悬停淡底 | `--hover-bg` | `rgba(24, 24, 27, 0.06)` | `rgba(244, 244, 245, 0.08)` | 顶栏幽灵按钮 hover |
| 细描边 | `--border` | `#E4E4E7` | `#27272A` | 常规 `1px` 分割线与卡片边 |
| 强描边 | `--border-strong` | `#D4D4D8` | `#3F3F46` | 悬停边框、次按钮描边 |
| 主文字 | `--text` | `#18181B` | `#F4F4F5` | 标题、核心数据、强调粗体 |
| 正文文字 | `--text-body` | `#3F3F46` | `#D4D4D8` | 长段落正文（柔和耐读） |
| 次要文字 | `--text-secondary` | `#52525B` | `#A1A1AA` | 副标题、作者、摘要 |
| 弱辅助字 | `--text-muted` | `#71717A` | `#71717A` | 机构、图注、版权 |
| 强调色 | `--accent` / `--accent-hover` | `#2563EB` / `#1D4ED8` | `#60A5FA` / `#93C5FD` | 仅用于文字超链接、焦点环、会议徽章 |
| 强调淡底 | `--accent-soft` / `--accent-border` | `rgba(37,99,235,0.08)` / `rgba(37,99,235,0.22)` | `rgba(96,165,250,0.14)` / `rgba(96,165,250,0.28)` | 会议徽章、重要状态微标签 |
| 单色主动作 | `--action-bg` / `--action-fg` / `--action-hover` | `#18181B` / `#FFFFFF` / `#27272A` | `#F4F4F5` / `#0B0C0F` / `#D4D4D8` | 主按钮（去“后台表单蓝”） |

## 2. 字体与排版尺度

- **无衬线（`--font-sans`）**：`Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", sans-serif`
- **等宽（`--font-mono`）**：`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`（日期、会议徽章、技术栈标签、BibTeX、表格数字）
- **字重约束**：只允许 `400 / 500 / 600 / 700`，禁止 `450 / 550 / 650`。

| 角色 | 字号 | 字重 | 行高 | 说明 |
|---|---|---|---|---|
| 站名 / 论文主名（Acronym） | `clamp(2rem, 4vw, 2.65rem)` | `700` | `1.15` | `letter-spacing: -0.03em` |
| 论文完整副标题 | `clamp(1.0625rem, 1.8vw, 1.25rem)` | `500` | `1.4` | `color: var(--text-secondary)`，`text-wrap: balance` |
| 章节标题（`h2`） | `1.375rem` | `600` | `1.25` | `letter-spacing: -0.02em`，全站左对齐 |
| 卡片标题（`h3`） | `1.125rem–1.35rem` | `600` | `1.35` | 必须可点击直达详情 |
| 长段落正文（`p`） | `1rem` | `400` | `1.78` | 论文英文正文 `justify + hyphens: auto`；简介左对齐 |
| 机构 / 图注 / 辅助信息 | `0.8125rem` | `400–500` | `1.55–1.65` | 数字与日期加 `font-variant-numeric: tabular-nums` |

## 3. 圆角与容器宽度

- **圆角**：`--radius-sm: 8px`（小按钮、控件）、`--radius-md: 12px`（图框、BibTeX、弹窗）、`--radius-lg: 14px`（卡片、头像）、`--radius-pill: 999px`（徽章、论文页胶囊按钮）。
- **宽度**：
  - `--layout-width: 1080px`（全站顶栏、页脚与组织主页）
  - `--page-width: 880px`（个人主页主内容）
  - `--paper-width: 840px`（论文项目页严格单列轴线）
- **动效**：`--motion-fast: 150ms ease`，仅用于颜色、边框、背景与透明度。
