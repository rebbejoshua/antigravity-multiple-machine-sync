import fs from 'fs';
import path from 'path';
import os from 'os';
import { execSync } from 'child_process';

export function loadBrain() {
  const sourceDir = path.join(process.cwd(), 'antigravity-sync');
  const destDir = path.join(os.homedir(), '.gemini', 'antigravity');

  console.log('Loading Antigravity Brain...');

  if (!fs.existsSync(sourceDir)) {
    console.error("Error: antigravity-sync directory not found. Have you set up the sync yet?");
    process.exit(1);
  }

  if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir, { recursive: true });
  }

  let count = 0;

  function walkAndCopy(currentDir) {
    if (!fs.existsSync(currentDir)) return;
    const items = fs.readdirSync(currentDir);
    for (const item of items) {
      if (item === '.git') continue;
      const fullPath = path.join(currentDir, item);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        walkAndCopy(fullPath);
      } else {
        const relativePath = fullPath.substring(sourceDir.length + 1);
        const destinationPath = path.join(destDir, relativePath);
        const destinationFolder = path.dirname(destinationPath);
        if (!fs.existsSync(destinationFolder)) {
          fs.mkdirSync(destinationFolder, { recursive: true });
        }
        fs.copyFileSync(fullPath, destinationPath);
        count++;
      }
    }
  }

  walkAndCopy(sourceDir);
  console.log(`Brain successfully loaded! Copied ${count} files. Your AI assistant now has your full history.`);

  const extensionsPath = path.join(process.cwd(), '.vscode', 'extensions.json');
  if (fs.existsSync(extensionsPath)) {
    try {
      const extData = JSON.parse(fs.readFileSync(extensionsPath, 'utf8'));
      if (extData.recommendations && extData.recommendations.length > 0) {
        console.log('\n--- VS Code Extensions Check ---');
        let codeCliAvailable = true;
        try {
          execSync('code --version', { stdio: 'ignore' });
        } catch (e) {
          codeCliAvailable = false;
        }

        if (codeCliAvailable) {
          console.log('Auto-installing recommended extensions...');
          for (const ext of extData.recommendations) {
            try {
              execSync(`code --install-extension ${ext} --force`, { stdio: 'ignore' });
            } catch (err) { }
          }
          console.log('Finished installing extensions.');
        } else {
          console.log('\x1b[33m%s\x1b[0m', '⚠️ VS Code CLI (`code`) is not found in PATH on this machine!');
          console.log('\x1b[33m%s\x1b[0m', 'Please MANUALLY install the following project extensions in your IDE:');
          extData.recommendations.forEach(ext => console.log('\x1b[36m%s\x1b[0m', `   -> ${ext}`));
        }
        console.log('--------------------------------\n');
      }
    } catch (err) {
      console.error('Error processing extensions.json:', err);
    }
  }
}
