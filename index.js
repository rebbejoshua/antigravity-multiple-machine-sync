#!/usr/bin/env node
import { saveBrain } from './commands/save.js';
import { loadBrain } from './commands/load.js';
import { initProject } from './commands/init.js';

const command = process.argv[2];

switch (command) {
  case 'init':
    initProject();
    break;
  case 'save':
    saveBrain();
    break;
  case 'load':
    loadBrain();
    break;
  default:
    console.log(`
Antigravity Multiple Machine Sync

Usage:
  npx antigravity-sync init   - Injects save/load automation into package.json
  npx antigravity-sync save   - Copies your local AI brain data to the project
  npx antigravity-sync load   - Restores AI brain data and extensions to your machine
    `);
    break;
}
