# Operations Guide

This document explains how to operate the diagram tooling provided in this
repository.  You can regenerate architecture diagrams from a MeatyPrompts
project, add new connectors or services, and export diagrams to other
formats for documentation.

## Generating Diagrams

The diagram ingestor resides in `packages/diagram-ingestor` and exposes a
CLI.  It scans a repository following the MeatyPrompts monorepo
structure (mobile/web apps under `apps/`, API services under
`services/api`, workers under `services/worker`, etc.) and produces a
single `diagram.json` along with `nodes.json`, `edges.json`, `layers.json`
and `metadata.json` in the specified output directory.

### Example

```bash
# Build the ingestor once (outputs to dist/)
pnpm -r --filter @meatyprompts/diagram-ingestor build

# Run the ingestor against your repository
node scripts/generate-diagram.js /path/to/your/mp-repo diagrams/meatyprompts-current

# After running, inspect diagrams/meatyprompts-current/diagram.json
```

You can commit the generated diagram into version control or copy it into
`apps/site/diagrams/<slug>` for the viewer.  When you add or remove
services in your codebase, run the ingestor again to keep the diagram
fresh.

## Adding Future Components (Extrapolation)

The target diagram includes services that do not yet exist in the code
base (e.g. MAPE, prompt vault, runs API, connectors for OpenAI and
Anthropic).  To add your own planned modules:

1. Create an overrides file (JSON or YAML) describing new nodes, edges
   and layer assignments following the schema in
   `packages/diagram-schema`.  Provide reasonable `sourceRefs` for
   planned code (e.g. under `stubs/`).
2. Merge the overrides with the current diagram manually or write a
   script to do so.
3. Save the resulting diagram under `diagrams/<your-target>/diagram.json`.
4. Copy the file into `apps/site/diagrams/<your-target>` to make it
   selectable in the viewer.

## Exporting Diagrams

Two helper scripts are provided to convert diagrams into other formats:

* `scripts/export-mermaid.js` – Reads a diagram JSON file and outputs a
  Mermaid code block.  You can redirect the output into a Markdown file
  for inclusion in documentation.

  ```bash
  node scripts/export-mermaid.js diagrams/meatyprompts-target/diagram.json > target-mermaid.md
  ```

* `scripts/export-svg.js` – Generates a simple text‑only SVG from a
  diagram.  The SVG arranges nodes horizontally and draws arrows between
  them.  For complex layouts or production use you should prefer the web
  viewer or other tools.

  ```bash
  node scripts/export-svg.js diagrams/meatyprompts-current/diagram.json > current.svg
  ```

## Adding New Connectors

Connectors refer to pluggable integrations such as additional runner
providers, context stores or automation targets.  To model a new
connector in your architecture:

1. Create a new node under the `integrations` domain with
   `boundary` set to `external` if it is hosted outside your system.
2. Add edges from internal services (e.g. the runs API) to the
   connector, specifying the protocol (e.g. `webhook` or `sdk`) and
   synchrony (`async` or `sync`).
3. Provide a stub implementation in your code base (e.g. under
   `connectors/runner-yourprovider/`) with example methods and annotate
   the node with `sourceRefs` pointing to these files.

After updating the diagram JSON, copy it into the viewer and restart
Next.js to see your changes.
