---
name: folio-design
description: 规定个人主页、科研/项目组织主页与单篇论文项目页的统一极简设计系统（Light / Dark / System 三态主题、中性灰阶 Token、单按钮顶栏控件、统一徽标与按钮语义、白底科研图浅深色适配、单列排版与无障碍规范），并作为个人与多个组织站点共享的单一设计底座源仓。用于新建、重构或审查个人主页、学术/开源组织主页、论文项目页或极简技术文档站，使多仓库站点共享同一套克制且主流的视觉语言与同一份 CSS/JS 资产。
slug: folio-design
displayName: Folio 设计规范
summary: 面向个人主页（Researcher & Builder）、组织索引页与论文项目页的跨站极简设计系统，同时是个人及多个组织站点共享的单一设计底座源仓——960px/840px 统一轴线、中性灰阶、1px 细边、三态主题零闪白、默认英文双静态路由与三类页面蓝图，附统一分层的 tokens/base/card-row/card-grid/paper CSS、工程卡片品牌图标、元信息与安装条、双主题图片与暗底灯箱、按钮主次语义、反色实心 `Z.` 品牌印章与论文子页面包屑、原生跨文档 View Transitions 纯淡化与主题 / Lightbox 柔和过渡，以及 theme-boot/theme/nav/to-top/language/lightbox 脚本（移动端 `☰` 下拉菜单、切语言原地保留滚动位置、返回顶部遇页脚自动停靠），并通过 Tag 自动派发同步下游站点。
version: "1.2.10"
author: Ztqing
license: MIT
homepage: https://github.com/Ztqing4Agents/Skills
tags: [design-system, ui, web, dark-mode, academic, portfolio, css]
---

# Folio Design System（给开发者与编码 Agent）

> **克制、主流、同源不同形。** 个人主页、组织主页与论文项目页共享同一套底层色板、字重、顶栏控件、徽标与按钮语义，仅按内容角色选用最合适的版式宽度与信息架构。本仓库的 `skills/folio-design/assets/` 是这套视觉语言唯一的共享真源。

## 执行协议与优先级（Agent 进场先读）

1. **先探测，再动手**：先检查目标仓库的框架（纯静态 HTML、Node 构建脚本、Jekyll、Astro 等）、数据文件（如 `data/*.yml`）与现有静态资源，保留合理的数据驱动层，不为套模板而把结构化数据写死成硬编码 HTML。
2. **冲突仲裁顺序**：`用户本轮明确指令 > 仓库既有业务约束 > 本规范四条红线 > 本规范默认组件与版式约定`。
3. **四条不可违背的红线**：
   - **克制用色**：95% 面积使用 Zinc/Neutral 中性灰阶；禁止大面积彩色铺底、霓虹/紫粉渐变与彩色外发光阴影；强调色仅用于文字链接、`:focus-visible` 焦点环与会议/期刊主徽标。
   - **细边代重影**：用 `1px solid var(--border)` 与微弱底色阶区分层级，不用厚重 `box-shadow` 与夸张大圆角（卡片 `12px–14px`）。
   - **几何语义分离**：全站可点击按钮统一 `8px` 圆角矩形（`--radius-sm`），`999px` 全胶囊（`--radius-pill`）专属于不可点击的徽标与标签，避免交互混淆。
   - **去装饰噪音**：标题、导航与列表不使用 Emoji（`🔥🎉🏆` 等）装饰；动效仅做 `150ms ease` 的边框、底色与文字颜色过渡，并完整支持 `prefers-reduced-motion`。
4. **按需加载细则**：根据当前页面类型与子任务只打开对应的 **1–2 份** `references/` 与 `assets/` 文件，无需一次性通读全部文件。
5. **主题与文案外置**：全站统一使用 `localStorage` 键 `folio.theme`（`light` | `dark` | `system`）；主题按钮的 `title` / `aria-label` 由页面上的 `data-label-system` / `data-label-light` / `data-label-dark` 提供，主题脚本不硬编码任何站点名或界面文案。

## 按任务开文件（按需加载）

| 任务 | 细则（`references/`） | 可复用资产（`assets/`） |
|---|---|---|
| 定义或校准 Light / Dark 色板、Overlay 令牌、字号、字重、圆角与宽度变量 | [tokens.md](references/tokens.md) | [css/tokens.css](assets/css/tokens.css) |
| 实现吸顶顶栏（`.primary-nav` / `.header-links`、移动端 `☰` 下拉菜单）、反色实心 `.brand-mark` 印章与论文子页面包屑、统一徽标与按钮、`.section-head` / `.page-intro`、白底科研图与双主题图片、`.to-top`（遇页脚自动停靠）、双语 404 与基础打印 | [components.md](references/components.md) | [css/base.css](assets/css/base.css) + [js/theme-boot.js](assets/js/theme-boot.js) + [js/theme.js](assets/js/theme.js) + [js/nav.js](assets/js/nav.js) + [js/to-top.js](assets/js/to-top.js) + [js/language.js](assets/js/language.js) |
| 搭建个人主页或组织主页的横向图文论文卡片流（`36% / minmax(0, 1fr)`，移动端上下堆叠） | [components.md](references/components.md) · [pages.md](references/pages.md) | [css/card-row.css](assets/css/card-row.css) |
| 搭建个人主页的 2 列开源项目 / Skill 网格卡片 | [pages.md](references/pages.md) | [css/card-grid.css](assets/css/card-grid.css) |
| 单篇论文项目页：五层居中 Hero、正文、图注、三线表、BibTeX、Lightbox 与打印 | [pages.md](references/pages.md) · [components.md](references/components.md) | [css/paper.css](assets/css/paper.css) + [js/lightbox.js](assets/js/lightbox.js) |
| 搭建或重构具体页面：个人主页（`960px`）、组织主页（`960px`）、论文项目页（`840px`） | [pages.md](references/pages.md) | 按需结合上方资产；CSS 按 `tokens → base → card-row / card-grid → paper` 保序加载 |

## 三站宽度与角色速查

| 页面类型 | 顶栏/页脚宽 | 主内容宽 | 核心布局特征 |
|---|---|---|---|
| **个人主页**（Researcher & Builder） | `960px` | `960px` | 顶栏与正文严格同轴 → 横向名片 Hero（左头像 + 右信息）→ 可折叠 News → 2 列开源 Projects → 横向 Publications → 移动端自动折行的等宽时间线 |
| **组织 / 作品集合主页** | `960px` | `960px` | 极简通用定位 Hero + 与个人主页同构的**横向图文论文/项目卡片流**（左图右文，一屏可扫读 2–3 篇），默认英文 `/` + 静态中文 `/zh/` |
| **单篇论文项目页** | `960px` | `840px` | 严格单列对齐：5 层居中 Hero（眉标位会议徽章 → 完整单级标题 → 作者 → 不折断紧凑机构 → `8px` 圆角按钮）→ 桌面两端对齐/移动左对齐正文 + `Figure N.` + 带图注 Lightbox + BibTeX |

## 多站点共享底座与 `vendor/` 同步协议

- **唯一真源**：源仓 `Ztqing4Agents/Skills` 的 `skills/folio-design/assets/` 是共享设计资产的唯一真源，所有站点从同一份 CSS/JS 发布物消费，不各自维护分叉副本。
- **下游只读消费**：下游站点（`ztqing.github.io`、`ztqing4sci.github.io`，以及未来 `Ztqing4Agents`、`Ztqing4Harmony` 等）只读消费共享资产，不各自维护分叉副本。
- **派发目标**：`skills/folio-design/sync-targets.json` 的 `targets` 数组决定同步派发目标；新增站点只需追加仓库 `owner/repo`。
- **发版与派发**：发版打 tag `folio-design/vX.Y.Z`，触发 `.github/workflows/folio-sync-dispatch.yml`（也可用 `workflow_dispatch` 的必填 `tag` 输入手动重发）。工作流读取 `skills/folio-design/sync-targets.json`，使用 `FOLIO_DISPATCH_TOKEN` 逐目标调用 GitHub `repository_dispatch` API，发送 `event_type: folio-sync`、`client_payload.tag` 为该 tag 的事件；任一目标失败都会打印错误并以非零状态退出。
- **下游接收**：下游监听 `repository_dispatch`（`types: [folio-sync]`），按 payload 中的不可变 tag 拉取该 tag 对应的 `skills/folio-design/assets/`，落到自己的 `vendor/folio-design/css/` 与 `vendor/folio-design/js/`。
- **加载顺序**：CSS 保序加载 `tokens → base → card-row / card-grid → paper`（按页面需要选用 card-row / card-grid / paper）；JS 中 `theme-boot` 在 `<head>` 样式之前同步执行（Zero-FOUC），`theme.js`、`nav.js`、`to-top.js`、`language.js`、`lightbox.js` 使用 `defer` 异步加载。
- **边界与校验**：禁止手改 `vendor/folio-design/`；站点专属布局（如个人主页 Hero / Timeline）与内容数据留在下游。同步失败不静默，下游需校验版本 / 文件哈希并提交更新。

## 卡片与按钮约定

- **列表卡片按钮的主次语义**：仅指向自有专题页（Project 页 / 论文页）的按钮使用 `.btn-primary`（实心）；所有跳往第三方外部平台（GitHub、npm、SkillHub、Springer、IEEE 等）的按钮统一使用 `.btn-secondary`（描边）。专题页 Hero 顶部可保留 1 个 `.btn-primary` 主行动按钮；主次由跳转目标决定，不按按钮文字或平台名气决定。
- **工程卡片品牌图标（`card-grid.css`）**：可选的 `.project-card__icon` 放在 `.project-card__title a` 内、标题文字左侧，与文字垂直居中。图标统一使用同源托管的 SVG（不使用第三方热链或 Emoji 替代），视觉尺寸 `22×22px`，圆角 `6px`，带 `1px solid var(--border)` 细描边，避免暗底图标在暗色主题中融底；`object-fit: cover`。标题链接含直接子元素图标时由 `a:has(> .project-card__icon)` 自动变为 `inline-flex`，也可在标题上添加 `.project-card__title--with-icon`；无图标卡片保持原排版。

```html
<h3 class="project-card__title project-card__title--with-icon">
  <a href="project.html">
    <img class="project-card__icon" src="assets/icons/project.svg" width="22" height="22" alt="">
    项目名称
  </a>
</h3>
```

## v1.2.8 新增约定

- **工程卡片（`card-grid.css`）**：保留 `.project-card__head`；可按需在标题区前加 `.project-card__meta`，其两端对齐，右侧以 `.project-card__stat` 展示等宽、等宽数字的微指标。`.project-card__title a` 使用与 `.paper-card__title a` 相同的 1px hover 下划线。`.project-card__install` 是可横向滚动的单行命令条：`<code>` 或 `.project-card__command` 放等宽命令，右侧放带 `aria-label` 的 `<button type="button">` 与 `.icon` 复制图标（脚本按站点需要接入）。三条都独立选用。
- **双主题图片（`base.css`）**：在需要随选中主题切换的图片上成对加 `.theme-img--light` / `.theme-img--dark`；只依据根节点 `[data-theme="dark"]` 切换，不跟随 `prefers-color-scheme`。浅色图默认 `display: block`，暗色图默认 `display: none`，暗色主题下互换。
- **暗底灯箱（`lightbox.js` + `paper.css`）**：主题图（含透明底深色 SVG）的触发 `<img>` 加 `data-lightbox-surface="theme"`，打开时 `.lightbox__frame` 加 `.lightbox__frame--theme`，以 `var(--surface)` 和 `filter: none` 展示；重开其他图片时按触发图的值重新判断并移除类，其他值与普通白底科研图保留白底图框及暗色降亮。

```html
<figure class="theme-sample">
  <img class="theme-img--light" src="diagram-light.webp" alt="系统架构">
  <img class="theme-img--dark" data-lightbox-surface="theme" src="diagram-dark.svg" alt="系统架构">
</figure>
```

```html
<section class="project-card">
  <div class="project-card__meta">
    <span class="tag">CLI</span>
    <a class="project-card__stat" href="#">1.2k ★</a>
  </div>
  <h3 class="project-card__title"><a href="#">项目名称</a></h3>
  <div class="project-card__install">
    <code>pip install example</code>
    <button type="button" aria-label="Copy install command"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h10v11H5zM9 8V4h10v11h-4"/></svg></button>
  </div>
</section>
```

## 交付前自检

- [ ] 全站严格只用标准字重 `400 / 500 / 600 / 700`；中文大标题 `letter-spacing` 收敛至 `-0.01em` 或 `0`
- [ ] 全站可点击按钮统一 `8px` 圆角矩形，不可点击徽标统一 `0.75rem` 等宽全胶囊（主徽标浅蓝、次级标签中性灰，并排基线对齐）
- [ ] 列表卡片中仅指向自有专题页（Project / 论文页）的按钮使用 `.btn-primary` 实心样式，跳往 GitHub、npm、SkillHub、Springer、IEEE 等第三方平台的按钮统一 `.btn-secondary` 描边；专题页 Hero 顶部可保留 1 个 `.btn-primary` 主行动按钮
- [ ] 双语站点统一默认英文（`/`）+ 静态中文（`/zh/`），顶栏使用等宽 `中` ↔ `EN` 切换，URL 即状态，不做自动跳转闪屏
- [ ] 全站顶栏统一使用反色实心 `.brand-mark` 印章（Light 黑底白字 / Dark 白底黑字，hover 取 `--action-hover`；桌面 `1.5rem × 1.5rem` / `6px` 圆角，`<= 600px` 为 `1.375rem × 1.375rem` / `5px` 圆角），内联几何 `Z.` SVG 圆点随主题变色；顶栏文字统一 `0.875rem`（`.brand` / `.brand-sep` / `.brand-page` / `.primary-nav a` / `.header-links a` / `.lang-toggle`，保持 `500/600` 与 `line-height: 1.2`；`.brand` gap 桌面 `0.625rem`、`<= 600px` `0.5rem`）；论文子页顶栏为实心印章 + `/ <ShortName>` 面包屑（`.brand-sep` / `.brand-page`），`.brand-page` 加粗深色（`600` / `--text`）、父级 `.brand` 经 `:has(.brand-page)` 降权为 `500` / `--text-secondary`（hover 恢复 `--text`），主页 `.brand` 保持 `600` / `--text`，`<= 600px` 隐藏面包屑并让父级 `.brand` 恢复 `600` / `--text`；`<= 760px` 隐藏 `.primary-nav`、显示 `.nav-toggle`，点击展开紧贴顶栏下方且不撑高顶栏的 `.mobile-nav` 面板（`nav.js`：链接点击 / 外部点击 / `Escape` 归焦 / 拉宽过 `760px` 自动关闭，打印隐藏；菜单链接 `margin-inline: -0.5rem` 抵消左内边距，文字左缘与 `.brand-mark` 左缘同轴）
- [ ] Light / Dark / System 三态单按钮循环正常；统一存储键 `folio.theme`，`<meta name="theme-color">` 置于 `theme-boot.js` 同步脚本之前且首帧同步；主题变更在 `<html>` 上派发 `folio:themechange`（`{ preference, resolved }`）
- [ ] 白底科研图在 Light 下纯白无缝无双层边框（横向卡片由 `.paper-card__media` 整列承接白底），在 Dark 下容器整体降亮（`brightness(0.92) contrast(1.02)`）无灰边；Lightbox 放大同步展示图注
- [ ] 双主题图片按 `[data-theme="dark"]` 成对切换；暗底图灯箱标 `data-lightbox-surface="theme"`，切换图片时只对主题图去白底与降亮滤镜；工程卡片的可选元信息、微指标、标题下划线与安装条不改变既有 `.project-card__head`
- [ ] 工程卡片可选 `.project-card__icon` 位于标题链接内文字左侧并垂直居中，统一同源托管 SVG、`22×22px`、圆角 `6px`、带 `1px solid var(--border)` 细描边；普通标题不强制加图标
- [ ] 共享 CSS 按 `tokens → base → card-row / card-grid → paper` 顺序加载，JS 中 `theme-boot` 内联同步、其余 `defer`；站点专属 Hero / Timeline 样式留在下游，不写进共享 `base.css`
- [ ] 375px 移动端时间线自动改为单列上下堆叠、论文正文切回左对齐、卡片短按钮保持横向 `wrap`，无横向溢出
- [ ] 全站启用 `html { scrollbar-gutter: stable; }` 防抖；补齐 `og:image`、双语自定义 `404.html` 与静态资源 `?v=` 版本缓存刷新，清理未引用旧图标与非站点部署文件
- [ ] `.site-footer` 全尺寸保持对称的 `padding: 1.75rem 0`（无 `1088px` 硬撑规则）；`.to-top` 在页脚进入视口时经 `--to-top-lift` 自动停靠在页脚上边缘上方，`bottom` 不参与 `transition`
- [ ] 原生跨文档视图过渡默认开启（`@view-transition { navigation: auto; }`，`.site-header` / `.to-top` 具名，160ms ease-out 纯淡化）；主题切换仅在用户点击且 resolved 配色实际变化、支持 `document.startViewTransition` 且未开启 reduced-motion 时柔化，首屏 / storage / 系统变更保持瞬时；Lightbox 首次打开 150ms ease-out 纯 opacity 淡入；切语言无 `#hash` 时一次性恢复滚动位置（不存语言偏好），reduced-motion 下上述动画全部禁用
