# Tokens：色彩、字体与空间尺度

所有页面必须消费语义化 CSS 变量（见 [tokens.css](../assets/tokens.css)），禁止在业务样式中硬编码颜色。

## 1. 语义化色板（Light / Dark）

| 语义层级 | 变量名 | Light（默认） | Dark（`[data-theme="dark"]`） | 用途 |
|---|---|---|---|---|
| 页面背景 | `--bg` | `#FFFFFF` | `#0B0C0F` | 主画布（Dark 用深炭灰，不用纯黑） |
| 次级背景 | `--bg-subtle` | `#F8F9FA` | `#121419` | 代码块、页脚、次级标签底 |
| 卡片表面 | `--surface` | `#FFFFFF` | `#16181F` | 卡片、浮层、次按钮表面 |
| 吸顶顶栏 | `--header-bg` | `rgba(255, 255, 255, 0.82)` | `rgba(11, 12, 15, 0.80)` | 配合 `backdrop-filter: blur(10px)` |
| 悬停淡底 | `--hover-bg` | `rgba(24, 24, 27, 0.06)` | `rgba(244, 244, 245, 0.08)` | 顶栏幽灵按钮 hover |
| 细描边 | `--border` | `#E4E4E7` | `#27272A` | 常规 `1px` 分割线与卡片边 |
| 强描边 | `--border-strong` | `#D4D4D8` | `#3F3F46` | 悬停边框、次按钮描边 |
| 主文字 | `--text` | `#18181B` | `#F4F4F5` | 标题、核心数据、强调粗体 |
| 正文文字 | `--text-body` | `#3F3F46` | `#D4D4D8` | 长段落正文（柔和耐读） |
| 次要文字 | `--text-secondary` | `#52525B` | `#A1A1AA` | 作者、摘要、次级元信息 |
| 弱辅助字 | `--text-muted` | `#71717A` | `#71717A` | 机构、图注、版权 |
| 强调色 | `--accent` / `--accent-hover` | `#2563EB` / `#1D4ED8` | `#60A5FA` / `#93C5FD` | 仅用于文字超链接、焦点环、会议/期刊主徽标 |
| 强调淡底 | `--accent-soft` / `--accent-border` | `rgba(37,99,235,0.08)` / `rgba(37,99,235,0.22)` | `rgba(96,165,250,0.14)` / `rgba(96,165,250,0.28)` | 会议/期刊主徽标底色与描边 |
| 单色主动作 | `--action-bg` / `--action-fg` / `--action-hover` | `#18181B` / `#FFFFFF` / `#27272A` | `#F4F4F5` / `#0B0C0F` / `#D4D4D8` | 主按钮（去“后台表单蓝”） |

## 2. 字体与排版尺度

- **无衬线（`--font-sans`）**：`Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans SC", "Helvetica Neue", Arial, sans-serif`
- **等宽（`--font-mono`）**：`ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`（日期、徽标、技术栈标签、BibTeX、表格数字）
- **字重约束**：只允许 `400 / 500 / 600 / 700`，禁止 `450 / 550 / 650`。
- **中文混排校准**：英文大标题使用紧凑负字距（`-0.025em ~ -0.03em`），但 `html[lang="zh-CN"]` 下的大标题需将 `letter-spacing` 收敛至 `-0.01em` 或 `0`，中文正文行高保持 `1.75`。

| 角色 | 字号 | 字重 | 行高 | 说明 |
|---|---|---|---|---|
| 个人名 / 组织站名（Hero `h1`） | `clamp(2rem, 4vw, 2.5rem)` | `700` | `1.15` | 英文 `-0.03em`，中文 `-0.01em` |
| 论文完整标题（Paper `h1`） | `clamp(1.625rem, 3vw, 2.125rem)` | `600` | `1.28` | 单级平权、`color: var(--text)`、`text-wrap: balance` |
| 章节标题（`h2`） | `1.375rem` | `600` | `1.25` | `letter-spacing: -0.02em`，全站统一字号且左对齐 |
| 卡片标题（`h3`） | `1.125rem–1.25rem` | `600` | `1.35` | 必须可点击直达详情 |
| 长段落正文（`p`） | `1rem` | `400` | `1.78` | 论文桌面端 `justify + hyphens: auto`，`< 600px` 切回左对齐 |
| 徽标 / 标签（Badge / Tag） | `0.75rem`（论文眉标 `0.8125rem`） | `500–600` | `1.4` | 全站同高同基线，等宽字体 |
| 机构 / 图注 / 辅助信息 | `0.8125rem` | `400–500` | `1.55–1.65` | 数字与日期加 `font-variant-numeric: tabular-nums` |

## 3. 圆角与容器宽度

- **圆角语义分离**：
  - `--radius-sm: 8px`：**全站所有可点击按钮与顶栏控件**（含卡片按钮与论文 Hero 操作按钮）
  - `--radius-md: 12px`：图框、BibTeX 代码块、弹窗
  - `--radius-lg: 14px`：卡片容器、头像
  - `--radius-pill: 999px`：**专属于不可点击的徽标与标签（Badge / Tag）**
- **跨站统一宽度**：
  - `--layout-width: 960px`（两站顶栏、页脚与组织主页）
  - `--page-width: 960px`（个人主页主内容，与顶栏左右严格齐平）
  - `--paper-width: 840px`（论文项目页严格单列阅读轴线）
- **动效**：`--motion-fast: 150ms ease`，仅用于颜色、边框、背景与透明度。
