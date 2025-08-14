#!/usr/bin/env node
/*
 * CLI tool to generate architecture diagrams from a repository.  The ingestor
 * walks a monorepo structured like the MeatyPrompts template and emits
 * JSON files describing nodes, edges, and layers for consumption by the
 * viewer.  The resulting diagrams live under the `diagrams/<slug>`
 * directory.
 */

import fs from 'fs';
import path from 'path';
import { Diagram, DiagramNode, DiagramEdge, Level } from '@meatyprompts/diagram-schema';

/**
 * Walk a directory recursively, returning an array of file paths.  This helper
 * is used for simplistic scanning of routes and components.
 */
function walk(dir: string, fileList: string[] = []): string[] {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath, fileList);
    } else {
      fileList.push(fullPath);
    }
  }
  return fileList;
}

/**
 * Scan a repository and build a baseline diagram.  The algorithm looks for
 * known directories (apps/web, apps/mobile, services/api, services/worker,
 * etc.) and constructs a handful of nodes and edges.  More sophisticated
 * parsing could be added here to extract FastAPI routes, SQL models, and
 * React components, but for the purposes of this exercise we keep things
 * simple and deterministic.
 */
function scanRepository(repoPath: string): Diagram {
  const nodes: DiagramNode[] = [];
  const edges: DiagramEdge[] = [];

  // Determine the existence of well‑known directories and create nodes.
  const frontendDirs: { id: string; label: string; dir: string }[] = [];
  const webDir = path.join(repoPath, 'apps', 'web');
  const mobileDir = path.join(repoPath, 'apps', 'mobile');
  if (fs.existsSync(webDir)) {
    frontendDirs.push({ id: 'app-web', label: 'Web Client', dir: webDir });
  }
  if (fs.existsSync(mobileDir)) {
    frontendDirs.push({ id: 'app-mobile', label: 'Mobile App', dir: mobileDir });
  }
  // If no dedicated clients exist, collapse to a generic frontend node.
  if (frontendDirs.length === 0) {
    const appDir = path.join(repoPath, 'app');
    if (fs.existsSync(appDir)) {
      frontendDirs.push({ id: 'app-frontend', label: 'Frontend', dir: appDir });
    }
  }

  const apiDir = path.join(repoPath, 'services', 'api');
  const workerDir = path.join(repoPath, 'services', 'worker');
  const dataDir = path.join(repoPath, 'services', 'db');

  // L0 nodes
  const rootIdsL0: string[] = [];

  // Frontend nodes
  for (const fd of frontendDirs) {
    nodes.push({
      id: fd.id,
      label: fd.label,
      meta: {
        level: 'L0',
        domain: 'frontend',
        boundary: 'internal',
        sourceRefs: [ { repoPath: path.relative(repoPath, fd.dir), lang: 'ts' } ],
      },
    });
    rootIdsL0.push(fd.id);
  }

  // API service
  if (fs.existsSync(apiDir)) {
    nodes.push({
      id: 'api-service',
      label: 'API Service',
      meta: {
        level: 'L0',
        domain: 'api',
        boundary: 'internal',
        sourceRefs: [ { repoPath: path.relative(repoPath, apiDir), lang: 'python' } ],
      },
    });
    rootIdsL0.push('api-service');
  }

  // Worker service
  if (fs.existsSync(workerDir)) {
    nodes.push({
      id: 'worker-service',
      label: 'Worker Service',
      meta: {
        level: 'L0',
        domain: 'worker',
        boundary: 'internal',
        sourceRefs: [ { repoPath: path.relative(repoPath, workerDir), lang: 'python' } ],
      },
    });
    rootIdsL0.push('worker-service');
  }

  // Data layer
  if (fs.existsSync(dataDir)) {
    nodes.push({
      id: 'data-plane',
      label: 'Database',
      meta: {
        level: 'L0',
        domain: 'data',
        boundary: 'internal',
        sourceRefs: [ { repoPath: path.relative(repoPath, dataDir), lang: 'sql' } ],
      },
    });
    rootIdsL0.push('data-plane');
  }

  // Default edges: frontends talk to API; API talks to database; API triggers workers.
  for (const fd of frontendDirs) {
    if (fs.existsSync(apiDir)) {
      edges.push({
        id: `${fd.id}-to-api`,
        from: fd.id,
        to: 'api-service',
        meta: {
          protocol: 'http',
          mode: 'sync',
          boundary: 'internal',
          direction: 'uni',
          data: { contract: '/api/*' },
        },
      });
    }
  }
  if (fs.existsSync(apiDir) && fs.existsSync(dataDir)) {
    edges.push({
      id: 'api-to-db',
      from: 'api-service',
      to: 'data-plane',
      meta: {
        protocol: 'psql',
        mode: 'sync',
        boundary: 'internal',
        direction: 'bi',
        data: { contract: 'ORM models' },
      },
    });
  }
  if (fs.existsSync(apiDir) && fs.existsSync(workerDir)) {
    edges.push({
      id: 'api-to-worker',
      from: 'api-service',
      to: 'worker-service',
      meta: {
        protocol: 'amqp',
        mode: 'async',
        boundary: 'internal',
        direction: 'uni',
        data: { contract: 'tasks' },
      },
    });
  }

  // Construct layers; currently only L0 is populated.  Higher levels can be
  // derived by drilling down into modules in future iterations.
  const layers: Record<Level, { rootIds: string[] }> = {
    L0: { rootIds: rootIdsL0 },
    L1: { rootIds: [] },
    L2: { rootIds: [] },
    L3: { rootIds: [] },
    L4: { rootIds: [] },
  };

  return {
    id: 'meatyprompts-current',
    title: 'MeatyPrompts – Current Architecture',
    version: '0.1.0',
    layers,
    nodes,
    edges,
  };
}

/**
 * Main entry point invoked from the CLI.  Parses arguments, triggers the
 * scan, and writes out a set of JSON files (nodes, edges, layers and
 * metadata) into the target directory.
 */
function main() {
  const args = process.argv.slice(2);
  let repo = '';
  let out = '';
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--repo') {
      repo = args[++i];
    } else if (arg === '--out') {
      out = args[++i];
    }
  }
  if (!repo || !out) {
    console.error('Usage: mp-diagram-ingestor --repo <path> --out <dir>');
    process.exit(1);
  }
  const absRepo = path.resolve(process.cwd(), repo);
  const absOut = path.resolve(process.cwd(), out);
  if (!fs.existsSync(absRepo)) {
    console.error(`Repository path does not exist: ${absRepo}`);
    process.exit(1);
  }
  const diagram = scanRepository(absRepo);
  // Ensure output directory exists
  fs.mkdirSync(absOut, { recursive: true });
  // Write files
  fs.writeFileSync(path.join(absOut, 'diagram.json'), JSON.stringify(diagram, null, 2));
  fs.writeFileSync(path.join(absOut, 'nodes.json'), JSON.stringify(diagram.nodes, null, 2));
  fs.writeFileSync(path.join(absOut, 'edges.json'), JSON.stringify(diagram.edges, null, 2));
  fs.writeFileSync(path.join(absOut, 'layers.json'), JSON.stringify(diagram.layers, null, 2));
}

// Invoke when run directly
if (require.main === module) {
  main();
}