import fs from 'fs';
import path from 'path';
import os from 'os';

export function saveBrain() {
  const sourceDir = path.join(os.homedir(), '.gemini', 'antigravity');
  const destDir = path.join(process.cwd(), 'antigravity-sync');

  console.log('Syncing Antigravity Brain...');
  console.log(`Source: ${sourceDir}`);
  console.log(`Destination: ${destDir}`);

  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  let count = 0;

  function walkAndCopy(currentDir) {
    if (!fs.existsSync(currentDir)) return;
    const items = fs.readdirSync(currentDir);
    for (const item of items) {
      const fullPath = path.join(currentDir, item);
      if (fullPath.includes('browser_recordings') || fullPath.includes('logs') || fullPath.includes('code_tracker') || fullPath.includes('node_modules')) {
        continue;
      }
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        walkAndCopy(fullPath);
      } else {
        if (item.endsWith('.md') || item.endsWith('.json') || item.endsWith('.txt')) {
          const relativePath = fullPath.substring(sourceDir.length + 1);
          const destinationPath = path.join(destDir, relativePath);
          const destFolder = path.dirname(destinationPath);
          if (!fs.existsSync(destFolder)) {
            fs.mkdirSync(destFolder, { recursive: true });
          }
          fs.copyFileSync(fullPath, destinationPath);
          count++;
        }
      }
    }
  }

  walkAndCopy(sourceDir);
  console.log(`Brain Sync Complete! Copied ${count} text/config files.`);
}
