#!/usr/bin/env node
/**
 * sync_site.mjs — 病案动态管理项目核心同步编译引擎
 *
 * 功能：
 * 1. 读取唯一权威数据源 `04_结构化数据源/medical_source.json`
 * 2. 自动执行公网隐私脱敏（实名→“周女士”、医院条码号中段脱敏、医生姓名脱敏、剥离原图公网暴露）
 * 3. 编译输出 `docs/assets/js/data.bundle.js` 并执行零实名泄露断言校验
 * 4. 自动更新 `docs/index.html` 静态资源指纹 `?v=<hash>`，彻底杜绝手机微信/Safari与电脑浏览器旧缓存
 * 5. 自动同步刷新本地 `03_病程梳理与临床台账/` 下的核心指标对比台账与 38 份报告检索目录
 */

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

const SOURCE_PATH = path.join(ROOT, '04_结构化数据源', 'medical_source.json');
const BUNDLE_PATH = path.join(ROOT, 'docs', 'assets', 'js', 'data.bundle.js');
const INDEX_HTML_PATH = path.join(ROOT, 'docs', 'index.html');
const ROOT_REDIRECT_HTML_PATH = path.join(ROOT, 'index.html');
const LEDGER_METRICS_MD = path.join(ROOT, '03_病程梳理与临床台账', '02_核心检验指标跨年度对比台账.md');
const LEDGER_REPORTS_MD = path.join(ROOT, '03_病程梳理与临床台账', '05_历次检查报告全量检索目录.md');

function maskReportNo(no) {
  if (!no || typeof no !== 'string') return '';
  if (no.length <= 5) return no.slice(0, 2) + '***';
  return no.slice(0, 4) + '***' + no.slice(-3);
}

function maskDoctor(name) {
  if (!name || typeof name !== 'string') return '专科医师';
  return name.trim().slice(0, 1) + '医生';
}

function sanitizeText(str, realName) {
  if (typeof str !== 'string') return str;
  return str.split(realName).join('周女士');
}

function deepSanitize(obj, realName) {
  if (Array.isArray(obj)) {
    return obj.map((item) => deepSanitize(item, realName));
  }
  if (obj && typeof obj === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(obj)) {
      out[k] = deepSanitize(v, realName);
    }
    return out;
  }
  if (typeof obj === 'string') {
    return sanitizeText(obj, realName);
  }
  return obj;
}

function calcDeltaText(series) {
  if (!series || series.length < 2) return '单次基线';
  const first = series[0].value;
  const last = series[series.length - 1].value;
  if (first === 0) return '—';
  const pct = ((last - first) / first) * 100;
  return `${pct >= 0 ? '+' : ''}${pct.toFixed(1)}% (${first} → ${last})`;
}

function main() {
  if (!fs.existsSync(SOURCE_PATH)) {
    console.error('未找到数据源文件:', SOURCE_PATH);
    process.exit(1);
  }

  const rawText = fs.readFileSync(SOURCE_PATH, 'utf8');
  const source = JSON.parse(rawText);
  const realName = (source.patient?.name || '').trim();

  // 1. 生成本地实名 Markdown 台账（保留在 03_病程梳理与临床台账/，受 .gitignore 保护不上传公网）
  const visits = ['2024-03', '2025-05', '2025-12', '2026-12'];
  const catLabels = {
    tumor: '肿瘤标志物',
    liver: '肝功能酶学',
    lipid: '血脂与代谢',
    bone: '骨代谢/维D',
    blood: '血常规/血小板',
    renal: '肾功能'
  };

  let mdMetrics = `# ${realName} · 核心检验指标跨年度动态对比台账\n\n`;
  mdMetrics += `> 自动同步生成时间：${new Date().toLocaleString('zh-CN', { hour12: false })} | 数据源：\`04_结构化数据源/medical_source.json\`\n\n`;
  mdMetrics += `| 系统分类 | 指标名称 | 单位 | 参考区间 | ${visits.join(' | ')} | 首末累计变动 |\n`;
  mdMetrics += `| :--- | :--- | :--- | :--- | ${visits.map(() => ':---:').join(' | ')} | :--- |\n`;

  for (const m of Object.values(source.metrics)) {
    const latestRef = m.series[m.series.length - 1]?.refText || '';
    const cells = visits.map((v) => {
      const hit = m.series.find((s) => s.date.startsWith(v));
      if (!hit) return '—';
      const flag = hit.flag === 'high' ? ' **↑**' : hit.flag === 'low' ? ' **↓**' : '';
      return `${hit.value}${flag}`;
    });
    mdMetrics += `| ${catLabels[m.category] || m.category} | **${m.name}** | ${m.unit} | \`${latestRef}\` | ${cells.join(' | ')} | ${calcDeltaText(m.series)} |\n`;
  }

  mdMetrics += `\n## 单次检出重点/特殊指标记录\n\n`;
  mdMetrics += `| 检测日期 | 指标名称 | 结果 | 参考区间 | 类别 | 临床提示 |\n`;
  mdMetrics += `| :--- | :--- | :--- | :--- | :--- | :--- |\n`;
  for (const sp of source.singlePointHighlights || []) {
    mdMetrics += `| ${sp.date} | **${sp.name}** | \`${sp.value}\` | \`${sp.ref}\` | ${sp.category} | ${sp.note} |\n`;
  }
  fs.writeFileSync(LEDGER_METRICS_MD, mdMetrics, 'utf8');

  let mdReports = `# ${realName} · 历次检查与检验报告全量检索目录（共 ${source.reports.length} 份独立报告）\n\n`;
  mdReports += `> 自动同步生成时间：${new Date().toLocaleString('zh-CN', { hour12: false })} | 关联本地归档原图共 ${source.summaryKPIs.totalScreenshots} 张\n\n`;
  mdReports += `| 批次 | 报告时间 | 类别 | 项目名称 | 原始单号 | 核心结论摘要 | 本地归档路径 |\n`;
  mdReports += `| :--- | :--- | :--- | :--- | :--- | :--- | :--- |\n`;
  for (const r of source.reports) {
    const files = (r.localArchiveFiles || []).map((f) => `\`${f}\``).join('<br>');
    mdReports += `| ${r.batch} | ${r.date} | ${r.category} | **${r.title}** | \`${r.reportNo}\` | ${r.conclusion} | ${files} |\n`;
  }
  fs.writeFileSync(LEDGER_REPORTS_MD, mdReports, 'utf8');

  // 2. 构建公网脱敏静态包 docs/assets/js/data.bundle.js
  const publicData = deepSanitize(source, realName);
  publicData.patient.name = '周女士';
  publicData.reports = publicData.reports.map((r) => ({
    ...r,
    reportNo: maskReportNo(r.reportNo),
    doctor: maskDoctor(r.doctor),
    // 保留相对归档目录说明（仅本地 preview.mjs 服务下可加载图片，GitHub Pages 公网不含任何图片文件）
    localImages: r.images || [],
    archiveFolderHint: (r.localArchiveFiles && r.localArchiveFiles[0])
      ? path.dirname(r.localArchiveFiles[0]).replace(/\\/g, '/')
      : '02_原始检查报告归档'
  }));

  const contentHash = crypto.createHash('sha256').update(JSON.stringify(publicData)).digest('hex').slice(0, 10);
  publicData.meta = {
    ...(publicData.meta || {}),
    buildHash: contentHash,
    syncedAt: new Date().toISOString().slice(0, 19).replace('T', ' '),
    privacyMode: 'PUBLIC_DESENSITIZED'
  };

  const bundleJs = `// 自动生成文件 — 请勿直接手改！请编辑 04_结构化数据源/medical_source.json 后运行 node scripts/sync_site.mjs\nwindow.__HEALTH_COCKPIT_DATA__ = ${JSON.stringify(publicData, null, 2)};\n`;

  // 严格隐私安全断言：确保真实全名绝不出现在公网 bundle 中
  if (realName && realName !== '周女士' && bundleJs.includes(realName)) {
    console.error('❌ 隐私安全拦截：生成的公网数据包中仍包含患者真实全名，已中止写入！');
    process.exit(2);
  }

  fs.writeFileSync(BUNDLE_PATH, bundleJs, 'utf8');

  // 3. 更新 docs/index.html 中的缓存版本号 ?v=<hash>
  if (fs.existsSync(INDEX_HTML_PATH)) {
    let html = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
    html = html.replace(/(\.(?:css|js))(?:\?v=[a-zA-Z0-9_-]+)?(["'])/g, (match, ext, quote) => {
      return `${ext}?v=${contentHash}${quote}`;
    });
    fs.writeFileSync(INDEX_HTML_PATH, html, 'utf8');
  }

  if (fs.existsSync(ROOT_REDIRECT_HTML_PATH)) {
    let rHtml = fs.readFileSync(ROOT_REDIRECT_HTML_PATH, 'utf8');
    rHtml = rHtml.replace(/docs\/index\.html(?:\?v=[a-zA-Z0-9_-]+)?/g, `docs/index.html?v=${contentHash}`);
    fs.writeFileSync(ROOT_REDIRECT_HTML_PATH, rHtml, 'utf8');
  }

  console.log(`✅ 同步成功 | 版本指纹: ${contentHash}`);
  console.log(`   - 已生成脱敏前端数据包: docs/assets/js/data.bundle.js (${source.reports.length} 份报告, ${Object.keys(source.metrics).length} 项核心指标)`);
  console.log(`   - 已同步本地实名指标台账: 03_病程梳理与临床台账/02_核心检验指标跨年度对比台账.md`);
  console.log(`   - 已同步本地实名报告目录: 03_病程梳理与临床台账/05_历次检查报告全量检索目录.md`);
  console.log(`   - 隐私审计通过: 0 处实名泄露`);
}

main();
