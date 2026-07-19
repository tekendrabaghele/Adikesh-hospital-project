const fs = require('fs');
const path = require('path');

const docsDir = path.join(__dirname, '../Doc');
const files = fs.readdirSync(docsDir).filter(f => f.endsWith('.md'));

const today = '2026-07-19';
const newVersion = '2.8.0';

files.forEach(file => {
  const filePath = path.join(docsDir, file);
  let content = fs.readFileSync(filePath, 'utf-8');
  
  // Update Last Updated
  content = content.replace(/Last Updated: \d{4}-\d{2}-\d{2}/g, `Last Updated: ${today}`);
  
  // Update Version if present (and only the top frontmatter one to avoid messing up history tables)
  content = content.replace(/Version: \d+\.\d+\.\d+/, `Version: ${newVersion}`);
  
  fs.writeFileSync(filePath, content, 'utf-8');
  console.log(`Updated ${file}`);
});
