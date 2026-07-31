const fs = require('fs');
const path = require('path');

const docsDir = path.join(__dirname, '../../Doc');
const files = fs.readdirSync(docsDir).filter(f => f.endsWith('.md'));

const today = new Date().toISOString().split('T')[0];

for (const file of files) {
  const filePath = path.join(docsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Increment version in the frontmatter if present
  content = content.replace(/Version: \d+\.\d+\.\d+/, 'Version: 2.9.0');
  content = content.replace(/Last Updated: \d{4}-\d{2}-\d{2}/, `Last Updated: ${today}`);
  content = content.replace(/Last Updated: Today/, `Last Updated: ${today}`);

  // Add changelog entry
  if (content.includes('## Change Log')) {
    const changelogEntry = `| 2.9.0 | ${today} | AIOS | **Session 019 Updates**: Added Admin Patient Drilldown, UI Polish (HideOnAdmin), and comprehensive Doctor Management (Rich Portfolio). |\n`;
    
    // Find the last row of the changelog table and append to it
    // Tables usually end with a line starting with `|` and ending with `|` (with optional whitespace) followed by an empty line or end of file.
    // A simpler way: split by lines, find the last line that starts with `|` and insert after it.
    const lines = content.split('\n');
    let lastTableRowIndex = -1;
    let inChangelogSection = false;
    
    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith('## Change Log')) {
        inChangelogSection = true;
      }
      if (inChangelogSection && lines[i].trim().startsWith('|')) {
        lastTableRowIndex = i;
      } else if (inChangelogSection && lastTableRowIndex !== -1 && lines[i].trim() === '') {
        // We found the end of the table
        break;
      }
    }
    
    if (lastTableRowIndex !== -1) {
      lines.splice(lastTableRowIndex + 1, 0, changelogEntry.trim());
      content = lines.join('\n');
    }
  }
  
  fs.writeFileSync(filePath, content, 'utf8');
}
console.log('Updated frontmatter and changelogs for all docs');
