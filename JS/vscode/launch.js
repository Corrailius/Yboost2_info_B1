#!/usr/bin/env node
'use strict';

const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

// Determine the entry TypeScript file
const candidates = ['server.ts', 'sever.ts']; // tries server.ts first, then falls back to sever.ts if present
const entry = candidates
  .map((p) => path.resolve(__dirname, p))
  .find((p) => fs.existsSync(p)) || path.resolve(__dirname, 'server.ts');

// Use npx to run local ts-node without requiring a global install
const npxCmd = process.platform === 'win32' ? 'npx.cmd' : 'npx';
const args = ['ts-node', entry];

const child = spawn(npxCmd, args, {
  stdio: 'inherit',
  env: process.env,
  shell: false,
});

child.on('exit', (code, signal) => {
  if (signal) {
    console.error(`ts-node exited with signal ${signal}`);
    process.exit(1);
  }
  process.exit(code ?? 0);
});

child.on('error', (err) => {
  console.error('Failed to start ts-node via npx. Ensure ts-node and typescript are installed (e.g., npm i -D ts-node typescript).');
  console.error(err && err.message ? err.message : err);
  process.exit(1);
});
