# Pages：三大页面专属版式蓝图

三类页面共享 `tokens.md` 与 `components.md`，通过统一 `960px` 顶栏/页脚外壳与差异化正文结构实现「同源不同形」。共享资产按 `tokens → base → card-row / card-grid → paper` 的 CSS 顺序加载（`theme-boot` 内联同步，其余脚本 `defer`）；个人主页的 Hero、Timeline、News 等站点专属布局留在下游页面样式（如站点自己的 `profile.css`），不写进共享 `base.css`。

## 1. 个人主页（`960px`，Researcher & Builder）

面向同时展示科研成果与开源工程作品（工具、框架、Skill、插件等）的个人主站，采用现代居中单栏（与顶栏同轴对齐，不退回挤压卡片空间的传统左固定侧栏）：

1. **顶栏（`960px`）**：左为反色实心 `.brand-mark` `Z.` 印章 + 姓名品牌 + 轻量页内锚点（`.primary-nav`，仅显示非空且启用的板块，`<= 760px` 隐藏），右为单按钮语言切换（默认英文 `/` ↔ 中文 `/zh/`，`language.js` 保留 `#hash`）+ 单按钮三态主题切换；移动端（`<= 760px`）隐藏多锚点时由 `.nav-toggle`（`☰` 按钮）+ `.mobile-nav`（`@media (max-width:760px)` 下拉面板，`nav.js` 控制）接管，并须配套右下角 `.to-top` 返回顶部按钮（`base.css` 提供样式，`to-top.js` 驱动 `[data-to-top]` / `#to-top`，页脚进入视口时自动停靠）。
2. **顶部横向名片（Hero，下游页面专属样式）**：
   - 推荐 **左头像（`156×156px` 圆角方形，`border-radius: 14px` + `1px solid var(--border)`，`fetchpriority="high"`）+ 右信息**，与右侧 4 层信息视觉高度均衡，移动端自动居中折行。
   - **底线定稿**：`.hero` 仅设 `padding-top: clamp(2.25rem, 5vw, 3.5rem)` 与 **`padding-bottom: 0.25rem`**，**不再设置 `border-bottom`**——最新定稿已移除 Hero 底线，避免与紧随其后的 News 标题行 / `.section-head` 形成双底线。`.hero` 规则属于个人主页样式，不进入共享 `base.css`。
   - 右侧信息：姓名（`clamp(2rem, 4vw, 2.5rem)`、`700`、`line-height: 1.15`）+ 简明定位（身份/单位/地点）+ 1–2 句简介（支持行内链接）+ 可扩展的克制图标链接栏（由数据驱动，支持 `Email`、`GitHub`、所属组织、`Google Scholar`、`ORCID`、`CV` 等按需增减）；一级板块标题 `.section-title` 统一 `1.375rem` / `line-height: 1.25`。
3. **News（近期动态）**：等宽日期列 + 中性正文色单行描述（支持 `**bold**` 与局部 `[text](url)`，禁止整句刷成蓝色链接），去 Emoji；默认展示最新 **5 条**，超出时底部提供轻量「展开全部 / 收起」按钮。`.news-toggle` 定稿为**对称悬浮**：`margin-left: calc(var(--timeline-date-width) + 1rem - 0.625rem)`、`padding: 0.375rem 0.625rem`（把标签对齐到 News 文字列，同时用左内边距抵消偏移，使 hover 背景在文字两侧对称），`<= 600px` 时 `margin-left: -0.625rem`。`ref` 指向有外链的论文或项目时，仅在句末追加克制的外部链接小图标。
4. **Projects（开源项目与工具，`card-grid.css`）**：**2 列克制网格卡片**（`.projects-grid`，`<= 640px` 单列），含项目名（`.project-card__title`）、中性灰分类微标签（`.tag--kind`，如 `Workflow` / `Plugin` / `Skill`）、1–2 句简介、技术栈标签（`.project-tags`）与 `8px` 圆角外链按钮（`.project-card__actions`）；可选 `.project-card__meta` / `.project-card__stat` 放顶部元信息与右侧微指标，`.project-card__install` 放单行安装命令及复制图标按钮，既有 `.project-card__head` 不受影响；数据为空时整个板块与导航项自动隐藏。打印时卡片不断页、恢复白底黑字。
5. **Publications（代表论文，`card-row.css`）**：板块右上角挂 `All on <Org> ↗` 链往组织主页（`.section-rule` + `.section-more`，`base.css` 的 `:has(.section-rule)` 已抑制 `.section-head::after` 以防双尾线）；横向卡片与组织主页严格像素同构（`.paper-card.paper-card--row` 或含直接子元素 `.paper-card__media` 时 `36% minmax(0, 1fr)`，`.paper-card__body` 内边距 `1.375rem 1.5rem`，`<= 640px` 上下堆叠），左栏 `.paper-card__media` 整列承接 `#FFFFFF` 白底；标题字号 `clamp(1.0625rem, 1.5vw, 1.125rem)`、`line-height: 1.38`、`text-wrap: pretty`（桌面 2 行收口）；单个作者 `<span class="author">` 加 `white-space: nowrap` 防止姓名中间折断；徽标行 `.paper-card__badges` 使用同高的蓝底会议主徽标（`.paper-venue`）+ 灰底次级标签（`.venue-tag` / `.tag`，如 `CCF-B`）；摘要精简为 1–2 句，作者行加粗本人姓名时兼容中英文名及尾部 `*`/`†`/括号注释（`strong` 位于 `.author` 内或直接位于作者行均可）。
6. **Honors / Competitions / Education（下游页面专属）**：统一采用响应式等宽日期时间线（默认单月日期列宽 `--timeline-date-width: 5.5rem`，Education 等区间日期列表通过 `.timeline--range` 扩展为 `10.5rem`，`<= 600px` 自动切单列上下堆叠）。时间线规则留在个人主页样式，不放进共享 `base.css`。
7. **数据驱动与可扩展校验**：内容存放于 `data/*.yml`，构建脚本生成 `dist/index.html`、`dist/zh/index.html`、`dist/404.html`、`dist/sitemap.xml` 与 `dist/robots.txt`；链接字段支持开放扩展常见学术/开源类型（如 `arxiv`、`pdf`、`dataset`、`slides`、`video`、`npm`、`pypi`、`releases`），不为僵化白名单阻塞扩展。

## 2. 组织 / 作品集合主页（`960px`）

面向科研组织或个人多论文/多项目索引站：

1. **顶栏（`960px`）**：左为反色实心 `.brand-mark` `Z.` 印章 + 组织名 + `.header-links` 轻量外链（GitHub / 个人主页），右为静态双语切换（默认英文 `/` ↔ 中文 `/zh/`）+ 单按钮三态主题切换。
2. **极简通用 Hero**：组织名 + 一句**面向长期扩展的通用定位文案**（不绑死单一细分研究子任务）+ 快捷外链按钮（如 GitHub 组织、个人主页）。列表页使用共享 `.page-intro`（标题 / 副标题 / 底部细线），紧接 `.publications` 进入卡片流；组织站若用 `.section-head` 纯标题写法，由 `base.css` 的 `::after` 自动补尾线。
3. **横向论文 / 项目卡片流（`card-row.css`）**：与个人主页严格像素同构采用**横向左右卡片（`36% / minmax(0, 1fr)`，移动端上下）**；纯 `.paper-card` 默认单列，含 `.paper-card__media` 直接子元素即自动进入双列，无需额外 `.paper-card--row` 类。左栏 `.paper-card__media` 整列承接 `#FFFFFF` 白底；卡片标题 `clamp(1.0625rem, 1.5vw, 1.125rem)` + `text-wrap: pretty`（桌面 2 行收口）、单个作者 `white-space: nowrap`、1–2 句精简摘要、统一浅蓝会议主徽标与 `8px` 圆角操作按钮；支持未来按年份轻量分组。
4. **干净部署**：发布产物仅包含静态页面与资源，不把 `README.md` 等仓库说明文档一并上传至线上根目录。

## 3. 单篇论文项目页（`840px` 严格单列，`paper.css`）

面向顶会/期刊论文的深度展示页，顶栏与页脚保持 `960px` 与组织主页齐平，**Hero、正文、分割线、图框、三线表与 BibTeX 全部严格对齐在 `840px` 同一左右轴线上**：

1. **顶栏（`960px`）**：左为反色实心 `.brand-mark` `Z.` 印章 + 组织名 + `/ <ShortName>` 面包屑（`.brand-sep` / `.brand-page`，整体链接回组织主页；`<= 600px` 隐藏 `.brand-sep` 与 `.brand-page`）；不再使用旧版 `←` 返回图标框（`.brand-back` 仅作兼容保留）。右为单按钮三态主题切换。
2. **居中 5 层 Hero**（遵循 Eyebrow → Headline → Byline → Actions 现代出版物阅读流）：
   - **眉标位会议徽章（`.paper-venue`）**：置于标题**正上方**，使用浅蓝强调软胶囊（`0.8125rem`、下距 `0.875rem`），不打断标题与作者的语义连接。
   - **完整单级标题（单个 `<h1>`）**：无论是否带缩写，整句论文标题作为单一层级平权呈现（`clamp(1.375rem, 2.3vw, 1.6875rem)`、`font-weight: 600`、`line-height: 1.3`、`letter-spacing: -0.022em`、`text-wrap: balance`，占满 `840px` 宽使典型学术标题在桌面端稳定 2 行收口），不把后半段淡化成灰色副标题。
   - **作者列表**：紧接标题下方居中流式排布，个人主页链接默认无下划线，hover 时显示细下划线。
   - **不拦腰折断的紧凑机构列表**：每个机构为完整语义单元（`display: inline-block`），长单位自然独占一行、短单位自动同行，`0.8125rem`、`--text-muted`、紧凑行高 `1.55`，末尾单行 `* Corresponding Author`。
   - **居中操作按钮组**：使用全站统一的 `8px` 圆角按钮（主按钮炭黑实心 `Paper`，次按钮细描边 `Code` / `arXiv` / `Demo`）。
3. **正文阅读区**：
   - 章节标题 `h2` 左对齐并与正文左端齐平。
   - 英文正文桌面端设置 `text-align: justify; hyphens: auto; -webkit-hyphens: auto;`（`<html>` 声明 `lang="en"`），**`@media (max-width: 600px)` 切回 `text-align: left; hyphens: none;`** 防止窄屏词距空洞。
   - 图注加粗 **`Figure N.`** 前缀，所有论文图启用带图注同步的点击放大 Lightbox（`lightbox.js`，原生 `<dialog>`、图注 HTML 镜像、`ResizeObserver` 预留图注高度、滚动锁与滚动条补偿、焦点回归）。在主题图片的触发图声明 `data-lightbox-surface="theme"`；暗底或透明底深色图按当前主题展示，不在灯箱中套白底；普通图不声明。
   - Experimental Results 遵循「全或无」原则：只用文字 + 可视化图，或放完整 `.paper-table` 三线表，不放缺 Baseline 的零散 KPI 卡片。
4. **BibTeX 与极简页脚**：BibTeX 用 2 空格缩进 + 一键 Copy；页脚与组织主页保持一致的极简样式。
