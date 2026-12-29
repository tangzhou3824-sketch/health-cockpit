# 健康管理驾驶舱 (Health Cockpit) · 全周期动态随访静态面板

采用 **Vue 3 + Apache ECharts 5** 现代响应式静态架构构建的个人术后全周期健康动态管理面板，托管于 **GitHub Pages**，支持**手机端（底部毛玻璃原生导航 + 关怀大字版）**与**电脑桌面端（多维驾驶舱大屏）**点开链接即看。

---

## 一、 核心架构与隐私安全设计

1. **双端原生级自适应体验**：
   - **电脑端**：宽屏医疗驾驶舱布局，支持多指标叠加双 Y 轴联动对比、十字准星悬浮提示、一键打印 A4 门诊复诊摘要。
   - **手机端（微信 / Safari / Chrome）**：底部固定 5 栏毛玻璃导航、触控滑动筛选胶囊、关怀大字模式与护眼暗色主题切换；全部核心库（Vue 3 / ECharts 5）本地内置，**国内移动网络零外链卡顿**。
2. **公网隐私脱敏与本地层级归档分离**：
   - 公网仓库仅发布 `docs/` 下的脱敏静态网页与编译数据包（自动脱敏为“周女士”，隐藏医院条码中段，不含任何原始检查单照片）。
   - 原始医院报告截图、实名病程文档与原始 JSON 数据源均通过 `.gitignore` 严格隔离保存在本地层级目录中。
3. **单一数据源（Single Source of Truth）+ 防旧缓存自动同步**：
   - 每次更新本地数据源后运行 `node scripts/sync_site.mjs`，一键联动刷新本地 Markdown 台账、重新编译脱敏前端数据包，并自动写入 SHA-256 版本指纹 `?v=<hash>` 刷新移动端与桌面端缓存。

---

## 二、 项目层级目录结构

```text
.
├── .github/workflows/deploy-pages.yml   # GitHub Actions 自动部署 docs/ 至 GitHub Pages
├── 01_项目立项与同步规则/                 # 项目目录规范与日常数据更新 SOP
├── 02_原始检查报告归档/                   # [本地隐私隔离] 按复查年月分层归档全部医院原图
├── 03_病程梳理与临床台账/                 # [本地隐私隔离] 病程总览、跨年对比台账、专案研判与问诊单
├── 04_结构化数据源/                       # [本地隐私隔离] medical_source.json 唯一权威数据源
├── docs/                                # [公网发布目录] Vue 3 + ECharts 5 响应式静态网页
│   ├── index.html
│   └── assets/
│       ├── lib/                         # 本地内置 vue.global.prod.js & echarts.min.js
│       ├── styles/                      # tokens.css / layout.css / components.css
│       └── js/                          # data.bundle.js / charts.js / app.js
├── scripts/
│   ├── sync_site.mjs                    # 数据脱敏编译 + 台账同步 + 缓存指纹刷新引擎
│   ├── publish.ps1                      # 隐私二次校验 + Git 提交推送自动化脚本
│   └── preview.mjs                      # 本机预览服务 (http://127.0.0.1:4180，支持本机查阅原图)
├── AGENTS.md                            # AI 每次更新资料时的强制同步规则
└── 一键同步并推送GitHub.bat               # Windows 双击一键编译同步与推送入口
```

---

## 三、 日常使用与更新命令

```powershell
# 1. 本地启动预览（本机可同时高清调阅 60 张原始检查单截图）
node .\scripts\preview.mjs
# 浏览器打开 http://127.0.0.1:4180/

# 2. 更新数据后：一键同步台账、脱敏编译网页并推送到 GitHub Pages
powershell -NoProfile -ExecutionPolicy Bypass -File ".\scripts\publish.ps1" -Message "更新复查数据"
```
