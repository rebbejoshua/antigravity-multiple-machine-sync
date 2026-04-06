# Antigravity Multiple Machine Sync

A zero-friction, automated toolkit to synchronize the Antigravity AI's local context ("brain") alongside your project repository on GitHub. Perfect for transitioning seamlessly between home and work computers.

## Usage

### 1. Initialize
In the root of any project folder:
```bash
npx antigravity-multiple-machine-sync init
```
This automatically injects intelligent "save" and "load" scripts into your existing `package.json`.

### 2. Save / Sync Process
When you are done with a coding session, don't just run `git push`. Instead, run:
```bash
npm run save
```
This extracts your AI agent's memory, logs, and artifacts, placing them into an `antigravity-sync` folder before pushing everything securely to GitHub.

### 3. Load Process
When arriving at your new machine, pull down your repo and run:
```bash
npm run load
```
This pulls your codebase, auto-installs missing NPM packages, automatically installs any new VS Code extensions from `.vscode/extensions.json`, and seamlessly restores the AI brain into your local environment runtime.
