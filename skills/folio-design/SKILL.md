---
name: folio-design
description: 规定个人主页、科研/项目组织主页与单篇论文项目页的统一极简设计系统（Light / Dark / System 三态主题、中性灰阶 Token、单按钮顶栏控件、白底科研图浅深色适配、单列排版与无障碍规范）。用于新建、重构或审查个人主页、学术/开源组织主页、论文项目页或极简技术文档站，使多仓库站点共享同一套克制且主流的视觉语言。
slug: folio-design
displayName: Folio 设计规范
summary: 面向个人主页（Researcher & Builder）、组织索引页与论文项目页的跨站极简设计系统——中性灰阶、1px 细边、三态主题零闪白、白底科研图适配与三类页面蓝图，附可直接复用的 CSS/JS 资产。
version: "1.0.0"
author: Ztqing
license: MIT
homepage: https://github.com/Ztqing4Agents/Skills
tags: [design-system, ui, web, dark-mode, academic, portfolio, css]
---

# Folio Design System（给开发者与编码 Agent）

> **克制、主流、同源不同形。** 个人主页、组织主页与论文项目页共享同一套底层色板、字重、顶栏控件与组件规范，仅按内容角色选用最合适的版式宽度与信息架构。

## 执行协议与优先级（Agent 进场先读）

1. **先探测，再动手**：先检查目标仓库的框架（纯静态 HTML、Jekyll、Astro 等）、数据文件（如 `_data/*.yml`）与现有静态资源，保留合理的数据驱动层，不为套模板而把结构化数据写死成硬编码 HTML。
2. **冲突仲裁顺序**：`用户本轮明确指令 > 仓库既有业务约束 > 本规范三条红线 > 本规范默认组件与版式约定`。
3. **三条不可违背的红线**：
   - **克制用色**：95% 面积使用 Zinc/Neutral 中性灰阶；禁止大面积彩色铺底、霓虹/紫粉渐变与彩色外发光阴影；强调色仅用于文字链接、`:focus-visible` 焦点环与会议/状态徽章。
   - **细边代重影**：用 `1px solid var(--border)` 与微弱底色阶区分层级，不用厚重 `box-shadow` 与夸张大圆角（卡片 `12px–14px`）。
   - **去装饰噪音**：标题、导航与列表不使用 Emoji（`🔥🎉🏆` 等）装饰；动效仅做 `150ms ease` 的边框、底色与文字颜色过渡，并完整支持 `prefers-reduced-motion`。
4. **按需加载细则**：根据当前页面类型与子任务只打开对应的 **1–2 份** `references/` 与 `assets/` 文件，无需一次性通读全部文件。
5. **去个人化复用**：规范中所有 `localStorage` 键名（默认 `site.theme` / `site.lang`）与品牌文案均按目标项目替换，不硬编码第三方作者或站点信息。

## 按任务开文件（按需加载）

| 任务 | 细则（`references/`） | 可复用资产（`assets/`） |
|---|---|---|
| 定义或校准 Light / Dark 色板、字号、字重、圆角与宽度变量 | [tokens.md](references/tokens.md) | [tokens.css](assets/tokens.css) |
| 实现吸顶顶栏、单按钮语言/三态主题切换、Zero-FOUC、白底科研图、Lightbox、三线表与打印样式 | [components.md](references/components.md) | [theme-boot.html](assets/theme-boot.html) + [theme.js](assets/theme.js) |
| 搭建或重构具体页面：个人主页（`880px`）、组织主页（`1080px`）、论文项目页（`840px`） | [pages.md](references/pages.md) | 按需结合上方资产 |

## 三站宽度与角色速查

| 页面类型 | 主内容宽 | 核心布局特征 |
|---|---|---|
| **个人主页**（Researcher & Builder） | `880px` | 横向名片 Hero（左信息 + 右 `120px` 圆角方头像）→ 可折叠 News → 2 列开源 Projects 网格 → 横向 Publications → 等宽日期时间线 |
| **组织 / 作品集合主页** | `1080px` | 极简左对齐 Hero + 宽幅论文/项目卡片流（纯白图区无双层框，图与标题均可点击） |
| **单篇论文项目页** | `840px` | 严格单列对齐：5 层居中 Hero（双层标题 → 醒目会议徽章 → 作者 → 不折断紧凑机构 → 胶囊按钮）→ 两端对齐正文 + `Figure N.` 图注 + BibTeX |

## 交付前自检

- [ ] 全站严格只用标准字重 `400 / 500 / 600 / 700`，无 `450 / 550 / 650` 等非标准值
- [ ] Light / Dark / System 三态单按钮循环正常；`<meta name="theme-color">` 置于 Zero-FOUC 内联脚本之前且首帧同步，刷新无闪白
- [ ] 顶栏吸顶毛玻璃生效，带 `id` 锚点已加 `scroll-margin-top: 5rem`，跳转不被遮挡
- [ ] 白底科研图在 Light 下纯白无缝无双层边框，在 Dark 下容器整体纸底降亮（`brightness(0.92)`）无灰边
- [ ] 图片已做 Web 体积压缩（推荐 `≤ 2000px` WebP，单图 `100–300 KB`），且全站无死链与无障碍焦点缺失
- [ ] 375px 移动端顶栏、卡片、表格与代码块均无横向溢出
