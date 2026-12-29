# 病案动态健康管理项目 · AI 协作与强制同步发布规则 (AGENTS.md)

## 仓库与线上展示映射

- **本地工作区根目录**：当前病案管理项目根目录（含本地隐私隔离层与公网静态发布层）
- **推荐 GitHub 远端仓库**：`https://github.com/tangzhou3824-sketch/health-cockpit.git`（分支 `main`）
- **线上静态展示地址（手机/电脑通用）**：`https://tangzhou3824-sketch.github.io/health-cockpit/`
- **GitHub Pages 部署目录**：`./docs`（由 `.github/workflows/deploy-pages.yml` 自动部署）

---

## 每次更新数据、症状或相关资料时的强制同步流程

当用户上传新一批检查报告截图、补充历史检查（如 2021 病理或 2023 报告）、更新用药方案或反馈新症状时，除非用户明确声明“仅本地暂存、不推送”，否则 **必须严格按顺序执行以下四步完整闭环**：

1. **归档原始单据至层级文件夹**：
   - 将新增图片/PDF 按检查年月重命名（格式：`YYYYMMDD_检查项目简称_原编号.jpg`）放入 `02_原始检查报告归档/<YYYY-MM_复查批次说明>/` 目录（同时备份至 `02_原始检查报告归档/raw_index/` 并更新 `manifest_原图映射索引.json`）。
2. **更新唯一结构化数据源与本地临床专题文档**：
   - 将新增化验指标、影像所见/结论、时间轴节点更新至唯一权威数据源 `04_结构化数据源/medical_source.json`。
   - 同步更新 `03_病程梳理与临床台账/` 下对应的病程总览（`01_*.md`）、专案分析（`03_*.md`）与问诊清单（`04_*.md`）。
3. **运行脱敏编译与防缓存同步引擎**：
   ```powershell
   node .\scripts\sync_site.mjs
   ```
   - 该脚本会自动：
     - 刷新 `03_病程梳理与临床台账/02_核心检验指标跨年度对比台账.md` 与 `05_历次检查报告全量检索目录.md`；
     - 执行公网隐私脱敏（患者真实全名替换为 `周女士`，医院检查单号中段打码，医生姓名脱敏为 `X医生`）并编译 `docs/assets/js/data.bundle.js`；
     - 自动更新 `docs/index.html` 中所有 `.js` / `.css` 的 `?v=<sha256指纹>`，确保手机微信、Safari 与电脑浏览器打开即刻加载最新数据，绝不命中旧缓存；
     - 执行 **零实名泄露安全断言**（一旦检测到公网 bundle 含真实全名立即报错拦截）。
4. **一键提交并推送到 GitHub Pages**：
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File ".\scripts\publish.ps1" -Message "chore(data): sync <检查批次/更新摘要>"
   ```
   - 推送完成后确认 `.gitignore` 隐私保护生效（`02_原始检查报告归档/`、`03_病程梳理与临床台账/`、`04_结构化数据源/` 均未进入公网仓库）。
