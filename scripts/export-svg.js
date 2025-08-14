#!/usr/bin/env node
/*
 * Render a diagram JSON into a very simple SVG.  This generator lays out
 * nodes horizontally with even spacing and draws straight arrows between
 * connected nodes.  It is intended as a plain text export suitable for
 * including in documentation, not for production use.
 */

const fs = require('fs');

if (process.argv.length < 3) {
  console.error('Usage: export-svg.js <diagram.json> [output.svg]');
  process.exit(1);
}
const input = process.argv[2];
const output = process.argv[3] || null;
const diagram = JSON.parse(fs.readFileSync(input, 'utf8'));

const nodeCount = diagram.nodes.length;
const spacing = 200;
const nodeWidth = 150;
const nodeHeight = 60;
const margin = 50;

// Compute positions horizontally in order of nodes array
const positions = {};
diagram.nodes.forEach((n, idx) => {
  positions[n.id] = {
    x: margin + idx * spacing,
    y: margin,
  };
});

const totalWidth = margin * 2 + (nodeCount - 1) * spacing + nodeWidth;
const totalHeight = margin * 2 + nodeHeight;

function svgLine(x1, y1, x2, y2) {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="black" marker-end="url(#arrow)"/>`;
}
function svgRect(id, x, y, width, height, label) {
  return `<g id="${id}"><rect x="${x}" y="${y}" width="${width}" height="${height}" fill="#e2e8f0" stroke="#475569" rx="4"/><text x="${x + width / 2}" y="${y + height / 2}" dominant-baseline="middle" text-anchor="middle" font-size="12">${label}</text></g>`;
}

let svgParts = [];
svgParts.push(`<svg xmlns="http://www.w3.org/2000/svg" width="${totalWidth}" height="${totalHeight}" viewBox="0 0 ${totalWidth} ${totalHeight}" font-family="Arial, sans-serif">`);
svgParts.push('<defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="black" /></marker></defs>');

// Draw edges
diagram.edges.forEach((e) => {
  const fromPos = positions[e.from];
  const toPos = positions[e.to];
  if (!fromPos || !toPos) return;
  const x1 = fromPos.x + nodeWidth;
  const y1 = fromPos.y + nodeHeight / 2;
  const x2 = toPos.x;
  const y2 = toPos.y + nodeHeight / 2;
  svgParts.push(svgLine(x1, y1, x2, y2));
});
// Draw nodes
diagram.nodes.forEach((n) => {
  const pos = positions[n.id];
  svgParts.push(svgRect(n.id, pos.x, pos.y, nodeWidth, nodeHeight, n.label));
});

svgParts.push('</svg>');

const svg = svgParts.join('\n');
if (output) {
  fs.writeFileSync(output, svg);
} else {
  console.log(svg);
}