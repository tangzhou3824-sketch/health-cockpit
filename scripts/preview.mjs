#!/usr/bin/env node
/**
 * preview.mjs — 本地双模式预览服务器 (http://127.0.0.1:4180)
 *
 * 在本地电脑启动时：
 * - 托管 `docs/` 下的最新静态网页
 * - 同时安全挂载 `/__local_raw__/` 指向本地 `02_原始检查报告归档/raw_index/`，方便本机直接点击查看 60 张湘雅原图
 */

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DOCS_DIR = path.join(ROOT, 'docs');
const RAW_DIR = path.join(ROOT, '02_原始检查报告归档', 'raw_index');
const PORT = Number(process.env.PORT || 4180);

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);

  let targetFile;
  if (urlPath.startsWith('/__local_raw__/')) {
    const fileName = path.basename(urlPath.replace('/__local_raw__/', ''));
    targetFile = path.join(RAW_DIR, fileName);
  } else {
    const rel = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
    targetFile = path.resolve(DOCS_DIR, rel);
    if (!targetFile.startsWith(DOCS_DIR)) {
      res.writeHead(403);
      res.end('Forbidden');
      return;
    }
  }

  if (!fs.existsSync(targetFile) || fs.statSync(targetFile).isDirectory()) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(targetFile).toLowerCase();
  res.writeHead(200, {
    'Content-Type': MIME[ext] || 'application/octet-stream',
    'Cache-Control': 'no-store'
  });
  fs.createReadStream(targetFile).pipe(res);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`🩺 病案动态健康面板本地预览已启动: http://127.0.0.1:${PORT}/`);
  console.log(`   (本机预览模式下已自动解锁 60 张湘雅医院原图高清查阅)`);
});
