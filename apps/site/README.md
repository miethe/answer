# MeatyPrompts Architecture Viewer

This application is a Next.js 14 web application that renders interactive
architecture diagrams for the MeatyPrompts project.  It is built with
React Flow for the canvas, Tailwind CSS for styling, and Framer Motion for
animations.  The viewer is driven entirely from configuration files stored
under `../diagrams`, which means new diagrams can be added without touching
the source code.

## Development

1. Install dependencies from the repository root:

   ```bash
   pnpm install
   ```

2. Start the development server:

   ```bash
   pnpm --filter ./apps/site dev
   ```

3. Visit `http://localhost:3000` in your browser.  Use the drop‑down in the
   header to switch between diagrams (e.g. current vs target).  Deep links
   encode the current node focus so you can bookmark a specific view.

## Building and Exporting

To build the site for production and perform a static export:

```bash
pnpm --filter ./apps/site build
pnpm --filter ./apps/site export
```

The exported files will be placed in `apps/site/out`.  These static files
contain everything necessary to host the viewer on a static web hosting
service.
