#!/usr/bin/env node
/*
 * Entrypoint for generating a diagram from the MeatyPrompts repository.  This
 * script is a thin wrapper around the compiled diagram ingestor.  It accepts
 * two arguments: the path to the repository to scan and the output
 * directory into which the diagram JSON will be written.
 */

const { spawnSync } = require('child_process');
const path = require('path');

const repo = process.argv[2] || path.resolve(__dirname, '..', 'mp_repo');
const out = process.argv[3] || path.resolve(__dirname, '..', 'diagrams', 'meatyprompts-current');

const cli = path.resolve(__dirname, '..', 'packages', 'diagram-ingestor', 'dist', 'index.js');
const result = spawnSync('node', [cli, '--repo', repo, '--out', out], { stdio: 'inherit' });
if (result.status !== 0) {
  process.exit(result.status);
}