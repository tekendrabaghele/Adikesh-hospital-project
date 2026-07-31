const fs = require('fs');

const transcriptPath = '/Users/tekendrabaghele/.gemini/antigravity-ide/brain/10a1f232-ba4f-476a-92c1-aee03e73fb3b/.system_generated/logs/transcript_full.jsonl';
const lines = fs.readFileSync(transcriptPath, 'utf8').split('\n');

for (const line of lines) {
    if (!line) continue;
    const step = JSON.parse(line);
    
    if (step.tool_calls) {
        for (const call of step.tool_calls) {
            if (call.name === 'replace_file_content' || call.name === 'multi_replace_file_content') {
                const target = call.args.TargetFile;
                if (target.endsWith('Header.tsx') || target.endsWith('Footer.tsx') || target.endsWith('app/page.tsx')) {
                    console.log(`\n\n--- TARGET: ${target} ---`);
                    if (call.name === 'replace_file_content') {
                        console.log('REPLACEMENT:');
                        console.log(call.args.ReplacementContent);
                        console.log('START LINE:', call.args.StartLine, 'END LINE:', call.args.EndLine);
                    } else {
                        for (const chunk of call.args.ReplacementChunks) {
                            console.log('REPLACEMENT (multi):');
                            console.log(chunk.ReplacementContent);
                            console.log('START LINE:', chunk.StartLine, 'END LINE:', chunk.EndLine);
                        }
                    }
                }
            } else if (call.name === 'write_to_file') {
                 const target = call.args.TargetFile;
                 if (target.endsWith('app/page.tsx')) {
                     console.log(`\n\n--- TARGET: ${target} (write_to_file) ---`);
                     console.log('CODE:');
                     console.log(call.args.CodeContent.substring(0, 100) + '...');
                 }
            }
        }
    }
}
