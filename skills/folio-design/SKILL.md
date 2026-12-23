---
name: folio-design
description: 规定个人主页、科研/项目组织主页与单篇论文项目页的统一极简设计系统（Light / Dark / System 三态主题、中性灰阶 Token、单按钮顶栏控件、统一徽标与按钮语义、白底科研图浅深色适配、单列排版与无障碍规范）。用于新建、重构或审查个人主页、学术/开源组织主页、论文项目页或极简技术文档站，使多仓库站点共享同一套克制且主流的视觉语言。
slug: folio-design
displayName: Folio 设计规范
summary: 面向个人主页（Researcher & Builder）、组织索引页与论文项目页的跨站极简设计系统——960px/840px 统一轴线、中性灰阶、1px 细边、三态主题零闪白、默认英文双静态路由与三类页面蓝图，附可直接复用的 CSS/JS 资产。
version: "1.1.1"
author: Ztqing
license: MIT
homepage: https://github.com/Ztqing4Agents/Skills
tags: [design-system, ui, web, dark-mode, academic, portfolio, css]
---

# Folio Design System（给开发者与编码 Agent）

> **克制、主流、同源不同形。** 个人主页、组织主页与论文项目页共享同一套底层色板、字重、顶栏控件、徽标与按钮语义，仅按内容角色选用最合适的版式宽度与信息架构。

## 执行协议与优先级（Agent 进场先读）

1. **先探测，再动手**：先检查目标仓库的框架（纯静态 HTML、Node 构建脚本、Jekyll、Astro 等）、数据文件（如 `data/*.yml`）与现有静态资源，保留合理的数据驱动层，不为套模板而把结构化数据写死成硬编码 HTML。
2. **冲突仲裁顺序**：`用户本轮明确指令 > 仓库既有业务约束 > 本规范四条红线 > 本规范默认组件与版式约定`。
3. **四条不可违背的红线**：
   - **克制用色**：95% 面积使用 Zinc/Neutral 中性灰阶；禁止大面积彩色铺底、霓虹/紫粉渐变与彩色外发光阴影；强调色仅用于文字链接、`:focus-visible` 焦点环与会议/期刊主徽标。
   - **细边代重影**：用 `1px solid var(--border)` 与微弱底色阶区分层级，不用厚重 `box-shadow` 与夸张大圆角（卡片 `12px–14px`）。
   - **几何语义分离**：全站可点击按钮统一 `8px` 圆角矩形（`--radius-sm`），`999px` 全胶囊（`--radius-pill`）专属于不可点击的徽标与标签，避免交互混淆。
   - **去装饰噪音**：标题、导航与列表不使用 Emoji（`🔥🎉🏆` 等）装饰；动效仅做 `150ms ease` 的边框、底色与文字颜色过渡，并完整支持 `prefers-reduced-motion`。
4. **按需加载细则**：根据当前页面类型与子任务只打开对应的 **1–2 份** `references/` 与 `assets/` 文件，无需一次性通读全部文件。
5. **去个人化复用**：规范中所有 `localStorage` 键名（默认 `site.theme`）与品牌文案均按目标项目替换，不硬编码第三方作者或站点信息。

## 按任务开文件（按需加载）

| 任务 | 细则（`references/`） | 可复用资产（`assets/`） |
|---|---|---|
| 定义或校准 Light / Dark 色板、字号、字重、圆角与宽度变量 | [tokens.md](references/tokens.md) | [tokens.css](assets/tokens.css) |
| 实现吸顶顶栏、默认英文双静态路由、三态主题、统一徽标与按钮、白底科研图、带图注 Lightbox、移动端时间线与打印样式 | [components.md](references/components.md) | [theme-boot.html](assets/theme-boot.html) + [theme.js](assets/theme.js) |
| 搭建或重构具体页面：个人主页（`960px`）、组织主页（`960px`）、论文项目页（`840px`） | [pages.md](references/pages.md) | 按需结合上方资产 |

## 三站宽度与角色速查

| 页面类型 | 顶栏/页脚宽 | 主内容宽 | 核心布局特征 |
|---|---|---|---|
| **个人主页**（Researcher & Builder） | `960px` | `960px` | 顶栏与正文严格同轴 → 横向名片 Hero（左头像 + 右信息）→ 可折叠 News → 2 列开源 Projects → 横向 Publications → 移动端自动折行的等宽时间线 |
| **组织 / 作品集合主页** | `960px` | `960px` | 极简通用定位 Hero + 与个人主页同构的**横向图文论文/项目卡片流**（左图右文，一屏可扫读 2–3 篇），默认英文 `/` + 静态中文 `/zh/` |
| **单篇论文项目页** | `960px` | `840px` | 严格单列对齐：5 层居中 Hero（眉标位会议徽章 → 完整单级标题 → 作者 → 不折断紧凑机构 → `8px` 圆角按钮）→ 桌面两端对齐/移动左对齐正文 + `Figure N.` + 带图注 Lightbox + BibTeX |

## 交付前自检

- [ ] 全站严格只用标准字重 `400 / 500 / 600 / 700`；中文大标题 `letter-spacing` 收敛至 `-0.01em` 或 `0`
- [ ] 全站可点击按钮统一 `8px` 圆角矩形，不可点击徽标统一 `0.75rem` 等宽全胶囊（主徽标浅蓝、次级标签中性灰，并排基线对齐）
- [ ] 双语站点统一默认英文（`/`）+ 静态中文（`/zh/`），顶栏使用等宽 `中` ↔ `EN` 切换，URL 即状态，不做自动跳转闪屏
- [ ] Light / Dark / System 三态单按钮循环正常；`<meta name="theme-color">` 置于 Zero-FOUC 内联脚本之前且首帧同步
- [ ] 白底科研图在 Light 下纯白无缝无双层边框（横向卡片由 `.paper-card__media` 整列承接白底），在 Dark 下容器整体降亮（`brightness(0.92) contrast(1.02)`）无灰边；Lightbox 放大同步展示图注
- [ ] 375px 移动端时间线自动改为单列上下堆叠、论文正文切回左对齐、卡片短按钮保持横向 `wrap`，无横向溢出
- [ ] 全站启用 `html { scrollbar-gutter: stable; }` 防抖；补齐 `og:image`、双语自定义 `404.html` 与静态资源 `?v=` 版本缓存刷新，清理未引用旧图标与非站点部署文件
