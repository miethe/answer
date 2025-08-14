"use client";

import React from 'react';

export default function DocsPage() {
  return (
    <div className="prose max-w-none">
      <h2>Architecture Diagram Guide</h2>
      <p>
        This page explains how to interpret the architecture diagrams in the
        MeatyPrompts viewer.  Each diagram is organised into multiple levels
        of detail (L0–L4).  You can zoom and click through the levels to
        explore domains, services, files and key symbols.
      </p>
      <h3>Levels of Detail</h3>
      <ul>
        <li><strong>L0</strong> – High‑level domains such as frontend, API,
          worker, data and integrations.</li>
        <li><strong>L1</strong> – Services or modules within each domain
          (e.g. prompt vault, model‑aware prompt engine).</li>
        <li><strong>L2</strong> – Components within a service (repositories,
          adapters, registries).</li>
        <li><strong>L3</strong> – Files inside a component (Python modules,
          TypeScript files).</li>
        <li><strong>L4</strong> – Key classes, functions or symbols.</li>
      </ul>
      <h3>Legend</h3>
      <p>Nodes are colour coded by domain:</p>
      <ul>
        <li><span style={{color:'#0284c7'}}>Frontend</span> – mobile and web clients.</li>
        <li><span style={{color:'#059669'}}>API</span> – FastAPI services and routers.</li>
        <li><span style={{color:'#8b5cf6'}}>Worker</span> – background tasks and orchestrators.</li>
        <li><span style={{color:'#ef4444'}}>Data</span> – databases and caches.</li>
        <li><span style={{color:'#f59e0b'}}>Integrations</span> – external runners and automation.</li>
        <li><span style={{color:'#10b981'}}>Auth</span> – authentication providers.</li>
        <li><span style={{color:'#e11d48'}}>Secrets</span> – secret management.</li>
      </ul>
      <p>Edges convey additional information through styling:</p>
      <ul>
        <li><em>Dashed</em> lines represent asynchronous interactions.</li>
        <li>Bi‑directional arrows indicate two‑way communication.</li>
        <li>Thicker outlines and glows denote external boundaries.</li>
        <li>Arrow motion signifies streaming or event‑driven protocols.</li>
      </ul>
      <h3>Adding New Connectors</h3>
      <p>
        To model a new integration, define a node in the <code>integrations</code>
        domain with <code>boundary</code> set to <code>external</code> and
        add edges to the service that interacts with it.  See
        <code>OPERATIONS.md</code> for step‑by‑step instructions.
      </p>
    </div>
  );
}