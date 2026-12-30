# 目录与档位

定义仓库文档目录的按需建构规则与各类文档的体量上限。**门禁怎么判在 [gates.md](gates.md)。**

## 目录：按需创建

**单份契约/参考在「根平铺」与「`docs/` 平铺」二选一，通过 `AGENTS.md` 文档地图显式登记；同一类型 ≥ 2 份才建二级子目录。**

| 规模 | 布局 |
|---|---|
| 契约 1 份 + 参考 ≤ 1 份 | 根平铺（`spec.md`、`reference.md`）或 `docs/` 平铺（`docs/spec.md`、`docs/reference.md`），二选一并在文档地图登记 |
| 契约 ≥ 2 份 或 参考 ≥ 2 份 | 建 `docs/contracts/`、`docs/reference/`；同类 ≥ 2 份才建二级目录 |
| 需在仓库归档或自动发布 GitHub Release 正文 | 按需建 `docs/releases/`，文件名与 tag 逐字一致（`vX.Y.Z.md`） |
| 有必须留档但不维护的东西 | 才建 `docs/archive/` |

根目录放「每次开工都会用到」的东西；单份也可平铺在 `docs/`，由文档地图消除位置歧义。多语言 README（如 `README.en.md`）与 `README.md` 同放根目录并保持同构。

**单复数**：`docs/contracts/`、`docs/releases/` 用复数；`docs/reference/`、`docs/archive/` 用单数（勿与 Skill 包内 `references/` 混淆）。

### 完整结构

```
README.md                 ← 根：对外门面（多语言版 README.<lang>.md 同放根）
AGENTS.md                 ← 根：agent 每次开工读
CHANGELOG.md              ← 根：完整版本变更档案
spec.md                   ← 契约（1 份；或与 docs/spec.md 二选一）
reference.md              ← 参考（1 份；或与 docs/reference.md 二选一）
docs/
  spec.md                 ← 契约（1 份，根平铺的替代）
  reference.md            ← 参考（1 份，根平铺的替代）
  contracts/              ← 契约（≥ 2 份）
  reference/              ← 参考（≥ 2 份）
  releases/               ← 面向用户的逐版 Release Notes（按需，vX.Y.Z.md）
  archive/                ← 只读，默认不存在
.agents/
  MEMORY.md               ← 默认本地/宿主自管、不进 git；仅显式白名单入库时才需 `!.agents/MEMORY.md`，且不替代看板与契约
  work/
    BOARD.md              ← 看板
    BOARD-archive.md      ← 完成记录溢出（只追加、时间倒序）
    wip/                  ← <ID>-<slug>.md，删前必须蒸馏
    scratch/              ← 草稿/方案/分析，随时可清空
```

**`契约 / 规范 / 参考` 是头注 `类型:` 的取值；`docs/releases/` 与 `docs/archive/` 是面向发布/归档的特殊目录，不强制贴内部类型头注。** 目录按内容类型分，避免把生命周期与内容类型混为一谈。

### 三条硬规则

- **空目录是罪**——它会邀请人往里塞东西。
- **不要按 PARA 建四层**（Projects/Areas/Resources/Archives）：`Projects` 由看板承担，`Archives` 由 git 承担。
- **目录结构不需要文档说明**（会腐化）；需要的是每份文件自己的头注。

## `archive/`（默认不存在）

- 只在「必须留在仓库、但已不维护」时创建（二进制、外部交付物、法务留档）；
- 每个文件顶部：`归档于 <日期>，由 <新位置 / commit> 取代`；
- **禁止**在里面判断「现在是什么」——它只回答「过去是什么」；
- 内容上的历史**优先交给 git**，archive 只装 git 装不下的东西。

## 档位与行数线（唯一常量表）

**本表是这些数字的唯一真源。** 其余文件只判断、不复述数字；`scripts/check-docs.mjs` 的 `LIMITS` 默认值必须与本表逐项相等——门禁要能离线跑，所以它是唯一允许的常量副本，改表同批改脚本。`.docs-standards.json` 的 `limits` 可按仓库覆盖下表标注「可覆盖」的项，覆盖后以配置为准。

| 对象 | 行数上限 | 字节上限 | 超线时 |
|---|---|---|---|
| 契约（`类型：契约`；单份 `spec.md` / `docs/spec.md`，多份 `docs/contracts/`） | 300 行 | 15 KB（15360 字节，可覆盖 `contractBytes`） | G11 告警 |
| 规范（`类型：规范`，流程/编码规范） | 400 行 | 20 KB（20480 字节，可覆盖 `specBytes`） | G11 告警 |
| 参考（`类型：参考`） | 600 行 | 30 KB（30720 字节，可覆盖 `referenceBytes`） | G11 告警 |
| `AGENTS.md` | 100 行（可覆盖 `agents`） | 6 KB（6144 字节，可覆盖 `agentsBytes`） | G10 告警 |
| `README.md` | 120 行（可覆盖 `readme`） | 无（G13 不做字节与反压行检查） | G13 告警 |
| 反压行（`AGENTS.md` 与带 `规模上限:` 头注的文档，单行长度） | — | 400 字符（可覆盖 `maxLineLength`） | G10 / G11 告警 |
| 参考类 `采集日期` 时效 | 180 天 | — | G5 告警 |
| 看板「待办」表 | 12 行（可覆盖 `boardTodo`） | — | G12 告警 |
| 看板全文 | 70 行（可覆盖 `boardTotal`） | — | G12 告警 |
| 看板「已完成」活跃窗口 | 12 行（可覆盖 `boardDoneWindow`） | — | G12 告警 |
| 项目级 `MEMORY.md` | 60 行（单节 15 行） | — | 无门禁，靠 review（见 [memory.md](memory.md)） |

**双重度量与反压行怎么判**：行数、字节任一越线即告警，反压行超长单行同样告警；字节按 UTF-8 统计整份文件，单行长度按码点计、剥围栏代码块与纯 URL 行，只查 `AGENTS.md` 与带 `规模上限:` 的文档；行数合规而单行超长、字节畸高属压行变形，先删镜像、清墓碑，按 [audit-and-refactor.md](audit-and-refactor.md) 重构而非压缩排版。

**本表只收跨文件复用的体量与时效常量。** 只在单一细则里成立的数值（Release 补丁版 15–20 行、看板「一件事」40 字、README 简短描述 120 字符）就地定义，不搬进来——为了统一而制造一堆指针，比重复更难读。
