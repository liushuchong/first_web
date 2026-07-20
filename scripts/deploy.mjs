#!/usr/bin/env node
// AI 学习中心 · 一键构建脚本
// 作用：改完代码后，一条命令产出最新的生产构建（dist/）。
// 说明：云端上线（CloudStudio）依赖 WorkBuddy 平台工具，本地脚本无法调用；
//       构建完成后，在 WorkBuddy 对话中说「部署更新」即可由我方重新上传并给你新链接。

import { execSync } from 'node:child_process';
import { existsSync, statSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

function fmt(bytes) {
  if (bytes < 1024) return bytes + ' B';
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
  return (bytes / 1024 / 1024).toFixed(2) + ' MB';
}

function dirSize(dir) {
  let total = 0;
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    if (entry.isDirectory()) total += dirSize(p);
    else total += statSync(p).size;
  }
  return total;
}

console.log('\n📦  AI 学习中心 · 一键构建\n');
console.log('→ 运行 vite build ...\n');

try {
  execSync('npm run build', { cwd: root, stdio: 'inherit' });
} catch (e) {
  console.error('\n❌ 构建失败，请查看上面的报错信息。');
  process.exit(1);
}

const indexHtml = path.join(dist, 'index.html');
if (!existsSync(indexHtml)) {
  console.error('\n❌ 构建产物缺失：dist/index.html 不存在。');
  process.exit(1);
}

const size = dirSize(dist);
console.log('\n✅ 构建完成！');
console.log('   产物目录：' + dist);
console.log('   总大小：  ' + fmt(size));
console.log('\n🔍 本地预览：  npm run preview        (http://localhost:4173)');
console.log('🌐 上线部署：  在 WorkBuddy 对话中说「部署更新」，我会把 dist 重新上传到');
console.log('              CloudStudio 并给你新链接（约 1 分钟，链接会更新）。');
console.log('');
