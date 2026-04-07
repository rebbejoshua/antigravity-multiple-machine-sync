import fs from 'fs';
import path from 'path';

export function initProject() {
  const pkgPath = path.join(process.cwd(), 'package.json');
  if (!fs.existsSync(pkgPath)) {
    console.error("package.json not found! Run this in the root of your project.");
    process.exit(1);
  }

  const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  pkg.scripts = pkg.scripts || {};
  
  if (!pkg.scripts['save']) {
    pkg.scripts['save'] = "npx antigravity-sync save && git add . && git commit -m 'Auto-save progress and sync brain' && git push";
  }
  if (!pkg.scripts['load']) {
    pkg.scripts['load'] = "git pull && npm install && npx antigravity-sync load";
  }

  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
  console.log('Successfully injected save and load scripts into your package.json!');
  console.log('Run `npm run save` when finishing your session, and `npm run load` when switching machines.');
}
