#!/usr/bin/env node
/**
 * check-docs.selftest.mjs —— check-docs.mjs 的内置自测（夹具 + 用例）。
 *
 * 存放在仓库根 tests/dev-docs-standards/，不随技能包发布：由源仓
 * `check-docs.mjs --selftest` 动态加载，也可直接
 * `node tests/dev-docs-standards/check-docs.selftest.mjs` 独立运行。
 * 被测能力全部来自 `../../skills/dev-docs-standards/scripts/check-docs.mjs` 的导出：
 * runChecks / splitCells / CONFIG_NAME / WORK_DIR / BOARD_REL / runGit。
 * 夹具建在 os.tmpdir()，不触碰真实仓库；assets 取源仓 skills/dev-docs-standards/assets。
 * 零第三方依赖，Node 18+ ESM。
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  CONFIG_NAME,
  WORK_DIR,
  BOARD_REL,
  LIMITS,
  runGit,
  runChecks,
  splitCells,
} from '../../skills/dev-docs-standards/scripts/check-docs.mjs';

/* ============================================================================
 * 夹具与断言（被测实现见 ../../skills/dev-docs-standards/scripts/check-docs.mjs）
 * ==========================================================================*/
/** 干净仓库夹具：必须全绿（0 red / 0 warn）。 */
function cleanFixtureFiles() {
  return {
    [CONFIG_NAME]: `${JSON.stringify({
      whitelist: ['README.md', 'AGENTS.md', 'CHANGELOG.md', 'spec.md', 'docs/**'],
      idPrefixes: ['U', 'M', 'V', 'D'],
      limits: {
        agents: 100, readme: 120, boardTodo: 12, boardTotal: 70, boardDoneWindow: 12,
      },
      descriptionSource: 'package.json',
    }, null, 2)}\n`,
    'package.json': `${JSON.stringify({ name: 'demo', description: '一个用于自测的最小示例项目。' }, null, 2)}\n`,
    'README.md': [
      '# demo',
      '',
      '一个用于自测的最小示例项目。',
      '',
      '## 用法',
      '',
      '跑 `node scripts/check-docs.mjs` 即可。',
      '',
    ].join('\n'),
    'AGENTS.md': [
      '# AGENTS',
      '',
      '开工先读 `spec.md`，再动手。',
      '',
      '## 硬约束',
      '',
      '1. **只看契约**：写代码前先读 `spec.md`。',
      '',
    ].join('\n'),
    'CHANGELOG.md': [
      '# CHANGELOG',
      '',
      '## [Unreleased]',
      '',
      '### Added',
      '',
      '- 初版门禁脚本。',
      '',
      '## [1.0.0] - 2026-01-02',
      '',
      '### Added',
      '',
      '- 首个版本。',
      '',
    ].join('\n'),
    'spec.md': [
      '# 演示契约',
      '',
      '> 类型：契约',
      '> 读者：开工前要改这个模块的人',
      '> 真源：`demo.js` 里的 `demo()`',
      '> 更新触发：改了导出函数签名',
      '> 规模上限：300',
      '',
      '## 范围',
      '',
      '只覆盖演示模块，编号见 §1.2。',
      '',
      '## 1 结构',
      '',
      '### 1.2 导出',
      '',
      '`demo()` 返回 1。',
      '',
      '## 条款',
      '',
      '`demo()` 恒返回 1（锚点：`demo()`）。',
      '',
      '## 验收',
      '',
      '- `node -e "console.log(require(\'./demo.js\')())"` 输出 1。',
      '',
    ].join('\n'),
  };
}

/** 一份结构完整的看板（两表齐全、分隔行齐全）。 */
function boardFixture({
  todoRows = ['| U1 | P1 | 改门禁 | 待开始 | 打开 `scripts/check-docs.mjs` 改 G12 | spec.md §1.2 | 2026-01-02 |'],
  doneRows = ['| U2 | 2026-01-01 | 建仓库 | — |'],
} = {}) {
  return [
    '# 看板',
    '',
    '## 待办 / 挂起',
    '',
    '| ID | P | 事项 | 状态 | 下一步 | 依据 | 最后动 |',
    '|---|---|---|---|---|---|---|',
    ...todoRows,
    '',
    '## 已完成',
    '',
    '| ID | 完成于 | 一件事 | commit |',
    '|---|---|---|---|',
    ...doneRows,
    '',
  ].join('\n');
}

/** 一份带「文档地图」小节的 AGENTS.md（G8 的地图路径判据用它）。 */
function agentsMapFixture(mapRows, { sectionTitle = '文档地图' } = {}) {
  return [
    '# AGENTS',
    '',
    '开工先读 `spec.md`，再动手。',
    '',
    '## 硬约束',
    '',
    '1. **只看契约**：写代码前先读 `spec.md`。',
    '',
    `## ${sectionTitle}`,
    '',
    '| 类型 | 放哪 |',
    '|---|---|',
    ...mapRows,
    '',
  ].join('\n');
}

/** 在夹具仓库里做一次提交，返回短 sha（git 不可用返回空串）。 */
function commitFixture(root) {
  const add = runGit(root, ['add', '-A']);
  if (!add.ok) return '';
  const commit = runGit(root, [
    '-c', 'user.email=selftest@example.com',
    '-c', 'user.name=selftest',
    'commit', '-q', '--allow-empty', '-m', 'fixture',
  ]);
  if (!commit.ok) return '';
  return runGit(root, ['rev-parse', '--short', 'HEAD']).stdout.trim();
}

/** 出厂模板目录（脚本同级 ../assets）；没有就返回 null。 */
function assetsDir() {
  const dir = path.join(
    path.dirname(fileURLToPath(import.meta.url)),
    '..', '..', 'skills', 'dev-docs-standards', 'assets',
  );
  return fs.existsSync(dir) ? dir : null;
}

/**
 * 用出厂模板搭一个「照模板填完」的最小仓库文件表。
 *
 * 只做模板自己要求的那几件填事（版本日期、采集日期、依据坐标、wip 状态取单值、
 * README 第一段写成 description），不改结构——这样「填完即绿」才是对模板的断言。
 * @param {string} dir assets 目录
 * @returns {object|null} 文件表；模板缺件返回 null
 */
function goldenFilledFiles(dir) {
  const read = (name) => {
    const abs = path.join(dir, name);
    return fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : null;
  };
  const agents = read('agents.template.md');
  const readme = read('readme.template.md');
  const changelog = read('changelog.template.md');
  const spec = read('spec.template.md');
  const reference = read('reference.template.md');
  const board = read('board.template.md');
  const wip = read('wip.template.md');
  if (!agents || !readme || !changelog || !spec || !board) return null;

  const description = '把 demo 模块接进现有服务的最小示例。';
  const files = {
    'AGENTS.md': agents,
    'README.md': readme
      .replace('# <包名> _(<仓库名>)_', '# demo _(demo)_')
      .replace('# <项目名>', '# demo')
      .replace('<一句话简短描述：同语种且存在 package.json 时逐字一致，不超过 120 个字符；中文不贴英文 description>', description),
    'LICENSE': 'MIT\n',
    'CHANGELOG.md': changelog.replace(/YYYY-MM-DD/g, '2026-01-02'),
    'spec.md': spec,
    // 依据用**复合坐标**：一格里同时覆盖「文件+§编号」与「AGENTS.md 硬约束 N」两条规则，
    // 否则那条判据在金样本里永远是空转的
    '.agents/work/BOARD.md': board.replace(
      '`<docs/spec.md#小节标题>`',
      '`reference.md §1` + `AGENTS.md 硬约束 1`',
    ),
    '.agents/work/wip/U1-demo.md': (wip || '').replace('最后动：YYYY-MM-DD', '最后动：2026-01-02'),
    'package.json': `${JSON.stringify({ name: 'demo', description })}\n`,
  };

  if (reference) {
    const filled = reference
      .replace('采集日期：YYYY-MM-DD', '采集日期：2026-11-01')
      .replace('## <结构 / 接口 / 字段>', '## 1 端点');
    files['reference.md'] = filled;
    // 模板注释提到 docs/spec.md 与 docs/reference.md 两种单份平铺形态，金样本一并补齐
    if (agents.includes('docs/spec.md')) files['docs/spec.md'] = files['spec.md'];
    if (agents.includes('docs/reference.md')) files['docs/reference.md'] = filled;
  }

  const whitelist = [
    ...Object.keys(files).filter((rel) => rel.endsWith('.md') && !rel.startsWith('.agents/')),
    'docs/**',
  ];
  files[CONFIG_NAME] = `${JSON.stringify({
    whitelist,
    idPrefixes: ['U', 'M', 'V', 'D'],
    descriptionSource: 'package.json',
  }, null, 2)}\n`;
  return files;
}

/** 在临时目录建夹具仓库并尽量纳入 git index。 */
function makeFixture(files, { git = true } = {}) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'docs-standards-'));
  writeFiles(root, files);
  if (git) {
    const init = runGit(root, ['init', '-q']);
    if (init.ok) runGit(root, ['add', '-A']);
  }
  return root;
}

/** 批量写文件（自动建父目录）。 */
function writeFiles(root, files) {
  for (const [rel, content] of Object.entries(files)) {
    const abs = path.join(root, rel);
    fs.mkdirSync(path.dirname(abs), { recursive: true });
    fs.writeFileSync(abs, content, 'utf8');
  }
}

/** 删临时仓库。 */
function removeFixture(root) {
  try {
    fs.rmSync(root, { recursive: true, force: true });
  } catch {
    /* 清理失败不影响测试结论 */
  }
}

/** 用例「没跑」的信号：与失败区分开，输出 SKIP 并单独计数。 */
class SelftestSkip extends Error {}

/** 抛出一个跳过（例如源仓 assets 缺失，金样本没法搭）。 */
function skipCase(reason) {
  throw new SelftestSkip(reason);
}

/** 断言助手。 */
function assert(condition, message) {
  if (!condition) throw new Error(message);
}

/** 在报告里找符合条件的条目。 */
function findIssue(report, gate, pattern) {
  const all = [...report.red, ...report.warn];
  return all.find((issue) => issue.gate === gate && (pattern ? pattern.test(issue.message) : true));
}

/** 只找 red。 */
function findRed(report, gate, pattern) {
  return report.red.find((issue) => issue.gate === gate && (pattern ? pattern.test(issue.message) : true));
}

/** 只找 warn。 */
function findWarn(report, gate, pattern) {
  return report.warn.find((issue) => issue.gate === gate && (pattern ? pattern.test(issue.message) : true));
}

/**
 * 在干净夹具基础上覆盖 `.docs-standards.json` 的 `limits`（其余配置沿用干净夹具）。
 * @param {object} files 夹具文件表（原地修改并返回）
 * @param {object} limits 要覆盖的 limits 键值
 * @returns {object} files
 */
function withLimits(files, limits) {
  const config = JSON.parse(files[CONFIG_NAME]);
  config.limits = { ...(config.limits || {}), ...limits };
  files[CONFIG_NAME] = `${JSON.stringify(config, null, 2)}\n`;
  return files;
}

/** 生成若干行等长汉字填充（每字 3 字节；行内只有汉字，不会触发 G9/G14 或反压行）。 */
function paddingLines(count, chars) {
  return Array.from({ length: count }, () => '甲'.repeat(chars));
}

/** 失败信息里把报告拍平，便于定位。 */
function describeIssues(report) {
  const list = [...report.red, ...report.warn];
  return list.map((i) => `${i.file}:${i.line} ${i.gate} ${i.message}`).join('; ');
}

/** 按类型造一份「行数与单行长度都合规、字节可调」的契约头注 + 正文。 */
function paddedContract(padCount, padChars) {
  return [
    '> 类型：契约',
    '> 读者：要改领域模块的人',
    '> 真源：`node scripts/verify-domain.mjs`',
    '> 更新触发：领域行为改动',
    '> 规模上限：300',
    '',
    '# 领域契约',
    '',
    '本契约约束领域模块的存储模型与失效重试。',
    '',
    '## 存储模型',
    '',
    ...paddingLines(padCount, padChars),
    '',
    '## 验收',
    '',
    '- 跑 `node scripts/verify-domain.mjs` 全绿。',
    '',
  ].join('\n');
}

/** 造一份「行数与单行长度都合规、字节可调」的规范。 */
function paddedSpec(padCount, padChars) {
  return [
    '> 类型：规范',
    '> 读者：接入规范的工程师',
    '> 真源：`npm test`',
    '> 更新触发：规范条文改动',
    '> 规模上限：400',
    '',
    '# 演示规范',
    '',
    '## 约定',
    '',
    ...paddingLines(padCount, padChars),
    '',
    '## 验收',
    '',
    '- 跑 `npm test` 通过。',
    '',
  ].join('\n');
}

/** 造一份「行数与单行长度都合规、字节可调」的参考。 */
function paddedReference(padCount, padChars) {
  return [
    '> 类型：参考',
    '> 读者：对接外部平台的维护者',
    '> 真源：外部平台文档',
    '> 更新触发：外部平台改版',
    '> 规模上限：600',
    '> 采集日期：2026-11-01',
    '> 来源版本：v3',
    '',
    '# 外部平台行为',
    '',
    '## 1 接口',
    '',
    ...paddingLines(padCount, padChars),
    '',
  ].join('\n');
}

/** 自测用例表：name + 跑法。 */
function selftestCases() {
  return [
    {
      name: '干净仓库 → 全绿 exit 0',
      run() {
        const root = makeFixture(cleanFixtureFiles());
        try {
          const report = runChecks({ root });
          assert(report.red.length === 0, `期待 0 red，实有：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(report.warn.length === 0, `期待 0 warn，实有：${report.warn.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(!report.skip.some((i) => i.gate === 'G1'), 'G1 不应 skip（whitelist 已配置且文件齐全）');
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'exclude 里的目录不参与扫描 → 产品内容不进文档规范',
      run() {
        const files = cleanFixtureFiles();
        files['bundle/SKILL.md'] = '# 技能入口\n\n这是产品内容，不该被文档规范判红。\n';
        files[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'AGENTS.md', 'CHANGELOG.md', 'spec.md', 'docs/**'],
          exclude: ['bundle/**'],
          idPrefixes: ['U', 'M', 'V', 'D'],
          descriptionSource: 'package.json',
        }, null, 2)}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(
            !report.red.some((i) => i.gate === 'G2' && i.file === 'bundle/SKILL.md'),
            'exclude 目录仍被 G2 扫描（G2 的红不带路径，按 file 字段判）',
          );
          assert(report.red.length === 0, `expect 0 red, got: ${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '未配 exclude 时同一份内容 → G2 red（证明 exclude 不是恒真）',
      run() {
        const files = cleanFixtureFiles();
        files['bundle/SKILL.md'] = '# 技能入口\n\n这是产品内容，不该被文档规范判红。\n';
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(
            report.red.some((i) => i.gate === 'G2' && i.file === 'bundle/SKILL.md'),
            '未配 exclude 时应当报「无头注」',
          );
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '白名单外的 md → G1 red',
      run() {
        const files = cleanFixtureFiles();
        files['notes.md'] = '# 随手记\n\n不该出现在仓库里的草稿。\n';
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const hit = findIssue(report, 'G1', /notes\.md/);
          assert(hit, `G1 没报 notes.md：${report.red.map((i) => i.message).join('; ')}`);
          assert(hit.file === 'notes.md', `G1 报错文件应为 notes.md，实为 ${hit.file}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '白名单文件改名 → G1 red 且报「缺失或改名」',
      run() {
        const root = makeFixture(cleanFixtureFiles());
        try {
          fs.renameSync(path.join(root, 'spec.md'), path.join(root, 'spec-old.md'));
          if (runGit(root, ['rev-parse', '--is-inside-work-tree']).ok) {
            runGit(root, ['add', '-A']);
          }
          const report = runChecks({ root });
          const hit = findIssue(report, 'G1', /缺失或改名/);
          assert(hit, `G1 没报「缺失或改名」：${report.red.map((i) => i.message).join('; ')}`);
          assert(/spec\.md/.test(hit.message), `报错应点名 spec.md，实为：${hit.message}`);
          assert(findIssue(report, 'G1', /spec-old\.md/), '改名后的 spec-old.md 也应判「不在白名单」');
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '规模上限写 999 → G3 red',
      run() {
        const files = cleanFixtureFiles();
        files['spec.md'] = files['spec.md'].replace('> 规模上限：300', '> 规模上限：999');
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const hit = findIssue(report, 'G3', /规模上限/);
          assert(hit, `G3 没报：${report.red.map((i) => i.message).join('; ')}`);
          assert(hit.line === 7, `G3 行号应为 7（规模上限所在行，五键头注的第 5 行），实为 ${hit.line}`);
          assert(!findIssue(report, 'G2', /规模上限/), 'G3 命中时 G2 不该再报缺键');
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '看板缺分隔行 → G12 red（首行未被吞）',
      run() {
        const board = [
          '# 看板',
          '',
          '## 待办 / 挂起',
          '',
          '| ID | P | 事项 | 状态 | 下一步 | 依据 | 最后动 |',
          '| U1 | P9 | 改门禁 | 待开始 | 打开 `scripts/check-docs.mjs` 改 G12 | spec.md §1.2 | 2026-01-02 |',
          '',
          '## 已完成',
          '',
          '| ID | 完成于 | 一件事 | commit |',
          '|---|---|---|---|',
          '| U2 | 2026-01-01 | 建仓库 | — |',
          '',
        ].join('\n');
        const root = makeFixture({ ...cleanFixtureFiles(), [`${WORK_DIR}/BOARD.md`]: board });
        try {
          const report = runChecks({ root });
          const sep = findIssue(report, 'G12', /缺分隔行/);
          assert(sep, `G12 没报缺分隔行：${report.red.map((i) => i.message).join('; ')}`);
          const firstRow = findIssue(report, 'G12', /P 取值非法：P9/);
          assert(firstRow, 'G12 没校验缺分隔行后的第一行数据（说明首行被当分隔行吞了）');
          assert(firstRow.line === 6, `首行数据应在第 6 行，实为 ${firstRow.line}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '单元格含 \\| → 不误判切格',
      run() {
        const parsed = splitCells('| U1 | P1 | 切格 A \\| B |');
        assert(parsed.length === 3, `切格数应为 3，实为 ${parsed.length}：${JSON.stringify(parsed)}`);
        assert(parsed[2] === '切格 A | B', `转义未还原：${JSON.stringify(parsed[2])}`);

        const board = boardFixture({
          todoRows: ['| U1 | P1 | 切格 A \\| B | 待开始 | 打开 `scripts/check-docs.mjs` 改 G12 | spec.md §1.2 | 2026-01-03 |'],
        });
        const root = makeFixture({ ...cleanFixtureFiles(), [`${WORK_DIR}/BOARD.md`]: board });
        try {
          const report = runChecks({ root });
          const g12 = [...report.red, ...report.warn].filter((i) => i.gate === 'G12');
          assert(g12.length === 0, `含转义竖线的看板不该有任何 G12 问题：${g12.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'wip/U1-x.md 是目录 → 不崩栈',
      run() {
        const board = boardFixture({
          todoRows: ['| U1 | P1 | 进行中的事 | 进行中 | 打开 `scripts/check-docs.mjs` 改接口 | spec.md §1.2 | 2026-01-04 |'],
        });
        const root = makeFixture({ ...cleanFixtureFiles(), [`${WORK_DIR}/BOARD.md`]: board });
        try {
          fs.mkdirSync(path.join(root, WORK_DIR, 'wip', 'U1-x.md'), { recursive: true });
          fs.writeFileSync(path.join(root, WORK_DIR, 'wip', 'U1-x.md', 'inner.txt'), 'x\n', 'utf8');
          let report;
          assert((() => {
            report = runChecks({ root });
            return true;
          })(), '未预期');
          const all = [...report.red, ...report.warn, ...report.skip];
          assert(!all.some((i) => /EISDIR|ENOTDIR|不是目录/.test(i.message)), `出现非文件条目错误：${all.map((i) => i.message).join('; ')}`);
          const missingWip = findIssue(report, 'G12', /没有 U1-\*\.md/);
          assert(missingWip, `目录不该算 wip 文件，应报「没有 U1-*.md」：${all.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '.agents/work/ 不存在 → G12 skip 且 exit 0',
      run() {
        const root = makeFixture(cleanFixtureFiles());
        try {
          const report = runChecks({ root });
          const skip = report.skip.find((i) => i.gate === 'G12');
          assert(skip, 'G12 应 skip');
          assert(report.red.length === 0, `其余闸应全绿，实有 red：${report.red.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '.agents/work/ 在但无 BOARD.md → G12 red',
      run() {
        const root = makeFixture(cleanFixtureFiles());
        try {
          fs.mkdirSync(path.join(root, WORK_DIR, 'scratch'), { recursive: true });
          const report = runChecks({ root });
          const hit = findIssue(report, 'G12', /BOARD\.md 缺失/);
          assert(hit, `G12 应判红：${[...report.red, ...report.warn, ...report.skip].map((i) => i.message).join('; ')}`);
          assert(!report.skip.some((i) => i.gate === 'G12'), '目录存在时 G12 不该 skip');
          assert(hit.file === BOARD_REL, `报错文件应为 ${BOARD_REL}，实为 ${hit.file}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '缺「真源:」→ G2 red（五键头注）',
      run() {
        const files = cleanFixtureFiles();
        files['spec.md'] = files['spec.md'].replace('> 真源：`demo.js` 里的 `demo()`\n', '');
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const hit = findRed(report, 'G2', /头注缺键：真源/);
          assert(hit, `G2 没报缺 真源：${report.red.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '行内代码里的 file.ext:12 → 不报 G9（裸写的仍报）',
      run() {
        const files = cleanFixtureFiles();
        files['spec.md'] = files['spec.md'].replace(
          '## 验收\n',
          '## 验收\n\n示例：`foo.js:12` 是行内代码，不该被红。裸写 bar.js:34 仍判红。\n',
        );
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const g9 = report.red.filter((i) => i.gate === 'G9');
          assert(g9.length === 1, `G9 应只报裸写的那一条，实报 ${g9.length} 条：${g9.map((i) => i.message).join('; ')}`);
          assert(/bar\.js:34/.test(g9[0].message), `G9 应报 bar.js:34，实为：${g9[0].message}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '行内代码里的「后续版本」→ 不报 G14（裸露的仍报）',
      run() {
        const files = cleanFixtureFiles();
        files['spec.md'] = files['spec.md'].replace(
          '## 验收\n',
          '## 验收\n\n反例：`后续版本` 是被禁的词形。\n\n真正违规：后续版本会补上验收。\n',
        );
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const g14 = report.red.filter((i) => i.gate === 'G14');
          assert(g14.length === 1, `G14 应只报裸露的那一条，实报 ${g14.length} 条：${g14.map((i) => i.message).join('; ')}`);
          assert(/后续版本/.test(g14[0].message), `G14 消息应点名「后续版本」：${g14[0].message}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '编号引用「第 1、4、5 条」不报 G14；「共 12 条用例」报',
      run() {
        const files = cleanFixtureFiles();
        files['spec.md'] = files['spec.md'].replace(
          '## 验收\n',
          // 「第 7 条约定」是编号引用：不抹掉的话 `7 条约` 会被当计数（负向控制点）
          '## 验收\n\n顺手看第 1、4、5 条，都按约定走。另见第 7 条约定。\n\n本模块共 12 条用例。\n',
        );
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const g14 = report.warn.filter((i) => i.gate === 'G14');
          assert(g14.length === 1, `G14 应只报真正的那条计数，实报 ${g14.length} 条：${g14.map((i) => i.message).join('; ')}`);
          assert(/共 12 条/.test(g14[0].message), `G14 应报「共 12 条」，实为：${g14[0].message}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '依据写 docs/nope.md §9.9 → G12 red',
      run() {
        const board = boardFixture({
          todoRows: ['| U1 | P1 | 引用不存在的坐标 | 待开始 | 打开 `spec.md` 补条款 | docs/nope.md §9.9 | 2026-01-03 |'],
        });
        const root = makeFixture({ ...cleanFixtureFiles(), [`${WORK_DIR}/BOARD.md`]: board });
        try {
          const report = runChecks({ root });
          const hit = findRed(report, 'G12', /docs\/nope\.md/);
          assert(hit, `G12 没核依据里的文件：${[...report.red, ...report.warn].map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '依据写不存在的 sha → red（非 git 环境为 warn）',
      run() {
        const board = boardFixture({
          todoRows: ['| U1 | P1 | 引用死 sha | 待开始 | 打开 `spec.md` 补条款 | deadbeef | 2026-01-03 |'],
        });
        const root = makeFixture({ ...cleanFixtureFiles(), [`${WORK_DIR}/BOARD.md`]: board });
        try {
          const isGit = runGit(root, ['rev-parse', '--is-inside-work-tree']).ok;
          const report = runChecks({ root });
          if (isGit) {
            assert(findRed(report, 'G12', /deadbeef/), `git 环境应判红：${[...report.red, ...report.warn].map((i) => i.message).join('; ')}`);
          } else {
            assert(findWarn(report, 'G12', /deadbeef/), `非 git 环境应降级为 warn：${[...report.red, ...report.warn].map((i) => i.message).join('; ')}`);
          }
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '依据写 AGENTS.md 硬约束 99（不存在）→ G12 red',
      run() {
        const board = boardFixture({
          todoRows: ['| U1 | P1 | 引用不存在的硬约束 | 待开始 | 打开 `spec.md` 补条款 | AGENTS.md 硬约束 99 | 2026-01-03 |'],
        });
        const root = makeFixture({ ...cleanFixtureFiles(), [`${WORK_DIR}/BOARD.md`]: board });
        try {
          const report = runChecks({ root });
          const hit = findRed(report, 'G12', /硬约束 99/);
          assert(hit, `G12 没核硬约束坐标：${[...report.red, ...report.warn].map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '文档地图写不存在的 api-old.md → G8 red',
      run() {
        const files = cleanFixtureFiles();
        files['AGENTS.md'] = agentsMapFixture(['| 契约 | `spec.md` |', '| 能力 | `api-old.md` |']);
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const hit = findRed(report, 'G8', /文档地图里的路径不存在：api-old\.md/);
          assert(hit, `G8 没查文档地图里的裸路径：${[...report.red, ...report.warn].map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '文档地图写的路径都存在 → G8 不报',
      run() {
        const files = cleanFixtureFiles();
        files['AGENTS.md'] = agentsMapFixture(['| 契约 | `spec.md` |', '| 变更 | `CHANGELOG.md` |', '| 外链 | [x](https://example.com/a.md) |']);
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const g8 = [...report.red, ...report.warn].filter((i) => i.gate === 'G8');
          assert(g8.length === 0, `地图路径都存在时不该有 G8 问题：${g8.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '一格两路径：只报不存在的 reference.md，不报存在的 docs/reference/',
      run() {
        const files = cleanFixtureFiles();
        files['AGENTS.md'] = agentsMapFixture(['| 参考 | `reference.md` / `docs/reference/` |']);
        const root = makeFixture(files);
        try {
          fs.mkdirSync(path.join(root, 'docs', 'reference'), { recursive: true });
          const report = runChecks({ root });
          const g8 = report.red.filter((i) => i.gate === 'G8');
          assert(g8.length === 1, `应只报 reference.md 一条，实报 ${g8.length} 条：${g8.map((i) => `${i.line} ${i.message}`).join('; ')}`);
          assert(/reference\.md/.test(g8[0].message), `应点名 reference.md：${g8[0].message}`);
          assert(!/docs\/reference\//.test(g8[0].message), `docs/reference/ 存在，不该被报：${g8[0].message}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '同一目标既是链接又是正文路径 → 只报一条（链接优先）',
      run() {
        const files = cleanFixtureFiles();
        files['AGENTS.md'] = agentsMapFixture([], { sectionTitle: '地图' }).replace(
          '| 类型 | 放哪 |\n|---|---|\n',
          '[契约](docs/gone.md) 与 docs/gone.md 指向同一份不存在的文件。\n',
        );
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const g8 = report.red.filter((i) => i.gate === 'G8');
          assert(g8.length === 1, `同一目标应只报一条，实报 ${g8.length} 条：${g8.map((i) => i.message).join('; ')}`);
          assert(/链接目标不存在：docs\/gone\.md/.test(g8[0].message), `链接判据优先，实为：${g8[0].message}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '文档地图里的单段目录 `wip/` 不按仓库根误报',
      run() {
        const files = cleanFixtureFiles();
        files['AGENTS.md'] = agentsMapFixture([
          '| 契约 | `spec.md` |',
          '| 还没做 | `.agents/work/BOARD.md` | 回来读 `wip/` |',
        ]);
        const root = makeFixture(files);
        try {
          fs.mkdirSync(path.join(root, '.agents', 'work', 'wip'), { recursive: true });
          const report = runChecks({ root });
          const g8 = report.red.filter((i) => i.gate === 'G8');
          assert(!g8.some((i) => /路径不存在：wip\//.test(i.message)), `wip/ 是相对说法，不该按仓库根判：${g8.map((i) => i.message).join('; ')}`);
          assert(
            g8.some((i) => /文档地图里的路径不存在：\.agents\/work\/BOARD\.md/.test(i.message)),
            `点开头的路径要按文档地图判：${g8.map((i) => i.message).join('; ')}`,
          );
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '反引号里的坐标/commit：真的不报、坏坐标只报一条',
      run() {
        const board = boardFixture({
          todoRows: [
            '| U1 | P1 | 反引号里的真坐标 | 待开始 | 打开 `spec.md` 补条款 | `spec.md §1.2` | 2026-01-03 |',
            '| U2 | P1 | 反引号里的坏坐标 | 待开始 | 打开 `spec.md` 补验收 | `docs/nope.md §9.9` | 2026-01-04 |',
          ],
          doneRows: [
            '| U3 | 2026-01-01 | 无代码变更 | `—` |',
            '| U4 | 2026-01-02 | 有 commit | `__SHA__` |',
          ],
        });
        const root = makeFixture({ ...cleanFixtureFiles(), [`${WORK_DIR}/BOARD.md`]: board });
        try {
          const sha = commitFixture(root);
          const abs = path.join(root, WORK_DIR, 'BOARD.md');
          const current = fs.readFileSync(abs, 'utf8');
          fs.writeFileSync(
            abs,
            sha ? current.replace('__SHA__', sha) : current.replace('`__SHA__`', '—'),
            'utf8',
          );
          const report = runChecks({ root });
          const g12 = [...report.red, ...report.warn].filter((i) => i.gate === 'G12');
          const others = g12.filter((i) => !/docs\/nope\.md/.test(i.message));
          assert(others.length === 0, `反引号里的真坐标 / commit 不该被报：${others.map((i) => `${i.line} ${i.message}`).join('; ')}`);
          const bad = g12.filter((i) => /docs\/nope\.md/.test(i.message));
          assert(bad.length === 1, `坏坐标应只报一条，实报 ${bad.length} 条：${bad.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '未跟踪的坏 md 不再对全闸隐形 → G2 red',
      run() {
        const root = makeFixture(cleanFixtureFiles());
        try {
          fs.writeFileSync(path.join(root, 'draft-untracked.md'), '# 草稿\n\n没有头注，也没进 index。\n', 'utf8');
          const report = runChecks({ root });
          const hit = findRed(report, 'G2', /无头注/);
          assert(hit, `未跟踪的 md 没被看见：${report.red.map((i) => i.message).join('; ')}`);
          assert(hit.file === 'draft-untracked.md', `应点名 draft-untracked.md，实为 ${hit.file}`);
          assert(
            report.red.some((i) => i.gate === 'G1' && i.file === 'draft-untracked.md'),
            '未跟踪且不在白名单的文件也该 G1 red',
          );
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'chmod 000 的坏 md → 不能与干净仓库同形（G0 red 读不到）',
      run() {
        const root = makeFixture(cleanFixtureFiles());
        const target = path.join(root, 'spec.md');
        try {
          fs.chmodSync(target, 0o000);
          let unreadable = false;
          try {
            fs.readFileSync(target);
          } catch {
            unreadable = true;
          }
          if (!unreadable) return; // root / 无权限模型的环境造不出 EACCES，跳过断言
          const report = runChecks({ root });
          assert(report.red.length > 0, '读不到文件却 0 red：与干净仓库同形，等于默认通过');
          assert(
            report.red.some((i) => i.gate === 'G0' && /读不到（EACCES）/.test(i.message)),
            `应报 G0 red「读不到（EACCES）」：${report.red.map((i) => i.message).join('; ')}`,
          );
        } finally {
          try {
            fs.chmodSync(target, 0o644);
          } catch {
            /* 已删或权限不可改，忽略 */
          }
          removeFixture(root);
        }
      },
    },
    {
      name: '文件名含空格：地图反引号 / %20 链接 / 角括号链接 三种写法全绿',
      run() {
        const refDoc = [
          '# 外部 API',
          '',
          '> 类型：参考',
          '> 读者：接入方',
          '> 真源：外部文档',
          '> 更新触发：上游改版',
          '> 规模上限：600',
          '> 采集日期：2026-11-01',
          '> 来源版本：v3',
          '',
          '## 1 端点',
          '',
          '`GET /items` 返回列表。',
          '',
        ].join('\n');
        const files = cleanFixtureFiles();
        files['docs/reference/api 2024.md'] = refDoc;
        files['AGENTS.md'] = agentsMapFixture([
          '| 外部结构 | `docs/reference/api 2024.md` | 有采集日期 |',
          '| %20 写法 | [链接](docs/reference/api%202024.md) | 同一条目 |',
          '| 角括号写法 | [链接](<docs/reference/api 2024.md>) | 空格原样 |',
        ]);
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const g8 = [...report.red, ...report.warn].filter((i) => i.gate === 'G8');
          assert(g8.length === 0, `带空格的文件三种写法都该可达：${g8.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '金样本：出厂模板照要求填完 → 红/告警/跳过全为空',
      run() {
        const dir = assetsDir();
        if (!dir) skipCase('源仓 assets 缺失，金样本未执行');
        const files = goldenFilledFiles(dir);
        if (!files) skipCase('assets 里缺模板文件，金样本未执行');
        // 金样本必须真的覆盖「AGENTS.md 硬约束 N」这条坐标规则；模板退回项目符号就说明覆盖失效
        assert(
          /^1\.\s*\*\*/m.test(files['AGENTS.md']),
          'AGENTS 模板没有 `1. **…**` 形态的硬约束：`AGENTS.md 硬约束 N` 这条坐标规则在金样本里空转',
        );
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          // 三者都要空：只断言 red 会放过「检查被降级成 skip」与「告警被吞」的回归
          const describe = (list) => list.map((i) => `${i.file}:${i.line} ${i.gate} ${i.message}`).join('; ');
          assert(report.red.length === 0, `照模板填完应当 0 red，实有：${describe(report.red)}`);
          assert(report.warn.length === 0, `照模板填完应当 0 warn，实有：${describe(report.warn)}`);
          assert(report.skip.length === 0, `照模板填完应当 0 skip（有闸被降级为跳过），实有：${describe(report.skip)}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '金样本·原样拷贝：红只能是「占位未填」那一类',
      run() {
        const dir = assetsDir();
        if (!dir) skipCase('源仓 assets 缺失，金样本未执行');
        const read = (name) => {
          const abs = path.join(dir, name);
          return fs.existsSync(abs) ? fs.readFileSync(abs, 'utf8') : null;
        };
        const agents = read('agents.template.md');
        const readme = read('readme.template.md');
        const changelog = read('changelog.template.md');
        const spec = read('spec.template.md');
        const board = read('board.template.md');
        if (!agents || !readme || !changelog || !spec || !board) skipCase('assets 里缺模板，金样本未执行');
        const reference = read('reference.template.md');
        const wip = read('wip.template.md');
        const files = {
          'AGENTS.md': agents,
          'README.md': readme,
          'CHANGELOG.md': changelog,
          'spec.md': spec,
          '.agents/work/BOARD.md': board,
          '.agents/work/wip/U1-demo.md': wip || '',
          'package.json': '{"name":"demo","description":"demo"}\n',
          'LICENSE': 'MIT\n',
        };
        if (reference) files['reference.md'] = reference;
        const whitelist = [
          ...Object.keys(files).filter((rel) => rel.endsWith('.md') && !rel.startsWith('.agents/')),
          'docs/**',
        ];
        files[CONFIG_NAME] = `${JSON.stringify({ whitelist, idPrefixes: ['U', 'M', 'V', 'D'] }, null, 2)}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          // 占位未填该红：模板自己写了「没填完判红是对的」。除了这几类，其他红一律视为真问题。
          const markers = [
            /采集日期 不是/, // reference.template 的 YYYY-MM-DD
            /版本标题不合规/, // CHANGELOG.template 的 YYYY-MM-DD
            /依据 里的文件不存在/, // BOARD.template 的 <docs/x.md §2.1>
            /依据 里没有可校验的坐标/,
            /无头注/, // *.template.md 被当项目文档扫到时
          ];
          const unexplained = report.red.filter((i) => !markers.some((re) => re.test(i.message)));
          assert(
            unexplained.length === 0,
            `原样拷贝出现了「不是占位」的红（模板与门禁有真冲突）：${unexplained.map((i) => `${i.file}:${i.line} ${i.message}`).join('; ')}`,
          );
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'docs/releases/*.md 豁免内部头注与验收，仍受 G9/G14 约束',
      run() {
        const files = cleanFixtureFiles();
        files['docs/releases/v1.0.0.md'] = [
          '# v1.0.0',
          '',
          '## 新增',
          '',
          '- **基础能力**：首个正式版本发布。',
          '',
          '**完整变更记录**：[v1.0.0](https://example.com/releases/tag/v1.0.0)  ',
          '**详细变更日志**：[CHANGELOG.md](https://example.com/blob/main/CHANGELOG.md)',
          '',
        ].join('\n');
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(report.red.length === 0, `Release 文档不应触发 G2/G4 红：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '多语言 README.en.md 豁免内部头注',
      run() {
        const files = cleanFixtureFiles();
        files['README.en.md'] = '# demo\n\n**English** | [简体中文](README.md)\n\nMinimal demo.\n';
        files[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'README.en.md', 'AGENTS.md', 'CHANGELOG.md', 'spec.md', 'docs/**'],
          idPrefixes: ['U', 'M', 'V', 'D'],
          descriptionSource: 'package.json',
        }, null, 2)}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(report.red.length === 0, `README.en.md 不应触发 G2 红：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'G13 跳过 README 顶部导航栏与徽标行，准确匹配首段简介',
      run() {
        const files = cleanFixtureFiles();
        files['README.md'] = [
          '# demo',
          '',
          '**简体中文** | [Changelog](CHANGELOG.md)',
          '',
          '[![license](https://img.shields.io/badge/license-MIT-blue)](CHANGELOG.md)',
          '',
          '一个用于自测的最小示例项目。',
          '',
        ].join('\n');
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const g13 = report.warn.filter((i) => i.gate === 'G13');
          assert(g13.length === 0, `G13 应跳过导航行与徽标行，不应误报：${g13.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'disabledGates 按闸关闭 G2–G4 → 存量无头注文档绿，但 G9 行号仍判红',
      run() {
        const files = cleanFixtureFiles();
        files['docs/legacy.md'] = '# 存量文档\n\n这里有旧风格无头注，且写了 foo.js:42 行号。\n';
        files[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'AGENTS.md', 'CHANGELOG.md', 'spec.md', 'docs/**'],
          disabledGates: ['G2', 'G3', 'G4'],
          idPrefixes: ['U', 'M', 'V', 'D'],
          descriptionSource: 'package.json',
        }, null, 2)}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(!report.red.some((i) => ['G2', 'G3', 'G4'].includes(i.gate)), 'G2–G4 已关闭，不应报红');
          assert(report.red.some((i) => i.gate === 'G9' && i.file === 'docs/legacy.md'), '关闭 G2–G4 不应影响 G9 判红');
          assert(report.skip.some((i) => i.gate === 'G2'), '被关闭的闸应记 skip');
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'workDir 支持自定义目录（.claude/work）与 null 关闭 G12',
      run() {
        const files = cleanFixtureFiles();
        files['.claude/work/BOARD.md'] = boardFixture();
        files[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'AGENTS.md', 'CHANGELOG.md', 'spec.md', 'docs/**'],
          workDir: '.claude/work',
          idPrefixes: ['U', 'M', 'V', 'D'],
          descriptionSource: 'package.json',
        }, null, 2)}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(report.red.length === 0, `自定义 workDir 应正常校验且不被 G1/G2 误扫：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(!report.skip.some((i) => i.gate === 'G12'), '存在 .claude/work/BOARD.md 时 G12 不应 skip');
        } finally {
          removeFixture(root);
        }

        const offFiles = cleanFixtureFiles();
        offFiles[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'AGENTS.md', 'CHANGELOG.md', 'spec.md', 'docs/**'],
          workDir: null,
        }, null, 2)}\n`;
        const offRoot = makeFixture(offFiles);
        try {
          const report = runChecks({ root: offRoot });
          assert(report.skip.some((i) => i.gate === 'G12'), 'workDir: null 时 G12 应 skip');
        } finally {
          removeFixture(offRoot);
        }
      },
    },
    {
      name: 'descriptionSource: null → 跨语种 README 不报 G13 描述不一致',
      run() {
        const files = cleanFixtureFiles();
        files['package.json'] = '{"name":"demo","description":"English package description."}\n';
        files[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'AGENTS.md', 'CHANGELOG.md', 'spec.md', 'docs/**'],
          descriptionSource: null,
        }, null, 2)}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(!report.warn.some((i) => i.gate === 'G13'), 'descriptionSource: null 时 G13 不应报描述不一致');
          assert(report.skip.some((i) => i.gate === 'G13'), 'descriptionSource: null 时 G13 应记 skip');
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'agentFile 配置为自定义入口（如 CLAUDE.md）→ 豁免 G2 头注且受 G10 体量检查',
      run() {
        const files = cleanFixtureFiles();
        delete files['AGENTS.md'];
        files['CLAUDE.md'] = '# CLAUDE\n\n自定义 Agent 入口文件，无内部头注。\n';
        files[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'CLAUDE.md', 'CHANGELOG.md', 'spec.md', 'docs/**'],
          agentFile: 'CLAUDE.md',
          idPrefixes: ['U', 'M', 'V', 'D'],
          descriptionSource: 'package.json',
        }, null, 2)}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(report.red.length === 0, `自定义 agentFile 不应触发 G2 红：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(!report.skip.some((i) => i.gate === 'G10'), '存在自定义 agentFile 时 G10 不应 skip');
        } finally {
          removeFixture(root);
        }
        const badFiles = { ...files, 'spec.md': `${files['spec.md']}\n另见 CLAUDE.md 硬约束 99。\n` };
        const badRoot = makeFixture(badFiles);
        try {
          const badReport = runChecks({ root: badRoot });
          assert(badReport.red.some((i) => i.gate === 'G7' && /CLAUDE\.md 硬约束 99/.test(i.message)), 'G7 应按 agentFile 校验自定义入口的硬约束编号');
        } finally {
          removeFixture(badRoot);
        }
      },
    },
    {
      name: 'Monorepo 多变更日志（changelogs/*.md 与自定义 changelogFiles）受 G6 校验且豁免 G2',
      run() {
        const files = cleanFixtureFiles();
        delete files['CHANGELOG.md'];
        files['changelogs/pkg-a.md'] = '# Changelog · pkg-a\n\n## [Unreleased]\n\n## [1.0.0] - 2026-01-02\n\n### Added\n\n- 初始版本。\n';
        files['packages/foo/CHANGELOG.md'] = '# Changelog · foo\n\n## [Unreleased]\n\n## [0.1.0] - 2026-01-02\n\n### Added\n\n- 首版。\n';
        files[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'AGENTS.md', 'spec.md', 'changelogs/**', 'packages/**', 'docs/**'],
          changelogFiles: ['changelogs/*.md', 'packages/*/CHANGELOG.md'],
          idPrefixes: ['U', 'M', 'V', 'D'],
          descriptionSource: 'package.json',
        }, null, 2)}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(report.red.length === 0, `合规多日志应通过 G2 与 G6：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(!report.skip.some((i) => i.gate === 'G6'), '命中变更日志时 G6 不应 skip');
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: '多份变更日志并存：缺 [Unreleased] / 非法类别只报不合规那份，不误报合规文件',
      run() {
        const files = cleanFixtureFiles();
        delete files['CHANGELOG.md'];
        files['changelogs/pkg-ok.md'] = '# Changelog · ok\n\n## [Unreleased]\n\n## [1.0.0] - 2026-01-02\n\n### Added\n\n- 正常条目。\n';
        files['changelogs/pkg-no-unreleased.md'] = '# Changelog · bad1\n\n## [1.0.0] - 2026-01-02\n\n### Added\n\n- 缺 Unreleased。\n';
        files['changelogs/pkg-bad-cat.md'] = '# Changelog · bad2\n\n## [Unreleased]\n\n## [1.0.0] - 2026-01-02\n\n### Misc\n\n- 非法类别。\n';
        files[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'AGENTS.md', 'spec.md', 'changelogs/**', 'docs/**'],
          idPrefixes: ['U', 'M', 'V', 'D'],
          descriptionSource: 'package.json',
        }, null, 2)}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const g6 = report.red.filter((i) => i.gate === 'G6');
          assert(g6.some((i) => i.file === 'changelogs/pkg-no-unreleased.md' && /Unreleased/.test(i.message)), '缺 ## [Unreleased] 必须判红');
          assert(g6.some((i) => i.file === 'changelogs/pkg-bad-cat.md' && /Misc/.test(i.message)), '非法类别 ### Misc 必须判红');
          assert(!g6.some((i) => i.file === 'changelogs/pkg-ok.md'), `合规的 changelogs/pkg-ok.md 不应被误报：${g6.map((i) => `${i.file} ${i.message}`).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'changelogFiles 全部未命中 → G6 记 skip 而非判红',
      run() {
        const files = cleanFixtureFiles();
        delete files['CHANGELOG.md'];
        files[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'AGENTS.md', 'spec.md', 'docs/**'],
          changelogFiles: ['CHANGELOG.md', 'changelogs/*.md'],
          idPrefixes: ['U', 'M', 'V', 'D'],
          descriptionSource: 'package.json',
        }, null, 2)}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(!report.red.some((i) => i.gate === 'G6'), `未命中任何变更日志时 G6 不应判红：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(report.skip.some((i) => i.gate === 'G6'), '未命中任何变更日志时 G6 应记 skip');
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'G10 字节上限：行数合规但字节超限 → warn；未超 → 不 warn',
      run() {
        // 正向：50 行 < 100 行，但 90 行汉字撑到 ~9 KB > 6144 字节
        const big = cleanFixtureFiles();
        big['AGENTS.md'] = ['# AGENTS', '', '## 项目概览', '', ...paddingLines(50, 60), ''].join('\n');
        const bigRoot = makeFixture(big);
        try {
          const report = runChecks({ root: bigRoot });
          assert(report.red.length === 0, `字节超限只是告警，不该判红：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          const hit = findWarn(report, 'G10', /字节/);
          assert(hit, `G10 应报字节超限：${report.warn.map((i) => i.message).join('; ')}`);
          const bytes = Buffer.byteLength(big['AGENTS.md'], 'utf8');
          assert(hit.message.includes(`${bytes} 字节`) && hit.message.includes(`上限 ${LIMITS.agentsBytes}`), `告警文案应含实际字节数与上限：${hit.message}`);
          assert(!report.warn.some((i) => i.gate === 'G10' && /行 >/.test(i.message)), '行数合规（50 < 100）不该报行数告警');
        } finally {
          removeFixture(bigRoot);
        }
        // 负向：小体积 AGENTS.md 不该有 G10 告警；阈值调到更低后才告警
        const small = cleanFixtureFiles();
        small['AGENTS.md'] = ['# AGENTS', '', '## 项目概览', '', ...paddingLines(20, 30), ''].join('\n');
        const smallRoot = makeFixture(small);
        try {
          const report = runChecks({ root: smallRoot });
          assert(!report.warn.some((i) => i.gate === 'G10'), `字节未超不应告警：${report.warn.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(smallRoot);
        }
        const tightened = withLimits({ ...small }, { agentsBytes: 1000 });
        const tightRoot = makeFixture(tightened);
        try {
          const report = runChecks({ root: tightRoot });
          const hit = findWarn(report, 'G10', /字节/);
          assert(hit && hit.message.includes('上限 1000'), `调小 agentsBytes 应生效：${report.warn.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(tightRoot);
        }
      },
    },
    {
      name: 'G11 字节上限：契约/规范/参考行数合规但字节超限各自 warn；未超不报；limits 覆盖生效',
      run() {
        const cases = [
          { rel: 'docs/contracts/domain.md', text: paddedContract(130, 40), limitKey: 'contractBytes', limit: LIMITS.contractBytes },
          { rel: 'docs/spec/guide.md', text: paddedSpec(200, 40), limitKey: 'specBytes', limit: LIMITS.specBytes },
          { rel: 'docs/reference/api.md', text: paddedReference(260, 40), limitKey: 'referenceBytes', limit: LIMITS.referenceBytes },
        ];
        for (const item of cases) {
          // 正向：行数合规（147/215/273 远低于 300/400/600），字节越线
          const files = cleanFixtureFiles();
          files['spec.md'] = paddedContract(0, 0); // 根 spec.md 本身合规，避免干扰
          files[item.rel] = item.text;
          const root = makeFixture(files);
          const bytes = Buffer.byteLength(item.text, 'utf8');
          try {
            const report = runChecks({ root });
            assert(bytes > item.limit, `夹具应超限：${item.rel} ${bytes} 字节`);
            const hit = findWarn(report, 'G11', /字节/);
            assert(hit, `${item.rel} 应触发 G11 字节告警：${report.warn.map((i) => i.message).join('; ')}`);
            assert(hit.file === item.rel, `G11 字节告警应落在 ${item.rel}，实为 ${hit.file}`);
            assert(hit.message.includes(`${bytes} 字节`) && hit.message.includes(`上限 ${item.limit} 字节`), `告警文案应含实际字节数与上限：${hit.message}`);
            assert(!report.warn.some((i) => i.gate === 'G11' && i.file === item.rel && /行 >/.test(i.message)), `${item.rel} 行数合规，不该报行数告警`);

            // 负向：同一份文档不配 limits 时把字节上限调大 → 不告警
            const filesBig = { ...files };
            withLimits(filesBig, { [item.limitKey]: bytes + 100 });
            const bigRoot = makeFixture(filesBig);
            try {
              const bigReport = runChecks({ root: bigRoot });
              assert(!bigReport.warn.some((i) => i.gate === 'G11' && /字节/.test(i.message)), `调大 ${item.limitKey} 后应不告警：${bigReport.warn.map((i) => i.message).join('; ')}`);
            } finally {
              removeFixture(bigRoot);
            }
          } finally {
            removeFixture(root);
          }
        }

        // 调小阈值：原本合规的小文档也告警
        const small = cleanFixtureFiles();
        small['spec.md'] = paddedContract(0, 0);
        small['docs/contracts/tiny.md'] = paddedContract(0, 0);
        withLimits(small, { contractBytes: 100 });
        const smallRoot = makeFixture(small);
        try {
          const report = runChecks({ root: smallRoot });
          const hit = findWarn(report, 'G11', /字节/);
          assert(hit && hit.file === 'docs/contracts/tiny.md' && hit.message.includes('上限 100 字节'), `调小 contractBytes 应生效：${report.warn.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(smallRoot);
        }
      },
    },
    {
      name: 'G10 反压行：AGENTS.md 单行 > maxLineLength 告警（逐行带行号）；围栏内/纯 URL 不误报；可配置',
      run() {
        const files = cleanFixtureFiles();
        const longUrl = `https://example.com/${'a'.repeat(500)}`;
        files['AGENTS.md'] = [
          '# AGENTS', // 1
          '',
          '开工先读 `spec.md`。',
          '',
          '## 约定',
          '',
          '甲'.repeat(LIMITS.maxLineLength + 1), // 7: 超长正文行
          '',
          '```text',
          '乙'.repeat(LIMITS.maxLineLength + 50), // 10: 围栏代码块内，不算正文
          '```',
          '',
          longUrl, // 13: 纯 URL 行，剥完不计
          '',
          `| 项 | 验证 |`,
          `|---|---|`,
          `| 接口 | ${longUrl} |`, // 17: 表格里只有 URL，剥完不超
          `| 说明 | ${'丙'.repeat(LIMITS.maxLineLength + 1)} |`, // 18: 表格里的超长正文要报
          '',
          `正好四百：${'丁'.repeat(LIMITS.maxLineLength - '正好四百：'.length)}`, // 20: 恰好等于上限，不报
          '',
        ].join('\n');
        // 行数 21 < 100，且正文全是汉字/URL，无 G9/G14 触发点
        files['AGENTS.md'] = files['AGENTS.md'].replace('开工先读 `spec.md`。', '开工前先读书面约定。');
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(report.red.length === 0, `反压行只是告警，不该判红：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          const g10 = report.warn.filter((i) => i.gate === 'G10' && /反压行/.test(i.message));
          const hitLines = g10.map((i) => i.line);
          assert(hitLines.includes(7), `第 7 行超长正文应告警：${JSON.stringify(hitLines)}`);
          assert(hitLines.includes(18), `第 18 行超长表格行应告警：${JSON.stringify(hitLines)}`);
          assert(!hitLines.includes(10), '围栏代码块内的超长行不应告警');
          assert(!hitLines.includes(13), '纯 URL 行不应告警');
          assert(!hitLines.includes(17), '仅含 URL 的表格验证列不应告警');
          assert(!hitLines.includes(20), '恰好等于上限的行不应告警');
          assert(g10.length === 2, `应只命中 2 行超长行，实报 ${g10.length} 行：${g10.map((i) => `${i.line} ${i.message}`).join('; ')}`);
          const line7 = g10.find((i) => i.line === 7);
          assert(line7.message.includes(`上限 ${LIMITS.maxLineLength} 字符`), `告警应说明单行长度上限：${line7.message}`);
          assert(/单行长度 401 字符/.test(line7.message), `告警应含实际单行长度：${line7.message}`);
          // 行数、字节都合规时单行超长仍能触发
          assert(!report.warn.some((i) => i.gate === 'G10' && /行 >|字节/.test(i.message)), '夹具行数/字节应都合规，仅由反压行触发');
          assert(!report.warn.some((i) => i.gate === 'G11'), 'G10 只查 agentFile，G11 不应被 AGENTS.md 触发');
        } finally {
          removeFixture(root);
        }

        // 可配置：调大 maxLineLength 后同一份文档不再告警
        const relaxed = { ...files };
        withLimits(relaxed, { maxLineLength: 500 });
        const relaxedRoot = makeFixture(relaxed);
        try {
          const report = runChecks({ root: relaxedRoot });
          assert(!report.warn.some((i) => i.gate === 'G10' && /反压行/.test(i.message)), `调大 maxLineLength 后不应再告警：${report.warn.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(relaxedRoot);
        }
      },
    },
    {
      name: 'G11 反压行：带规模上限的契约/规范/参考单行超长 → 各自 warn；围栏内/纯 URL 不报；maxLineLength 可配置',
      run() {
        const longUrl = `https://example.com/${'x'.repeat(450)}`;
        const doc = (type, cap, title) => [
          `> 类型：${type}`,
          '> 读者：要改这个模块的人',
          '> 真源：`npm test`',
          '> 更新触发：模块行为改动',
          `> 规模上限：${cap}`,
          ...(type === '参考' ? ['> 采集日期：2026-11-01', '> 来源版本：v3'] : []),
          '',
          `# ${title}`,
          '',
          '## 范围',
          '',
          '只覆盖演示模块。',
          '',
          '## 约定',
          '',
          `正文超长行：${'甲'.repeat(420)}`, // 行：正文单行超过 400
          '',
          '```text',
          `围栏里的超长行 ${'乙'.repeat(420)}`, // 围栏内不报
          '```',
          '',
          longUrl, // 纯 URL 不报
          '',
          `| 字段 | 说明 |`,
          `|---|---|`,
          `| 地址 | ${longUrl} |`, // 表格里仅 URL 的列不报
          `| 备注 | ${'丙'.repeat(420)} |`, // 表格超长正文要报
          '',
          '## 验收',
          '',
          '- 跑 `npm test`。',
          '',
        ].join('\n');
        // 行号：契约/规范五键头注 → 正文超长行在第 15 行、表格超长行在第 26 行；
        // 参考多两行头注（采集日期/来源版本）→ 顺延为第 17 / 28 行。
        const targets = [
          ['docs/contracts/domain.md', doc('契约', 300, '领域契约'), 15, 26],
          ['docs/spec/guide.md', doc('规范', 400, '演示规范'), 15, 26],
          ['docs/reference/api.md', doc('参考', 600, '外部 API'), 17, 28],
        ];
        for (const [rel, text, proseLine, tableLine] of targets) {
          const files = cleanFixtureFiles();
          files['spec.md'] = paddedContract(0, 0);
          files[rel] = text;
          const root = makeFixture(files);
          try {
            const report = runChecks({ root });
            assert(report.red.length === 0, `${rel} 反压行只是告警，不该判红：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
            const g11 = report.warn.filter((i) => i.gate === 'G11' && i.file === rel && /反压行/.test(i.message));
            const hitLines = g11.map((i) => i.line);
            assert(hitLines.includes(proseLine), `${rel} 第 ${proseLine} 行正文超长应告警：${JSON.stringify(hitLines)}`);
            assert(hitLines.includes(tableLine), `${rel} 第 ${tableLine} 行表格超长应告警：${JSON.stringify(hitLines)}`);
            assert(!hitLines.includes(proseLine + 3), `${rel} 围栏内超长行不应告警`);
            assert(!hitLines.includes(proseLine + 6), `${rel} 纯 URL 行不应告警`);
            assert(!hitLines.includes(tableLine - 1), `${rel} 仅含 URL 的验证列不应告警`);
            assert(g11.length === 2, `${rel} 应只命中 2 行超长行，实报 ${g11.length} 行：${g11.map((i) => `${i.line} ${i.message}`).join('; ')}`);
            assert(!report.warn.some((i) => i.gate === 'G11' && i.file === rel && /行 >|字节/.test(i.message)), `${rel} 行数/字节应都合规，仅由反压行触发`);
          } finally {
            removeFixture(root);
          }
        }
        // 可配置 maxLineLength：调大后同一份契约不再报反压行
        const relaxed = cleanFixtureFiles();
        relaxed['spec.md'] = paddedContract(0, 0);
        relaxed['docs/contracts/domain.md'] = targets[0][1];
        withLimits(relaxed, { maxLineLength: 500 });
        const relaxedRoot = makeFixture(relaxed);
        try {
          const report = runChecks({ root: relaxedRoot });
          assert(!report.warn.some((i) => i.gate === 'G11' && /反压行/.test(i.message)), `调大 maxLineLength 后不应再告警：${report.warn.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(relaxedRoot);
        }
      },
    },
    {
      name: 'limits 非法值（非正数/字符串/布尔）安全忽略回退默认，不崩溃',
      run() {
        const files = cleanFixtureFiles();
        withLimits(files, {
          agentsBytes: 0, contractBytes: -1, specBytes: '100', referenceBytes: null, maxLineLength: 0.5,
          agents: '600', readme: false, boardTodo: -5, boardTotal: 'x', boardDoneWindow: 0,
        });
        // 再塞一份会触发默认字节上限的 AGENTS.md（~9 KB > 6144 默认）
        files['AGENTS.md'] = ['# AGENTS', '', '## 项目概览', '', ...paddingLines(50, 60), ''].join('\n');
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(report.red.length === 0, `非法 limits 值不应导致崩溃或判红：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          const hit = findWarn(report, 'G10', /字节/);
          assert(hit && hit.message.includes(`上限 ${LIMITS.agentsBytes} 字节`), `非法 agentsBytes 应回退到默认 ${LIMITS.agentsBytes}：${report.warn.map((i) => i.message).join('; ')}`);
          assert(!report.warn.some((i) => i.gate === 'G10' && /行 >/.test(i.message)), '非法 agents 值应回退默认 100 行，50 行不告警');
          assert(!report.warn.some((i) => i.gate === 'G10' && /反压行/.test(i.message)), 'maxLineLength=0.5 取整为 0 应回退默认 400，不误报');
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'G4 松绑·正向：契约按领域分节（无 ## 条款）+ 导语范围 + 真源指向可执行验证 → 通过',
      run() {
        const files = cleanFixtureFiles();
        files['spec.md'] = [
          '# 领域契约',
          '',
          '> 类型：契约',
          '> 读者：要改领域模块的人',
          '> 真源：`node scripts/verify-domain.mjs`',
          '> 更新触发：领域行为改动',
          '> 规模上限：300',
          '',
          '本契约约束存储模型、失效重试与幂等三个领域；不覆盖网关。', // 导语：头注之后、首个 ## 之前
          '',
          '## 存储模型',
          '',
          '记录以主键排序持久化。',
          '',
          '## 失效与重试',
          '',
          '连续失败三次进入退避。',
          '',
          '## 幂等',
          '',
          '同一请求号只生效一次。',
          '',
        ].join('\n');
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const g4 = report.red.filter((i) => i.gate === 'G4');
          assert(g4.length === 0, `领域分节 + 导语 + 真源可执行验证应通过 G4：${g4.map((i) => i.message).join('; ')}`);
          assert(report.red.length === 0, `整份应为 0 red：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'G4 松绑·正向：真源可执行验证的多种形态（可重跑命令 / 测试文件 / 校验脚本）均算验收入口',
      run() {
        const truths = [
          '`npm test`',
          '`pnpm test -- -t domain`',
          '`node scripts/check-docs.mjs --root .`',
          '`pytest tests/`',
          '`curl -f http://127.0.0.1:8080/health`',
          '`go test ./...`',
          '`cargo test --workspace`',
          '`make check`',
          '`just verify`',
          '`python -m pytest tests/`',
          '`python3 scripts/verify.py`',
          '`uv run pytest`',
          '`bash scripts/check.sh`',
          '`sh scripts/verify.sh`',
          '`tests/domain.mjs` 里的断言',
          '`src/__tests__/retry.ts`',
          '`scripts/verify-domain.mjs`',
          '行为以 `demo.test.js` 为准',
          '`scripts/test_retry.py`',
        ];
        for (const truth of truths) {
          const files = cleanFixtureFiles();
          files['spec.md'] = [
            '# 领域契约',
            '',
            '> 类型：契约',
            '> 读者：要改领域模块的人',
            `> 真源：${truth}`,
            '> 更新触发：领域行为改动',
            '> 规模上限：300',
            '',
            '## 范围',
            '',
            '只覆盖领域模块。',
            '',
            '## 存储模型',
            '',
            '记录以主键排序持久化。',
            '',
          ].join('\n');
          const root = makeFixture(files);
          try {
            const report = runChecks({ root });
            const g4 = report.red.filter((i) => i.gate === 'G4');
            assert(g4.length === 0, `真源「${truth}」应算可执行验证入口：${g4.map((i) => i.message).join('; ')}`);
          } finally {
            removeFixture(root);
          }
        }
        // 非可执行的真源仍是「缺验收入口」：只提文档 / 符号名不算
        const nonExecutable = ['`demo.js` 里的 `demo()`', '`README.md` 第 3 节', '见团队 wiki', '`docs/notes.md`'];
        for (const truth of nonExecutable) {
          const files = cleanFixtureFiles();
          files['spec.md'] = [
            '# 领域契约',
            '',
            '> 类型：契约',
            '> 读者：要改领域模块的人',
            `> 真源：${truth}`,
            '> 更新触发：领域行为改动',
            '> 规模上限：300',
            '',
            '## 范围',
            '',
            '只覆盖领域模块。',
            '',
            '## 存储模型',
            '',
            '记录以主键排序持久化。',
            '',
          ].join('\n');
          const root = makeFixture(files);
          try {
            const report = runChecks({ root });
            assert(findRed(report, 'G4', /验收\/验证入口/), `真源「${truth}」不可执行，应判缺验收/验证入口：${report.red.map((i) => i.message).join('; ')}`);
          } finally {
            removeFixture(root);
          }
        }
      },
    },
    {
      name: 'G4 松绑·正向：## 验证 章节、## 验收清单 前缀标题、既有三节契约均通过；规范仍要求含「验收」的 ##',
      run() {
        // ## 验证 章节充当验收入口（范围说明由 ## 范围 章节提供）
        const verifyFiles = cleanFixtureFiles();
        verifyFiles['spec.md'] = [
          '# 领域契约',
          '',
          '> 类型：契约',
          '> 读者：要改领域模块的人',
          '> 真源：`demo.js` 里的 `demo()`',
          '> 更新触发：领域行为改动',
          '> 规模上限：300',
          '',
          '## 范围',
          '',
          '只覆盖领域模块的存储与重试。',
          '',
          '## 存储模型',
          '',
          '记录以主键排序持久化。',
          '',
          '## 验证',
          '',
          '- 跑 `node -e "console.log(1)"` 输出 1。',
          '',
        ].join('\n');
        // 导语 + ## 验收清单
        const leadFiles = cleanFixtureFiles();
        leadFiles['spec.md'] = [
          '# 领域契约',
          '',
          '> 类型：契约',
          '> 读者：要改领域模块的人',
          '> 真源：`demo.js` 里的 `demo()`',
          '> 更新触发：领域行为改动',
          '> 规模上限：300',
          '',
          '本契约管领域模块的存储与重试。',
          '',
          '## 存储模型',
          '',
          '记录以主键排序持久化。',
          '',
          '## 验收清单',
          '',
          '- 跑 `node -e "console.log(1)"` 输出 1。',
          '',
        ].join('\n');
        for (const [label, files] of [['## 验证 章节', verifyFiles], ['导语 + ## 验收清单', leadFiles]]) {
          const root = makeFixture(files);
          try {
            const report = runChecks({ root });
            assert(!report.red.some((i) => i.gate === 'G4'), `${label} 应通过 G4：${report.red.filter((i) => i.gate === 'G4').map((i) => i.message).join('; ')}`);
          } finally {
            removeFixture(root);
          }
        }
        // 既有三节契约继续通过（干净夹具的 spec.md 就是 ## 范围 / ## 条款 / ## 验收）
        const cleanRoot = makeFixture(cleanFixtureFiles());
        try {
          const report = runChecks({ root: cleanRoot });
          assert(!report.red.some((i) => i.gate === 'G4'), `既有三节契约应继续通过：${report.red.map((i) => i.message).join('; ')}`);
          assert(report.red.length === 0, `三节契约应 0 red：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
        } finally {
          removeFixture(cleanRoot);
        }
        // 规范：含「验收」的 ## 仍必需；没有则红
        const specNoAccept = cleanFixtureFiles();
        specNoAccept['spec.md'] = paddedContract(0, 0);
        specNoAccept['docs/spec/guide.md'] = [
          '> 类型：规范',
          '> 读者：接入规范的工程师',
          '> 真源：`npm test`',
          '> 更新触发：规范条文改动',
          '> 规模上限：400',
          '',
          '# 演示规范',
          '',
          '## 约定',
          '',
          '条文一。',
          '',
          '## 验证',
          '',
          '- 跑 `npm test`。',
          '',
        ].join('\n');
        const specRoot = makeFixture(specNoAccept);
        try {
          const report = runChecks({ root: specRoot });
          const hit = findRed(report, 'G4', /含「验收」/);
          assert(hit && hit.file === 'docs/spec/guide.md', `规范缺含「验收」的 ## 章节应判红（## 验证 不替代）：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
        } finally {
          removeFixture(specRoot);
        }
        const specOk = cleanFixtureFiles();
        specOk['spec.md'] = paddedContract(0, 0);
        specOk['docs/spec/guide.md'] = paddedSpec(0, 0);
        const specOkRoot = makeFixture(specOk);
        try {
          const report = runChecks({ root: specOkRoot });
          assert(!report.red.some((i) => i.gate === 'G4'), `规范含 ## 验收 应通过：${report.red.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(specOkRoot);
        }
      },
    },
    {
      name: 'G4 松绑·负向：缺范围说明判红；缺验收/验证入口判红；两者都缺各报一条',
      run() {
        const bare = (header, body) => [header, '', ...body].join('\n');
        const contract = (truth, body) => [
          '# 领域契约',
          '',
          '> 类型：契约',
          '> 读者：要改领域模块的人',
          `> 真源：${truth}`,
          '> 更新触发：领域行为改动',
          '> 规模上限：300',
          '',
          ...body,
          '',
        ].join('\n');
        // 缺范围说明：无 ## 范围，也没有导语（头注后直接进 ##）；真源可执行 → 只报缺范围
        const noScope = cleanFixtureFiles();
        noScope['spec.md'] = contract('`npm test`', ['## 存储模型', '', '记录以主键排序持久化。', '', '## 验收', '', '- 跑 `npm test`。']);
        const noScopeRoot = makeFixture(noScope);
        try {
          const report = runChecks({ root: noScopeRoot });
          const g4 = report.red.filter((i) => i.gate === 'G4');
          assert(g4.length === 1 && /范围说明/.test(g4[0].message), `缺范围说明应只报一条范围红：${g4.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(noScopeRoot);
        }
        // 缺验收/验证入口：有 ## 范围，无验收/验证章节，真源只是文档/符号 → 只报缺入口
        const noEntry = cleanFixtureFiles();
        noEntry['spec.md'] = contract('`demo.js` 里的 `demo()`', ['## 范围', '', '只覆盖领域模块。', '', '## 存储模型', '', '记录以主键排序持久化。']);
        const noEntryRoot = makeFixture(noEntry);
        try {
          const report = runChecks({ root: noEntryRoot });
          const g4 = report.red.filter((i) => i.gate === 'G4');
          assert(g4.length === 1 && /验收\/验证入口/.test(g4[0].message), `缺验收/验证入口应只报一条入口红：${g4.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(noEntryRoot);
        }
        // 两者都缺：无范围、无入口 → 两条红
        const neither = cleanFixtureFiles();
        neither['spec.md'] = contract('`demo.js` 里的 `demo()`', ['## 存储模型', '', '记录以主键排序持久化。']);
        const neitherRoot = makeFixture(neither);
        try {
          const report = runChecks({ root: neitherRoot });
          const g4 = report.red.filter((i) => i.gate === 'G4');
          assert(g4.some((i) => /范围说明/.test(i.message)), `缺范围说明应报红：${g4.map((i) => i.message).join('; ')}`);
          assert(g4.some((i) => /验收\/验证入口/.test(i.message)), `缺验收/验证入口应报红：${g4.map((i) => i.message).join('; ')}`);
          assert(g4.length === 2, `两者都缺应各报一条，实报 ${g4.length} 条`);
        } finally {
          removeFixture(neitherRoot);
        }
        // 导语只有空白 / 只有注释不算范围说明
        const blank = cleanFixtureFiles();
        blank['spec.md'] = contract('`npm test`', ['<!-- 这是维护者注释，不是导语 -->', '', '## 存储模型', '', '记录以主键排序持久化。', '', '## 验收', '', '- 跑 `npm test`。']);
        const blankRoot = makeFixture(blank);
        try {
          const report = runChecks({ root: blankRoot });
          assert(findRed(report, 'G4', /范围说明/), `只有 HTML 注释不算导语，应报缺范围说明：${report.red.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(blankRoot);
        }
      },
    },
    {
      name: '反压行只挂 G10/G11：README 与无「规模上限:」的文档超长行不报，G13 仍只按 README 行数判',
      run() {
        const longLine = '文'.repeat(600);
        const files = cleanFixtureFiles();
        // README：首段简介仍需与 package.json 一致（避免触发 G13 描述告警）；正文放一条超长行
        files['README.md'] = ['# demo', '', '一个用于自测的最小示例项目。', '', longLine, ''].join('\n');
        // 无「规模上限:」头注的文档（不走 G2/G11），也放一条超长行
        files['docs/notes.md'] = ['# 备忘', '', '这是一份没有头注的备忘。', '', longLine, ''].join('\n');
        files[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'AGENTS.md', 'CHANGELOG.md', 'spec.md', 'docs/**'],
          disabledGates: ['G2'],
          idPrefixes: ['U', 'M', 'V', 'D'],
          limits: { readme: 120 },
          descriptionSource: 'package.json',
        }, null, 2)}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(report.red.length === 0, `超长行只是 G10/G11 告警，不该判红：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(!report.warn.some((i) => i.gate === 'G10' || i.gate === 'G11'), `README 与无头注文档不归 G10/G11 管：${report.warn.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(!report.warn.some((i) => i.gate === 'G13'), `README 6 行 < 120 行，G13 不应告警（也不做反压行）：${report.warn.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'G13 双语仓：英文 description + 中文 README 且无 README.en.md → 跨语种跳过（skip），不再误报 warn',
      run() {
        const files = cleanFixtureFiles();
        files['package.json'] = `${JSON.stringify({ name: 'demo', description: 'A tiny demo project for docs gate selftest.' }, null, 2)}\n`;
        files['README.md'] = '# demo\n\n一个用于自测的中文 README，首段是中文而非英文描述。\n';
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(!report.warn.some((i) => i.gate === 'G13'), `跨语种无误报：${report.warn.filter((i) => i.gate === 'G13').map((i) => i.message).join('; ')}`);
          assert(
            report.skip.some((i) => i.gate === 'G13' && /跨语种/.test(i.message)),
            `缺 README.en.md 时应记 G13 skip 并说明跨语种原因：${report.skip.map((i) => `${i.gate} ${i.message}`).join('; ')}`,
          );
          assert(report.red.length === 0, `跨语种跳过不应产生 red：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'G13 双语仓：英文 description + 中文 README + README.en.md → 改校英文版首段（正向一致通过，负向不一致仍 warn）',
      run() {
        const enDesc = 'A tiny demo project for docs gate selftest.';
        // 正向：README.en.md 首段与英文 description 一致 → 不告警
        const okFiles = cleanFixtureFiles();
        okFiles['package.json'] = `${JSON.stringify({ name: 'demo', description: enDesc }, null, 2)}\n`;
        okFiles['README.md'] = '# demo\n\n一个用于自测的中文 README，首段是中文。\n';
        okFiles['README.en.md'] = `# demo\n\n${enDesc}\n`;
        okFiles[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'README.en.md', 'AGENTS.md', 'CHANGELOG.md', 'spec.md', 'docs/**'],
          idPrefixes: ['U', 'M', 'V', 'D'],
          descriptionSource: 'package.json',
        }, null, 2)}\n`;
        const okRoot = makeFixture(okFiles);
        try {
          const report = runChecks({ root: okRoot });
          assert(!report.warn.some((i) => i.gate === 'G13'), `README.en.md 与英文 description 一致时不应告警：${report.warn.filter((i) => i.gate === 'G13').map((i) => i.message).join('; ')}`);
          assert(!report.red.some((i) => i.gate === 'G13'), `G13 不应判红：${report.red.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
        } finally {
          removeFixture(okRoot);
        }
        // 负向：README.en.md 首段与英文 description 不一致 → 应对 README.en.md 报 G13 warn
        const badFiles = cleanFixtureFiles();
        badFiles['package.json'] = `${JSON.stringify({ name: 'demo', description: enDesc }, null, 2)}\n`;
        badFiles['README.md'] = '# demo\n\n一个用于自测的中文 README，首段是中文。\n';
        badFiles['README.en.md'] = '# demo\n\nThis English readme has a different first paragraph.\n';
        badFiles[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'README.en.md', 'AGENTS.md', 'CHANGELOG.md', 'spec.md', 'docs/**'],
          idPrefixes: ['U', 'M', 'V', 'D'],
          descriptionSource: 'package.json',
        }, null, 2)}\n`;
        const badRoot = makeFixture(badFiles);
        try {
          const report = runChecks({ root: badRoot });
          const hit = findWarn(report, 'G13', /不一致/);
          assert(hit, `README.en.md 首段不一致时应报 G13 warn：${report.warn.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(hit.file === 'README.en.md', `不一致告警应指向 README.en.md，实为 ${hit.file}`);
        } finally {
          removeFixture(badRoot);
        }
      },
    },
    {
      name: 'G13 非跨语种仍严格：中文 description + 中文 README 首段不一致 → 仍报 G13 warn（不扩大豁免）',
      run() {
        const files = cleanFixtureFiles();
        files['package.json'] = `${JSON.stringify({ name: 'demo', description: '一个用于自测的最小示例项目。' }, null, 2)}\n`;
        files['README.md'] = '# demo\n\n这是完全不同的中文首段，没有照抄 package.json 的描述。\n';
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const hit = findWarn(report, 'G13', /不一致/);
          assert(hit, `中文 description 与中文首段不一致时应仍报 G13 warn：${report.warn.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(hit.file === 'README.md', `应指向 README.md，实为 ${hit.file}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'G13 不误跳过：英文 description + 英文 README 首段不一致 → 仍报 G13 warn（指向 README.md）',
      run() {
        const files = cleanFixtureFiles();
        files['package.json'] = `${JSON.stringify({ name: 'demo', description: 'A tiny demo project for docs gate selftest.' }, null, 2)}\n`;
        files['README.md'] = '# demo\n\nAnother English sentence that does not match the package description.\n';
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const hit = findWarn(report, 'G13', /不一致/);
          assert(hit, `英文 description 配英文 README 不一致时应仍报 G13 warn：${report.warn.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(hit.file === 'README.md', `应指向 README.md，实为 ${hit.file}`);
          assert(!report.skip.some((i) => i.gate === 'G13' && /跨语种/.test(i.message)), '英文 README 不应走跨语种跳过');
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'G13 跨语种只认 CJK 汉字：英文 README 首段带弯引号 / 破折号等非 ASCII 标点但不一致 → 仍严格报 warn',
      run() {
        const files = cleanFixtureFiles();
        files['package.json'] = `${JSON.stringify({ name: 'demo', description: 'A tiny demo project for docs gate selftest.' }, null, 2)}\n`;
        files['README.md'] = '# demo\n\n“A different English sentence” — with curly quotes and an em dash.\n';
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const hit = findWarn(report, 'G13', /不一致/);
          assert(hit, `英文 README 含非 ASCII 标点不应被当跨语种跳过，应仍报 G13 warn：${report.warn.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(!report.skip.some((i) => i.gate === 'G13' && /跨语种/.test(i.message)), '非 ASCII 标点不是中文，不应触发跨语种 skip');
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: 'G13 跨语种仍查行数：英文 description + 中文 README 超 120 行 → 行数 G13 warn 照报（无 README.en.md 时字面比对 skip）',
      run() {
        const files = cleanFixtureFiles();
        files['package.json'] = `${JSON.stringify({ name: 'demo', description: 'A tiny demo project for docs gate selftest.' }, null, 2)}\n`;
        const body = Array.from({ length: 130 }, (_, i) => `第 ${i + 1} 行中文说明。`).join('\n');
        files['README.md'] = `# demo\n\n一个用于自测的中文 README，首段是中文。\n\n${body}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const hit = findWarn(report, 'G13', /README \d+ 行 > 上限 120 行/);
          assert(hit, `跨语种跳过描述比对时行数告警仍应保留：${report.warn.map((i) => `${i.gate} ${i.message}`).join('; ')}`);
          assert(report.skip.some((i) => i.gate === 'G13' && /跨语种/.test(i.message)), '缺 README.en.md 时字面比对应记 skip');
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: "G8 标题锚点·正向：跨文件与同文件 `#heading`（含 URL 编码、行内代码/加粗、重复标题 -1）均通过",
      run() {
        const files = cleanFixtureFiles();
        files['AGENTS.md'] = [
          '# AGENTS',
          '',
          '开工先读 `spec.md`，再动手。',
          '',
          '## 硬约束',
          '',
          '1. **只看契约**：见 [范围](spec.md#范围) 与 [验收](spec.md#验收-1)。',
          '',
          '## 文档地图',
          '',
          '| 类型 | 放哪 |',
          '|---|---|',
          '| 契约 | `spec.md` |',
          '',
        ].join('\n');
        files['spec.md'] = [
          '# 演示契约',
          '',
          '> 类型：契约',
          '> 读者：开工前要改这个模块的人',
          '> 真源：`demo.js` 里的 `demo()`',
          '> 更新触发：改了导出函数签名',
          '> 规模上限：300',
          '',
          '## 范围',
          '',
          '只覆盖演示模块，编号见 §1.2。',
          '',
          '## 1 结构',
          '',
          '### 1.2 导出',
          '',
          '`demo()` 返回 1。',
          '',
          '## 条款',
          '',
          '`demo()` 恒返回 1（锚点：`demo()`）。',
          '',
          '## 验收',
          '',
          '见 [范围](#范围)、[1.2 导出](#12-导出)、[标题](#%E6%A0%87%E9%A2%98demo%E4%B8%8E-%E9%87%8D%E7%82%B9) 与 [常量](#max_retry_count)。',
          '',
          '## 验收',
          '',
          '## 验收',
          '',
          '## 标题（`demo()`）与 **重点**',
          '',
          '## MAX_RETRY_COUNT',
          '',
          '- `node -e "console.log(require(\'./demo.js\')())"` 输出 1。',
          '',
        ].join('\n');
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(report.red.length === 0, `标题锚点均存在时不应判红：${report.red.map((i) => `${i.file}:${i.line} ${i.gate} ${i.message}`).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: "G8 标题锚点·负向：跨文件与同文件坏 `#heading` 判红，外部 URL 与占位符跳过",
      run() {
        const files = cleanFixtureFiles();
        files['AGENTS.md'] = [
          '# AGENTS',
          '',
          '开工先读 `spec.md`，再动手。',
          '',
          '## 硬约束',
          '',
          '1. **只看契约**：见 [跨文件锚点](spec.md#不存在的章节)。',
          '',
          '## 文档地图',
          '',
          '| 类型 | 放哪 |',
          '|---|---|',
          '| 契约 | `spec.md` |',
          '',
        ].join('\n');
        files['spec.md'] = files['spec.md'].replace(
          '只覆盖演示模块，编号见 §1.2。',
          '只覆盖演示模块，编号见 §1.2；见 [同文件坏锚点](#压根没有) 与 [外部锚点](https://example.com/docs#missing) 与 [占位锚点](#<小节>)。',
        );
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const anchors = report.red.filter((i) => i.gate === 'G8' && /标题锚点不存在/.test(i.message));
          assert(anchors.length === 2, `应只报跨文件与同文件两处坏锚点，实报 ${anchors.length}：${anchors.map((i) => `${i.file}:${i.line} ${i.message}`).join('; ')}`);
          assert(anchors.some((i) => i.file === 'AGENTS.md' && /spec\.md#不存在的章节/.test(i.message)), `跨文件坏锚点应报在 AGENTS.md：${anchors.map((i) => i.message).join('; ')}`);
          assert(anchors.some((i) => i.file === 'spec.md' && /#压根没有/.test(i.message)), `同文件坏锚点应报在 spec.md：${anchors.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: "G8 标题锚点·同文件多链接去重：先链合法 a.md#有效、再链坏 a.md#不存在 仍判红",
      run() {
        const files = cleanFixtureFiles();
        files['spec.md'] = files['spec.md'].replace(
          '只覆盖演示模块，编号见 §1.2。',
          '只覆盖演示模块；见 [合法锚点](spec.md#范围) 与 [坏锚点](spec.md#压根没有)。',
        );
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const anchors = report.red.filter((i) => i.gate === 'G8' && /标题锚点不存在/.test(i.message));
          assert(anchors.length === 1, `同文件先合法后坏锚点应仍报 1 条坏锚点，实报 ${anchors.length}：${anchors.map((i) => `${i.file}:${i.line} ${i.message}`).join('; ')}`);
          assert(anchors.some((i) => i.file === 'spec.md' && /spec\.md#压根没有/.test(i.message)), `坏锚点应指向 spec.md#压根没有：${anchors.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: "G8 严格 GitHub 连续连字符锚点：`## [1.4.1] - 2026-12-27`、`## A & B` 严格 slug 与单连字符变体均通过",
      run() {
        const files = cleanFixtureFiles();
        files['spec.md'] = files['spec.md'].replace(
          '只覆盖演示模块，编号见 §1.2。',
          '见 [版本](#141---2026-12-27)、[版本紧凑](#141-2026-12-27)、[A&B](#a--b)、[A&B紧凑](#a-b)。',
        );
        files['spec.md'] += '\n## [1.4.1] - 2026-12-27\n\n## A & B\n';
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(report.red.length === 0, `严格 GitHub 连续连字符锚点均应通过：${report.red.map((i) => `${i.file}:${i.line} ${i.gate} ${i.message}`).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: "G8 目录防御：名为 foo.md 的目录带 `#anchor` 不误报「标题锚点不存在」",
      run() {
        const files = cleanFixtureFiles();
        files['AGENTS.md'] = [
          '# AGENTS',
          '',
          '开工先读 `spec.md`，另见 [目录锚点](foo.md#anything)。',
          '',
          '## 文档地图',
          '',
          '| 类型 | 放哪 |',
          '|---|---|',
          '| 契约 | `spec.md` |',
          '',
        ].join('\n');
        files['foo.md/keep.txt'] = '占位\n';
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          assert(!report.red.some((i) => /标题锚点不存在/.test(i.message)), `名为 foo.md 的目录不应误报标题锚点不存在：${report.red.map((i) => i.message).join('; ')}`);
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: "G12 看板 `依据` 列 `#heading` 锚点：合法通过、坏锚点判红、同格先合法后坏仍判红",
      run() {
        const files = cleanFixtureFiles();
        files['docs/spec.md'] = files['spec.md'].replace('## 范围', '## 有效标题');
        const cases = [
          { basis: 'docs/spec.md#有效标题', wantRed: false },
          { basis: 'docs/spec.md#不存在', wantRed: true },
          { basis: 'docs/spec.md#有效标题 与 docs/spec.md#不存在', wantRed: true },
        ];
        for (const { basis, wantRed } of cases) {
          const fixture = { ...files, ['.agents/work/BOARD.md']: boardFixture({ todoRows: [`| U1 | P1 | 校依据 | 待开始 | 打开 \`docs/spec.md\` | ${basis} | 2026-01-03 |`] }) };
          const root = makeFixture(fixture);
          try {
            const report = runChecks({ root });
            const hits = report.red.filter((i) => i.gate === 'G12' && /标题锚点不存在/.test(i.message));
            assert(wantRed ? hits.length === 1 : hits.length === 0, `依据 ${basis}：期望 ${wantRed ? '1' : '0'} 条 G12 标题锚点红，实报 ${hits.length}（${hits.map((i) => i.message).join('; ')}）`);
          } finally {
            removeFixture(root);
          }
        }
      },
    },
    {
      name: "G13 多语言 README：README.<lang>.md 行数超线报 warn、合规不报，描述比对逻辑不变",
      run() {
        const files = cleanFixtureFiles();
        const desc = '一个用于自测的最小示例项目。';
        files['README.en.md'] = ['# demo', '', desc, '', ...Array.from({ length: 125 }, (_, i) => `line ${i + 1}`), ''].join('\n');
        files['README.fr.md'] = ['# demo', '', desc, '', '## Usage', '', 'Short enough.', ''].join('\n');
        files['README.md'] = ['# demo', '', desc, '', '## 用法', '', '足够短。', ''].join('\n');
        files[CONFIG_NAME] = `${JSON.stringify({
          whitelist: ['README.md', 'README.en.md', 'README.fr.md', 'AGENTS.md', 'CHANGELOG.md', 'spec.md', 'docs/**'],
          idPrefixes: ['U', 'M', 'V', 'D'],
          descriptionSource: 'package.json',
        }, null, 2)}\n`;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const lineWarns = report.warn.filter((i) => i.gate === 'G13' && /行 > 上限/.test(i.message));
          assert(lineWarns.length === 1 && lineWarns[0].file === 'README.en.md', `只应对超限的 README.en.md 报行数告警：${lineWarns.map((i) => `${i.file} ${i.message}`).join('; ')}`);
          assert(!lineWarns.some((i) => i.file === 'README.fr.md' || i.file === 'README.md'), '合规的 README 不应报行数告警');
          assert(!report.warn.some((i) => i.gate === 'G13' && /不一致/.test(i.message)), '多语言 README 不应触发描述一致性比对');
        } finally {
          removeFixture(root);
        }
      },
    },
    {
      name: "C1 损坏 `.docs-standards.json`：非法 JSON 与顶层数组均报 G0 red 且 CLI 退出码 1",
      run() {
        const scriptPath = path.join(
          path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'skills', 'dev-docs-standards', 'scripts', 'check-docs.mjs',
        );
        for (const raw of ['{ not json', '[]']) {
          const files = cleanFixtureFiles();
          files[CONFIG_NAME] = raw;
          const root = makeFixture(files);
          try {
            const report = runChecks({ root });
            const g0 = findRed(report, 'G0', /\.docs-standards\.json/);
            assert(g0, `配置 ${raw} 应报 G0 red：${describeIssues(report)}`);
            assert(report.red.length > 0, `配置 ${raw} 的 report.red 不应为空`);
            const expected = raw === '[]' ? '顶层必须是对象' : '不是合法 JSON';
            assert(g0.message.includes(expected), `G0 应含「${expected}」，实为：${g0.message}`);
            const cli = spawnSync(process.execPath, [scriptPath, '--root', root, '--json'], { encoding: 'utf8' });
            assert(cli.status === 1, `CLI 对 ${raw} 应返回 status 1，实为 ${cli.status}（stderr: ${cli.stderr || ''}）`);
            const json = JSON.parse(cli.stdout);
            assert(json.red.some((i) => i.gate === 'G0' && i.message.includes(expected)), `CLI JSON 报告应含 G0「${expected}」：${cli.stdout}`);
          } finally {
            removeFixture(root);
          }
        }
      },
    },
    {
      name: "C2 maskFences 嵌套长围栏：4 反引号包 3 反引号代码块不误报，外围栏闭合后正文违规仍判红",
      run() {
        const nested = [
          '````markdown',
          '```js',
          '此处示例 后续版本 §9.9 spec.md:999',
          '```',
          '````',
        ].join('\n');
        const after = '外围栏闭合后的正文仍有违规：后续版本 §9.9 spec.md:999';
        for (const { body, wantRed } of [
          { body: nested, wantRed: false },
          { body: `${nested}\n\n${after}`, wantRed: true },
        ]) {
          const files = cleanFixtureFiles();
          files['spec.md'] = files['spec.md'].replace('只覆盖演示模块，编号见 §1.2。', body);
          const root = makeFixture(files);
          try {
            const report = runChecks({ root });
            const gateHits = report.red.filter((i) => ['G7', 'G9', 'G14'].includes(i.gate));
            if (!wantRed) {
              assert(gateHits.length === 0, `嵌套围栏内假违规不应触发 G7/G9/G14：${describeIssues(report)}`);
              assert(report.red.length === 0, `仅嵌套围栏的夹具应全绿：${describeIssues(report)}`);
            } else {
              assert(findRed(report, 'G14', /后续版本/), `闭合后的裸「后续版本」应判 G14 red：${describeIssues(report)}`);
              assert(findRed(report, 'G7', /§9\.9/), `闭合后的裸 §9.9 应判 G7 red：${describeIssues(report)}`);
              assert(findRed(report, 'G9', /spec\.md:999/), `闭合后的裸假行号应判 G9 red：${describeIssues(report)}`);
            }
          } finally {
            removeFixture(root);
          }
        }
      },
    },
    {
      name: "C3 blankHtmlComments 行内与跨行注释：注释内承诺词不报、注释后正文仍报 G14 red",
      run() {
        const head = ['# demo', '', '一个用于自测的最小示例项目。', '', '## 用法', ''];
        for (const { label, line, wantRed } of [
          { label: '行内注释', line: '正文 <!-- 后续版本 --> 不含承诺。', wantRed: false },
          { label: '注释后接正文', line: '<!-- note --> 后续版本', wantRed: true },
          { label: '跨行注释结尾后接正文', line: '<!--\nnote\n--> 后续版本', wantRed: true },
        ]) {
          const files = cleanFixtureFiles();
          files['README.md'] = [...head, '', line, ''].join('\n');
          const root = makeFixture(files);
          try {
            const report = runChecks({ root });
            const promiseRed = findRed(report, 'G14', /后续版本/);
            assert(
              wantRed ? Boolean(promiseRed) : !promiseRed,
              `${label}：期望 ${wantRed ? '有' : '无'} G14 承诺词 red，实有：${describeIssues(report)}`,
            );
          } finally {
            removeFixture(root);
          }
        }
      },
    },
    {
      name: "C4 G7/G8 第一趟剥离行内代码：反引号示例不误报，裸引用判红；G8 第二/三趟保留反引号内容",
      run() {
        const cases = [
          {
            label: '行内代码不误报',
            mutate(files) {
              files['spec.md'] = files['spec.md'].replace(
                '只覆盖演示模块，编号见 §1.2。',
                '只覆盖演示模块，编号见 §1.2；示例 `[不存在](nope.md)`、`§9.9`、`附录 Z.9`、`AGENTS.md 硬约束 99` 均不作数。',
              );
            },
            assertReport(report) {
              assert(report.red.length === 0, `行内代码里的示例不应触发任何 red：${describeIssues(report)}`);
            },
          },
          {
            label: '裸引用判红',
            mutate(files) {
              files['spec.md'] = files['spec.md'].replace(
                '只覆盖演示模块，编号见 §1.2。',
                '只覆盖演示模块，编号见 §1.2；见 [不存在](nope.md)、§9.9、附录 Z.9、AGENTS.md 硬约束 99。',
              );
            },
            assertReport(report) {
              assert(findRed(report, 'G8', /链接目标不存在：nope\.md/), `裸链接应判 G8 red：${describeIssues(report)}`);
              assert(findRed(report, 'G7', /§9\.9/), '裸 §9.9 应判 G7 red');
              assert(findRed(report, 'G7', /附录 Z\.9/), '裸 附录 Z.9 应判 G7 red');
              assert(findRed(report, 'G7', /AGENTS\.md 硬约束 99/), '裸 AGENTS.md 硬约束 99 应判 G7 red');
            },
          },
          {
            label: 'G8 第二趟文档地图保留反引号内容',
            mutate(files) {
              files['AGENTS.md'] = files['AGENTS.md'].replace(
                '## 硬约束',
                '## 文档地图\n\n| 类型 | 放哪 |\n|---|---|\n| 契约 | `docs/nope-map.md` |\n\n## 硬约束',
              );
            },
            assertReport(report) {
              assert(findRed(report, 'G8', /文档地图里的路径不存在：docs\/nope-map\.md/), `文档地图反引号路径应判 G8 red：${describeIssues(report)}`);
            },
          },
          {
            label: 'G8 第三趟正文路径保留反引号内容',
            mutate(files) {
              files['AGENTS.md'] = files['AGENTS.md'].replace(
                '开工先读 `spec.md`，再动手。',
                '开工先读 `spec.md`，再动手；正文提到 `docs/nope-body.md` 仍要判红。',
              );
            },
            assertReport(report) {
              assert(findRed(report, 'G8', /正文提到的路径不存在：docs\/nope-body\.md/), `正文反引号路径应判 G8 red：${describeIssues(report)}`);
            },
          },
        ];
        for (const testCase of cases) {
          const files = cleanFixtureFiles();
          testCase.mutate(files);
          const root = makeFixture(files);
          try {
            testCase.assertReport(runChecks({ root }));
          } finally {
            removeFixture(root);
          }
        }
      },
    },
    {
      name: "C5 G6 SemVer 2.0.0 预发布/构建标签通过，非法日历日期判 G6 red",
      run() {
        const head = ['# CHANGELOG', '', '## [Unreleased]', '', '### Added', '', '- 初版门禁脚本。', ''];
        const valid = [
          ...head,
          '## [0.3.0-rc.1] - 2026-04-01', '', '### Added', '', '- 预发布。', '',
          '## [0.3.0+build.1] - 2026-04-01', '', '### Added', '', '- 构建标签。', '',
          '## [0.3.0-rc.1+build.1] - 2026-04-01', '', '### Added', '', '- 组合标签。', '',
        ].join('\n');
        const invalid = [
          ...head,
          '## [0.3.0] - 2026-02-31', '', '### Added', '', '- 非法日期。', '',
        ].join('\n');
        for (const { label, changelog, wantRed } of [
          { label: '预发布/构建标签', changelog: valid, wantRed: false },
          { label: '非法日期', changelog: invalid, wantRed: true },
        ]) {
          const files = cleanFixtureFiles();
          files['CHANGELOG.md'] = changelog;
          const root = makeFixture(files);
          try {
            const report = runChecks({ root });
            const g6 = report.red.filter((i) => i.gate === 'G6');
            assert(
              wantRed ? g6.length > 0 : g6.length === 0,
              `${label}：期望 ${wantRed ? '有' : '无'} G6 red，实报：${describeIssues(report)}`,
            );
            if (wantRed) {
              assert(g6.some((i) => /2026-02-31/.test(i.message)), `应指出非法日期 2026-02-31：${describeIssues(report)}`);
            }
          } finally {
            removeFixture(root);
          }
        }
      },
    },
    {
      name: "C6 G14 看板 ID 对齐 idPrefixes：HTTP2/ES2024/UTF8 不认，U12 与自定义 T9 放行",
      run() {
        const head = ['# demo', '', '一个用于自测的最小示例项目。', '', '## 用法', ''];
        const cases = [
          {
            label: '非前缀大写串不算看板 ID',
            line: 'HTTP2 与 ES2024 和 UTF8 后续版本会补齐。',
            prefixes: ['U', 'M', 'V', 'D'],
            wantRed: true,
          },
          {
            label: '默认前缀 U12 放行',
            line: 'U12 后续版本会补齐。',
            prefixes: ['U', 'M', 'V', 'D'],
            wantRed: false,
          },
          {
            label: '自定义前缀 T9 放行',
            line: 'T9 后续版本会补齐。',
            prefixes: ['T'],
            wantRed: false,
          },
        ];
        for (const testCase of cases) {
          const files = cleanFixtureFiles();
          files['README.md'] = [...head, '', testCase.line, ''].join('\n');
          const config = JSON.parse(files[CONFIG_NAME]);
          config.idPrefixes = testCase.prefixes;
          files[CONFIG_NAME] = `${JSON.stringify(config, null, 2)}\n`;
          const root = makeFixture(files);
          try {
            const report = runChecks({ root });
            const promiseRed = findRed(report, 'G14', /后续版本/);
            assert(
              testCase.wantRed ? Boolean(promiseRed) : !promiseRed,
              `${testCase.label}：期望 ${testCase.wantRed ? '有' : '无'} G14 red，实报：${describeIssues(report)}`,
            );
          } finally {
            removeFixture(root);
          }
        }
      },
    },
    {
      name: "C7 BOARD.md 已完成表日期倒序：正序报 G12「未按时间倒序」，倒序不报",
      run() {
        for (const { label, doneRows, wantRed } of [
          {
            label: '正序（旧在上）',
            doneRows: [
              '| U1 | 2026-01-01 | 旧事 | __SHA__ |',
              '| U2 | 2026-01-02 | 新事 | __SHA__ |',
            ],
            wantRed: true,
          },
          {
            label: '倒序（新在上）',
            doneRows: [
              '| U2 | 2026-01-02 | 新事 | __SHA__ |',
              '| U1 | 2026-01-01 | 旧事 | __SHA__ |',
            ],
            wantRed: false,
          },
        ]) {
          const files = cleanFixtureFiles();
          files[`${WORK_DIR}/BOARD.md`] = boardFixture({ todoRows: [], doneRows });
          const root = makeFixture(files);
          try {
            // 倒序判据只比较带真实 commit 的行；`—` 占位行不参与排序
            const sha = commitFixture(root);
            const abs = path.join(root, WORK_DIR, 'BOARD.md');
            const current = fs.readFileSync(abs, 'utf8');
            fs.writeFileSync(abs, sha ? current.replaceAll('__SHA__', sha) : current.replaceAll('__SHA__', '—'), 'utf8');
            const report = runChecks({ root });
            const orderRed = findRed(report, 'G12', /倒序/);
            assert(
              wantRed ? Boolean(orderRed) : !orderRed,
              `${label}：期望 ${wantRed ? '有' : '无'} G12 倒序 red，实报：${describeIssues(report)}`,
            );
            if (wantRed) {
              assert(/2026-01-02.*2026-01-01/.test(orderRed.message), `倒序消息应点明日期先后：${orderRed.message}`);
            }
          } finally {
            removeFixture(root);
          }
        }
      },
    },
    {
      name: "C8 firstSentenceOf 兼容英文句点：G13 只截到首个英文句、不误切 Node.js",
      run() {
        const readme = ['# demo', '', 'Node.js tools help. Second sentence here.', '', '## Usage', '', 'Run `node scripts/check-docs.mjs`.', ''].join('\n');
        for (const { label, description, wantWarn } of [
          { label: '首句与 description 一致', description: 'Node.js tools help', wantWarn: false },
          { label: 'description 含第二句', description: 'Node.js tools help. Second sentence here', wantWarn: true },
          { label: 'description 完全不同', description: 'A completely different sentence', wantWarn: true },
        ]) {
          const files = cleanFixtureFiles();
          files['README.md'] = readme;
          files['package.json'] = `${JSON.stringify({ name: 'demo', description }, null, 2)}\n`;
          const root = makeFixture(files);
          try {
            const report = runChecks({ root });
            const mismatch = findWarn(report, 'G13', /不一致/);
            assert(
              wantWarn ? Boolean(mismatch) : !mismatch,
              `${label}：期望 ${wantWarn ? '有' : '无'} G13 描述不一致 warn，实报：${describeIssues(report)}`,
            );
            if (wantWarn) {
              assert(mismatch.message.includes('「Node.js tools help.」'), `首句应精确截到英文句号，实报：${mismatch.message}`);
            }
          } finally {
            removeFixture(root);
          }
        }
      },
    },
    {
      name: "C10 wip/ 同 ID 多个文件：U1-a.md 与 U1-b.md 判 G12「同一 ID 存在多个 WIP 文件」",
      run() {
        const files = cleanFixtureFiles();
        files[`${WORK_DIR}/BOARD.md`] = boardFixture({
          todoRows: ['| U1 | P1 | 改门禁 | 进行中 | 打开 `spec.md` 补条款 | spec.md §1.2 | 2026-01-02 |'],
          doneRows: [],
        });
        const wip = [
          '# WIP: 改门禁',
          '',
          '> 状态：进行中',
          '> 分支：工作树',
          '> 优先级：P1',
          '> 最后动：2026-01-02',
          '',
          '## 目标',
          '',
          '完成门禁收口。',
          '',
        ].join('\n');
        files[`${WORK_DIR}/wip/U1-a.md`] = wip;
        files[`${WORK_DIR}/wip/U1-b.md`] = wip;
        const root = makeFixture(files);
        try {
          const report = runChecks({ root });
          const dup = findRed(report, 'G12', /同一 ID 存在多个 WIP 文件/);
          assert(dup, `同 ID 双 WIP 应判重复 red：${describeIssues(report)}`);
          assert(/U1-a\.md/.test(dup.message) && /U1-b\.md/.test(dup.message), `重复消息应点名两个文件：${dup.message}`);
          assert(!report.red.some((i) => i.gate === 'G12' && /没有 U1-\*\.md|找不到同 ID 的行|wip 头缺|wip 状态/.test(i.message)), `不应因孤儿或状态缺失判红：${describeIssues(report)}`);
        } finally {
          removeFixture(root);
        }
      },
    },
  ];
}

/**
 * 跑内置自测：每个用例打印 `PASS/FAIL <用例名>`，有 FAIL 则退出码 1。
 * @returns {number}
 */
function runSelftest() {
  const cases = selftestCases();
  let passed = 0;
  const failures = [];
  const skips = [];
  process.stdout.write(`docs-standards selftest: ${cases.length} 个用例（夹具在 ${os.tmpdir()}）\n`);
  for (let index = 0; index < cases.length; index += 1) {
    const testCase = cases[index];
    const label = `${index + 1} ${testCase.name}`; // 编号由下标生成，不手写（手写必漂）
    try {
      testCase.run();
      passed += 1;
      process.stdout.write(`PASS ${label}\n`);
    } catch (err) {
      if (err instanceof SelftestSkip) {
        skips.push({ label, reason: err.message });
        process.stdout.write(`SKIP ${label}（${err.message}）\n`);
        continue;
      }
      failures.push({ label, reason: err && err.message ? err.message : String(err) });
      process.stdout.write(`FAIL ${label}\n`);
    }
  }
  for (const failure of failures) {
    process.stdout.write(`  └ FAIL 原因：${failure.reason}\n`);
  }
  for (const skipped of skips) {
    process.stdout.write(`  └ SKIP 原因：${skipped.reason}\n`);
  }
  process.stdout.write(
    `docs-standards selftest: ${passed} passed, ${skips.length} skipped, ${failures.length} failed\n`,
  );
  if (skips.length > 0) {
    process.stdout.write('注意：SKIP 是「没跑」，不是「跑了且过」——跳过数不为 0 时这次自测不覆盖全部判据。\n');
  }
  return failures.length === 0 ? 0 : 1;
}
/**
 * 是否作为 CLI 直接执行（只认本文件；被 import 时只导出 runSelftest，不自动跑）。
 * @returns {boolean}
 */
function isEntrypoint() {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return fs.realpathSync(entry) === fs.realpathSync(fileURLToPath(import.meta.url));
  } catch {
    return true;
  }
}

if (isEntrypoint()) process.exitCode = runSelftest();

export { runSelftest };
