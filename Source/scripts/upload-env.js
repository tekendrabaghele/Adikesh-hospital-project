const fs = require('fs');
const { execSync } = require('child_process');

const envFile = fs.readFileSync('.env', 'utf8');
const lines = envFile.split('\n');

for (const line of lines) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) continue;
  
  const splitIndex = trimmed.indexOf('=');
  if (splitIndex === -1) continue;
  
  const key = trimmed.slice(0, splitIndex).trim();
  let val = trimmed.slice(splitIndex + 1).trim();
  
  if (val.startsWith('"') && val.endsWith('"')) {
    val = val.slice(1, -1);
  } else if (val.startsWith("'") && val.endsWith("'")) {
    val = val.slice(1, -1);
  }
  
  console.log(`Uploading ${key}...`);
  try {
    // We can use child_process to pipe the value into vercel env add
    execSync(`npx vercel env add ${key} production,preview`, {
      input: val,
      stdio: ['pipe', 'inherit', 'inherit']
    });
    console.log(`✅ Uploaded ${key}`);
  } catch (err) {
    console.error(`❌ Failed to upload ${key}. Maybe it already exists? Try replacing it.`);
    try {
      execSync(`npx vercel env rm ${key} production,preview,development -y`, { stdio: 'ignore' });
      execSync(`npx vercel env add ${key} production,preview`, {
        input: val,
        stdio: ['pipe', 'inherit', 'inherit']
      });
      console.log(`✅ Uploaded ${key} (replaced)`);
    } catch (e2) {
      console.error(e2.message);
    }
  }
}
