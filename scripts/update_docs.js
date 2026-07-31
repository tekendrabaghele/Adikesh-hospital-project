const fs = require('fs');
const path = require('path');

const docDir = path.join(__dirname, '../Doc');
const files = fs.readdirSync(docDir).filter(f => f.endsWith('.md') && f !== 'CHANGELOG.md' && f !== 'PROJECT_STATUS.md' && f !== 'UI_UX.md');

const rowsToAdd = `| 3.1.0 | 2026-07-29 | AIOS | **Session 020-022 Updates**: ADR-017 (no external UI frameworks), Lab Dashboard two-tab redesign, Storj DCS upload UI. |
| 3.2.0 | 2026-07-30 | AIOS | **Session 023 Updates**: Animated Logo, \`app/loading.tsx\` suspense boundary, staff/patient login separation, auth page redesigns with \`AnimatedPatientIllustration\`. |
`;

files.forEach(file => {
    const filePath = path.join(docDir, file);
    let content = fs.readFileSync(filePath, 'utf8');

    // Update frontmatter Version
    content = content.replace(/Version: 2\.9\.0/g, 'Version: 3.2.0');
    // Update frontmatter Last Updated
    content = content.replace(/Last Updated: 2026-07-[0-9]{2}/g, 'Last Updated: 2026-07-30');

    // Check if 3.1.0 is already in the file (just in case)
    if (!content.includes('| 3.1.0 |')) {
        // Append to the table. The table should end at the end of the file.
        // We look for the last table row, which starts with | and ends with |
        if (content.trim().endsWith('|')) {
            content = content.trim() + '\n' + rowsToAdd;
        } else {
            console.log(`Warning: ${file} doesn't end with a table row.`);
        }
    }

    fs.writeFileSync(filePath, content, 'utf8');
    console.log(`Updated ${file}`);
});
