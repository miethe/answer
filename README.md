# MeatyPrompts Architecture Project

This repository contains a set of tools and a web application for
visualising the current and target architectures of the MeatyPrompts
platform.  The goal is to provide an interactive, drill‑down diagram
showing how the various services, modules and components fit together
across different levels of detail, while remaining flexible enough to
adapt to future changes.  The project is structured as a monorepo with
three major parts:

* **packages/diagram‑schema** – A shared TypeScript library defining
  the JSON schema for diagrams.  Both the ingestor and the viewer rely on
  these types to ensure compatibility.
* **packages/diagram‑ingestor** – A Node CLI that scans a repository
  following the MeatyPrompts conventions and emits a baseline diagram.  It
  looks for FastAPI services, React Native/Expo and Next.js clients,
  worker tasks and database layers to construct nodes and edges.
* **apps/site** – A Next.js 14 application that loads diagram JSON
  files at runtime and renders them using React Flow.  Users can pan,
  zoom and switch between the current and target topologies.

Two example diagrams are included:

1. **Current architecture** – Parsed from the template repository.  It
   includes a mobile client, a FastAPI service with several routers, and a
   database.  The generated diagram is stored under
   `diagrams/meatyprompts-current` and duplicated into
   `apps/site/diagrams/meatyprompts-current` for the viewer.
2. **Target architecture** – A curated representation of the final
   system once all planned enhancements are complete, based on the build
   plan.  It introduces additional services such as the prompt vault,
   model‑aware prompt engine (MAPE), runs API, a/b orchestrator,
   adapters for OpenAI and Anthropic, and external integrations.  This
   diagram lives under `diagrams/meatyprompts-target` and is copied into
   `apps/site/diagrams/meatyprompts-target`.

## Quick Start

To work on the viewer or regenerate diagrams locally:

```bash
# Install dependencies
pnpm install

# Build the shared packages
pnpm -r --filter @meatyprompts/diagram-schema build
pnpm -r --filter @meatyprompts/diagram-ingestor build

# Generate the current diagram from a repository
node scripts/generate-diagram.js path/to/meatyprompts-repo diagrams/meatyprompts-current

# Run the site
pnpm --filter @meatyprompts/site dev
```

Visit `http://localhost:3000` to explore the diagrams.  Use the drop‑down
in the header to switch between the current and target views.  Each node
is colour coded by domain (frontend, API, worker, data, etc.) and edges
indicate protocols and synchronous/asynchronous interactions.

For more details on how to regenerate diagrams, add new connectors or
export to Mermaid or SVG, refer to **OPERATIONS.md**.
