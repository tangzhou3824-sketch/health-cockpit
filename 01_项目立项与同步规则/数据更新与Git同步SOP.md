# 数据更新与 GitHub Pages 同步操作手册 (SOP)

## 一、 首次在 GitHub 激活线上网页链接（仅需操作一次，约 30 秒）

1. 登录您的 GitHub 账号（`tangzhou3824-sketch`），点击右上角 **`+` → `New repository`**：
   - **Repository name**：建议填写 `health-cockpit`（简洁且网址不含家人姓名隐私）
   - **Visibility**：选择 `Public`（免费开启 GitHub Pages 所需；我们的构建脚本已做严格隐私脱敏与 `.gitignore` 原图隔离）
   - **不要勾选** `Add a README file` / `.gitignore`（保持空仓库），直接点击 **`Create repository`**。
2. 在当前项目目录运行一次绑定推送命令（或直接把建好的仓库名发给 AI 助手代为执行）：
   ```powershell
   powershell -NoProfile -ExecutionPolicy Bypass -File ".\scripts\publish.ps1" -RepoUrl "https://github.com/tangzhou3824-sketch/health-cockpit.git"
   ```
3. 打开 GitHub 仓库的 **`Settings` → `Pages`**：
   - 在 **Build and deployment → Source** 下拉框中选择 **`GitHub Actions`**。
   - 等待约 30–60 秒 Action 变绿后，即可通过手机微信、Safari 或电脑浏览器随时访问：
     **`https://tangzhou3824-sketch.github.io/health-cockpit/`**

---

## 二、 后续每次新增检查报告或补充资料的同步方式

### 方式 A（推荐）：直接发给 AI 助手自动全链路同步
只需在聊天窗口上传新的检查单截图或文字补充（如用药清单、2023 年报告、胃镜结果等），AI 会按照根目录 `AGENTS.md` 规范自动完成：
`原图按批次归档` → `更新 04_结构化数据源` → `更新 03_临床台账` → `脱敏重编译 docs/ 静态网页并刷新防缓存版本号` → `自动 git push 同步至线上链接`。

### 方式 B：手动双击脚本一键同步
若您手动修改了 `04_结构化数据源/medical_source.json`，只需双击项目根目录的 **`一键同步并推送GitHub.bat`**，即可自动完成脱敏构建、台账刷新与 GitHub 推送。
