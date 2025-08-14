#!/usr/bin/env node
/*
 * Convert a diagram JSON file into a Mermaid definition.  The output is
 * written to stdout or to a file if provided via the second argument.  This
 * implementation is deliberately simple: it produces a left‑to‑right graph
 * with nodes and edges.  Edge annotations (protocols and modes) are
 * appended as comments for human reference.
 */

const fs = require('fs');
const path = require('path');

if (process.argv.length < 3) {
  console.error('Usage: export-mermaid.js <diagram.json> [output.md]');
  process.exit(1);
}
const input = process.argv[2];
const output = process.argv[3] || null;
const diagram = JSON.parse(fs.readFileSync(input, 'utf8'));

function toMermaid(diagram) {
  const lines = [];
  lines.push('```mermaid');
  lines.push('graph LR');
  diagram.nodes.forEach((n) => {
    lines.push(`  ${n.id}["${n.label}"]`);
  });
  diagram.edges.forEach((e) => {
    const style = e.meta.mode === 'async' ? '-->' : '-->';
    lines.push(`  ${e.from} ${style} ${e.to}:::${e.meta.protocol} %% ${e.meta.protocol} ${e.meta.mode}`);
  });
  lines.push('');
  lines.push('%% Legend styles can be defined using classDef blocks.');
  lines.push('```');
  return lines.join('\n');
}

const mermaid = toMermaid(diagram);
if (output) {
  fs.writeFileSync(output, mermaid);
} else {
  console.log(mermaid);
}