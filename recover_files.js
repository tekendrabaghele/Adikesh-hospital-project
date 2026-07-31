const fs = require('fs');

const transcriptPath = '/Users/tekendrabaghele/.gemini/antigravity-ide/brain/10a1f232-ba4f-476a-92c1-aee03e73fb3b/.system_generated/logs/transcript_full.jsonl';
const targetFiles = [
    '/Users/tekendrabaghele/projects/01_client codex/Source/components/layout/Header.tsx',
    '/Users/tekendrabaghele/projects/01_client codex/Source/components/layout/Footer.tsx',
    '/Users/tekendrabaghele/projects/01_client codex/Source/app/page.tsx'
];

let filesContent = {};

const lines = fs.readFileSync(transcriptPath, 'utf8').split('\n');

for (const line of lines) {
    if (!line) continue;
    const step = JSON.parse(line);
    
    // Look for tool calls that modify or read the files
    if (step.tool_calls) {
        for (const call of step.tool_calls) {
            if (call.name === 'write_to_file') {
                const target = call.args.TargetFile;
                if (targetFiles.includes(target)) {
                    filesContent[target] = call.args.CodeContent;
                }
            } else if (call.name === 'replace_file_content') {
                const target = call.args.TargetFile;
                if (targetFiles.includes(target)) {
                    if (filesContent[target]) {
                        // Apply replacement
                        const start = call.args.StartLine;
                        const end = call.args.EndLine;
                        const replacement = call.args.ReplacementContent;
                        const targetContent = call.args.TargetContent;
                        
                        let contentLines = filesContent[target].split('\n');
                        // Replace the exact chunk
                        if (contentLines.slice(start - 1, end).join('\n') === targetContent) {
                            contentLines.splice(start - 1, end - start + 1, ...replacement.split('\n'));
                            filesContent[target] = contentLines.join('\n');
                        }
                    }
                }
            } else if (call.name === 'multi_replace_file_content') {
                 const target = call.args.TargetFile;
                 if (targetFiles.includes(target) && filesContent[target]) {
                     let contentLines = filesContent[target].split('\n');
                     
                     // chunks should be applied from bottom to top to avoid line shifts
                     let chunks = [...call.args.ReplacementChunks].sort((a, b) => b.StartLine - a.StartLine);
                     
                     for (const chunk of chunks) {
                         const start = chunk.StartLine;
                         const end = chunk.EndLine;
                         contentLines.splice(start - 1, end - start + 1, ...chunk.ReplacementContent.split('\n'));
                     }
                     filesContent[target] = contentLines.join('\n');
                 }
            }
        }
    }
    
    // Look for view_file responses
    if (step.type === 'VIEW_FILE' && step.status === 'DONE') {
         // The output of view_file contains the content. But we might need to parse it.
    }
}

// Dump the reconstructed files
for (const [file, content] of Object.entries(filesContent)) {
    fs.writeFileSync(file + '.recovered', content);
    console.log(`Recovered ${file} to ${file}.recovered`);
}
