const fs = require('fs');
const path = require('path');

const files = [
  'Source/app/admin/announcements/page.tsx',
  'Source/app/admin/dashboard/page.tsx',
  'Source/app/admin/data/page.tsx',
  'Source/app/services/page.tsx'
];

for (const relPath of files) {
  const fullPath = path.join('/Users/tekendrabaghele/projects/01_client codex', relPath);
  if (!fs.existsSync(fullPath)) continue;
  
  let content = fs.readFileSync(fullPath, 'utf8');
  let changed = false;
  
  if (content.includes('<a href="') || content.includes('<a className=')) {
    content = content.replace(/<a /g, '<Link ');
    content = content.replace(/<\/a>/g, '</Link>');
    changed = true;
  }
  
  if (changed && !content.includes('next/link')) {
    // Insert import after the last import statement, or at the top
    const lastImportIndex = content.lastIndexOf('import ');
    if (lastImportIndex !== -1) {
      const endOfLine = content.indexOf('\n', lastImportIndex);
      content = content.substring(0, endOfLine + 1) + 'import Link from \'next/link\';\n' + content.substring(endOfLine + 1);
    } else {
      content = 'import Link from \'next/link\';\n' + content;
    }
  }
  
  if (changed) {
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log('Fixed links in:', fullPath);
  }
}
