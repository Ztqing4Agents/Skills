# Pages：三大页面专属版式蓝图

三类页面共享 `tokens.md` 与 `components.md`，通过统一 `960px` 顶栏/页脚外壳与差异化正文结构实现「同源不同形」。

## 1. 个人主页（`960px`，Researcher & Builder）

面向同时展示科研成果与开源工程作品（工具、框架、Skill、插件等）的个人主站，采用现代居中单栏（与顶栏同轴对齐，不退回挤压卡片空间的传统左固定侧栏）：

1. **顶栏（`960px`）**：左为姓名品牌 + 轻量页内锚点（仅显示非空且启用的板块），右为单按钮语言切换（默认英文 `/` ↔ 中文 `/zh/`）+ 单按钮三态主题切换；移动端（`<= 960px`）隐藏多锚点时须配套右下角 `.to-top` 返回顶部按钮。
2. **顶部横向名片（Hero）**：
   - 推荐 **左头像（`156×156px` 圆角方形，`border-radius: 14px` + `1px solid var(--border)`，`fetchpriority="high"`）+ 右信息**，与右侧 4 层信息视觉高度均衡，移动端自动居中折行。
   - 右侧信息：姓名（`clamp(2rem, 4vw, 2.5rem)`、`700`、`line-height: 1.15`）+ 简明定位（身份/单位/地点）+ 1–2 句简介（支持行内链接）+ 可扩展的克制图标链接栏（由数据驱动，支持 `Email`、`GitHub`、所属组织、`Google Scholar`、`ORCID`、`CV` 等按需增减）；一级板块标题 `.section-title` 统一 `1.375rem` / `line-height: 1.25`。
3. **News（近期动态）**：等宽日期列 + 中性正文色单行描述（支持 `**bold**` 与局部 `[text](url)`，禁止整句刷成蓝色链接），去 Emoji；默认展示最新 **5 条**，超出时底部提供轻量「展开全部 / 收起」按钮。`ref` 指向有外链的论文或项目时，仅在句末追加克制的外部链接小图标。
4. **Projects（开源项目与工具）**：**2 列克制网格卡片**（移动端 1 列），含项目名、中性灰分类微标签（如 `Workflow` / `Plugin` / `Skill`）、1–2 句简介、技术栈标签与 `8px` 圆角外链按钮；数据为空时整个板块与导航项自动隐藏。
5. **Publications（代表论文）**：板块右上角挂 `All on <Org> ↗` 链往组织主页；横向卡片与组织主页严格像素同构（`grid-template-columns: 36% minmax(0, 1fr)`，`.paper-card__body` 内边距 `1.375rem 1.5rem`，移动端上下堆叠），左栏 `.paper-card__media` 整列承接 `#FFFFFF` 白底；标题字号 `clamp(1.0625rem, 1.5vw, 1.125rem)`、`line-height: 1.38`、`text-wrap: pretty`（桌面 2 行收口）；单个作者 `<span class="author">` 加 `white-space: nowrap` 防止姓名中间折断；徽标行使用同高的蓝底会议主徽标 + 灰底次级标签（如 `CCF-B`）；摘要精简为 1–2 句，作者行加粗本人姓名时兼容中英文名及尾部 `*`/`†`/括号注释。
6. **Honors / Competitions / Education**：统一采用响应式等宽日期时间线（默认单月日期列宽 `--timeline-date-width: 5.5rem`，Education 等区间日期列表通过 `.timeline--range` 扩展为 `10.5rem`，`<= 600px` 自动切单列上下堆叠）。
7. **数据驱动与可扩展校验**：内容存放于 `data/*.yml`，构建脚本生成 `dist/index.html`、`dist/zh/index.html`、`dist/404.html`、`dist/sitemap.xml` 与 `dist/robots.txt`；链接字段支持开放扩展常见学术/开源类型（如 `arxiv`、`pdf`、`dataset`、`slides`、`video`、`npm`、`pypi`、`releases`），不为僵化白名单阻塞扩展。

## 2. 组织 / 作品集合主页（`960px`）

面向科研组织或个人多论文/多项目索引站：

1. **顶栏（`960px`）**：左为品牌标识与组织名，右为静态双语切换（默认英文 `/` ↔ 中文 `/zh/`）+ 单按钮三态主题切换。
2. **极简通用 Hero**：组织名 + 一句**面向长期扩展的通用定位文案**（不绑死单一细分研究子任务）+ 快捷外链按钮（如 GitHub 组织、个人主页）。
3. **横向论文 / 项目卡片流**：与个人主页严格像素同构采用**横向左右卡片（`36% / minmax(0, 1fr)`，移动端上下）**，左栏 `.paper-card__media` 整列承接 `#FFFFFF` 白底；卡片标题 `clamp(1.0625rem, 1.5vw, 1.125rem)` + `text-wrap: pretty`（桌面 2 行收口）、单个作者 `white-space: nowrap`、1–2 句精简摘要、统一浅蓝会议主徽标与 `8px` 圆角操作按钮；支持未来按年份轻量分组。
4. **干净部署**：发布产物仅包含静态页面与资源，不把 `README.md` 等仓库说明文档一并上传至线上根目录。

## 3. 单篇论文项目页（`840px` 严格单列）

面向顶会/期刊论文的深度展示页，顶栏与页脚保持 `960px` 与组织主页齐平，**Hero、正文、分割线、图框、三线表与 BibTeX 全部严格对齐在 `840px` 同一左右轴线上**：

1. **顶栏（`960px`）**：左为 `← <OrgName>` 返回组织主页，右为单按钮三态主题切换。
2. **居中 5 层 Hero**（遵循 Eyebrow → Headline → Byline → Actions 现代出版物阅读流）：
   - **眉标位会议徽章（`.paper-venue`）**：置于标题**正上方**，使用浅蓝强调软胶囊（`0.8125rem`），不打断标题与作者的语义连接。
   - **完整单级标题（单个 `<h1>`）**：无论是否带缩写，整句论文标题作为单一层级平权呈现（`clamp(1.375rem, 2.3vw, 1.6875rem)`、`font-weight: 600`、`line-height: 1.3`、`text-wrap: balance`，占满 `840px` 宽使典型学术标题在桌面端稳定 2 行收口），不把后半段淡化成灰色副标题。
   - **作者列表**：紧接标题下方居中流式排布，个人主页链接默认无下划线，hover 时显示细下划线。
   - **不拦腰折断的紧凑机构列表**：每个机构为完整语义单元（`display: inline-block`），长单位自然独占一行、短单位自动同行，`0.8125rem`、`--text-muted`、紧凑行高 `1.55`，末尾单行 `* Corresponding Author`。
   - **居中操作按钮组**：使用全站统一的 `8px` 圆角按钮（主按钮炭黑实心 `Paper`，次按钮细描边 `Code` / `arXiv` / `Demo`）。
3. **正文阅读区**：
   - 章节标题 `h2` 左对齐并与正文左端齐平。
   - 英文正文桌面端设置 `text-align: justify; hyphens: auto; -webkit-hyphens: auto;`（`<html>` 声明 `lang="en"`），**`@media (max-width: 600px)` 切回 `text-align: left; hyphens: none;`** 防止窄屏词距空洞。
   - 图注加粗 **`Figure N.`** 前缀，所有论文图启用带图注同步的点击放大 Lightbox。
   - Experimental Results 遵循「全或无」原则：只用文字 + 可视化图，或放完整 `.paper-table` 三线表，不放缺 Baseline 的零散 KPI 卡片。
4. **BibTeX 与极简页脚**：BibTeX 用 2 空格缩进 + 一键 Copy；页脚与组织主页保持一致的极简样式。
