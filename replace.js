const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const dir = '/Users/tekendrabaghele/projects/01_client codex/Source';

function walk(currentDir) {
  const files = fs.readdirSync(currentDir);
  for (const file of files) {
    const fullPath = path.join(currentDir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      if (!fullPath.includes('node_modules') && !fullPath.includes('.next')) {
        walk(fullPath);
      }
    } else if (fullPath.endsWith('.ts') || fullPath.endsWith('.tsx') || fullPath.endsWith('.mjs')) {
      const content = fs.readFileSync(fullPath, 'utf8');
      if (content.includes('getServerUser')) {
        const newContent = content.replace(/getServerUser/g, 'getUser');
        fs.writeFileSync(fullPath, newContent, 'utf8');
        console.log('Updated:', fullPath);
      }
    }
  }
}

walk(dir);
console.log('Replacement complete.');
