const fs = require('fs');
const path = require('path');

const srcDir = 'C:\\Users\\Tekendra Baghele\\.gemini\\antigravity-ide\\brain\\81408bae-dd36-47f4-86b8-b8683abb1986';
const destBase = 'd:\\projects\\Clients\\01_client\\ai\\history\\session_004\\subagent_recordings\\run_v1';

fs.mkdirSync(path.join(destBase, 'images'), { recursive: true });
fs.mkdirSync(path.join(destBase, 'videos'), { recursive: true });
fs.mkdirSync(path.join(destBase, 'logs'), { recursive: true });

function copyRecursive(src, destSubdir) {
  if (!fs.existsSync(src)) return;
  
  const stats = fs.statSync(src);
  if (stats.isDirectory()) {
    const files = fs.readdirSync(src);
    for (const file of files) {
      copyRecursive(path.join(src, file), destSubdir);
    }
  } else {
    // It's a file
    const file = path.basename(src);
    if (file.endsWith('.webp') || file.endsWith('.mp4')) {
      fs.copyFileSync(src, path.join(destBase, 'videos', file));
      console.log('Copied video:', file);
    } else if (file.endsWith('.png') || file.endsWith('.jpg')) {
      fs.copyFileSync(src, path.join(destBase, 'images', file));
      console.log('Copied image:', file);
    } else {
      // Treat everything else as a log or raw data (transcripts, task logs, debug files)
      const targetName = src.includes('.system_generated') ? `sys_${file}` : file;
      fs.copyFileSync(src, path.join(destBase, 'logs', targetName));
      console.log('Copied log/internal file:', targetName);
    }
  }
}

// 1. Copy top-level artifacts
const topLevelFiles = fs.readdirSync(srcDir);
for (const file of topLevelFiles) {
  const fullPath = path.join(srcDir, file);
  if (fs.statSync(fullPath).isFile()) {
    copyRecursive(fullPath, '');
  }
}

// 2. Copy .system_generated internal brain files
const sysDir = path.join(srcDir, '.system_generated');
if (fs.existsSync(sysDir)) {
  copyRecursive(sysDir, '');
}

console.log('Done!');
